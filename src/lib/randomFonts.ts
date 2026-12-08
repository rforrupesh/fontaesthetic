// Random Font styles. Every typed letter (or word) gets a DIFFERENT Unicode alphabet, picked from a pool
// by a seeded random generator. Same text + same seed = same result, so nothing flickers while you type;
// the "Shuffle mix" button just changes the seed. Digits, spaces, punctuation and non-Latin letters stay as they are.
// Names stay in English on purpose (they are style names).

export interface RandomStyle {
  slug: string;
  name: string;
  convert: (text: string, seed: number) => string;
}

const UPPER = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const LOWER = 'abcdefghijklmnopqrstuvwxyz';

type Mapper = (text: string) => string;

const fromOffset = (upperStart: number, lowerStart: number, holes: Record<string, string> = {}): Mapper => {
  const m = new Map<string, string>();
  for (let i = 0; i < 26; i++) {
    m.set(UPPER[i], holes[UPPER[i]] ?? String.fromCodePoint(upperStart + i));
    m.set(LOWER[i], holes[LOWER[i]] ?? String.fromCodePoint(lowerStart + i));
  }
  return (t) => Array.from(t).map((c) => m.get(c) ?? c).join('');
};

// One alphabet for both cases (lowercase letters use the uppercase glyph).
const caseless = (start: number): Mapper => (t) =>
  Array.from(t).map((c) => {
    const i = UPPER.indexOf(c.toUpperCase());
    return i >= 0 && /[a-z]/i.test(c) ? String.fromCodePoint(start + i) : c;
  }).join('');

const fromLists = (upper: string, lower: string): Mapper => {
  const u = Array.from(upper);
  const l = Array.from(lower);
  const m = new Map<string, string>();
  for (let i = 0; i < 26; i++) { m.set(UPPER[i], u[i]); m.set(LOWER[i], l[i]); }
  return (t) => Array.from(t).map((c) => m.get(c) ?? c).join('');
};

const plain: Mapper = (t) => t;
const bold = fromOffset(0x1d400, 0x1d41a);
const italic = fromOffset(0x1d434, 0x1d44e, { h: 'ℎ' });
const boldItalic = fromOffset(0x1d468, 0x1d482);
const sansBold = fromOffset(0x1d5d4, 0x1d5ee);
const sansItalic = fromOffset(0x1d608, 0x1d622);
const monospace = fromOffset(0x1d670, 0x1d68a);
const script = fromOffset(0x1d49c, 0x1d4b6, { B: 'ℬ', E: 'ℰ', F: 'ℱ', H: 'ℋ', I: 'ℐ', L: 'ℒ', M: 'ℳ', R: 'ℛ', e: 'ℯ', g: 'ℊ', o: 'ℴ' });
const boldScript = fromOffset(0x1d4d0, 0x1d4ea);
const fraktur = fromOffset(0x1d504, 0x1d51e, { C: 'ℭ', H: 'ℌ', I: 'ℑ', R: 'ℜ', Z: 'ℨ' });
const boldFraktur = fromOffset(0x1d56c, 0x1d586);
const doubleStruck = fromOffset(0x1d538, 0x1d552, { C: 'ℂ', H: 'ℍ', N: 'ℕ', P: 'ℙ', Q: 'ℚ', R: 'ℝ', Z: 'ℤ' });
const circled = fromOffset(0x24b6, 0x24d0);
const negBubbles = caseless(0x1f150);
const negSquares = caseless(0x1f170);
const squared = caseless(0x1f130);
const fullwidth = fromOffset(0xff21, 0xff41);
const smallCaps = fromLists('ᴀʙᴄᴅᴇꜰɢʜɪᴊᴋʟᴍɴᴏᴘǫʀsᴛᴜᴠᴡxʏᴢ', 'ᴀʙᴄᴅᴇꜰɢʜɪᴊᴋʟᴍɴᴏᴘǫʀsᴛᴜᴠᴡxʏᴢ');
// Letters from other scripts that look like Latin ones (я, ∂, ѕ, т ...).
const lookalike = fromLists('ДВϹÐЕҒƓНӀЈКĿМИΟРǪЯЅТЦѴШХҮΖ', 'αвс∂єғɢнιʝкℓмησρqяѕтυνωχуz');

const withMark = (mark: string): Mapper => (t) => t + mark;
const struck = withMark('̶');
const slashed = withMark('̸');
const underlined = withMark('̲');

