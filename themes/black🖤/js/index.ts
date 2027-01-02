/// <reference types="@valenced/themes-api" />

// Registered in preInit so a picked theme is applied before Discord renders.
export default plugin({
    preInit({ themes }) {
        themes.registerGroup('black-theme', {
            name: 'themes made by shin',
            description: 'minimal black theme',
        });

        const semantic = {
            BACKGROUND_BRAND: '#BDBDBD',

            CONTROL_CONNECTED_BACKGROUND_DEFAULT: '#AFAFAF',
            CONTROL_CRITICAL_PRIMARY_BACKGROUND_DEFAULT: '#DA373C',
            CONTROL_CRITICAL_PRIMARY_TEXT_DEFAULT: '#FFFFFF',
            CONTROL_CRITICAL_SECONDARY_BACKGROUND_DEFAULT: '#202020',
            CONTROL_EXPRESSIVE_BACKGROUND_DEFAULT: '#BDBDBD',

            CONTROL_ICON_ONLY_ICON_DEFAULT: '#D0D0D0',
            CONTROL_OVERLAY_SECONDARY_BACKGROUND_DEFAULT: '#00000000',

            CONTROL_PRIMARY_BACKGROUND_DEFAULT: '#BDBDBD',
            CONTROL_PRIMARY_TEXT_DEFAULT: '#080808',

            CONTROL_SECONDARY_BACKGROUND_ACTIVE: '#00000000',
            CONTROL_SECONDARY_BACKGROUND_DEFAULT: '#00000000',
            CONTROL_SECONDARY_BORDER_DEFAULT: '#000000',
            CONTROL_SECONDARY_TEXT_DEFAULT: '#E0E0E0',

            EMBED_BACKGROUND: '#000000',

            ICON_FEEDBACK_CRITICAL: '#F04747',
            ICON_SUBTLE: '#909090',
            INPUT_ICON_DEFAULT: '#A0A0A0',
            INTERACTIVE_ICON_DEFAULT: '#BDBDBD',

            MOBILE_ACTIONSHEET_BACKGROUND: '#000000',
            MOBILE_EMBED_BACKGROUND_DEFAULT: '#000000',
            MOBILE_FLOATING_ACCESSORY_BACKGROUND: '#000000',
            MOBILE_FLOATINGBAR_BACKGROUND: '#000000',
            MOBILE_FLOATINGBAR_BACKGROUND_NAMEPLATE: '#000000',

            REACTION_BACKGROUND_DEFAULT: '#000000',
            REACTION_BACKGROUND_REACTED_DEFAULT: '#242424',
            REACTION_BORDER_DEFAULT: '#000000',
            REACTION_BORDER_REACTED_DEFAULT: '#BDBDBD',
            REACTION_TEXT_DEFAULT: '#D0D0D0',

            TEXT_LINK: '#D4D4D4',

            STATUS_DANGER: '#DA373C',
            STATUS_DANGER_TEXT: '#FFFFFF',

            POLLS_VOTED_FILL: '#BDBDBD',

            REDESIGN_BUTTON_TERTIARY_BACKGROUND: '#000000',

            CHANNEL_BACKGROUND_DEFAULT: '#000000',
            STANDALONE_CHANNEL_CONTENT_BACKGROUND: '#000000',

            MOBILE_GUILDBAR_ICON_BACKGROUND_DEFAULT: '#000000',
            MOBILE_GUILDBAR_ICON_DEFAULT: '#C0C0C0',

            GUILD_FOLDER_BACKGROUND: '#000000',

            REDESIGN_CHANNEL_NAME_TEXT: '#EAEAEA',
            REDESIGN_CHANNEL_NAME_MUTED_TEXT: '#777777',
            CHANNEL_ICON: '#888888',

            MOBILE_CHANNEL_ITEM_BACKGROUND_SELECTED: '#000000',

            // Chat input / composer (unsent message holder) across Discord versions.
            MOBILE_CHATINPUT_BACKGROUND_DEFAULT: '#000000',
            MOBILE_CHATINPUT_BACKGROUND_ACTIVE: '#000000',
            MOBILE_CHATINPUT_BORDER_DEFAULT: '#000000',
            MOBILE_CHATINPUT_BORDER_ACTIVE: '#000000',
            CHAT_INPUT_BACKGROUND: '#000000',
            CHAT_INPUT_CONTAINER_BACKGROUND: '#000000',
            CHANNELTEXTAREA_BACKGROUND: '#000000',
            REDESIGN_CHAT_INPUT_BACKGROUND: '#000000',
            INPUT_BACKGROUND_DEFAULT: '#000000',
            INPUT_BORDER_DEFAULT: '#000000',
            INPUT_BORDER_ACTIVE: '#000000',
            INPUT_PLACEHOLDER_TEXT_DEFAULT: '#777777',
            CHAT_BACKGROUND_DEFAULT: '#000000',
            CHAT_BORDER: '#000000',
            SHARE_CHAT_INPUT_BACKGROUND: '#000000',

            CHAT_INPUT_ICON_DEFAULT_TINT: '#A0A0A0',
            CHAT_INPUT_ACTION_ICON_ACTIVE_TINT: '#FFFFFF',
            CHAT_INPUT_ACTION_BUTTON_BACKGROUND: '#000000',
            CHAT_INPUT_ACTION_BUTTON_ICON_DEFAULT_TINT: '#A0A0A0',
            CHAT_INPUT_SEND_BUTTON_ACTIVE_BACKGROUND: '#BDBDBD',
            CHAT_INPUT_SEND_BUTTON_ICON_ACTIVE_TINT: '#080808',
            MOBILE_KEYBOARD_PANEL_BACKGROUND: '#000000',
            MOBILE_KEYBOARD_GAP_BACKGROUND: '#000000',
            MOBILE_COMMAND_CATEGORIES_BACKGROUND: '#000000',
            MOBILE_EMOJI_BUTTON_BACKGROUND: '#00000000',
            MOBILE_EXPRESSION_PICKER_BACKGROUND_DEFAULT: '#000000',
            MOBILE_ACTIONSHEET_GRADIENT_BACKGROUND_DEFAULT: '#000000',
            MOBILE_ALERT_BACKGROUND_DEFAULT: '#000000',
            MOBILE_COACHMARK_BACKGROUND_DEFAULT: '#000000',
            MOBILE_FLOATINGBAR_BACKGROUND_HIGHER: '#000000',
            MOBILE_THREAD_EMBED_BACKGROUND: '#000000',
            MODAL_BACKGROUND: '#000000',
            MODAL_FOOTER_BACKGROUND: '#000000',
            CHAT_BANNER_BG: '#000000',
            ANDROID_NAVIGATION_BAR_BACKGROUND: '#000000',
            BACKGROUND_MOD_MUTED: '#00000000',
            BACKGROUND_MOD_NORMAL: '#00000000',
            BACKGROUND_MOD_STRONG: '#00000000',
            BACKGROUND_MOD_SUBTLE: '#00000000',
            CARD_MUTED_BG: '#00000000',
            CARD_SECONDARY_BACKGROUND_DEFAULT: '#00000000',
            CARD_SECONDARY_BG: '#000000',
            EMBED_BACKGROUND_ALTERNATE: '#00000000',

            BACKGROUND_BASE_LOW: '#000000',
            BACKGROUND_BASE_LOWER: '#000000',
            BACKGROUND_BASE_LOWEST: '#000000',

            BACKGROUND_SURFACE_HIGH: '#000000',
            BACKGROUND_SURFACE_HIGHEST: '#000000',

            CARD_BACKGROUND_DEFAULT: '#000000',

            TABLEROW_BACKGROUND_DEFAULT: '#00000000',
            TABLEROW_BACKGROUND_PRESSED: '#00000000',

            TEXT_DEFAULT: '#EAEAEA',
            TEXT_MUTED: '#777777',
            TEXT_BRAND: '#FFFFFF',
            TEXT_STRONG: '#EAEAEA',
            TEXT_SUBTLE: '#A0A0A0',
            INPUT_TEXT_DEFAULT: '#EAEAEA',
            TEXT_CODE: '#EAEAEA',
            TEXT_OVERLAY_LIGHT: '#FFFFFF',
            INTERACTIVE_TEXT_ACTIVE: '#FFFFFF',
            MOBILE_HEADER_ICON_DEFAULT: '#EAEAEA',
            MOBILE_TEXT_HEADING_PRIMARY: '#EAEAEA',
            USER_PROFILE_ABOUT_ME_HEADING_TEXT: '#EAEAEA',
            TABLEROW_ICON_COLOR_DEFAULT: '#BDBDBD',
            BADGE_NOTIFICATION_TEXT: '#080808',
            BADGE_PRIMARY_TEXT: '#080808',
            BADGE_SECONDARY_TEXT: '#EAEAEA',
            CHECKBOX_ICON_ACTIVE: '#080808',
            SWITCH_THUMB_BACKGROUND_DEFAULT: '#EAEAEA',
            ICON_MUTED: '#777777',
            CUSTOM_STATUS_BUBBLE_BG: '#000000',
        };

        const raw = {
            BLUE_NEW_27: '#D4D4D4',
            BLUE_NEW_37: '#D4D4D4',
            BLURPLE_14: '#D4D4D4',
            BLURPLE_36: '#D4D4D4',
            BLURPLE_50: '#A0A0A0',
            BLURPLE_65: '#777777',

            BRAND_345: '#888888',
            BRAND_500: '#BDBDBD',
            FOCUS_PRIMARY: '#A0A0A0',
            PRIMARY_600: '#000000',
            PRIMARY_630: '#000000',
            PRIMARY_645: '#000000',
            PRIMARY_660: '#000000',
            PRIMARY_700: '#000000',
            PRIMARY_730: '#000000',
            PRIMARY_760: '#000000',
            PRIMARY_800: '#000000',
            PRIMARY_830: '#000000',
            PRIMARY_860: '#000000',
            PLUM_11: '#000000',
            PLUM_12: '#000000',
            PLUM_13: '#000000',
            PLUM_14: '#000000',
            PLUM_15: '#000000',
            PLUM_16: '#000000',
            PLUM_17: '#000000',
            PLUM_18: '#000000',
            PLUM_19: '#000000',
            PLUM_20: '#000000',
            PLUM_21: '#000000',
            PLUM_22: '#000000',
            PLUM_23: '#000000',
            PLUM_24: '#000000',
            PLUM_25: '#000000',
            PLUM_26: '#000000',

            GREEN_0: '#19734D',
            GREEN_260: '#95CCB0',
            GREEN_300: '#8CC6A8',
            GREEN_345: '#82BFA0',
            GREEN_360: '#79B998',
            GREEN_400: '#70B390',
            GREEN_430: '#5BAD87',
            GREEN_460: '#46A67E',
            GREEN_500: '#40A078',
            GREEN_530: '#399971',
            GREEN_560: '#33936B',
            GREEN_600: '#2D8C65',
            GREEN_630: '#28865F',
            GREEN_660: '#228059',
            GREEN_NEW_22: '#79B998',
            GREEN_NEW_31: '#79B998',

            RED_400: '#F04747',
            RED_NEW_45: '#DA373C',
            RED_NEW_50: '#F04747',

            NEUTRAL_1: '#FFFFFF',
            NEUTRAL_2: '#F5F5F5',
            NEUTRAL_5: '#EAEAEA',
            NEUTRAL_10: '#EAEAEA',
            NEUTRAL_16: '#BDBDBD',
            NEUTRAL_23: '#A0A0A0',
            NEUTRAL_25: '#777777',
            NEUTRAL_29: '#A0A0A0',
            NEUTRAL_31: '#777777',
            NEUTRAL_36: '#777777',
            // Dark end of Discord's raw NEUTRAL_* scale. On Onyx/midnight the
            // composer's raw backing is NEUTRAL_87 (#19191c); newer builds draw
            // surfaces straight from these raws, so every dark step is black.
            NEUTRAL_63: '#000000',
            NEUTRAL_64: '#000000',
            NEUTRAL_65: '#000000',
            NEUTRAL_66: '#000000',
            NEUTRAL_67: '#000000',
            NEUTRAL_68: '#000000',
            NEUTRAL_69: '#000000',
            NEUTRAL_70: '#000000',
            NEUTRAL_71: '#000000',
            NEUTRAL_72: '#000000',
            NEUTRAL_73: '#000000',
            NEUTRAL_74: '#000000',
            NEUTRAL_75: '#000000',
            NEUTRAL_76: '#000000',
            NEUTRAL_77: '#000000',
            NEUTRAL_78: '#000000',
            NEUTRAL_79: '#000000',
            NEUTRAL_80: '#000000',
            NEUTRAL_81: '#000000',
            NEUTRAL_82: '#000000',
            NEUTRAL_83: '#000000',
            NEUTRAL_84: '#000000',
            NEUTRAL_85: '#000000',
            NEUTRAL_86: '#000000',
            NEUTRAL_87: '#000000',
            NEUTRAL_88: '#000000',
            NEUTRAL_89: '#000000',
            NEUTRAL_90: '#000000',
            NEUTRAL_91: '#000000',
            NEUTRAL_92: '#000000',
            NEUTRAL_93: '#000000',
            NEUTRAL_94: '#000000',
            NEUTRAL_95: '#000000',
            NEUTRAL_96: '#000000',
            NEUTRAL_97: '#000000',
            NEUTRAL_98: '#000000',
            NEUTRAL_99: '#000000',
            NEUTRAL_100: '#000000',

            // Discord draws composer/surface overlays from OPACITY_* raws; keep
            // them black-with-alpha so no white veil sits over the pure black.
            OPACITY_1: '#00000005',
            OPACITY_4: '#0000000A',
            OPACITY_8: '#00000014',
            OPACITY_12: '#0000001F',
            OPACITY_16: '#00000029',
            OPACITY_20: '#00000033',
            OPACITY_24: '#0000003D',
            OPACITY_28: '#00000047',
            OPACITY_32: '#00000052',
            OPACITY_36: '#0000005C',
            OPACITY_40: '#00000066',
            OPACITY_44: '#00000070',
            OPACITY_48: '#0000007A',
            OPACITY_52: '#00000085',
            OPACITY_56: '#0000008F',
            OPACITY_60: '#00000099',
            OPACITY_64: '#000000A3',
            OPACITY_68: '#000000AD',
            OPACITY_72: '#000000B8',
            OPACITY_76: '#000000C2',
            OPACITY_80: '#000000CC',
            OPACITY_84: '#000000D6',
            OPACITY_88: '#000000E0',
            OPACITY_92: '#000000EB',
            OPACITY_96: '#000000F5',

            OPACITY_BLACK_1: '#00000005',
            OPACITY_BLACK_4: '#0000000A',
            OPACITY_BLACK_8: '#00000014',
            OPACITY_BLACK_12: '#0000001F',
            OPACITY_BLACK_16: '#00000029',
            OPACITY_BLACK_20: '#00000033',
            OPACITY_BLACK_24: '#0000003D',
            OPACITY_BLACK_28: '#00000047',
            OPACITY_BLACK_32: '#00000052',
            OPACITY_BLACK_36: '#0000005C',
            OPACITY_BLACK_40: '#00000066',
            OPACITY_BLACK_44: '#00000070',
            OPACITY_BLACK_48: '#0000007A',
            OPACITY_BLACK_52: '#00000085',
            OPACITY_BLACK_56: '#0000008F',
            OPACITY_BLACK_60: '#00000099',
            OPACITY_BLACK_64: '#000000A3',
            OPACITY_BLACK_68: '#000000AD',
            OPACITY_BLACK_72: '#000000B8',
            OPACITY_BLACK_76: '#000000C2',
            OPACITY_BLACK_80: '#000000CC',
            OPACITY_BLACK_84: '#000000D6',
            OPACITY_BLACK_88: '#000000E0',
            OPACITY_BLACK_92: '#000000EB',
            OPACITY_BLACK_96: '#000000F5',

            WHITE: '#FFFFFF',
            WHITE_500: '#FFFFFF',
        };

        // Adapt to the exact raw palette of the installed Discord build (e.g. 359.24):
        // every dark NEUTRAL_/PRIMARY_/PLUM_ raw becomes black, keeping its alpha.
        // Light steps stay light for text, which is pinned by semantic overrides.
        const resolveRaw = (discord) => {
            const resolved = { ...raw };
            for (const [name, value] of Object.entries(discord?.raw ?? {})) {
                const match = /^(NEUTRAL|PRIMARY|PLUM)_(\d+)$/.exec(name);
                if (!match || !/^#[0-9a-f]{6}([0-9a-f]{2})?$/i.test(value)) continue;
                const step = Number(match[2]);
                const isDark =
                    (match[1] === 'NEUTRAL' && step >= 60) ||
                    (match[1] === 'PRIMARY' && step >= 600) ||
                    (match[1] === 'PLUM' && step >= 11);
                if (isDark) resolved[name] = '#000000' + value.slice(7);
            }
            return resolved;
        };

        themes.registerTheme('shin\'s themes', 'black', {
            name: 'black',
            getColors: discord => ({
                semantic: {
                    darker: { ...semantic },
                    dark: { ...semantic },
                    midnight: { ...semantic },
                    light: { ...semantic },
                },
                raw: resolveRaw(discord),
            }),
        });
    },
});