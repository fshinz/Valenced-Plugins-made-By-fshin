/// <reference types="@valenced/themes-api" />

/**
 * Apple Small — an emoji pack for Valenced.
 *
 * Discord draws Unicode emoji with its own Twemoji assets. This pack swaps them
 * for Apple's artwork at 64px, which is the size Discord asks for at chat
 * scale, so the glyphs stay sharp without shipping a 160px set nobody sees.
 *
 * How the images are found: `images` points at a folder, and the Themes API
 * looks each emoji up by Discord's own file name, `emoji-<codepoints>.png`, for
 * example `emoji-1f600.png` or `emoji-1f469-200d-2764-fe0f-200d-1f469.png`.
 * Names without `fe0f` are found too, so the files in `assets/emoji` work as
 * they came out of the emoji set. Anything missing falls back to Discord's
 * emoji, so the pack never leaves a hole.
 *
 * Registered in `preInit` so a picked pack is known before Discord renders.
 */

const GROUP = 'apple-small'
const PACK = 'apple-small'

export default plugin({
	preInit({ themes }) {
		themes.registerGroup(GROUP, {
			name: 'Apple Small',
			description: `Apple's emoji at 64px, matching the size Discord draws.`,
		})

		themes.registerEmojiPack(GROUP, PACK, {
			name: 'Apple Small',
			description: `Discord's emoji replaced with Apple's 64px artwork.`,
			images: 'assets/emoji',
		})
	},
})
