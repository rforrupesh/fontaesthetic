// Number Font styles. Digits 0-9 are mapped to styled Unicode numbers (bold, double-struck, sans, monospace,
// circled, parenthesized, keycap, fullwidth, superscript, subscript, roman ...). Where the style also has an
// alphabet, letters are converted too; otherwise letters, spaces and punctuation stay as they are.

export interface NumberStyle {
  slug: string;
  name: string;
  convert: (text: string) => string;
}

const UPPER = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const LOWER = 'abcdefghijklmnopqrstuvwxyz';
type Mapper = (text: string) => string;

const build = (digits: string[], letters?: [number, number, Record<string, string>?]): Mapper => {
  const m = new Map<string, string>();
  digits.forEach((d, i) => m.set(String(i), d));
  if (letters) {
    const [u, l, holes = {}] = letters;
    for (let i = 0; i < 26; i++) {
      m.set(UPPER[i], holes[UPPER[i]] ?? String.fromCodePoint(u + i));
      m.set(LOWER[i], holes[LOWER[i]] ?? String.fromCodePoint(l + i));
    }
  }
  return (t) => Array.from(t).map((c) => m.get(c) ?? c).join('');
};
const D = (s: string) => Array.from(s);
const seq = (start: number) => Array.from({ length: 10 }, (_, i) => String.fromCodePoint(start + i));

const toRoman = (n: number): string => {
  const t: [number, string][] = [[1000, 'M'], [900, 'CM'], [500, 'D'], [400, 'CD'], [100, 'C'], [90, 'XC'], [50, 'L'], [40, 'XL'], [10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I']];
  let r = '';
  for (const [v, s] of t) while (n >= v) { r += s; n -= v; }
  return r;
};
const roman: Mapper = (t) => t.replace(/\d+/g, (m) => { const n = parseInt(m, 10); return n >= 1 && n <= 3999 ? toRoman(n) : m; });

const make = (slug: string, name: string, convert: Mapper): NumberStyle => ({ slug, name, convert });

export const NUMBER_STYLES: NumberStyle[] = [
  make('bold', 'Bold Numbers', build(seq(0x1d7ce), [0x1d400, 0x1d41a])),
  make('double-struck', 'Double-Struck Numbers', build(seq(0x1d7d8), [0x1d538, 0x1d552, { C: 'ℂ', H: 'ℍ', N: 'ℕ', P: 'ℙ', Q: 'ℚ', R: 'ℝ', Z: 'ℤ' }])),
  make('sans', 'Sans-Serif Numbers', build(seq(0x1d7e2), [0x1d5a0, 0x1d5ba])),
  make('sans-bold', 'Sans Bold Numbers', build(seq(0x1d7ec), [0x1d5d4, 0x1d5ee])),
  make('monospace', 'Monospace Numbers', build(seq(0x1d7f6), [0x1d670, 0x1d68a])),
  make('circled', 'Circled Numbers', build(D('⓪①②③④⑤⑥⑦⑧⑨'), [0x24b6, 0x24d0])),
  make('negative-circled', 'Black Circled Numbers', build(D('⓿❶❷❸❹❺❻❼❽❾'), [0x1f150, 0x1f150])),
  make('double-circled', 'Double Circled Numbers', build(D('⓪⓵⓶⓷⓸⓹⓺⓻⓼⓽'))),
  make('dingbat-black', 'Dingbat Black Numbers', build(D('⓿➊➋➌➍➎➏➐➑➒'))),
  make('dingbat-circled', 'Dingbat Circled Numbers', build(D('⓪➀➁➂➃➄➅➆➇➈'))),
  make('parenthesized', 'Parenthesized Numbers', build(['(0)', ...D('⑴⑵⑶⑷⑸⑹⑺⑻⑼')])),
  make('full-stop', 'Numbers With Full Stop', build(['0.', ...D('⒈⒉⒊⒋⒌⒍⒎⒏⒐')])),
  make('keycap', 'Keycap Numbers', build(Array.from({ length: 10 }, (_, i) => `${i}\uFE0F\u20E3`))),
  make('fullwidth', 'Fullwidth Numbers', build(seq(0xff10), [0xff21, 0xff41])),
  make('superscript', 'Superscript Numbers', build(D('⁰¹²³⁴⁵⁶⁷⁸⁹'))),
  make('subscript', 'Subscript Numbers', build(D('₀₁₂₃₄₅₆₇₈₉'))),
  make('roman', 'Roman Numerals', roman),
];
