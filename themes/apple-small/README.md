# Apple Small

An emoji pack for Valenced: Discord's emoji, drawn with Apple's colour emoji
font.

- **ID:** `shin.apple-small-emoji`
- **Kind:** emoji pack (`themes.registerEmojiPack`)
- **Needs:** `valenced.api >=1 <2`, `discord *`, `valenced.api.themes *`

## Layout

```
themes/apple-small/
├── manifest.json
├── js/index.ts             registers the group and the pack
├── tsconfig.json
├── assets/fonts/
│   └── AppleEmojis.ttf     Apple Color Emoji (CBDT/CBLC), 23 MB
└── tools/
    └── fetch-font.sh       swaps in PoomSmart's smaller LQ build
```

`assets/` is packaged into the ZIP as-is; `tools/` is not.

## Why a font and not images

An emoji pack can ship a folder of PNGs named per emoji, a font, or both. A font
covers the whole emoji set in one file with nothing to name, and it covers emoji
Discord later adds, so this pack is font-only:

```ts
themes.registerEmojiPack(GROUP, PACK, {
	name: 'Apple Small',
	font: 'assets/fonts/AppleEmojis.ttf',
})
```

Emoji the font does not cover keep Discord's own artwork, so the pack never
leaves a gap.

## Getting the exact LQ font

"Small" in the name is the **LQ** build of Apple's emoji font: 14.7 MB instead
of the full set's 63 MB, from
[PoomSmart/EmojiFonts](https://github.com/PoomSmart/EmojiFonts) release
`17.0.0` (`AppleColorEmoji-LQ.ttc`, 14,708,224 bytes). That release hosts the
file on `release-assets.githubusercontent.com`, which some sandboxes cannot
reach, so this repository ships a fuller Apple colour emoji font instead and the
script swaps it in where the release is reachable:

```sh
themes/apple-small/tools/fetch-font.sh
```

It downloads `AppleColorEmoji-LQ.ttc` into `assets/fonts` and rewrites the
`FONT` constant in `js/index.ts`. Dropping the file in by hand and changing that
one line does the same thing.

## Artwork and licences

The artwork is Apple's: the file shipped here is an Apple Color Emoji build
(`CBDT`/`CBLC` bitmaps, family `AppleColorEmoji`), and the `LQ` build the pack
is named after is the smaller cut of the same set. The tooling that turns
Apple's font into a file an Android app can load is PoomSmart's
[MIT-licensed EmojiFonts](https://github.com/PoomSmart/EmojiFonts) scripts.

The emoji artwork belongs to Apple; this plugin package itself is GPLv3, like
the rest of this repository.
