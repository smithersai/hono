// Run from the repository root with node --test scripts/check-url-boundaries.mjs
import assert from 'node:assert/strict'
import test from 'node:test'
import { getQueryParams, splitRoutingPath, tryDecodeURIComponent } from '../src/utils/url.ts'

test('a slash inside a route constraint stays in its parameter segment', () => {
  assert.deepEqual(splitRoutingPath('/files/:path{.+/.+}/meta'), ['files', ':path{.+/.+}', 'meta'])
})

test('repeat keys retain ordered values and separate literal plus from space', () => {
  const url = 'https://example.test/?tag=a+b&tag=a%2Bb&tag='
  assert.deepEqual(getQueryParams(url, 'tag'), ['a b', 'a+b', ''])
  assert.equal(tryDecodeURIComponent('bad%ZZ%20id'), 'bad%ZZ id')
})
