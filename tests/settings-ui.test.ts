// Guardrails for the DSH 0.4 native settings form: dictionary parity and the
// injected stylesheet stay free of the legacy collapsible card chrome and
// duplicate native Input borders.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { en, zh } from '../src/client/locales.ts'
import { ensureCardStyle, SETTINGS_STYLE_ID } from '../src/client/settings-style.ts'

test('zh and en locale dictionaries expose the exact same keys', () => {
  assert.deepEqual(Object.keys(zh).sort(), Object.keys(en).sort())
  for (const [key, value] of Object.entries(zh)) {
    assert.ok(value.length > 0, `zh[${key}] must be non-empty`)
  }
  for (const [key, value] of Object.entries(en)) {
    assert.ok(value.length > 0, `en[${key}] must be non-empty`)
  }
})

test('ensureCardStyle is a safe no-op without a DOM', () => {
  assert.doesNotThrow(() => { ensureCardStyle() })
})

test('ensureCardStyle injects flat native form styles once without legacy card chrome', () => {
  const appended: Array<{ id: string; textContent: string }> = []
  const previous = globalThis.document
  const stubDocument = {
    getElementById: (id: string) => appended.find(node => node.id === id) ?? null,
    createElement: () => ({ id: '', textContent: '' }),
    head: {
      appendChild: (node: { id: string; textContent: string }) => {
        appended.push(node)
        return node
      },
    },
  }
  Object.defineProperty(globalThis, 'document', { value: stubDocument, configurable: true })
  try {
    ensureCardStyle()
    ensureCardStyle()
    assert.equal(appended.length, 1)
    assert.equal(appended[0]?.id, SETTINGS_STYLE_ID)
    const css = appended[0]?.textContent ?? ''
    // Legacy collapsible card chrome and custom badge classes must stay removed.
    assert.doesNotMatch(css, /\.dsn-card\b/)
    assert.doesNotMatch(css, /\.dsn-header\b/)
    assert.doesNotMatch(css, /\.dsn-badge\b/)
    // Native Input owns its own border and radius; .dsn-input must not restyle them.
    const inputRule = css.match(/\.dsn-input\s*\{[^}]*\}/)?.[0] ?? ''
    assert.ok(inputRule.length > 0, '.dsn-input layout rule should exist')
    assert.doesNotMatch(inputRule, /\bborder\s*:/)
    assert.doesNotMatch(inputRule, /\bborder-radius\s*:/)
    // Textarea supports progressive auto-sizing with native DSH tokens.
    assert.match(css, /field-sizing:\s*content/)
    assert.match(css, /--dsw-alias-border-l4/)
  } finally {
    if (previous === undefined) delete (globalThis as { document?: unknown }).document
    else Object.defineProperty(globalThis, 'document', { value: previous, configurable: true })
  }
})
