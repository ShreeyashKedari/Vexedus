import math
import os
import bpy

OUT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', 'public', 'models', 'vexedus_accretion_disk.glb'))
bpy.ops.object.select_all(action='SELECT')
bpy.ops.object.delete(use_global=False)

def material(name, color, emission, strength, metallic=0.0, roughness=0.42, alpha=0.22):
    mat = bpy.data.materials.new(name)
    mat.diffuse_color = (*color, alpha)
    mat.use_nodes = True
    bsdf = mat.node_tree.nodes.get('Principled BSDF')
    bsdf.inputs['Base Color'].default_value = (*color, 1)
    bsdf.inputs['Metallic'].default_value = metallic
    bsdf.inputs['Roughness'].default_value = roughness
    bsdf.inputs['Alpha'].default_value = alpha
    bsdf.inputs['Emission Color'].default_value = (*color, 1)
    bsdf.inputs['Emission Strength'].default_value = strength
    return mat

mats = [
    material('Inner plasma | warm white', (1.0, .47, .19), 1.0, 1.5, .12, .3, .16),
    material('Hot ionized flow | amber', (.60, .095, .018), .7, 1.1, .08, .38, .12),
    material('Outer flow | deep copper', (.10, .012, .004), .12, .3, .14, .52, .08),
]

# Closed, genuinely volumetric annulus. Subtle thickness variation gives the
# flow a lumpy silhouette without claiming to simulate magnetohydrodynamics.
segments, rings = 320, 72
r0, r1 = 1.12, 4.35
verts, faces, material_ids = [], [], []
for side in range(2):
    for j in range(rings + 1):
        t = j / rings
        radius = r0 + (r1-r0)*t
        for i in range(segments):
            a = 2*math.pi*i/segments
            turbulence = (math.sin(a*11 + t*19)*.035 + math.sin(a*23 - t*13)*.018) * math.sin(math.pi*t)**.6
            half = .035 + .12*math.exp(-t*5) + .025*math.sin(a*7 + t*10)**2 + turbulence
            z = half if side == 0 else -half*.8
            rr = radius + turbulence*.22
            verts.append((rr*math.cos(a), rr*math.sin(a), z))

layer = (rings+1)*segments
for side in range(2):
    offset = side*layer
    for j in range(rings):
        for i in range(segments):
            a = offset+j*segments+i
            b = offset+j*segments+(i+1)%segments
            c = offset+(j+1)*segments+(i+1)%segments
            d = offset+(j+1)*segments+i
            faces.append((a,b,c,d) if side == 0 else (d,c,b,a))
            t=(j+.5)/rings
            material_ids.append(0 if t < .12 else 1 if t < .53 else 2)
# Close inner and outer edges between top and underside.
for j in (0, rings):
    for i in range(segments):
        top=j*segments+i; top2=j*segments+(i+1)%segments
        bot=layer+j*segments+i; bot2=layer+j*segments+(i+1)%segments
        faces.append((top,bot,bot2,top2) if j==0 else (top2,bot2,bot,top))
        material_ids.append(0 if j==0 else 2)

mesh=bpy.data.meshes.new('Accretion disk volume mesh')
mesh.from_pydata(verts, [], faces); mesh.materials.clear()
for mat in mats: mesh.materials.append(mat)
mesh.update()
obj=bpy.data.objects.new('Accretion Disk | turbulent volumetric annulus', mesh)
bpy.context.collection.objects.link(obj)
for poly, mid in zip(mesh.polygons, material_ids): poly.material_index=mid
for poly in mesh.polygons: poly.use_smooth=True
obj['visual_note']='Procedural educational geometry; not a physical fluid simulation.'

# Two thin, displaced orbit bands provide luminous depth cues as actual meshes.
for idx, (radius, minor, color, emission) in enumerate(((1.18,.035,(1,.83,.58),2.5),(2.45,.018,(.78,.16,.035),1.5))):
    bpy.ops.mesh.primitive_torus_add(major_radius=radius, minor_radius=minor, major_segments=192, minor_segments=8, location=(0,0,.10 if idx==0 else -.07))
    band=bpy.context.object; band.name=f'Hot orbital filament {idx+1}'
    band.data.materials.append(material(f'Filament {idx+1}', color, emission, 2.1))
    for p in band.data.polygons: p.use_smooth=True

os.makedirs(os.path.dirname(OUT), exist_ok=True)
bpy.ops.object.select_all(action='SELECT')
bpy.ops.export_scene.gltf(filepath=OUT, export_format='GLB', use_selection=True, export_apply=True)
print(f'EXPORTED {OUT} objects={len(bpy.context.selected_objects)} bytes={os.path.getsize(OUT)}')
