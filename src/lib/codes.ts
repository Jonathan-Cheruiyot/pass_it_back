// 31 characters: no 0/O and no 1/I/L, so a code read aloud or typed at a hub desk can't be misread.
export const CODE_ALPHABET = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789'

export function makeCode(taken: ReadonlySet<string>, random: () => number = Math.random): string {
  for (;;) {
    let code = ''
    for (let i = 0; i < 4; i++) code += CODE_ALPHABET[Math.floor(random() * CODE_ALPHABET.length)]
    if (!taken.has(code)) return code
  }
}

export function normalizeCode(raw: string): string {
  return raw.toUpperCase().replace(/[\s-]/g, '')
}

/** 8 hex characters. crypto.randomUUID only exists over HTTPS/localhost and on newer browsers. */
function randomHex8(): string {
  const c = globalThis.crypto
  if (typeof c?.randomUUID === 'function') return c.randomUUID().slice(0, 8)
  if (typeof c?.getRandomValues === 'function') {
    return Array.from(c.getRandomValues(new Uint8Array(4)), b => b.toString(16).padStart(2, '0')).join('')
  }
  return Math.floor(Math.random() * 0x100000000).toString(16).padStart(8, '0')
}

export function makeId(prefix: 'req' | 'don'): string {
  return `${prefix}-${randomHex8()}`
}
