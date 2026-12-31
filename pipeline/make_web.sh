#!/bin/bash
set -euo pipefail
cd "$(dirname "$0")/.."
work=$(mktemp -d)
mkdir -p public/assets/web

shrink() {
  npx gltf-transform webp "public/assets/$1.glb" "$work/$1.glb" --quality 88
  npx gltf-transform draco "$work/$1.glb" "public/assets/web/$1.glb" --quantize-position 16 --quantize-normal 12 --quantize-texcoord 14 --quantize-color 12
}

jobs=()
for name in shop street wc bread backroom slicer; do
  shrink "$name" & jobs+=($!)
done
blender -b --python pipeline/compress_light.py | grep compressed
for job in "${jobs[@]}"; do wait "$job"; done
rm -r "$work"
