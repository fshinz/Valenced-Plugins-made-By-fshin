/// <reference types="@valenced/themes-api" />
import { icons } from './icons'

/**
 * Liquid Glass Icons — an icon pack for Valenced.
 *
 * Same shape as the Plumpy and Solar packs: one group, one icon pack, and a map
 * of Discord asset names to PNGs that ship next to the manifest.
 *
 * Discord tints most of these files, so only the shape and the alpha make it to
 * the screen. That is why the finish lives in the alpha channel: a translucent
 * body with a diagonal sheen under an opaque rim, which keeps reading as glass
 * no matter what colour Discord tints it with. `tools/make-icons.py` builds the
 * files and `js/icons.ts`; the map is generated, so entries are added by editing
 * `tools/sources.txt` and re-running the tool, never by hand.
 *
 * Icons apply after a reload, which the Themes screen offers once the pack is
 * picked.
 */

const GROUP = 'liquid-glass'
const PACK = 'liquid-glass'

export default plugin({
	preInit({ themes }) {
		themes.registerGroup(GROUP, {
			name: `Liquid Glass`,
			description: `Discord's icons redrawn with a glass finish: soft body, bright rim.`,
		})

		themes.registerIconPack(GROUP, PACK, {
			name: `Liquid Glass`,
			description: `Discord's icons with a translucent body and a hard light edge.`,
			icons,
		})
	},
})
