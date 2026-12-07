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

export function makeId(prefix: 'req' | 'don'): string {
  return `${prefix}-${crypto.randomUUID().slice(0, 8)}`
}
