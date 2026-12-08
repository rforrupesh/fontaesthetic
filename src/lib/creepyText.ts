// Creepy Text styles. Each style turns A-Z / a-z into a dark Unicode alphabet (fraktur, glitchy
// combining marks, negative bubbles ...) and often wraps it in horror symbols such as ☠ ⛧ 🕸 🩸.
// Digits, spaces, punctuation and non-Latin letters are kept as they are.
// Marks are placed by a deterministic pseudo-random generator, so the text never flickers while
// you type. Names stay in English on purpose (they are style names).

export interface CreepyStyle {
  slug: string;
  name: string;
  convert: (text: string) => string;
}

const UPPER = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const LOWER = 'abcdefghijklmnopqrstuvwxyz';

type Mapper = (text: string) => string;

// Alphabet from a start code point; `holes` fills letters that live in the Letterlike Symbols block.
const fromOffset = (upperStart: number, lowerStart: number, holes: Record<string, string> = {}): Mapper => {
  const m = new Map<string, string>();
  for (let i = 0; i < 26; i++) {
    m.set(UPPER[i], holes[UPPER[i]] ?? String.fromCodePoint(upperStart + i));
    m.set(LOWER[i], holes[LOWER[i]] ?? String.fromCodePoint(lowerStart + i));
  }
  return (t) => Array.from(t).map((c) => m.get(c) ?? c).join('');
};

const plain: Mapper = (t) => t;
const fraktur = fromOffset(0x1d504, 0x1d51e, { C: 'ℭ', H: 'ℌ', I: 'ℑ', R: 'ℜ', Z: 'ℨ' });
const boldFraktur = fromOffset(0x1d56c, 0x1d586);
const boldScript = fromOffset(0x1d4d0, 0x1d4ea);
const monospace = fromOffset(0x1d670, 0x1d68a);
const doubleStruck = fromOffset(0x1d538, 0x1d552, { C: 'ℂ', H: 'ℍ', N: 'ℕ', P: 'ℙ', Q: 'ℚ', R: 'ℝ', Z: 'ℤ' });
const negativeBubbles = (t: string): string =>
  Array.from(t).map((c) => {
    const i = UPPER.indexOf(c.toUpperCase());
    return i >= 0 && /[a-z]/i.test(c) ? String.fromCodePoint(0x1f150 + i) : c;
  }).join('');
const negativeSquares = (t: string): string =>
  Array.from(t).map((c) => {
    const i = UPPER.indexOf(c.toUpperCase());
    return i >= 0 && /[a-z]/i.test(c) ? String.fromCodePoint(0x1f170 + i) : c;
  }).join('');
const smallCaps = (() => {
  const s = Array.from('ᴀʙᴄᴅᴇꜰɢʜɪᴊᴋʟᴍɴᴏᴘǫʀsᴛᴜᴠᴡxʏᴢ');
  return (t: string): string => Array.from(t).map((c) => {
    const i = UPPER.indexOf(c.toUpperCase());
    return i >= 0 && /[a-z]/i.test(c) ? s[i] : c;
  }).join('');
})();

// Zalgo: combining marks above, through and below each letter.
const span = (from: number, to: number): string[] =>
  Array.from({ length: to - from + 1 }, (_, i) => String.fromCharCode(from + i));
const ABOVE = [...span(0x300, 0x314), ...span(0x33d, 0x344), ...span(0x350, 0x352), ...span(0x363, 0x36f)];
const THROUGH = span(0x334, 0x338);
const BELOW = [...span(0x316, 0x319), ...span(0x31c, 0x320), ...span(0x323, 0x326), ...span(0x329, 0x333)];

const zalgo = (up: number, mid: number, down: number): Mapper => (t) => {
  let seed = 7;
  const rnd = (n: number): number => {
    seed = (seed * 1103515245 + 12345) & 0x7fffffff;
    return seed % n;
  };
  return Array.from(t).map((c) => {
    if (!c.trim()) return c;
    let out = c;
    for (let i = 0; i < up; i++) out += ABOVE[rnd(ABOVE.length)];
    for (let i = 0; i < mid; i++) out += THROUGH[rnd(THROUGH.length)];
    for (let i = 0; i < down; i++) out += BELOW[rnd(BELOW.length)];
    return out;
  }).join('');
};

