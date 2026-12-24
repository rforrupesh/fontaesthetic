// Instagram styles: a hand-picked set from fontStyles.ts (so the alphabets live in one place),
// plus a few decorated styles that suit bios and captions.
import { FONT_STYLES, convert, type FontStyle } from './fontStyles';

export interface InstagramStyle {
  slug: string;
  name: string;
  convert: (text: string) => string;
}

const byName = new Map<string, FontStyle>(FONT_STYLES.map((s) => [s.name, s]));

const apply = (name: string, text: string): string => {
  const style = byName.get(name);
  if (!style) throw new Error(`Unknown font style: ${name}`);
  return convert(text, style);
};

const PLAIN = [
  'Bold Script', 'Script', 'Double Struck', 'Sans Bold', 'Bold', 'Sans Bold Italic', 'Bold Italic',
  'Sans Italic', 'Italic', 'Sans Serif', 'Bold Gothic', 'Fraktur', 'Monospace', 'Small Caps', 'Wide',
  'Circled', 'Filled Circles', 'Squared', 'Squared Outline', 'Underline', 'Strikethrough', 'Upside Down',
];

// [name, base style, before, after]
const DECORATED: [string, string, string, string][] = [
  ['Aesthetic Sparkles', 'Bold Script', '✧･ﾟ: ', ' :･ﾟ✧'],
  ['Cute Hearts', 'Script', '♡ ', ' ♡'],
  ['Flower Bio', 'Double Struck', '✿ ', ' ✿'],
  ['Royal Frame', 'Bold Gothic', '꧁ ', ' ꧂'],
  ['Star Caption', 'Sans Bold', '★ ', ' ★'],
  ['Soft Moon', 'Small Caps', '⋆｡°✩ ', ' ✩°｡⋆'],
];

const slug = (name: string) => name.toLowerCase().replace(/[^a-z0-9]+/g, '-');

// Blue Box: Regional Indicator letters (🇦-🇿), the blue tiles seen on Instagram/X.
// A space between letters stops two of them pairing up into a flag emoji.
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



export const INSTAGRAM_STYLES: InstagramStyle[] = [
  ...PLAIN.map((name) => ({ slug: slug(name), name, convert: (t: string) => apply(name, t) })),
  { slug: 'blue-box', name: 'Blue Box', convert: blueBox },
  ...DECORATED.map(([name, base, pre, post]) => ({
    slug: slug(name), name, convert: (t: string) => pre + apply(base, t) + post,
  })),
];
