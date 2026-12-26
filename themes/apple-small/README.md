# Apple Small

An emoji pack for Valenced: Discord's Unicode emoji, replaced with Apple's at
64px.

- **ID:** `shin.apple-small-emoji`
- **Kind:** emoji pack (`themes.registerEmojiPack`)
- **Needs:** `valenced.api >=1 <2`, `discord *`, `valenced.api.themes *`

## Layout

```
themes/apple-small/
├── manifest.json
├── js/index.ts            registers the group and the pack
├── tsconfig.json
└── assets/emoji/          3,793 PNGs named emoji-<codepoints>.png
```

`assets/emoji` is packaged into the ZIP as-is. The Themes API finds an emoji by
Discord's file name, so no manifest of names is needed and nothing has to be
regenerated when the set is replaced.

## Why 64px

Discord asks for emoji at roughly chat size. Apple's set is distributed at
160px, 64px and 32px, plus atlas sheets. 64px is the size that matches what
Discord draws, so it is what this pack ships: ~27 MB against ~100 MB for the
whole set, with no visible difference at the sizes emoji appear in.

Emoji the set is missing fall back to Discord's own, so the pack never leaves a
gap.

## Replacing the artwork

Drop a different set in `assets/emoji`, keeping the `emoji-<codepoints>.png`
names. Nothing else changes.

## Artwork

Apple's emoji artwork belongs to Apple. The files here are the Apple set as
distributed by `emoji-datasource-apple` (`img/apple/64`), the same way the other
Valenced emoji packs ship provider artwork. This plugin package itself is
GPLv3, like the rest of this repository.
