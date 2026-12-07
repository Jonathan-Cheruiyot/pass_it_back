// The language guide (spec §5.8) and the no-emoji rule, checked on every screen's rendered text.
import { expect, test } from 'vitest'
import { renderAt } from './renderAt'

export const COPY_PATHS = ['/', '/need', '/give', '/activity', '/hub']

test.each(COPY_PATHS)('copy on %s follows the language guide and has no emoji', path => {
  renderAt(path)
  const text = document.body.textContent ?? ''
  expect(text).not.toMatch(/\b(needy|poor|charity|low-income|apply|qualify|proof)\b/i)
  expect(text).not.toMatch(/\p{Emoji_Presentation}|️/u)
})
