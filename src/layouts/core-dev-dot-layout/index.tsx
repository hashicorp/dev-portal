/**
 * Copyright IBM Corp. 2022, 2026
 * SPDX-License-Identifier: MPL-2.0
 */

import Head from 'next/head'
import { ThemeProvider } from 'next-themes'
import { InstanaHeadTag, InstanaScriptTag } from 'lib/instana'
import { MobileMenuProvider, MobileSubMenuProvider } from 'contexts'
import TabProvider from 'components/tabs/provider'
import { CoreDevDotLayoutProps } from './types'
import s from './core-dev-dot-layout.module.css'

const CoreDevDotLayout = ({ children }: CoreDevDotLayoutProps) => {
	return (
		<MobileMenuProvider>
			<MobileSubMenuProvider>
				<TabProvider>
					<Head>
						<InstanaHeadTag />
					</Head>
					<div className={s.root}>{children}</div>
					<InstanaScriptTag />
				</TabProvider>
			</MobileSubMenuProvider>
		</MobileMenuProvider>
	)
}

export function CoreDevDotLayoutWithTheme(props: CoreDevDotLayoutProps) {
	return (
		<ThemeProvider disableTransitionOnChange>
			<CoreDevDotLayout {...props} />
		</ThemeProvider>
	)
}

export default CoreDevDotLayout
