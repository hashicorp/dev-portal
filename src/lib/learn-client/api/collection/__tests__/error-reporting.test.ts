/**
 * Copyright IBM Corp. 2022, 2026
 * SPDX-License-Identifier: MPL-2.0
 */

import { afterEach, describe, expect, it, vi } from 'vitest'
import {
	getCollection,
	getCollections,
	getCollectionsBySection,
} from '../index'
import { fetchAllCollectionsByProduct } from '../fetch-product-collections'

const BAD_REQUEST_MESSAGE = 'Expects a comma-separated list of slugs'

function mockBadRequest() {
	vi.stubGlobal(
		'fetch',
		vi.fn().mockResolvedValue({
			ok: false,
			status: 400,
			statusText: 'Bad Request',
			json: async () => ({ error: BAD_REQUEST_MESSAGE }),
		}),
	)
}

describe('learn-client collection error reporting', () => {
	afterEach(() => {
		vi.unstubAllGlobals()
	})

	it('getCollection throws an Error that includes the API message', async () => {
		mockBadRequest()
		await expect(getCollection('consul/connect-services')).rejects.toThrow(
			`400 Bad Request - ${BAD_REQUEST_MESSAGE}`,
		)
	})

	it('getCollections throws an Error that includes the API message', async () => {
		mockBadRequest()
		await expect(getCollections(['consul/connect-services'])).rejects.toThrow(
			`400 Bad Request - ${BAD_REQUEST_MESSAGE}`,
		)
	})

	it('getCollectionsBySection throws an Error that includes the API message', async () => {
		mockBadRequest()
		await expect(getCollectionsBySection('consul')).rejects.toThrow(
			`400 Bad Request - ${BAD_REQUEST_MESSAGE}`,
		)
	})

	it('fetchAllCollectionsByProduct throws an Error that includes the API message', async () => {
		mockBadRequest()
		await expect(
			fetchAllCollectionsByProduct({ slug: 'consul' } as never),
		).rejects.toThrow(`400 Bad Request - ${BAD_REQUEST_MESSAGE}`)
	})
})
