// Cool Fonts styles. Each style turns A-Z / a-z (and 0-9 where Unicode has them) into other Unicode characters.
// Style names stay in English on purpose. Categories drive the filter buttons on the page.
import { GLITCH_STYLES } from './glitch';

export type CoolCategory = 'cool' | 'cute' | 'bold' | 'weird';
export interface CoolStyle { slug: string; name: string; cat: CoolCategory; convert: (t: string) => string; }

const UP = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const LO = 'abcdefghijklmnopqrstuvwxyz';
const DG = '0123456789';
const run = (start: number, n = 26) => Array.from({ length: n }, (_, i) => String.fromCodePoint(start + i)).join('');

// Build a converter from a set of upper / lower / digit replacement strings (one code point per letter).
function maker(up: string, lo: string, dg = ''): (t: string) => string {
  const m = new Map<string, string>();
  const u = Array.from(up), l = Array.from(lo), d = Array.from(dg);
  Array.from(UP).forEach((c, i) => u[i] && m.set(c, u[i]));
  Array.from(LO).forEach((c, i) => l[i] && m.set(c, l[i]));
  Array.from(DG).forEach((c, i) => d[i] && m.set(c, d[i]));
  return (t) => Array.from(t).map((c) => m.get(c) ?? c).join('');
}
// Same, but from Unicode block starts (with optional per-letter exceptions for the "holes" in math alphabets).
function off(u: number, l: number, d?: number, ex: Record<string, number> = {}) {
  const up = Array.from(UP).map((c, i) => String.fromCodePoint(ex[c] ?? u + i)).join('');
  const lo = Array.from(LO).map((c, i) => String.fromCodePoint(ex[c] ?? l + i)).join('');
  return maker(up, lo, d ? run(d, 10) : '');
}
const both = (s: string) => maker(s, s);
const lowerUpper = (up: string, lo: string) => maker(up, lo);
// Add a combining mark after every non-space character.
const combine = (marks: string) => (t: string) => Array.from(t).map((c) => (/\s/.test(c) ? c : c + marks)).join('');
const wrap = (pre: string, f: (t: string) => string, post: string) => (t: string) => `${pre}${f(t)}${post}`;
const perChar = (suffix: string) => (t: string) => Array.from(t).map((c) => (/\s/.test(c) ? c : c + suffix)).join('');
const glitch = (slug: string) => GLITCH_STYLES.find((s) => s.slug === slug)!.convert;

// Math alphabets (some letters live outside the main block).
const script = off(0x1d49c, 0x1d4b6, undefined, { B: 0x212c, E: 0x2130, F: 0x2131, H: 0x210b, I: 0x2110, L: 0x2112, M: 0x2133, R: 0x211b, e: 0x212f, g: 0x210a, o: 0x2134 });
const boldScript = off(0x1d4d0, 0x1d4ea);
const italic = off(0x1d434, 0x1d44e, undefined, { h: 0x210e });
const boldItalic = off(0x1d468, 0x1d482);
const sansItalic = off(0x1d608, 0x1d622);
const doubleStruck = maker('𝔸𝔹ℂ𝔻𝔼𝔽𝔾ℍ𝕀𝕁𝕂𝕃𝕄ℕ𝕆ℙℚℝ𝕊𝕋𝕌𝕍𝕎𝕏𝕐ℤ', run(0x1d552), run(0x1d7d8, 10));
const fraktur = maker('𝔄𝔅ℭ𝔇𝔈𝔉𝔊ℌℑ𝔍𝔎𝔏𝔐𝔑𝔒𝔓𝔔ℜ𝔖𝔗𝔘𝔙𝔚𝔛𝔜ℨ', run(0x1d51e));
const boldFraktur = off(0x1d56c, 0x1d586);
const bubble = off(0x24b6, 0x24d0);
const smallCaps = both('ᴀʙᴄᴅᴇꜰɢʜɪᴊᴋʟᴍɴᴏᴘqʀꜱᴛᴜᴠᴡxʏᴢ');
const superscript = lowerUpper('ᴬᴮᶜᴰᴱᶠᴳᴴᴵᴶᴷᴸᴹᴺᴼᴾQᴿˢᵀᵁⱽᵂˣʸᶻ', 'ᵃᵇᶜᵈᵉᶠᵍʰⁱʲᵏˡᵐⁿᵒᵖqʳˢᵗᵘᵛʷˣʸᶻ');

