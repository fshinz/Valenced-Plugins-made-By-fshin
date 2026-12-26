#!/usr/bin/env bash
# Clones the packs `tools/names.txt` draws from into .packs/, where
# tools/make-pack.py expects them.
#
#     tools/fetch-packs.sh
#     python3 tools/make-pack.py
#
# Sources:
#   glass              doraa's Liquid Glass pack — the artwork this plugin ships
#   deco, puffy, ...   doraa's other styles — they fill the names glass lacks
#   plumpy, iconsax    Rairof's ports of the same packs
#   solar              the Solar glyphs, which the asset-name map came from
#
# .packs/ is gitignored: it is ~150 MB of source artwork, and only the rendered
# result under assets/ belongs in the repository.

set -euo pipefail
cd "$(dirname "${BASH_SOURCE[0]}")/.."

root="$PWD/.packs"
src="$root/_src"
mkdir -p "$src"

clone() {
	local url="$1" dir="$2"
	[ -d "$src/$dir" ] && return
	git clone --depth 1 "$url" "$src/$dir"
}

clone https://github.com/dora727/doraa-pyoncordstuff.git doraa
clone https://github.com/Rairof/discord-iconpacks.git rairof
clone https://github.com/mudrhiod/valenced-plugins.git mudrhiod

link() {
	local dir="$1" name="$2"
	[ -d "$src/$dir" ] || return
	ln -sfn "$src/$dir" "$root/$name"
}

link doraa/Packs/LiquidGlass glass
link doraa/Packs/Deco deco
link doraa/Packs/MaterialTwoTone material-two-tone
link doraa/Packs/IconsaxBulk iconsax-bulk
link doraa/Packs/Puffy puffy
link doraa/Packs/SciFi scifi
link rairof/Packs/Plumpy plumpy
link rairof/Packs/Iconsax iconsax
link rairof/Packs/Solar-Duotone solar-duotone
link rairof/Packs/Solar-Broken solar-broken
link mudrhiod/themes/solar/assets/solar solar

echo "Packs are in $root. Now run: python3 tools/make-pack.py"
