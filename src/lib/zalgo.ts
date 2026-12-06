// Zalgo text styles. A letter gets a stack of Unicode combining marks drawn above it,
// through it and below it. Marks are picked with a seeded random generator, so the text does
// not change while you type or when the page re-renders; "New random marks" just changes the seed.
// Style names stay in English on purpose.

export interface ZalgoStyle {
  slug: string;
  name: string;
  convert: (text: string, seed: number) => string;
}

export interface ZalgoOptions {
  intensity: number; // most marks a letter gets in each direction
  above: boolean;
  through: boolean;
  below: boolean;
}

const span = (from: number, to: number): string[] =>
  Array.from({ length: to - from + 1 }, (_, i) => String.fromCharCode(from + i));
const chars = (codes: number[]): string[] => codes.map((c) => String.fromCharCode(c));

// Combining Diacritical Marks, sorted by where Unicode draws them (combining class 230 / 1 / 220).
const ABOVE = [
  ...span(0x300, 0x314), ...span(0x33d, 0x344), '\u0346', ...span(0x34a, 0x34c),
  ...span(0x350, 0x352), '\u0357', '\u035b', ...span(0x363, 0x36f),
];
const THROUGH = span(0x334, 0x338);
const BELOW = [
  ...span(0x316, 0x319), ...span(0x31c, 0x320), ...span(0x323, 0x326), ...span(0x329, 0x333),
  ...span(0x339, 0x33c), ...span(0x347, 0x349), '\u034d', '\u034e', ...span(0x353, 0x356), '\u0359', '\u035a',
];

// Classic zalgo marks: wider range, with hooks and joiners that make the stack look messier.
const UP = [
  ...chars([0x30d, 0x30e, 0x304, 0x305, 0x33f, 0x311, 0x306, 0x310, 0x352, 0x357, 0x351, 0x307, 0x308, 0x30a,
    0x342, 0x343, 0x344, 0x34a, 0x34b, 0x34c, 0x303, 0x302, 0x30c, 0x350, 0x300, 0x301, 0x30b, 0x30f, 0x312,
    0x313, 0x314, 0x33d, 0x309, 0x33e, 0x35b, 0x346, 0x31a]),
  ...span(0x363, 0x36f),
];
const MID = chars([0x315, 0x31b, 0x340, 0x341, 0x358, 0x321, 0x322, 0x327, 0x328, 0x334, 0x335, 0x336, 0x35c,
  0x35d, 0x35e, 0x35f, 0x360, 0x362, 0x338, 0x337, 0x361]);
const DOWN = chars([0x316, 0x317, 0x318, 0x319, 0x31c, 0x31d, 0x31e, 0x31f, 0x320, 0x324, 0x325, 0x326, 0x329,
  0x32a, 0x32b, 0x32c, 0x32d, 0x32e, 0x32f, 0x330, 0x331, 0x332, 0x333, 0x339, 0x33a, 0x33b, 0x33c, 0x345,
  0x347, 0x348, 0x349, 0x34d, 0x34e, 0x353, 0x354, 0x355, 0x356, 0x359, 0x35a, 0x323]);

// Letters with a bar or slash through them. M, W and X have no stroked form.
const PLAIN = Array.from('abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ');
const STROKED = Array.from('ⱥƀȼđɇꞙǥħɨɉꝁłᵯꞥøᵽꝗɍꞩŧʉꝟwxɏƶȺɃȻĐɆꞘǤĦƗɈꝀŁMꞤØⱣꝖɌꞨŦɄꝞWXɎƵ');
const STROKE = new Map(PLAIN.map((c, i) => [c, STROKED[i]]));
const UNSTROKE = new Map(PLAIN.map((c, i) => [STROKED[i], c]));
const stroke = (c: string): string => STROKE.get(c) ?? c;

