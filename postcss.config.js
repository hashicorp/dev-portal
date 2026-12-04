/**
 * Copyright IBM Corp. 2022, 2026
 * SPDX-License-Identifier: MPL-2.0
 */

module.exports = {
	plugins: {
		'postcss-flexbugs-fixes': {},
		'postcss-preset-env': {
			stage: 3,
			browsers: ['defaults'],
			autoprefixer: { flexbox: 'no-2009' },
			features: {
				'nesting-rules': true,
				'custom-media-queries': {
					importFrom: [
						require.resolve('./src/styles/custom-media.css'),
						require.resolve(
							'./src/styles/mktg-global-styles/custom-media.css'
						),
					],
				},
				'custom-properties': false,
			},
		},
		'postcss-normalize': { browsers: 'defaults' },
	},
}
