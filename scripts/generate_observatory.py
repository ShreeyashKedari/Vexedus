"""Generate an original, low-poly VEXEDUS observatory bay and GLB with Blender."""
import math
import os
import bpy
from mathutils import Vector

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, "assets", "generated")
os.makedirs(OUT, exist_ok=True)

bpy.ops.object.select_all(action="SELECT")
bpy.ops.object.delete(use_global=False)

def material(name, color, metallic=0.0, roughness=0.6, emission=None, strength=0.0):
    mat = bpy.data.materials.new(name)
    mat.diffuse_color = (*color, 1.0)
    mat.use_nodes = True
    bsdf = mat.node_tree.nodes.get("Principled BSDF")
    bsdf.inputs["Base Color"].default_value = (*color, 1.0)
    bsdf.inputs["Metallic"].default_value = metallic
    bsdf.inputs["Roughness"].default_value = roughness
    if emission:
        bsdf.inputs["Emission Color"].default_value = (*emission, 1.0)
        bsdf.inputs["Emission Strength"].default_value = strength
    return mat

carbon = material("Observatory | graphite ceramic", (0.026, 0.045, 0.062), 0.48, 0.34)
steel = material("Observatory | brushed titanium", (0.13, 0.20, 0.25), 0.72, 0.29)
glass = material("Observatory | smoked glass", (0.018, 0.10, 0.14), 0.42, 0.22, (0.02, 0.12, 0.17), 0.35)
cyan = material("Guide | cyan phosphor", (0.08, 0.5, 0.62), 0.25, 0.26, (0.08, 0.65, 0.85), 2.0)
amber = material("Guide | warm instrument light", (0.55, 0.19, 0.06), 0.2, 0.32, (0.95, 0.24, 0.05), 1.4)

def assign(obj, mat):
    obj.data.materials.append(mat)
    return obj

def bevel(obj, amount=0.08, segments=3):
    mod = obj.modifiers.new("Soft machined edges", "BEVEL")
    mod.width = amount
    mod.segments = segments
    obj.modifiers.new("Weighted corner normals", "WEIGHTED_NORMAL")

# Shallow circular deck and concentric equipment rails.
bpy.ops.mesh.primitive_cylinder_add(vertices=96, radius=6.0, depth=0.32, location=(0, 0, 0))
deck = assign(bpy.context.object, carbon)
deck.name = "Observatory circular deck"
bevel(deck, 0.12, 4)
for radius, minor, mat in ((5.62, 0.045, steel), (5.34, 0.018, cyan), (2.12, 0.04, steel), (1.82, 0.018, cyan)):
    bpy.ops.mesh.primitive_torus_add(major_radius=radius, minor_radius=minor, major_segments=96, minor_segments=8, location=(0, 0, 0.19))
    assign(bpy.context.object, mat).name = f"Deck rail {radius:.2f}m"

# Central non-material aperture marker for orientation in the imported scene.
bpy.ops.mesh.primitive_torus_add(major_radius=1.45, minor_radius=0.035, major_segments=96, minor_segments=8, location=(0, 0, 2.15))
assign(bpy.context.object, cyan).name = "Central field aperture marker"

# Three low, angled instrument consoles arranged around the deck.
for index in range(3):
    angle = index * math.tau / 3.0
    x, y = 4.25 * math.cos(angle), 4.25 * math.sin(angle)
    bpy.ops.mesh.primitive_cube_add(size=1, location=(x, y, 0.62))
    console = assign(bpy.context.object, carbon)
    console.name = f"Research console {index + 1} | housing"
    console.dimensions = (1.42, 0.74, 0.82)
    console.rotation_euler[2] = angle + math.pi / 2
    bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
    bevel(console, 0.09, 3)

    display_x, display_y = 4.25 * math.cos(angle), 4.25 * math.sin(angle)
    bpy.ops.mesh.primitive_cube_add(size=1, location=(display_x, display_y, 1.055))
    screen = assign(bpy.context.object, glass)
    screen.name = f"Research console {index + 1} | display glass"
    screen.dimensions = (1.18, 0.48, 0.035)
    screen.rotation_euler[2] = angle + math.pi / 2
    bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
    bevel(screen, 0.03, 2)

    bpy.ops.mesh.primitive_cube_add(size=1, location=(display_x, display_y, 1.085))
    marker = assign(bpy.context.object, cyan if index != 2 else amber)
    marker.name = f"Research console {index + 1} | status strip"
    marker.dimensions = (0.38, 0.025, 0.012)
    marker.rotation_euler[2] = angle + math.pi / 2
    bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)

# Segmented wall ribs give spatial scale without closing the space around the learner.
for index in range(12):
    angle = index * math.tau / 12.0
    x, y = 5.82 * math.cos(angle), 5.82 * math.sin(angle)
    bpy.ops.mesh.primitive_cube_add(size=1, location=(x, y, 2.0))
    rib = assign(bpy.context.object, steel)
    rib.name = f"Perimeter support rib {index + 1:02d}"
    rib.dimensions = (0.12, 0.12, 3.1)
    rib.rotation_euler[2] = angle
    bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
    bevel(rib, 0.035, 2)

# A few ceiling guide lines use emissive material only as restrained navigation cues.
for index in range(6):
    angle = index * math.tau / 6.0
    start = Vector((1.9 * math.cos(angle), 1.9 * math.sin(angle), 3.45))
    end = Vector((5.35 * math.cos(angle), 5.35 * math.sin(angle), 3.45))
    mid = (start + end) / 2
    direction = end - start
    bpy.ops.mesh.primitive_cylinder_add(vertices=8, radius=0.012, depth=direction.length, location=mid)
    line = assign(bpy.context.object, cyan if index % 2 == 0 else steel)
    line.name = f"Ceiling guide line {index + 1}"
    line.rotation_mode = "QUATERNION"
    line.rotation_quaternion = direction.to_track_quat("Z", "Y")

# Pack this original scene in the same collection so the runtime can load it as one bay.
root = bpy.data.collections.new("VEXEDUS | original observatory bay")
bpy.context.scene.collection.children.link(root)
for obj in list(bpy.context.scene.objects):
    for collection in list(obj.users_collection):
        collection.objects.unlink(obj)
    root.objects.link(obj)

bpy.ops.object.select_all(action="SELECT")
bpy.context.view_layer.objects.active = bpy.context.selected_objects[0]
bpy.ops.wm.save_as_mainfile(filepath=os.path.join(OUT, "vexedus_observatory.blend"))
bpy.ops.export_scene.gltf(filepath=os.path.join(OUT, "vexedus_observatory.glb"), export_format="GLB", export_apply=True, export_materials="EXPORT")
print(f"Generated original VEXEDUS observatory in {OUT}")
