/// <reference types="@valenced/themes-api" />

/**
 * Apple Small — an emoji pack for Valenced.
 *
 * Discord draws Unicode emoji with its own font. An emoji pack can hand it a
 * different one: point `font` at a font file and Discord draws every emoji the
 * font covers with it, keeping its own artwork for anything left over. This pack
 * ships Apple's colour emoji as one file, which is why there are no images here
 * — a font covers the whole set in 23 MB and needs no per-emoji file names.
 *
 * `FONT` is the only line to touch. The pack ships Apple's colour emoji font as
 * bundled by the Valenced Apple Emojis pack; `tools/fetch-font.sh` swaps in
 * PoomSmart's `AppleColorEmoji-LQ.ttc` (release 17.0.0), the smaller "LQ"
 * build the original Liquid Glass repository uses, and rewrites this line.
 *
 * Registered in `preInit` so a picked pack is known before Discord renders.
 */

const GROUP = 'apple-small'
const PACK = 'apple-small'
const FONT = 'assets/fonts/AppleEmojis.ttf'

export default plugin({
	preInit({ themes }) {
		themes.registerGroup(GROUP, {
			name: 'Apple Small',
			description: `Apple's colour emoji, drawn by an emoji font.`,
		})

		themes.registerEmojiPack(GROUP, PACK, {
			name: 'Apple Small',
			description: `Discord's emoji replaced with Apple's colour emoji font.`,
			font: FONT,
		})
	},
})
