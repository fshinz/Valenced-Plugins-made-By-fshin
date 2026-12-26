#!/usr/bin/env bash
# Fetches PoomSmart's AppleColorEmoji-LQ.ttc (release 17.0.0) into assets/fonts
# and points js/index.ts at it.
#
# The pack ships a fuller Apple colour emoji font (23 MB). The LQ build is the
# 14.7 MB one, which is what "small" in this pack's name refers to. Needs `gh`
# logged in, since the font lives on a release asset.
#
#     tools/fetch-font.sh

set -euo pipefail
cd "$(dirname "${BASH_SOURCE[0]}")/.."

gh release download 17.0.0 \
	--repo PoomSmart/EmojiFonts \
	--pattern AppleColorEmoji-LQ.ttc \
	--dir assets/fonts \
	--clobber

sed -i.bak \
	"s|^const FONT = .*|const FONT = 'assets/fonts/AppleColorEmoji-LQ.ttc'|" \
	js/index.ts
rm -f js/index.ts.bak

echo "assets/fonts/AppleColorEmoji-LQ.ttc is in place and js/index.ts points at it."
echo "The shipped AppleEmojis.ttf is no longer used; delete it if you want the ZIP smaller."
