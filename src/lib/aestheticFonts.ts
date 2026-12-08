// Aesthetic Fonts styles. Each style turns A-Z / a-z into a soft Unicode alphabet (script, small caps,
// fullwidth, bubbles ...) and wraps it in a cute decoration such as ˚₊‧꒰ა ... ໒꒱ ‧₊˚.
// Digits, spaces, punctuation and non-Latin letters are kept as they are.
// Names stay in English on purpose (they are style names).

export interface AestheticStyle {
  slug: string;
  name: string;
  convert: (text: string) => string;
}

const UPPER = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const LOWER = 'abcdefghijklmnopqrstuvwxyz';

type Mapper = (text: string) => string;

// Build an alphabet from a start code point; `holes` fills the letters that live in the
// Letterlike Symbols block (e.g. script "B" is U+212C, not in the main Mathematical block).
const fromOffset = (upperStart: number, lowerStart: number, holes: Record<string, string> = {}): Mapper => {
  const m = new Map<string, string>();
  for (let i = 0; i < 26; i++) {
    m.set(UPPER[i], holes[UPPER[i]] ?? String.fromCodePoint(upperStart + i));
    m.set(LOWER[i], holes[LOWER[i]] ?? String.fromCodePoint(lowerStart + i));
  }
  return (t) => Array.from(t).map((c) => m.get(c) ?? c).join('');
};

// Alphabets written out in full (no offset pattern).
const fromStrings = (upper: string, lower: string): Mapper => {
  const u = Array.from(upper);
  const l = Array.from(lower);
  const m = new Map<string, string>();
  for (let i = 0; i < 26; i++) {
    m.set(UPPER[i], u[i]);
    m.set(LOWER[i], l[i]);
  }
  return (t) => Array.from(t).map((c) => m.get(c) ?? c).join('');
};

const plain: Mapper = (t) => t;
const script = fromOffset(0x1d49c, 0x1d4b6, { B: 'ℬ', E: 'ℰ', F: 'ℱ', H: 'ℋ', I: 'ℐ', L: 'ℒ', M: 'ℳ', R: 'ℛ', e: 'ℯ', g: 'ℊ', o: 'ℴ' });
const boldScript = fromOffset(0x1d4d0, 0x1d4ea);
const italic = fromOffset(0x1d434, 0x1d44e, { h: 'ℎ' });
const doubleStruck = fromOffset(0x1d538, 0x1d552, { C: 'ℂ', H: 'ℍ', N: 'ℕ', P: 'ℙ', Q: 'ℚ', R: 'ℝ', Z: 'ℤ' });
const fullwidth = fromOffset(0xff21, 0xff41);
const bubbles = fromOffset(0x24b6, 0x24d0);
const smallCaps = fromStrings('ᴀʙᴄᴅᴇꜰɢʜɪᴊᴋʟᴍɴᴏᴘǫʀsᴛᴜᴠᴡxʏᴢ', 'ᴀʙᴄᴅᴇꜰɢʜɪᴊᴋʟᴍɴᴏᴘǫʀsᴛᴜᴠᴡxʏᴢ');

const make = (slug: string, name: string, font: Mapper, wrap: (s: string) => string): AestheticStyle => ({
  slug,
  name,
  convert: (t) => wrap(font(t)),
});

export const AESTHETIC_STYLES: AestheticStyle[] = [
  make('soft-bracket', 'Soft Bracket', plain, (s) => `˚₊‧꒰ა ${s} ໒꒱ ‧₊˚`),
  make('soft-script', 'Soft Script', script, (s) => `˚₊‧꒰ა ${s} ໒꒱ ‧₊˚`),
  make('sparkle-script', 'Sparkle Script', boldScript, (s) => `⋆｡°✩ ${s} ✩°｡⋆`),
  make('cloud-dream', 'Cloud Dream', smallCaps, (s) => `☁︎ ˚｡⋆ ${s} ⋆｡˚ ☁︎`),
  make('ribbon-bow', 'Ribbon Bow', smallCaps, (s) => `ʚ ${s} ɞ`),
  make('heart-fullwidth', 'Heart Fullwidth', fullwidth, (s) => `♡ ${s} ♡`),
  make('angel-wings', 'Angel Wings', script, (s) => `𓆩♡𓆪 ${s} 𓆩♡𓆪`),
  make('flower-garden', 'Flower Garden', italic, (s) => `✿ ${s} ✿`),
  make('bunny-cute', 'Bunny Cute', smallCaps, (s) => `₍ᐢ. .ᐢ₎ ${s} ᵎᵎ`),
  make('star-dust', 'Star Dust', doubleStruck, (s) => `✧･ﾟ: *✧･ﾟ:* ${s} *:･ﾟ✧*:･ﾟ✧`),
  make('bubble-pop', 'Bubble Pop', bubbles, (s) => `° ❀ ⋆ ${s} ⋆ ❀ °`),
  make('moon-night', 'Moon Night', smallCaps, (s) => `☾ ⋆*･ﾟ ${s} ･ﾟ*⋆ ☽`),
  make('butterfly-wish', 'Butterfly Wish', italic, (s) => `𓆩 ᥫ᭡ 𓆪 ${s} ᥫ᭡`),
  make('minimal-dots', 'Minimal Dots', plain, (s) => `· ˚ ༘ ${s} ༘ ˚ ·`),
];