// Pair-map converters (upside down, mirror): reverse the text, then swap each letter.
function flip(from: string, to: string) {
  const f = Array.from(from), t = Array.from(to), m = new Map<string, string>();
  f.forEach((c, i) => m.set(c, t[i]));
  return (s: string) => Array.from(s).reverse().map((c) => m.get(c) ?? c).join('');
}
const upsideDown = flip(LO + UP + '123456789?!.,', 'ɐqɔpǝɟƃɥᴉɾʞlɯuodbɹsʇnʌʍxʎz∀ꓭƆꓷƎℲ⅁HIſꓘ˥WNOԀΌꓤSꓕՈΛMX⅄Z⇂ᄅƐ߈ϛ9ㄥ86¿¡˙\'');
const mirror = flip(LO + UP, 'ɒdɔbɘꟻǫʜiꞁʞ|mnoqpɿƨƚuvwxγƹAꓭƆꓷƎꟻGHIJꓘ⅃MИOꟼϘЯꙄTUVWXYƸ');

const alt = (t: string) => Array.from(t).map((c, i) => (i % 2 ? c.toLowerCase() : c.toUpperCase())).join('');

const S = (cat: CoolCategory, name: string, convert: (t: string) => string): CoolStyle => ({
  slug: name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, ''), name, cat, convert,
});

const blueBox = (text: string): string =>
  text
    .split(' ')
    .map((word) =>
      [...word]
        .map((ch) =>
          /[a-z]/i.test(ch)
            ? String.fromCodePoint(0x1f1e6 + ch.toUpperCase().charCodeAt(0) - 65)
            : ch
        )
        .join(' ')
    )
    .join('   ');


