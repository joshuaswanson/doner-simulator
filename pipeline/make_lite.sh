#!/bin/bash
set -euo pipefail
cd "$(dirname "$0")/.."
work=$(mktemp -d)
mkdir -p public/assets/lite
detailed='{floor_nor,floor_diff,floor_rough,walltile_*,meat_*,menu_*,window_lettering,door_lettering,poster_istanbul,veg_diff,posters,graffiti_*,shop_*,loaf_*,foam_print,can_*,br_*,cobblestone_square_*,floor_pavement_*}'

shrink() {
  npx gltf-transform resize "public/assets/$1.glb" "$work/$1-a.glb" --pattern "$detailed" --width 1024 --height 1024
  npx gltf-transform resize "$work/$1-a.glb" "$work/$1-b.glb" --pattern "!$detailed" --width 512 --height 512
  npx gltf-transform webp "$work/$1-b.glb" "$work/$1-c.glb" --quality 86
  npx gltf-transform draco "$work/$1-c.glb" "public/assets/lite/$1.glb" --quantize-position 16 --quantize-normal 10 --quantize-texcoord 14 --quantize-color 10
}

shrink shop & shop=$!
shrink street & street=$!
shrink wc & wc=$!
shrink bread & bread=$!
shrink backroom & backroom=$!
blender -b --python pipeline/shrink_light.py | grep shrunk
wait $shop
wait $street
wait $wc
wait $bread
wait $backroom
rm -r "$work"
