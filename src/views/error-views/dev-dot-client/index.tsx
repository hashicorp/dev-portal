/**
 * Copyright IBM Corp. 2022, 2026
 * SPDX-License-Identifier: MPL-2.0
 */

import Head from 'next/head'
import { InstanaHeadTag, InstanaScriptTag } from 'lib/instana'
import { useEffect } from 'react'
import {
	ErrorViewContainer,
	ErrorViewH1,
	ErrorViewParagraph,
} from '../components'

/**
 * Fallback error view content for use with dev-dot ErrorBoundary.
 * Intended to handle client-side rendering errors.
 */
export function DevDotClient({ error }: { error: Error }) {
	useEffect(() => {
		if (typeof window.ineum === 'function') {
			window.ineum('reportEvent', 'ErrorBoundary', {
				message: error.message,
				stack: error.stack,
			})
		}
	}, [error])

	return (
		<>
			<Head>
				<InstanaHeadTag />
			</Head>
			<ErrorViewContainer>
				<ErrorViewH1>Something went wrong.</ErrorViewH1>
				<ErrorViewParagraph>
					We&apos;re sorry, but we&apos;ve run into an unexpected issue.
					We&apos;ve logged this as an error, and will look into it. Please
					reload the page, or check back later.
				</ErrorViewParagraph>
			</ErrorViewContainer>
			<InstanaScriptTag />
		</>
	)
}
