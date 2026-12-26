# Liquid Glass Icons

An icon pack for Valenced: Discord's icons with a glass finish — a translucent
body with a diagonal sheen under an opaque rim.

- **ID:** `shin.liquid-glass-icons`
- **Kind:** icon pack (`themes.registerIconPack`)
- **Needs:** `valenced.api >=1 <2`, `discord *`, `valenced.api.themes *`
- **Coverage:** 933 Discord asset names, the same names Plumpy and Solar cover

## Layout

```
themes/liquid-glass/
├── manifest.json
├── js/index.ts            registers the group and the pack
├── js/icons.ts            generated: asset name -> packaged PNG
├── tsconfig.json
├── assets/liquid-glass/   933 PNGs, one per asset name
└── tools/
    ├── make-icons.py      builds the PNGs and js/icons.ts
    └── sources.txt        asset name -> source glyph, one per line
```

`assets/liquid-glass` is packaged into the ZIP. `tools/` is not.

## Why the finish is in the alpha channel

Discord tints icon files, so only the shape and the alpha reach the screen —
colour is thrown away. The glass therefore lives in the alpha: the body drops to
about 66% with a diagonal sheen, the edge stays fully opaque, and nothing grows
past the glyph, so the silhouette keeps its crisp rim under a soft body.

That also means a different glyph set with the same finish is a one-command
change:

```sh
GLYPH_ROOT=/path/to/glyphs python3 tools/make-icons.py
```

`tools/sources.txt` says which source file backs which asset name; to cover a
new asset, add a line and rebuild. `js/icons.ts` is generated — do not edit it by
hand.

## Artwork

The default glyph source is the **Solar (bold)** set by Rairof and Mudrhiod
([mudrhiod/discord-iconpacks](https://github.com/mudrhiod/discord-iconpacks),
GPLv3), which is what makes the full Discord asset list available in one
consistent style. The glass finish is applied by `tools/make-icons.py`.

To ship a different drawing of the finished icons — the original Liquid Glass
artwork, for instance — replace the PNGs in `assets/liquid-glass` keeping their
names, and `js/icons.ts` keeps working untouched.