// Put one combining mark after every visible character.
const overlay = (mark: string): Mapper => (t) => Array.from(t).map((c) => (c.trim() ? c + mark : c)).join('');
const compose = (...fns: Mapper[]): Mapper => (t) => fns.reduce((s, f) => f(s), t);

// Mixed styles: every letter (or every word) gets a different alphabet, picked by a seeded generator
// so the result is random-looking but never changes while you type.
const bold = fromOffset(0x1d400, 0x1d41a);
const italic = fromOffset(0x1d434, 0x1d44e, { h: 'ℎ' });
const circled = fromOffset(0x24b6, 0x24d0);
const fullwidth = fromOffset(0xff21, 0xff41);
const seeded = (): ((n: number) => number) => {
  let seed = 11;
  return (n) => {
    seed = (seed * 1103515245 + 12345) & 0x7fffffff;
    return (seed >> 8) % n;
  };
};
const mixLetters = (pool: Mapper[]): Mapper => (t) => {
  const rnd = seeded();
  return Array.from(t).map((c) => (/[a-z]/i.test(c) ? pool[rnd(pool.length)](c) : c)).join('');
};
const mixWords = (pool: Mapper[]): Mapper => (t) => {
  const rnd = seeded();
  return t.split(/(\s+)/).map((w) => (/[a-z]/i.test(w) ? pool[rnd(pool.length)](w) : w)).join('');
};
const ALL_POOL: Mapper[] = [plain, bold, italic, fraktur, boldFraktur, boldScript, doubleStruck, monospace, circled, negativeBubbles, negativeSquares, smallCaps, fullwidth];
const DARK_POOL: Mapper[] = [fraktur, boldFraktur, boldScript, doubleStruck, monospace, negativeBubbles, smallCaps, zalgo(1, 0, 1)];

const make = (slug: string, name: string, font: Mapper, wrap: (s: string) => string = (s) => s): CreepyStyle => ({
  slug,
  name,
  convert: (t) => wrap(font(t)),
});

export const CREEPY_STYLES: CreepyStyle[] = [
  make('skull-gothic', 'Skull Gothic', boldFraktur, (s) => `☠ ${s} ☠`),
  make('blood-drip', 'Blood Drip', boldFraktur, (s) => `🩸 ${s} 🩸`),
  make('zalgo-light', 'Zalgo Light', zalgo(1, 1, 1)),
  make('zalgo-heavy', 'Zalgo Heavy', zalgo(5, 2, 5)),
  make('cursed-script', 'Cursed Script', boldScript, (s) => `⛧ ${s} ⛧`),
  make('haunted-ghost', 'Haunted Ghost', smallCaps, (s) => `👻 ${s} 👻`),
  make('spider-web', 'Spider Web', fraktur, (s) => `🕸 ${s} 🕷`),
  make('graveyard', 'Graveyard', doubleStruck, (s) => `⚰ ${s} ⚰`),
  make('dagger-cross', 'Dagger Cross', fraktur, (s) => `⸸ ${s} ⸸`),
  make('dark-bubbles', 'Dark Bubbles', negativeBubbles, (s) => `☾ ${s} ☽`),
  make('dark-squares', 'Dark Squares', negativeSquares, (s) => `▓▒░ ${s} ░▒▓`),
  make('scratched-out', 'Scratched Out', overlay('̸')),
  make('slashed-glitch', 'Slashed Glitch', compose(monospace, overlay('̷'), zalgo(0, 0, 1))),
  make('watching-eyes', 'Watching Eyes', monospace, (s) => `👁 ${s} 👁`),
  make('bat-night', 'Bat Night', monospace, (s) => `🦇 ${s} 🦇`),
  make('letter-mix', 'Random Letter Mix', mixLetters(ALL_POOL)),
  make('word-mix', 'Random Word Mix', mixWords(ALL_POOL)),
  make('dark-mix', 'Dark Letter Mix', mixLetters(DARK_POOL), (s) => `☠ ${s} ☠`),
  make('whisper-dark', 'Whisper Dark', plain, (s) => `༺ ${s} ༻`),
];
