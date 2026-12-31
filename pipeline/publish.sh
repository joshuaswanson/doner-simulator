#!/bin/bash
set -euo pipefail
cd "$(dirname "$0")/.."
site=$(mktemp -d)
remote=$(git remote get-url origin)
npx vite build --base=/doner-simulator/ --outDir "$site" --emptyOutDir
for heavy in public/assets/*.{glb,exr}; do
  name=$(basename "$heavy")
  [ -e "public/assets/web/$name" ] && rm "$site/assets/$name"
done
touch "$site/.nojekyll"
git -C "$site" init -q -b gh-pages
git -C "$site" remote add origin "$remote"
git -C "$site" config user.name "$(git config user.name)"
git -C "$site" config user.email "$(git config user.email)"
git -C "$site" fetch -q --depth 1 --filter=blob:none origin gh-pages
git -C "$site" update-ref refs/heads/gh-pages FETCH_HEAD
git -C "$site" add -A
git -C "$site" commit -qm "Publish site"
[ "${1:-}" = "--dry" ] && echo "$site" && exit
git -C "$site" push -q origin gh-pages
rm -rf "$site"
