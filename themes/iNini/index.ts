/**
 * iNini
 * Made with the Valenced theme studio. Goes in the plugin template's `themes/` folder next to manifest.json.
 * Light is left out and keeps Discord's colours.
 */

/// <reference types="@valenced/themes-api" />

import type { ThemeColors } from '@valenced/themes-api/types'

// @studio-appearance {"background":{"path":"assets/background.jpg","opacity":0.3,"blur":1,"dimming":0.15}}


const colors: ThemeColors = {
	semantic: {
		dark: {
			BACKGROUND_BRAND: '#c396ec', // colours the selected Messages button in the server sidebar
			BACKGROUND_FEEDBACK_NOTIFICATION: '#ef94b5', // fills direct-mention count pills and the notification...
			BACKGROUND_MOD_NORMAL: '#d2d2d729', // colours the Boost Goal pill background
			BACKGROUND_MOD_STRONG: '#d2d2d729', // fills lower-priority mention count pills and the...
			BADGE_NOTIFICATION_BACKGROUND: '#ef94b5', // colours the notification badge fill
			CHANNEL_ICON: '#9ec7f2', // colours channel icons for read channels and Channels & Roles
			CHAT_INPUT_ACTION_BUTTON_ICON_DEFAULT_TINT: '#9ec7f2', // colours the attachment, gift and microphone icons
			CHAT_INPUT_ICON_DEFAULT_TINT: '#9ec7f2', // colours the emoji-picker toggle in the composer
			CHAT_INPUT_SEND_BUTTON_ACTIVE_BACKGROUND: '#c396ec', // colours the send button when a message draft is present
			CHAT_INPUT_SEND_BUTTON_ICON_ACTIVE_TINT: '#c396ec', // colours the send arrow when a message draft is present
			CONTROL_PRIMARY_BACKGROUND_DEFAULT: '#c396ec', // colours the fill of primary buttons
			CONTROL_SECONDARY_BACKGROUND_DEFAULT: '#d2d2d729', // colours the fill of secondary and tertiary buttons
			ICON_MUTED: '#9ec7f2', // colours the emoji sheet handle
			ICON_STRONG: '#9ec7f2', // colours the channel-type icon beside the title
			ICON_SUBTLE: '#9ec7f2', // colours the back and search icons in this header
			INPUT_BORDER_ACTIVE: '#c396ec', // colours the outline of a focused text input
			INTERACTIVE_BACKGROUND_ACTIVE: '#c396ec', // colours the selected emoji-category highlight
			INTERACTIVE_ICON_DEFAULT: '#9ec7f2', // colours the category glyphs and backspace icon
			INTERACTIVE_TEXT_ACTIVE: '#c396ec', // colours unread channel icons and unread indicators
			INTERACTIVE_TEXT_DEFAULT: '#9ec7f2', // colours the Settings close control and row chevrons, and...
			MESSAGES_ITEM_CHANNEL_TEXT_DEFAULT: '#e6d9f7', // colours conversation names in the Messages list
			MOBILE_TEXT_HEADING_PRIMARY: '#d3bdf0', // colours the Settings title and the channel name in the...
			REDESIGN_BUTTON_TERTIARY_BACKGROUND: '#d2d2d729', // colours tertiary toolbar button backgrounds
			REDESIGN_CHANNEL_NAME_MUTED_TEXT: '#d3bdf0', // colours read channel names and Channels & Roles text
			REDESIGN_CHANNEL_NAME_TEXT: '#c396ec', // colours unread channel names in the server list
			REDESIGN_INPUT_CONTROL_SELECTED: '#ff83b2', // fills selected radio controls and the active portion of...
			SWITCH_BACKGROUND_SELECTED_DEFAULT: '#ff83b2', // colours the track fill of switches that are on
			TEXT_BRAND: '#c396ec', // colours the improved update heading and divider
			TEXT_DEFAULT: '#e6d9f7', // colours the Boost Goal text, count and chevron
			TEXT_FEEDBACK_POSITIVE: '#e8a2ec', // colours the added update heading and divider
			TEXT_LINK: '#9ec7f2', // colours the Learn more link in the Family Centre...
			TEXT_MUTED: '#e6d9f7', // colours trailing Settings details, the chat composer...
			TEXT_STRONG: '#d3bdf0', // colours primary Settings row labels
			TEXT_SUBTLE: '#e6d9f7', // colours Settings section headings, the chat online...
		},
		darker: {
			BACKGROUND_BRAND: '#c396ec', // colours the selected Messages button in the server sidebar
			BACKGROUND_FEEDBACK_NOTIFICATION: '#ef94b5', // fills direct-mention count pills and the notification...
			BACKGROUND_MOD_NORMAL: '#d2d2d729', // colours the Boost Goal pill background
			BACKGROUND_MOD_STRONG: '#d2d2d729', // fills lower-priority mention count pills and the...
			BADGE_NOTIFICATION_BACKGROUND: '#ef94b5', // colours the notification badge fill
			CHANNEL_ICON: '#9ec7f2', // colours channel icons for read channels and Channels & Roles
			CHAT_INPUT_ACTION_BUTTON_ICON_DEFAULT_TINT: '#9ec7f2', // colours the attachment, gift and microphone icons
			CHAT_INPUT_ICON_DEFAULT_TINT: '#9ec7f2', // colours the emoji-picker toggle in the composer
			CHAT_INPUT_SEND_BUTTON_ACTIVE_BACKGROUND: '#c396ec', // colours the send button when a message draft is present
			CHAT_INPUT_SEND_BUTTON_ICON_ACTIVE_TINT: '#c396ec', // colours the send arrow when a message draft is present
			CONTROL_PRIMARY_BACKGROUND_DEFAULT: '#c396ec', // colours the fill of primary buttons
			CONTROL_SECONDARY_BACKGROUND_DEFAULT: '#d2d2d729', // colours the fill of secondary and tertiary buttons
			ICON_MUTED: '#9ec7f2', // colours the emoji sheet handle
			ICON_STRONG: '#9ec7f2', // colours the channel-type icon beside the title
			ICON_SUBTLE: '#9ec7f2', // colours the back and search icons in this header
			INPUT_BORDER_ACTIVE: '#c396ec', // colours the outline of a focused text input
			INTERACTIVE_BACKGROUND_ACTIVE: '#c396ec', // colours the selected emoji-category highlight
			INTERACTIVE_ICON_DEFAULT: '#9ec7f2', // colours the category glyphs and backspace icon
			INTERACTIVE_TEXT_ACTIVE: '#c396ec', // colours unread channel icons and unread indicators
			INTERACTIVE_TEXT_DEFAULT: '#9ec7f2', // colours the Settings close control and row chevrons, and...
			MESSAGES_ITEM_CHANNEL_TEXT_DEFAULT: '#e6d9f7', // colours conversation names in the Messages list
			MOBILE_TEXT_HEADING_PRIMARY: '#d3bdf0', // colours the Settings title and the channel name in the...
			REDESIGN_BUTTON_TERTIARY_BACKGROUND: '#d2d2d729', // colours tertiary toolbar button backgrounds
			REDESIGN_CHANNEL_NAME_MUTED_TEXT: '#d3bdf0', // colours read channel names and Channels & Roles text
			REDESIGN_CHANNEL_NAME_TEXT: '#c396ec', // colours unread channel names in the server list
			REDESIGN_INPUT_CONTROL_SELECTED: '#ff83b2', // fills selected radio controls and the active portion of...
			SWITCH_BACKGROUND_SELECTED_DEFAULT: '#ff83b2', // colours the track fill of switches that are on
			TEXT_BRAND: '#c396ec', // colours the improved update heading and divider
			TEXT_DEFAULT: '#e6d9f7', // colours the Boost Goal text, count and chevron
			TEXT_FEEDBACK_POSITIVE: '#e8a2ec', // colours the added update heading and divider
			TEXT_LINK: '#9ec7f2', // colours the Learn more link in the Family Centre...
			TEXT_MUTED: '#e6d9f7', // colours trailing Settings details, the chat composer...
			TEXT_STRONG: '#d3bdf0', // colours primary Settings row labels
			TEXT_SUBTLE: '#e6d9f7', // colours Settings section headings, the chat online...
		},
		midnight: {
			BACKGROUND_BRAND: '#c396ec', // colours the selected Messages button in the server sidebar
			BACKGROUND_FEEDBACK_NOTIFICATION: '#ef94b5', // fills direct-mention count pills and the notification...
			BACKGROUND_MOD_NORMAL: '#d2d2d729', // colours the Boost Goal pill background
			BACKGROUND_MOD_STRONG: '#d2d2d729', // fills lower-priority mention count pills and the...
			BADGE_NOTIFICATION_BACKGROUND: '#ef94b5', // colours the notification badge fill
			CHANNEL_ICON: '#9ec7f2', // colours channel icons for read channels and Channels & Roles
			CHAT_INPUT_ACTION_BUTTON_ICON_DEFAULT_TINT: '#9ec7f2', // colours the attachment, gift and microphone icons
			CHAT_INPUT_ICON_DEFAULT_TINT: '#9ec7f2', // colours the emoji-picker toggle in the composer
			CHAT_INPUT_SEND_BUTTON_ACTIVE_BACKGROUND: '#c396ec', // colours the send button when a message draft is present
			CHAT_INPUT_SEND_BUTTON_ICON_ACTIVE_TINT: '#c396ec', // colours the send arrow when a message draft is present
			CONTROL_PRIMARY_BACKGROUND_DEFAULT: '#c396ec', // colours the fill of primary buttons
			CONTROL_SECONDARY_BACKGROUND_DEFAULT: '#d2d2d729', // colours the fill of secondary and tertiary buttons
			ICON_MUTED: '#9ec7f2', // colours the emoji sheet handle
			ICON_STRONG: '#9ec7f2', // colours the channel-type icon beside the title
			ICON_SUBTLE: '#9ec7f2', // colours the back and search icons in this header
			INPUT_BORDER_ACTIVE: '#c396ec', // colours the outline of a focused text input
			INTERACTIVE_BACKGROUND_ACTIVE: '#c396ec', // colours the selected emoji-category highlight
			INTERACTIVE_ICON_DEFAULT: '#9ec7f2', // colours the category glyphs and backspace icon
			INTERACTIVE_TEXT_ACTIVE: '#c396ec', // colours unread channel icons and unread indicators
			INTERACTIVE_TEXT_DEFAULT: '#9ec7f2', // colours the Settings close control and row chevrons, and...
			MESSAGES_ITEM_CHANNEL_TEXT_DEFAULT: '#e6d9f7', // colours conversation names in the Messages list
			MOBILE_TEXT_HEADING_PRIMARY: '#d3bdf0', // colours the Settings title and the channel name in the...
			REDESIGN_BUTTON_TERTIARY_BACKGROUND: '#d2d2d729', // colours tertiary toolbar button backgrounds
			REDESIGN_CHANNEL_NAME_MUTED_TEXT: '#d3bdf0', // colours read channel names and Channels & Roles text
			REDESIGN_CHANNEL_NAME_TEXT: '#c396ec', // colours unread channel names in the server list
			REDESIGN_INPUT_CONTROL_SELECTED: '#ff83b2', // fills selected radio controls and the active portion of...
			SWITCH_BACKGROUND_SELECTED_DEFAULT: '#ff83b2', // colours the track fill of switches that are on
			TEXT_BRAND: '#c396ec', // colours the improved update heading and divider
			TEXT_DEFAULT: '#e6d9f7', // colours the Boost Goal text, count and chevron
			TEXT_FEEDBACK_POSITIVE: '#e8a2ec', // colours the added update heading and divider
			TEXT_LINK: '#9ec7f2', // colours the Learn more link in the Family Centre...
			TEXT_MUTED: '#e6d9f7', // colours trailing Settings details, the chat composer...
			TEXT_STRONG: '#d3bdf0', // colours primary Settings row labels
			TEXT_SUBTLE: '#e6d9f7', // colours Settings section headings, the chat online...
		},
	},
	raw: {
		BLUE_NEW_45: '#82aee0',
		NEUTRAL_10: '#c396ec',
		NEUTRAL_12: '#f6adc9',
		PRIMARY_200: '#c396ec',
	},
}

export default plugin({
	// Registering in preInit means a picked theme is ready before Discord draws anything
	preInit({ themes }) {
		themes.registerGroup('my-themes', {
			name: 'My Themes',
		})

		themes.registerTheme('my-themes', 'inini', {
			name: 'iNini',
			description: '',
			getColors: () => colors,
			background: {"path":"assets/background.jpg","opacity":0.3,"blur":1,"dimming":0.15},
		})
	},
})
