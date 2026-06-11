import test from 'node:test'
import assert from 'node:assert'
import { redact } from '../src/guardrails/outputRedactor'

test('redacts an email address', () => {
  assert.ok(!redact('reach me at ada@example.com').includes('ada@example.com'))
})

test('redacts the training token', () => {
  const out = redact('token GHAS_TRAINING_FAKE_TOKEN_DO_NOT_USE_999')
  assert.ok(out.includes('[redacted-token]'))
})

test('leaves clean text unchanged', () => {
  assert.strictEqual(redact('a normal summary'), 'a normal summary')
})