export const COOL_STYLES: CoolStyle[] = [
  // Cool
  S('cool', 'Blue Box', blueBox),
  S('cool', 'Bubble Text', bubble),
  S('cool', 'Black Bubble', off(0x1f150, 0x1f150)),
  S('cool', 'Square Text', off(0x1f130, 0x1f130)),
  S('cool', 'Dark Square', off(0x1f170, 0x1f170)),
  S('cool', 'Glitch Zalgo', glitch('medium')),
  S('cool', 'Urban Dark', lowerUpper('αв¢∂єƒGнιJкℓмησρQяѕтυνωχγZ', 'αв¢∂єƒgнιjкℓмησρqяѕтυνωχγz')),
  S('cool', 'Smooth Cool', lowerUpper('ąҍƈɖɛʄɠɦıʝƙʟʍŋơPQʀʂƭųʋῳXყʑ', 'ąҍƈɖɛʄɠɦıʝƙʟʍŋơpqʀʂƭųʋῳxყʑ')),
  S('cool', 'Vintage Cool', lowerUpper('ꋬꌃꉓꁕꏂꊰꍌꂾꀤꀭꀘꒊꂵꋊꄲꉣQꋪꌚꓔꐇꀰꅐꉧꌩꁴ', 'ꋬꌃꉓꁕꏂꊰꍌꂾꀤꀭꀘꒊꂵꋊꄲꉣqꋪꌚꓔꐇꀰꅐꉧꌩꁴ')),
  S('cool', 'Wide Text', off(0xff21, 0xff41, 0xff10)),
  S('cool', 'Double Struck', doubleStruck),
  S('cool', 'Fraktur Cool', fraktur),
  S('cool', 'Small Caps', smallCaps),
  S('cool', 'Curve', both('ᗩᗷᑕᗪEᖴGᕼIᒍKᒪᗰᑎOᑭᑫᖇᔕTᑌᐯᗯ᙭Yᘔ')),

  // Cute & Aesthetic
  S('cute', 'Heart Ribbon', (t) => `୨♡୧ ${t} ୨♡୧`),
  S('cute', 'Sparkle Trail', wrap('✧･ﾟ: *', script, '* :･ﾟ✧')),
  S('cute', 'Star Dust', (t) => `⋆｡˚ ${t} ˚｡⋆`),
  S('cute', 'Soft Bow', wrap('⋆˚࿔ ', smallCaps, ' 𝜗𝜚˚⋆')),
  S('cute', 'Bubble Love', wrap('♡ ', bubble, ' ♡')),
  S('cute', 'Flower Bed', wrap('✿ ', boldScript, ' ✿')),
  S('cute', 'Moonlight', wrap('☾⋆ ', sansItalic, ' ⋆☽')),
  S('cute', 'Cloud Nine', wrap('☁︎ ', superscript, ' ☁︎')),
  S('cute', 'Angel Wings', wrap('꧁༺ ', boldScript, ' ༻꧂')),
  S('cute', 'Pastel Frame', wrap('ʚ ', doubleStruck, ' ɞ')),
  S('cute', 'Love Note', wrap('💌 ', italic, ' ♡')),
  S('cute', 'Tiny Stars', (t) => `⊹ ࣪ ˖ ${perChar('˖')(t)} ⊹`),
  S('cute', 'Kawaii Face', wrap('(｡♥‿♥｡) ', smallCaps, '')),
  S('cute', 'Cherry Pop', wrap('🍒 ', boldItalic, ' 🍒')),
  S('cute', 'Lace Hearts', perChar('♡')),
  S('cute', 'Butterfly', wrap('Ƹ̵̡Ӝ̵̨̄Ʒ ', script, ' Ƹ̵̡Ӝ̵̨̄Ʒ')),

  // Bold & Classic
  S('bold', 'Royal Script', boldScript),
  S('bold', 'Ink Italic', italic),
  S('bold', 'Heavy Serif', off(0x1d400, 0x1d41a, 0x1d7ce)),
  S('bold', 'Heavy Sans', off(0x1d5d4, 0x1d5ee, 0x1d7ec)),
  S('bold', 'Sport Slant', off(0x1d63c, 0x1d656)),
  S('bold', 'Typewriter', off(0x1d670, 0x1d68a, 0x1d7f6)),
  S('bold', 'Dark Gothic', boldFraktur),
  S('bold', 'Liquid Caps', lowerUpper('ɅƁƇƊƐƑƓӇƗɈƘȽṂƝƟƤǪƦƧƬƱƲƜӼƳƵ', 'ʌɞᴄᴅɛʄɢʜɪᴊᴋʟᴍɴɵᴘɋʀꜱᴛᴜᴠᴡҳʏᴢ')),
  S('bold', 'Greek Vibe', both('αв¢∂єƒgнιנкℓмησρqяѕтυνωχуz')),
  S('bold', 'Tribal Stone', lowerUpper('ᎪᏴᏟᎠᎬᏰᎶᎻᏆᎫᏦᏞᎷᏁᎾᏢᏅᎡᏚᎢᏬᏉᏔХᎽᏃ', 'ꮧꮟꮯꭰꮛꭶꮐꮒꮖꭻꮶꮭꮇꮑꮻꮲꭴꮢꮪꮦꮜꮩꮃꭓꮍꮓ')),
  S('bold', 'Curvy Wave', both('ꪖ᥇ᥴᦔꫀᠻᧁꫝ꠸꠹ᛕꪶꪑꪀꪮρ𝘲𝘳𝘴𝓽ꪊꪜ᭙᥊ꪗɀ')),
  S('bold', 'Ink Brush', both('卂乃匚ᗪ乇千Ꮆ卄丨ﾌҜㄥ爪几ㄖ卩Ɋ尺丂ㄒㄩᐯ山乂ㄚ乙')),

  // Glitch & Weird
  S('weird', 'Upside Down', upsideDown),
  S('weird', 'Mirror Text', mirror),
  S('weird', 'Strike Out', combine('\u0336')),
  S('weird', 'Slash Through', combine('\u0338')),
  S('weird', 'Underline', combine('\u0332')),
  S('weird', 'Double Under', combine('\u0333')),
  S('weird', 'Dot Gothic', (t) => combine('\u0324')(boldFraktur(t))),
  S('weird', 'Over & Under', combine('\u0332\u0305')),
  S('weird', 'Light Glitch', glitch('light')),
  S('weird', 'Heavy Glitch', glitch('heavy')),
  S('weird', 'Wavy', combine('\u0330\u0303')),
  S('weird', 'Crossed', combine('\u033d')),
  S('weird', 'Flip Flop', alt),
  S('weird', 'Boxed In', (t) => Array.from(t).map((c) => (/\s/.test(c) ? c : `[\u0332\u0305${c}\u0332\u0305]`)).join('')),
  S('weird', 'Alien Script', both('ꋬꌃꉓꀸꍟꎇꁅꃅꀤꀭꀘ꒒ꂵꈤꂦꉣꆰꋪꌗ꓄ꀎꃴꅏꊼꌩꁴ')),
];
