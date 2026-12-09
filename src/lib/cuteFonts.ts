// Cute Fonts styles. Each style turns A-Z / a-z into a rounded, soft Unicode alphabet (bubbles, script,
// small caps, fullwidth, tiny superscript ...) and puts kawaii decorations around it: bunnies, cat paws,
// bears, hearts, bows and sparkles. Digits, spaces, punctuation and non-Latin letters stay as they are.
// Names stay in English on purpose (they are style names).

export interface CuteStyle {
  slug: string;
  name: string;
  convert: (text: string) => string;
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

const fromLists = (upper: string, lower: string): Mapper => {
  const u = Array.from(upper);
  const l = Array.from(lower);
  const m = new Map<string, string>();
  for (let i = 0; i < 26; i++) { m.set(UPPER[i], u[i]); m.set(LOWER[i], l[i]); }
  return (t) => Array.from(t).map((c) => m.get(c) ?? c).join('');
};

const plain: Mapper = (t) => t;
const script = fromOffset(0x1d49c, 0x1d4b6, { B: 'ℬ', E: 'ℰ', F: 'ℱ', H: 'ℋ', I: 'ℐ', L: 'ℒ', M: 'ℳ', R: 'ℛ', e: 'ℯ', g: 'ℊ', o: 'ℴ' });
const boldScript = fromOffset(0x1d4d0, 0x1d4ea);
const italic = fromOffset(0x1d434, 0x1d44e, { h: 'ℎ' });
const sansItalic = fromOffset(0x1d608, 0x1d622);
const doubleStruck = fromOffset(0x1d538, 0x1d552, { C: 'ℂ', H: 'ℍ', N: 'ℕ', P: 'ℙ', Q: 'ℚ', R: 'ℝ', Z: 'ℤ' });
const bubbles = fromOffset(0x24b6, 0x24d0);
const fullwidth = fromOffset(0xff21, 0xff41);
const smallCaps = fromLists('ᴀʙᴄᴅᴇꜰɢʜɪᴊᴋʟᴍɴᴏᴘǫʀsᴛᴜᴠᴡxʏᴢ', 'ᴀʙᴄᴅᴇꜰɢʜɪᴊᴋʟᴍɴᴏᴘǫʀsᴛᴜᴠᴡxʏᴢ');
// Tiny letters. Both cases use the lowercase superscript; "q" has none, so it stays as it is.
const tiny = fromLists('ᴬᴮᶜᴰᴱᶠᴳᴴᴵᴶᴷᴸᴹᴺᴼᴾqᴿˢᵀᵁⱽᵂˣʸᶻ', 'ᵃᵇᶜᵈᵉᶠᵍʰⁱʲᵏˡᵐⁿᵒᵖqʳˢᵗᵘᵛʷˣʸᶻ');

const make = (slug: string, name: string, font: Mapper, wrap: (s: string) => string): CuteStyle => ({
  slug,
  name,
  convert: (t) => wrap(font(t)),
});

export const CUTE_STYLES: CuteStyle[] = [
  make('kawaii-bunny', 'Kawaii Bunny', script, (s) => `₍ᐢ•ﻌ•ᐢ₎ ${s}`),
  make('cat-paws', 'Cat Paws', smallCaps, (s) => `ฅ^•ﻌ•^ฅ ${s}`),
  make('sweet-hearts', 'Sweet Hearts', fullwidth, (s) => `♡ ${s} ♡`),
  make('sparkle-bubbles', 'Sparkle Bubbles', bubbles, (s) => `✧･ﾟ: *${s}*:･ﾟ✧`),
  make('teddy-bear', 'Teddy Bear', italic, (s) => `ʕ•ᴥ•ʔ ${s}`),
  make('soft-cloud', 'Soft Cloud', smallCaps, (s) => `☁︎ ${s} ☁︎`),
  make('flower-bloom', 'Flower Bloom', boldScript, (s) => `✿ ${s} ✿`),
  make('star-wish', 'Star Wish', doubleStruck, (s) => `⋆˚࿔ ${s} ࿔˚⋆`),
  make('pink-ribbon', 'Pink Ribbon', script, (s) => `🎀 ${s} 🎀`),
  make('strawberry', 'Strawberry', bubbles, (s) => `🍓 ${s} 🍓`),
  make('happy-face', 'Happy Face', italic, (s) => `(◕‿◕✿) ${s}`),
  make('butterfly', 'Butterfly', script, (s) => `ꕤ ${s} ꕤ`),
  make('tiny-cute', 'Tiny Cute', tiny, (s) => `˚ʚ ${s} ɞ˚`),
  make('lovely-hug', 'Lovely Hug', sansItalic, (s) => `(っ◔◡◔)っ ♥ ${s} ♥`),
  make('milk-tea', 'Milk Tea', plain, (s) => `୨୧ ${s} ୨୧`),
  make('little-moon', 'Little Moon', smallCaps, (s) => `☾ ⋆ ${s} ⋆ ☽`),
];
