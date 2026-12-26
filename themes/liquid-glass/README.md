# Liquid Glass Icons

An icon pack for Valenced: doraa's glassy, rounded Liquid Glass set for
Discord's icons, with the gaps filled so the pack covers the whole asset list.

- **ID:** `shin.liquid-glass-icons`
- **Kind:** icon pack (`themes.registerIconPack`)
- **Needs:** `valenced.api >=1 <2`, `discord *`, `valenced.api.themes *`
- **Coverage:** 1,530 asset names — 1,143 from the Liquid Glass pack, 387 filled
  in its style from other icon packs

## Layout

```
themes/liquid-glass/
├── manifest.json
├── js/index.ts            registers the group and the pack
├── js/icons.ts            generated: asset name -> packaged PNG
├── tsconfig.json
├── assets/liquid-glass/   1,530 PNGs, in Discord's own asset tree
└── tools/
    ├── make-pack.py       rebuilds the assets and js/icons.ts
    ├── names.txt          asset name -> path -> source pack, one per line
    └── fetch-packs.sh     clones the source packs into .packs/
```

`assets/` is packaged into the ZIP as-is; `tools/` and `.packs/` are not.

## Where the icons come from

`names.txt` answers two questions per line: which file draws an asset, and which
pack it came from.

- **`glass`** — the artwork is [doraa's Liquid Glass pack](https://github.com/dora727/doraa-pyoncordstuff).
  1,143 names, copied untouched.
- **Other sources** — `deco`, `puffy`, `scifi`, `material-two-tone`,
  `iconsax-bulk`, `plumpy`, `iconsax`, `solar-duotone`, `solar-broken`,
  `solar`, all reachable from `fetch-packs.sh`. They fill the 387 names doraa's
  pack does not draw, and `make-pack.py` renders those files in the Liquid Glass
  finish: white glyph, alpha scaled to doraa's range, a slight sheen from the
  top. Discord tints icons, so shape and alpha are all that reach the screen,
  and a filled gap sits next to doraa's own icons without looking pasted in.

Two groups of names went into that second set:

1. the names the Plumpy and Solar maps cover that the Liquid Glass pack is
   missing — the release-train icons (`BoostGem`, `CircleWarning`, `ChatDots`,
   `Audio`, …)
2. icon names those other packs ship that no pack in this repository shipped
   yet, such as the emoji face icons (`EmojiSkullIcon`, `EmojiMeltingFaceIcon`),
   the brand marks (`SpotifyNeutralIcon`, `XboxNeutralIcon`) and newer
   interface icons (`MarkUnreadIcon`, `SettingsCircleIcon-primary`,
   `TriangleExclamationPointIcon`)

Nothing falls back to Discord's own icon for a name in `names.txt`.

## Rebuilding

```sh
themes/liquid-glass/tools/fetch-packs.sh
python3 themes/liquid-glass/tools/make-pack.py
```

`make-pack.py` reads `.packs/` (or `PACKS_ROOT`), copies or renders every entry,
and rewrites `js/icons.ts`. Adding coverage or fixing a name is a line in
`names.txt` and a rerun — `js/icons.ts` is generated, never edited by hand.

## Notes

Picking the pack needs a reload before icons change, which the Themes screen
offers.

## Licences

Liquid Glass artwork by doraa, from
[dora727/doraa-pyoncordstuff](https://github.com/dora727/doraa-pyoncordstuff).
Filled icons are rendered from
[Rairof/discord-iconpacks](https://github.com/Rairof/discord-iconpacks) and
[Mudrhiod's icon packs](https://github.com/mudrhiod/discord-iconpacks), both
GPLv3, and doraa's other styles. This plugin package is GPLv3, like the rest of
this repository.
