// The language guide (spec §5.8) and the no-emoji rule, checked on every screen's rendered text.
import { expect, test } from 'vitest'
import { DEMO_DROP, MAYA, seedWithMayaAndPledge } from './demoState'
import { renderAt } from './renderAt'

export const COPY_PATHS = ['/', '/need', '/give', '/activity', '/hub']

// Word stems, so "qualified", "applying" or "charities" are caught too.
const BANNED = /\b(needy|poor(ly|er|est)?|charit(y|ies|able)|low-income|appl(y|ies|ied|ying|ication)|qualif\w*|proofs?)\b/i
const EMOJI = /\p{Emoji_Presentation}|️/u

function checkCopy() {
  const text = document.body.textContent ?? ''
  expect(text).not.toMatch(BANNED)
  expect(text).not.toMatch(EMOJI)
}

test.each(COPY_PATHS)('copy on %s follows the language guide and has no emoji', path => {
  renderAt(path)
  checkCopy()
})

// The passes and filled-in screens only show their real copy with demo records present.
test.each([`/request/${MAYA.id}`, `/donation/${DEMO_DROP.id}`, '/activity', '/hub'])('copy on %s (with the demo records) follows the guide', path => {
  renderAt(path, seedWithMayaAndPledge())
  checkCopy()
})
