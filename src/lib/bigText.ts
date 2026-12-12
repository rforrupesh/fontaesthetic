// Big Text styles. Two kinds: (1) one-line "big" alphabets (Hit font = sans-serif bold, bold caps, fullwidth,
// squared, circled, regional letters ...) and (2) two-row block letters drawn with half-block characters.
// Block styles set `block: true` so the tool shows them in a scrollable monospace box.

export interface BigStyle {
  slug: string;
  name: string;
  block?: boolean;
  convert: (text: string) => string;
}

const UPPER = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const LOWER = 'abcdefghijklmnopqrstuvwxyz';
type Mapper = (text: string) => string;

const alpha = (u: number, l: number | null, holes: Record<string, string> = {}, digits?: number): Mapper => {
  const m = new Map<string, string>();
  for (let i = 0; i < 26; i++) {
    m.set(UPPER[i], holes[UPPER[i]] ?? String.fromCodePoint(u + i));
    m.set(LOWER[i], holes[LOWER[i]] ?? String.fromCodePoint((l ?? u) + i));
  }
  if (digits !== undefined) for (let i = 0; i < 10; i++) m.set(String(i), String.fromCodePoint(digits + i));
  return (t) => Array.from(t).map((c) => m.get(c) ?? c).join('');
};
const up: Mapper = (t) => t.toUpperCase();
const then = (a: Mapper, b: Mapper): Mapper => (t) => b(a(t));

// Two-row block font. Each glyph: [top, bottom], both rows the same width.
const G: Record<string, [string, string]> = {
  A: ['▄▀█', '█▀█'], B: ['█▄▄', '█▄█'], C: ['█▀▀', '█▄▄'], D: ['█▀▄', '█▄▀'], E: ['█▀▀', '██▄'],
  F: ['█▀▀', '█▀ '], G: ['█▀▀', '█▄█'], H: ['█ █', '█▀█'], I: ['█', '█'], J: ['  █', '█▄█'],
  K: ['█▄▀', '█ █'], L: ['█  ', '█▄▄'], M: ['█▀▄▀█', '█ ▀ █'], N: ['█▄ █', '█ ▀█'], O: ['█▀█', '█▄█'],
  P: ['█▀█', '█▀▀'], Q: ['█▀█', '▀▀█'], R: ['█▀█', '█▀▄'], S: ['█▀', '▄█'], T: ['▀█▀', ' █ '],
  U: ['█ █', '█▄█'], V: ['█ █', '▀▄▀'], W: ['█ █ █', '▀▄▀▄▀'], X: ['▀▄▀', '█ █'], Y: ['█ █', ' █ '],
  Z: ['▀▀█', '█▄▄'],
  '0': ['█▀█', '█▄█'], '1': ['▄█', ' █'], '2': ['▀▀▄', '█▄▄'], '3': ['▀▀█', '▄▄█'], '4': ['█ █', '▀▀█'],
  '5': ['█▀▀', '▄▄█'], '6': ['█▀▀', '█▄█'], '7': ['▀▀█', '  █'], '8': ['▄▀▄', '▀▄▀'], '9': ['█▀█', '▀▀█'],
  '!': ['█', '▄'], '.': [' ', '▄'], '?': ['▀▀█', ' ▄ '], '-': ['▄▄', '  '], ' ': ['  ', '  '],
};

const blockify = (wide: boolean): Mapper => (text) => {
  const rows = ['', ''];
  let first = true;
  for (const ch of Array.from(text.toUpperCase())) {
    const g = G[ch];
    if (!g) continue; // characters without a block shape are skipped
    const w = (s: string) => (wide ? Array.from(s).map((c) => c + c).join('') : s);
    rows[0] += (first ? '' : ' ') + w(g[0]);
    rows[1] += (first ? '' : ' ') + w(g[1]);
    first = false;
  }
  return rows[0].trimEnd() + '\n' + rows[1].trimEnd();
};

const spaced: Mapper = (t) => Array.from(t.toUpperCase()).join(' ');
const regional: Mapper = (t) =>
  Array.from(t.toUpperCase()).map((c) => (c >= 'A' && c <= 'Z' ? String.fromCodePoint(0x1f1e6 + c.charCodeAt(0) - 65) + ' ' : c)).join('').trimEnd();

const sansBold = alpha(0x1d5d4, 0x1d5ee, {}, 0x1d7ec);

export const BIG_STYLES: BigStyle[] = [
  { slug: 'hit-font', name: 'Hit Font', convert: sansBold },
  { slug: 'big-bold-caps', name: 'Big Bold Caps', convert: then(up, sansBold) },
  { slug: 'serif-bold-caps', name: 'Serif Bold Caps', convert: then(up, alpha(0x1d400, 0x1d41a, {}, 0x1d7ce)) },
  { slug: 'bold-italic-caps', name: 'Bold Italic Caps', convert: then(up, alpha(0x1d63c, 0x1d656)) },
  { slug: 'monospace-caps', name: 'Monospace Caps', convert: then(up, alpha(0x1d670, 0x1d68a, {}, 0x1d7f6)) },
  { slug: 'double-struck-caps', name: 'Double-Struck Caps', convert: then(up, alpha(0x1d538, 0x1d552, { C: 'ℂ', H: 'ℍ', N: 'ℕ', P: 'ℙ', Q: 'ℚ', R: 'ℝ', Z: 'ℤ' }, 0x1d7d8)) },
  { slug: 'fullwidth', name: 'Fullwidth Big', convert: then(up, alpha(0xff21, 0xff41, {}, 0xff10)) },
  { slug: 'spaced-caps', name: 'Spaced Caps', convert: spaced },
  { slug: 'squared', name: 'Squared Letters', convert: then(up, alpha(0x1f130, 0x1f130)) },
  { slug: 'black-squared', name: 'Black Squared Letters', convert: then(up, alpha(0x1f170, 0x1f170)) },
  { slug: 'black-circled', name: 'Black Circled Letters', convert: then(up, alpha(0x1f150, 0x1f150)) },
  { slug: 'regional', name: 'Regional Letters', convert: regional },
  { slug: 'block-letters', name: 'Block Letters', block: true, convert: blockify(false) },
  { slug: 'wide-block-letters', name: 'Wide Block Letters', block: true, convert: blockify(true) },
];
