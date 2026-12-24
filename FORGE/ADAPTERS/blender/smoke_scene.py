"""Create, export, and re-import a small GLB to verify Blender automation."""

import argparse
import os
import struct
import sys

import bpy
from mathutils import Vector


def parse_output():
    args = sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else []
    parser = argparse.ArgumentParser()
    parser.add_argument("--output", required=True)
    return os.path.abspath(parser.parse_args(args).output)


def main():
    output = parse_output()
    os.makedirs(os.path.dirname(output), exist_ok=True)
    bpy.ops.object.select_all(action="SELECT")
    bpy.ops.object.delete(use_global=False)
    bpy.ops.mesh.primitive_cube_add(size=1, location=(0, 0, 0))
    bpy.context.object.name = "FORGE Smoke Mesh"

    light_data = bpy.data.lights.new("FORGE Smoke Point Light", "POINT")
    light_data.energy = 400
    light_obj = bpy.data.objects.new(light_data.name, light_data)
    bpy.context.collection.objects.link(light_obj)
    light_obj.location = (3, -3, 4)

    camera_data = bpy.data.cameras.new("FORGE Smoke Camera")
    camera_obj = bpy.data.objects.new(camera_data.name, camera_data)
    bpy.context.collection.objects.link(camera_obj)
    camera_obj.location = (4, -6, 4)
    camera_obj.rotation_euler = (Vector((0, 0, 0)) - camera_obj.location).to_track_quat("-Z", "Y").to_euler()
    bpy.context.scene.camera = camera_obj

    bpy.ops.export_scene.gltf(filepath=output, export_format="GLB", export_cameras=True, export_lights=True)
    with open(output, "rb") as exported:
        header = exported.read(12)
    magic, version, length = struct.unpack("<4sII", header)
    if magic != b"glTF" or version != 2 or length != os.path.getsize(output):
        raise RuntimeError("GLB header validation failed")

    bpy.ops.object.select_all(action="SELECT")
    bpy.ops.object.delete(use_global=False)
    bpy.ops.import_scene.gltf(filepath=output)
    types = {obj.type for obj in bpy.context.scene.objects}
    if not {"CAMERA", "LIGHT", "MESH"}.issubset(types):
        raise RuntimeError(f"GLB re-import missed types: {types}")
    print(f"FORGE_GLB_OK path={output} bytes={length} blender={bpy.app.version_string} types=CAMERA,LIGHT,MESH")


if __name__ == "__main__":
    main()