const seeded = (seed: number): ((n: number) => number) => {
  let s = (seed * 2654435761 + 12345) & 0x7fffffff;
  const next = (): number => {
    s = (s * 1103515245 + 12345) & 0x7fffffff;
    return s >> 8;
  };
  for (let i = 0; i < 4; i++) next(); // warm-up: the first draws of a linear generator barely depend on the seed
  return (n) => next() % n;
};

// Every letter gets its own alphabet; two neighbours never share one.
const mixLetters = (pool: Mapper[]) => (text: string, seed: number): string => {
  const rnd = seeded(seed);
  let last = -1;
  return Array.from(text).map((c) => {
    if (!/[a-z]/i.test(c)) return c;
    let i = rnd(pool.length);
    if (i === last) i = (i + 1 + rnd(pool.length - 1)) % pool.length;
    last = i;
    return pool[i](c);
  }).join('');
};

// Every word gets its own alphabet.
const mixWords = (pool: Mapper[]) => (text: string, seed: number): string => {
  const rnd = seeded(seed);
  return text.split(/(\s+)/).map((w) => (/[a-z]/i.test(w) ? pool[rnd(pool.length)](w) : w)).join('');
};

// Two alphabets taken turns, letter after letter; the seed decides which two.
const alternate = (pool: Mapper[]) => (text: string, seed: number): string => {
  const rnd = seeded(seed);
  const a = rnd(pool.length);
  const b = (a + 1 + rnd(pool.length - 1)) % pool.length;
  let n = 0;
  return Array.from(text).map((c) => (/[a-z]/i.test(c) ? pool[n++ % 2 === 0 ? a : b](c) : c)).join('');
};

const ALL: Mapper[] = [plain, bold, italic, boldItalic, sansBold, sansItalic, monospace, script, boldScript, fraktur, boldFraktur, doubleStruck, circled, negBubbles, negSquares, squared, smallCaps, fullwidth, lookalike];
const SOFT: Mapper[] = [script, boldScript, italic, smallCaps, circled, fullwidth, doubleStruck, sansItalic];
const BOLD: Mapper[] = [bold, boldItalic, sansBold, boldScript, boldFraktur, monospace, negSquares, negBubbles];
const BUBBLE: Mapper[] = [circled, negBubbles, squared, negSquares];
const GOTHIC: Mapper[] = [fraktur, boldFraktur, boldScript, script, doubleStruck];
const COOL: Mapper[] = [lookalike, sansBold, circled, monospace, doubleStruck, negBubbles, script, smallCaps];
const LOOK: Mapper[] = [lookalike, plain, smallCaps, bold, circled, italic];
const MARKED: Mapper[] = [plain, struck, slashed, underlined, bold, italic];

const wrapped = (fn: (t: string, s: number) => string, wrap: (s: string) => string) => (t: string, s: number) => wrap(fn(t, s));

export const RANDOM_STYLES: RandomStyle[] = [
  { slug: 'chaos-mix', name: 'Chaos Mix', convert: mixLetters(ALL) },
  { slug: 'lookalike-mix', name: 'Lookalike Mix', convert: mixLetters(LOOK) },
  { slug: 'cool-mix', name: 'Cool Mix', convert: mixLetters(COOL) },
  { slug: 'soft-mix', name: 'Soft Mix', convert: wrapped(mixLetters(SOFT), (s) => `˚₊‧ ${s} ‧₊˚`) },
  { slug: 'bold-mix', name: 'Bold Mix', convert: mixLetters(BOLD) },
  { slug: 'bubble-mix', name: 'Bubble Mix', convert: mixLetters(BUBBLE) },
  { slug: 'gothic-mix', name: 'Gothic Mix', convert: wrapped(mixLetters(GOTHIC), (s) => `⛧ ${s} ⛧`) },
  { slug: 'marked-mix', name: 'Marked Mix', convert: mixLetters(MARKED) },
  { slug: 'word-mix', name: 'Word Mix', convert: mixWords(ALL) },
  { slug: 'duo-mix', name: 'Duo Mix', convert: alternate(ALL) },
  { slug: 'star-mix', name: 'Star Mix', convert: wrapped(mixLetters(ALL), (s) => `✦ ${s} ✦`) },
  { slug: 'heart-mix', name: 'Heart Mix', convert: wrapped(mixLetters(SOFT), (s) => `♡ ${s} ♡`) },
];
