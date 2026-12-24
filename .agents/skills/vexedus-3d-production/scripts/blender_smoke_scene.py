"""Create a tiny camera, light, and cube scene, export GLB, and validate its header.

Run from the project root:
  blender --background --python .agents/skills/vexedus-3d-production/scripts/blender_smoke_scene.py -- --output work/blender-smoke/vexedus_smoke.glb
"""

import argparse
import os
import struct
import sys

import bpy
from mathutils import Vector


def output_path() -> str:
    arguments = sys.argv[sys.argv.index("--") + 1 :] if "--" in sys.argv else []
    parser = argparse.ArgumentParser()
    parser.add_argument("--output", default="work/blender-smoke/vexedus_smoke.glb")
    return os.path.abspath(parser.parse_args(arguments).output)


def main() -> None:
    destination = output_path()
    os.makedirs(os.path.dirname(destination), exist_ok=True)
    bpy.ops.object.select_all(action="SELECT")
    bpy.ops.object.delete(use_global=False)

    bpy.ops.mesh.primitive_cube_add(size=1.0, location=(0.0, 0.0, 0.0))
    cube = bpy.context.object
    cube.name = "VEXEDUS Smoke Test Cube"

    light_data = bpy.data.lights.new("Smoke Test Point Light", type="POINT")
    light = bpy.data.objects.new("Smoke Test Point Light", light_data)
    bpy.context.collection.objects.link(light)
    light.location = (3.0, -3.0, 4.0)
    light_data.energy = 500.0
    light_data.shadow_soft_size = 0.5

    camera_data = bpy.data.cameras.new("Smoke Test Camera")
    camera = bpy.data.objects.new("Smoke Test Camera", camera_data)
    bpy.context.collection.objects.link(camera)
    camera.location = (4.0, -6.0, 4.0)
    camera.rotation_euler = (Vector((0.0, 0.0, 0.0)) - camera.location).to_track_quat("-Z", "Y").to_euler()
    camera_data.lens = 50.0
    bpy.context.scene.camera = camera

    bpy.ops.export_scene.gltf(
        filepath=destination,
        export_format="GLB",
        export_cameras=True,
        export_lights=True,
    )
    if not os.path.isfile(destination):
        raise RuntimeError(f"GLB export did not create {destination}")
    with open(destination, "rb") as glb:
        header = glb.read(12)
    if len(header) != 12:
        raise RuntimeError("Exported GLB is shorter than the 12-byte header")
    magic, version, declared_length = struct.unpack("<4sII", header)
    actual_length = os.path.getsize(destination)
    if magic != b"glTF" or version != 2 or declared_length != actual_length:
        raise RuntimeError(
            f"Invalid GLB header: magic={magic!r}, version={version}, "
            f"declared={declared_length}, actual={actual_length}"
        )

    bpy.ops.object.select_all(action="SELECT")
    bpy.ops.object.delete(use_global=False)
    bpy.ops.import_scene.gltf(filepath=destination)
    imported_types = {obj.type for obj in bpy.context.scene.objects}
    required_types = {"CAMERA", "LIGHT", "MESH"}
    if not required_types.issubset(imported_types):
        raise RuntimeError(f"GLB re-import missed scene types: {required_types - imported_types}")

    print(
        f"GLB_OK path={destination} bytes={actual_length} version={version} "
        f"types={','.join(sorted(required_types))} blender={bpy.app.version_string}"
    )


if __name__ == "__main__":
    main()