// Seeded random numbers (mulberry32), so one letter always gets the same marks for the same seed.
const rng = (seed: number) => () => {
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

// Spaces, line breaks and marks already in the text are kept as they are.
const each = (text: string, seed: number, f: (c: string, r: () => number) => string): string =>
  Array.from(text)
    .map((c, i) => (/[\s\p{M}]/u.test(c) ? c : f(c, rng(seed + Math.imul(i + 1, 0x9e3779b1)))))
    .join('');

// Between half of max and max marks, so letters differ but none is left bare.
const amount = (r: () => number, max: number): number =>
  max < 1 ? 0 : Math.ceil(max / 2) + Math.floor(r() * (Math.floor(max / 2) + 1));

const pick = (set: string[], n: number, r: () => number): string => {
  let s = '';
  for (let i = 0; i < n; i++) s += set[Math.floor(r() * set.length)];
  return s;
};

const stack = (up: string[], mid: string[], down: string[], u: number, m: number, d: number) =>
  (text: string, seed: number) =>
    each(text, seed, (c, r) => c + pick(mid, amount(r, m), r) + pick(up, amount(r, u), r) + pick(down, amount(r, d), r));

// Same marks on every letter, with the letters optionally swapped for a math alphabet.
const fixed = (marks: string, base: (c: string) => string = (c) => c) =>
  (text: string) => each(text, 0, (c) => base(c) + marks);

const alphabet = (upper: number, lower: number, digit: number) => (c: string): string => {
  const n = c.codePointAt(0)!;
  if (n >= 65 && n <= 90) return String.fromCodePoint(upper + n - 65);
  if (n >= 97 && n <= 122) return String.fromCodePoint(lower + n - 97);
  if (n >= 48 && n <= 57) return String.fromCodePoint(digit + n - 48);
  return c;
};
const bold = alphabet(0x1d400, 0x1d41a, 0x1d7ce);
const mono = alphabet(0x1d670, 0x1d68a, 0x1d7f6);

const style = (slug: string, name: string, convert: ZalgoStyle['convert']): ZalgoStyle => ({ slug, name, convert });
const classic = (slug: string, name: string, up: number, mid: number, down: number) =>
  style(slug, name, stack(UP, MID, DOWN, up, mid, down));

// The "your settings" row, driven by the controls above the list.
// Through marks stop at 3 per letter: there are only 5 of them, so more would just repeat.
export const customZalgo = (o: ZalgoOptions): ZalgoStyle['convert'] =>
  stack(o.above ? ABOVE : [], o.through ? THROUGH : [], o.below ? BELOW : [],
    o.above ? o.intensity : 0, o.through ? Math.min(o.intensity, 3) : 0, o.below ? o.intensity : 0);

const strokedLetters = (text: string) => Array.from(text).map(stroke).join('');

export const ZALGO_STYLES: ZalgoStyle[] = [
  classic('faint', 'Faint Zalgo', 1, 0, 1),
  classic('mild', 'Mild Zalgo', 2, 0, 1),
  style('light-glitch', 'Light glitch', stack(ABOVE, [], BELOW, 2, 0, 2)),
  classic('jittery', 'Jittery Zalgo', 2, 1, 2),
  classic('restless', 'Restless Zalgo', 3, 1, 3),
  classic('wild', 'Wild Zalgo', 4, 1, 4),
  classic('frantic', 'Frantic Zalgo', 5, 2, 5),
  classic('feral', 'Feral Zalgo', 6, 2, 6),
  classic('manic', 'Manic Zalgo', 7, 2, 7),
  classic('rabid', 'Rabid Zalgo', 8, 2, 8),
  classic('deranged', 'Deranged Zalgo', 10, 2, 10),
  classic('creepy-pasta', 'Creepy Pasta', 4, 1, 6),
  classic('extreme', 'Extreme Zalgo', 14, 3, 14),
  classic('apocalyptic', 'Apocalyptic Zalgo', 22, 4, 22),
  style('heavy', 'Heavy Zalgo (cursed)', stack(ABOVE, THROUGH, BELOW, 10, 2, 10)),
  style('corrupted', 'Corrupted', (t, seed) =>
    each(t, seed, (c, r) => (r() < 0.5 ? stroke(c) : c) + (r() < 0.6 ? pick(THROUGH, 1, r) : '') + (r() < 0.6 ? pick(BELOW, 1, r) : ''))),
  style('glitch-strikethrough', 'Glitch strikethrough', (t, seed) =>
    each(t, seed, (c, r) => c + pick(THROUGH, 1 + Math.floor(r() * 2), r))),
  style('stroked', 'Stroked letters', strokedLetters),
  style('stroked-capitals', 'Stroked capitals', (t) => strokedLetters(t.toUpperCase())),
  style('static-rite', 'Static Rite', (t, seed) => `⩚⋔⩛⌇ ${stack(UP, MID, DOWN, 2, 1, 4)(t, seed)} ⌇⩛⋔⩚`),
  style('crossroads', 'Crossroads', fixed('\u20d2\u20ef\u20d6', bold)),
  style('astermix', 'Astermix', fixed('\u20e5\u20d2\u0338', bold)),
  style('aloha', 'Aloha', fixed('\u0334\u0330\u034c', mono)),
  style('kiss-off', 'Kiss Off', fixed('\u0334\u0353\u033d')),
];

// Removes the marks again. Real accents go too (café becomes cafe), and fancy letters
// such as bold or monospace math letters turn back into plain ones.
export const cleanZalgo = (text: string): string =>
  Array.from(text.normalize('NFKD').replace(/\p{M}/gu, '').normalize('NFC'))
    .map((c) => UNSTROKE.get(c) ?? c)
    .join('');
