/**
 * Copyright IBM Corp. 2022, 2026
 * SPDX-License-Identifier: MPL-2.0
 */

import { describe, expect, it } from 'vitest'
import { toError } from '../index'

function mockResponse(body: unknown, status = 400, statusText = 'Bad Request') {
	return {
		status,
		statusText,
		json: async () => {
			if (body === undefined) {
				throw new Error('not json')
			}
			return body
		},
	}
}

describe('toError', () => {
	it('includes the status and status text', async () => {
		const error = await toError(mockResponse(undefined))
		expect(error.message).toBe('400 Bad Request')
	})

	it('includes a top-level `error` message when present', async () => {
		const error = await toError(mockResponse({ error: 'Something broke' }))
		expect(error.message).toBe('400 Bad Request - Something broke')
	})

	it('includes validation messages from the learn-api `errors` array', async () => {
		const error = await toError(
			mockResponse({
				meta: { status_code: 400, status_text: 'Bad Request' },
				errors: [
					{
						value: 'consul/some-tutorial',
						msg: 'Expects a comma-separated list of slugs',
						param: 'slugs',
						location: 'query',
					},
				],
			}),
		)
		expect(error.message).toBe(
			'400 Bad Request - slugs: Expects a comma-separated list of slugs (received "consul/some-tutorial")',
		)
	})

	it('joins multiple validation messages', async () => {
		const error = await toError(
			mockResponse({
				errors: [
					{ msg: 'First problem', param: 'a', value: '1' },
					{ msg: 'Second problem', param: 'b', value: '2' },
				],
			}),
		)
		expect(error.message).toBe(
			'400 Bad Request - a: First problem (received "1"); b: Second problem (received "2")',
		)
	})
})
