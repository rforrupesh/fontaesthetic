// Upside down and backwards text.
// "Upside down" swaps each character for one that looks rotated by 180°; "backwards" reverses the order.
// Use both together and the text reads correctly when you turn the screen upside down.

// Letters, digits and punctuation that have a rotated look-alike in Unicode.
// Rotation is symmetric, so every pair is listed once and the reverse direction is built below.
const PAIRS: Array<[string, string]> = [
  ['a', 'ɐ'], ['b', 'q'], ['c', 'ɔ'], ['d', 'p'], ['e', 'ǝ'], ['f', 'ɟ'], ['g', 'ƃ'], ['h', 'ɥ'], ['i', 'ᴉ'],
  ['j', 'ɾ'], ['k', 'ʞ'], ['m', 'ɯ'], ['n', 'u'], ['r', 'ɹ'], ['t', 'ʇ'], ['v', 'ʌ'], ['w', 'ʍ'], ['y', 'ʎ'],
  ['A', '∀'], ['B', 'ᗺ'], ['C', 'Ɔ'], ['D', 'ᗡ'], ['E', 'Ǝ'], ['F', 'Ⅎ'], ['G', '⅁'], ['J', 'ſ'], ['K', '⋊'],
  ['L', '˥'], ['M', 'W'], ['P', 'Ԁ'], ['Q', 'Ό'], ['R', 'ᴚ'], ['T', '⊥'], ['U', '∩'], ['V', 'Λ'], ['Y', '⅄'],
  ['1', 'Ɩ'], ['2', 'ᄅ'], ['3', 'Ɛ'], ['4', 'ㄣ'], ['5', 'ϛ'], ['6', '9'], ['7', 'ㄥ'],
  ['.', '˙'], [',', '\''], ['"', '„'], ['?', '¿'], ['!', '¡'], ['(', ')'], ['[', ']'], ['{', '}'], ['<', '>'],
  ['&', '⅋'], ['_', '‾'], [';', '؛'],
];
const FLIP = new Map<string, string>();
for (const [a, b] of PAIRS) {
  FLIP.set(a, b);
  if (!FLIP.has(b)) FLIP.set(b, a);
}

const graphemes = (text: string): string[] =>
  typeof Intl !== 'undefined' && 'Segmenter' in Intl
    ? Array.from(new Intl.Segmenter(undefined, { granularity: 'grapheme' }).segment(text), (s) => s.segment)
    : Array.from(text);

export const flipText = (text: string): string => Array.from(text, (c) => FLIP.get(c) ?? c).join('');
// Reverses the order of characters. Letters with accents stay in one piece.
export const reverseText = (text: string): string => graphemes(text).reverse().join('');

export const convertUpsideDown = (text: string, o: { backwards: boolean; upside: boolean }): string => {
  // Reverse line by line, so a multi-line text keeps its line order.
  const line = (l: string) => (o.upside ? flipText(l) : l);
  return text.split('\n').map((l) => (o.backwards ? reverseText(line(l)) : line(l))).join('\n');
};
