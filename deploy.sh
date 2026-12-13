#!/usr/bin/env bash
# Build for GitHub Pages and publish to the gh-pages branch.
# Old asset files are kept, so a browser holding a cached older index.html still finds its JS/CSS.
set -euo pipefail
REPO=https://github.com/ahmedalmakaidy-cloud/Francesca.git
BASE_PATH=/Francesca/ npm run build
rm -f dist/_redirects
cp dist/index.html dist/404.html
touch dist/.nojekyll
for d in journal privacy terms lezione/38 lezione/38/esercizi; do mkdir -p "dist/$d"; cp dist/index.html "dist/$d/index.html"; done
TMP=$(mktemp -d)
git clone -q --depth 1 -b gh-pages "$REPO" "$TMP"
tar -C dist --exclude=.git -cf - . | tar -C "$TMP" -xf -
cd "$TMP"
git fetch -q --depth 1 origin gh-pages && git reset -q --soft FETCH_HEAD
git add -A
git -c user.name="Ahmed Almakaidy" -c user.email="ahmed@almakaidycopy.com" commit -qm "Deploy site to GitHub Pages" || true
git push -q "$REPO" HEAD:gh-pages
