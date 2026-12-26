/// <reference types="@valenced/themes-api" />
import { icons } from './icons'

/**
 * Liquid Glass Icons — an icon pack for Valenced.
 *
 * Same shape as the Plumpy and Solar packs: one group, one icon pack, and a map
 * of Discord asset names to PNGs that ship next to the manifest, in Discord's
 * own asset tree.
 *
 * The artwork is doraa's Liquid Glass set. `tools/make-pack.py` copies it in and
 * writes `js/icons.ts`, so coverage is changed in `tools/names.txt`, never by
 * hand in the map. Icons apply after a reload, which the Themes screen offers
 * once the pack is picked.
 */

const GROUP = 'liquid-glass'
const PACK = 'liquid-glass'

export default plugin({
	preInit({ themes }) {
		themes.registerGroup(GROUP, {
			name: `Liquid Glass`,
			description: `doraa's glassy, rounded icons for Discord.`,
		})

		themes.registerIconPack(GROUP, PACK, {
			name: `Liquid Glass`,
			description: `Discord's icons redrawn as glassy, rounded glyphs.`,
			icons,
		})
	},
})
