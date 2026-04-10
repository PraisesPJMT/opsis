#!/usr/bin/env bash
# build.sh – Single build, dual browser packaging (Chrome + Firefox)

set -e

echo "📦 Installing dependencies..."
npm install

echo ""
echo "🧹 Cleaning old builds..."
rm -rf dist dist-chrome dist-firefox opsis-*.zip

# ─────────────────────────────────────────────
# 🏗 Build ONCE (shared output)
# ─────────────────────────────────────────────
echo ""
echo "🔨 Building app with Vite..."
rm -rf dist
npm run build

# Validate build
if [ ! -d "dist" ]; then
  echo "❌ Build failed: dist folder not found"
  exit 1
fi

# ─────────────────────────────────────────────
# 🟦 Chrome / Chromium package
# ─────────────────────────────────────────────
echo ""
echo "📦 Preparing Chrome build..."

cp -r dist dist-chrome
cp public/manifest.chrome.json dist-chrome/manifest.json

# cleanup any extra manifests accidentally included
rm -f dist-chrome/manifest.chrome.json
rm -f dist-chrome/manifest.firefox.json

echo "✅ Chrome build ready"

# ─────────────────────────────────────────────
# 🦊 Firefox package
# ─────────────────────────────────────────────
echo ""
echo "📦 Preparing Firefox build..."

cp -r dist dist-firefox
cp public/manifest.firefox.json dist-firefox/manifest.json

# cleanup any extra manifests accidentally included
rm -f dist-firefox/manifest.chrome.json
rm -f dist-firefox/manifest.firefox.json

echo "✅ Firefox build ready"

# ─────────────────────────────────────────────
# 🗜 Zip packages
# ─────────────────────────────────────────────
echo ""
echo "🗜 Creating zip files..."

cd dist-chrome && zip -qr ../opsis-chrome.zip . && cd ..
cd dist-firefox && zip -qr ../opsis-firefox.zip . && cd ..

# ─────────────────────────────────────────────
# 🎉 Done
# ─────────────────────────────────────────────
echo ""
echo "✅ Build complete!"
echo "   📦 Chrome/Edge: opsis-chrome.zip"
echo "   🦊 Firefox:     opsis-firefox.zip"