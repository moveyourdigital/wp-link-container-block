/**
 * Retrieves the translation of text.
 *
 * @see https://developer.wordpress.org/block-editor/reference-guides/packages/packages-i18n/
 */
import { __ } from '@wordpress/i18n';

/**
 * React hook that is used to mark the block wrapper element.
 * It provides all the necessary props like the class name.
 *
 * @see https://developer.wordpress.org/block-editor/reference-guides/packages/packages-block-editor/#useblockprops
 */
import {
	useBlockProps,
	RichText,
	InnerBlocks,
	InspectorControls,
	MediaUpload,
} from '@wordpress/block-editor';
import { PanelBody, SelectControl, Button } from '@wordpress/components';

/**
 * The edit function describes the structure of your block in the context of the
 * editor. This represents what the editor will render when the block is used.
 *
 * @see https://developer.wordpress.org/block-editor/reference-guides/block-api/block-edit-save/#edit
 *
 * @return {Element} Element to render.
 */
export default function Edit( { attributes, setAttributes } ) {
	const blockProps = useBlockProps( {
		className: 'custom-link-container',
	} );

	return (
		<>
			<InspectorControls>
				<PanelBody
					title={ __( 'Link Settings', 'link-container-block' ) }
					initialOpen={ true }
				>
					<TextControl
						label={ __( 'Href Link', 'link-container-block' ) }
						value={ attributes.href }
						onChange={ ( href ) => setAttributes( { href } ) }
						placeholder="https://example.com"
					/>
					<ToggleControl
						label={ __(
							'Open in New Tab',
							'link-container-block'
						) }
						checked={ attributes.newTab }
						onChange={ ( newTab ) => setAttributes( { newTab } ) }
					/>
					<TextControl
						label={ __(
							'Custom OnClick JavaScript',
							'link-container-block'
						) }
						value={ attributes.onClick }
						onChange={ ( onClick ) => setAttributes( { onClick } ) }
						placeholder="alert('clicked');"
						help={ __(
							'Enter JavaScript code to execute when clicked.',
							'link-container-block'
						) }
					/>
				</PanelBody>
			</InspectorControls>
			<div { ...blockProps }>
				<InnerBlocks />
			</div>
		</>
	);
}
