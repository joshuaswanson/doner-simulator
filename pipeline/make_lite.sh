#!/bin/bash
set -euo pipefail
cd "$(dirname "$0")/.."
work=$(mktemp -d)
mkdir -p public/assets/lite

shrink() {
  node pipeline/shrink_textures.mjs "public/assets/$1.glb" "$work/$1-c.glb"
  npx gltf-transform draco "$work/$1-c.glb" "public/assets/lite/$1.glb" --quantize-position 16 --quantize-normal 10 --quantize-texcoord 14 --quantize-color 10
}

shrink shop & shop=$!
shrink street & street=$!
shrink wc & wc=$!
shrink bread & bread=$!
shrink backroom & backroom=$!
shrink slicer & slicer=$!
blender -b --python pipeline/shrink_light.py | grep shrunk
wait $shop
wait $street
wait $wc
wait $bread
wait $backroom
wait $slicer
rm -r "$work"
