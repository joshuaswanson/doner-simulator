import { NodeIO } from '@gltf-transform/core';
import { ALL_EXTENSIONS, EXTTextureWebP } from '@gltf-transform/extensions';
import sharp from 'sharp';

const LONGEST_SIDE = [
  [/^meat_(diff|nor)/, 3072],
  [/^meat_/, 1536],
  [/^(menu_|window_lettering|door_lettering|poster|veg_diff|graffiti_(?!.*_nor)|shelves_|counter_|shaver_(cast|plate)_|shop_|loaf_|can_)/, 1024],
  [/./, 512],
];

const [, , from, to] = process.argv;
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS);
const document = await io.read(from);
document.createExtension(EXTTextureWebP).setRequired(true);
let pixels = 0;
for (const texture of document.getRoot().listTextures()) {
  const [, longest] = LONGEST_SIDE.find(([name]) => name.test(texture.getName() || 'unnamed'));
  const { data, info } = await sharp(texture.getImage()).resize({ width: longest, height: longest, fit: 'inside', withoutEnlargement: true }).webp({ quality: 86 }).toBuffer({ resolveWithObject: true });
  texture.setImage(new Uint8Array(data)).setMimeType('image/webp');
  pixels += info.width * info.height;
}
await io.write(to, document);
console.log(`${to}: ${Math.round((pixels * 4 * 4) / 3 / 1e6)} MB of textures on the graphics card`);
