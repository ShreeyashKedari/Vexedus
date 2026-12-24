"""Export the usable central geometry from the supplied Blender scene to GLB."""
import bpy
import os
from mathutils import Vector

output = os.path.abspath(os.path.join(
    os.path.dirname(__file__), '..', 'public', 'models', 'vexedus_black_hole_source.glb'))

# The source file remains untouched. Two decorative spheres are positioned far
# outside the black-hole assembly, so omit those rather than shrinking the core.
meshes = [obj for obj in bpy.context.scene.objects if obj.type == 'MESH']
core = [obj for obj in meshes if obj.name not in {'Sphere.001', 'Sphere.002'}]
for obj in meshes:
    if obj not in core:
        bpy.data.objects.remove(obj, do_unlink=True)

# Normalize by the authored disk diameter (120 Blender units -> 9.6 scene units)
# while keeping separate named mesh objects and their material assignments.
scale = 9.6 / 120.0
for obj in core:
    obj.location *= scale
    obj.scale *= scale
    obj.select_set(False)
    # Bake Geometry Nodes/Subdivision output when the modifier supports baking.
    bpy.context.view_layer.objects.active = obj
    obj.select_set(True)
    for modifier in list(obj.modifiers):
        try:
            bpy.ops.object.modifier_apply(modifier=modifier.name)
        except Exception as exc:
            print('Modifier retained for exporter:', obj.name, modifier.name, str(exc))
    obj.select_set(False)

for obj in core:
    obj.select_set(True)
bpy.context.view_layer.objects.active = next((o for o in core if o.name == 'disc'), core[0])
os.makedirs(os.path.dirname(output), exist_ok=True)
bpy.ops.export_scene.gltf(
    filepath=output,
    export_format='GLB',
    use_selection=True,
    export_apply=True,
    export_materials='EXPORT',
    export_cameras=False,
    export_lights=False,
    export_yup=True)
print('EXPORTED', output, 'bytes', os.path.getsize(output),
      'objects', [(obj.name, len(obj.data.polygons), len(obj.data.materials)) for obj in core])
