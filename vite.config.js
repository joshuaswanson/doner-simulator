import { existsSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { defineConfig } from 'vite';

const ASSETS = 'public/assets';
const files = existsSync(ASSETS) ? readdirSync(ASSETS, { recursive: true }) : [];
const sizes = Object.fromEntries(files.filter((file) => /\.(glb|exr|bin|json|webp)$/.test(file)).map((file) => [file, statSync(join(ASSETS, file)).size]));

export default defineConfig({ define: { ASSET_SIZES: JSON.stringify(sizes) } });
