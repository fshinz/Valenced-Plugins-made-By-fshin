# Liquid Glass Icons

An icon pack for Valenced: doraa's glassy, rounded Liquid Glass set for
Discord's icons.

- **ID:** `shin.liquid-glass-icons`
- **Kind:** icon pack (`themes.registerIconPack`)
- **Needs:** `valenced.api >=1 <2`, `discord *`, `valenced.api.themes *`
- **Coverage:** 1,143 Discord asset names

## Layout

```
themes/liquid-glass/
├── manifest.json
├── js/index.ts            registers the group and the pack
├── js/icons.ts            generated: asset name -> packaged PNG
├── tsconfig.json
├── assets/liquid-glass/   1,143 PNGs, in Discord's own asset tree
└── tools/
    ├── make-pack.py       rebuilds the assets and js/icons.ts from the pack
    └── names.txt          asset name -> file path, one per line
```

`assets/` is packaged into the ZIP as-is; `tools/` is not.

## How it is built

The artwork is [doraa's Liquid Glass pack](https://github.com/dora727/doraa-pyoncordstuff).
It ships Discord's asset tree as a folder of PNGs, with no manifest of names,
so this plugin's job is naming:

```sh
git clone --depth 1 https://github.com/dora727/doraa-pyoncordstuff.git
PACK_ROOT=/path/to/doraa-pyoncordstuff/Packs/LiquidGlass \
    python3 themes/liquid-glass/tools/make-pack.py
```

That copies every PNG in `tools/names.txt` into `assets/liquid-glass`, keeping
Discord's paths, and rewrites `js/icons.ts`. Names are Discord's own asset names
wherever the Plumpy and Solar maps cover the same file — those two packs already
worked the mapping out — and the file name otherwise. `images/`, `modules/` and
`_/external/` art is left out of the name map when two files would answer to the
same name, so an entry never points at the wrong drawing.

Adding coverage or fixing a name is a one-line edit in `tools/names.txt` and a
rerun. `js/icons.ts` is generated: do not edit it by hand.

## Notes

Discord tints most icon files, so only the shape reaches the screen; the pack
keeps its own drawing and Discord decides the colour. Picking the pack needs a
reload before icons change, which the Themes screen offers.

## Licences

Icon artwork by doraa, from
[dora727/doraa-pyoncordstuff](https://github.com/dora727/doraa-pyoncordstuff).
This plugin package is GPLv3, like the rest of this repository.
