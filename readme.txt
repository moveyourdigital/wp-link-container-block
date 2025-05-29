=== Link Container Block ===
Contributors:      lightningspirit
Tags:              block, gutenberg, link, container, wrapper
Requires at least: 5.8
Tested up to:      6.7
Requires PHP:      7.4
Stable tag:        0.1.0
License:           GPL-2.0-or-later
License URI:       https://www.gnu.org/licenses/gpl-2.0.html

A customizable link container block for the WordPress Gutenberg editor that supports nested blocks and custom link attributes.

== Description ==

The Link Container Block plugin adds a flexible and interactive **container block** to the WordPress block editor (Gutenberg). It allows users to wrap inner blocks inside a clickable `<a>` tag with customizable **href** and **onclick** attributes.

### Features:
- **Gutenberg-native**: Easily insert a container that acts as a clickable link.
- **Inner Blocks Support**: Nest any other blocks inside the link container.
- **Customizable Href & OnClick**: Set a URL and JavaScript click behavior directly from the block settings.
- **New Tab Option**: Open links in a new tab with a simple toggle.
- **Responsive & Theme-Compatible**: Works across all devices and integrates seamlessly with any theme.
- **No Code Required**: Adjust attributes via the block settings panel.

This plugin is useful for **clickable sections, call-to-action blocks, interactive containers, and more**.

== Installation ==

To install this plugin:

1. Upload the plugin files to the `/wp-content/plugins/link-container-block` directory, or install the plugin through the WordPress plugins screen directly.
2. Activate the plugin through the **Plugins** screen in WordPress.
3. In the **Gutenberg editor**, search for **Link Container Block**, insert it into your post or page, and start adding content.
4. Customize the block via the settings panel in the editor.

== Frequently Asked Questions ==

= How do I use the Link Container Block? =

Simply insert the **Link Container Block** from the block editor, set the `href` attribute in the block settings, and add content inside the block.

= Can I nest other blocks inside this container? =

Yes! This block supports **InnerBlocks**, so you can place any other blocks inside it.

= Does the block always render as an `<a>`? =

No. If an `href` is set, the block will render as an `<a>`. If no `href` is provided, it will render as a `<div>` to avoid invalid HTML.

= Can I add JavaScript behavior to the click event? =

Yes! The block allows setting an **onClick** attribute where you can enter JavaScript code to execute when the block is clicked.

= Can I open the link in a new tab? =

Yes, there's a toggle in the block settings that allows you to **open the link in a new tab** (`target="_blank"`).

= Does this work with all themes? =

Yes, the block is designed to work with any Gutenberg-compatible theme. However, you may need to adjust styles for perfect integration.

== Screenshots ==

1. **Link Container Block in the editor** - A screenshot of the block editor with a Link Container Block added.
2. **Frontend Example** - A live example showing a clickable section containing inner blocks.

== Changelog ==

= 0.1.1 =
* Generates button when href is not provided

= 0.1.0 =
* Initial release.
* Added support for wrapping inner blocks inside a clickable container.
* Integrated customizable href and onclick attributes.
* Included a toggle for opening links in a new tab.

== Additional Notes ==

### Development & Contribution
This plugin was scaffolded using the [Create Block](https://developer.wordpress.org/block-editor/getting-started/create-block/) tool. Contributions are welcome via GitHub.

### Support
For issues or feature requests, please open an issue on GitHub or reach out via the WordPress support forum.
