// Text Art engine. A 5-row pixel font ('#' = filled cell) is drawn with a fill and an empty
// character. No font files are needed: the output is plain text.
// Accents are stripped (É -> E) so French, Spanish, Polish... words still render. Letters
// outside A-Z / 0-9 / the punctuation below are drawn as '?'.

export interface TextArtStyle {
  id: string;
  name: string; // style names stay in English on purpose
  fill: string;
  empty: string;
}

export const FONT: Record<string, string[]> = {
  A: [' ### ', '#   #', '#####', '#   #', '#   #'],
  B: ['#### ', '#   #', '#### ', '#   #', '#### '],
  C: [' ####', '#    ', '#    ', '#    ', ' ####'],
  D: ['#### ', '#   #', '#   #', '#   #', '#### '],
  E: ['#####', '#    ', '#### ', '#    ', '#####'],
  F: ['#####', '#    ', '#### ', '#    ', '#    '],
  G: [' ####', '#    ', '#  ##', '#   #', ' ####'],
  H: ['#   #', '#   #', '#####', '#   #', '#   #'],
  I: ['#####', '  #  ', '  #  ', '  #  ', '#####'],
  J: ['  ###', '   # ', '   # ', '#  # ', ' ##  '],
  K: ['#   #', '#  # ', '###  ', '#  # ', '#   #'],
  L: ['#    ', '#    ', '#    ', '#    ', '#####'],
  M: ['#   #', '## ##', '# # #', '#   #', '#   #'],
  N: ['#   #', '##  #', '# # #', '#  ##', '#   #'],
  O: [' ### ', '#   #', '#   #', '#   #', ' ### '],
  P: ['#### ', '#   #', '#### ', '#    ', '#    '],
  Q: [' ### ', '#   #', '# # #', '#  # ', ' ## #'],
  R: ['#### ', '#   #', '#### ', '#  # ', '#   #'],
  S: [' ####', '#    ', ' ### ', '    #', '#### '],
  T: ['#####', '  #  ', '  #  ', '  #  ', '  #  '],
  U: ['#   #', '#   #', '#   #', '#   #', ' ### '],
  V: ['#   #', '#   #', '#   #', ' # # ', '  #  '],
  W: ['#   #', '#   #', '# # #', '## ##', '#   #'],
  X: ['#   #', ' # # ', '  #  ', ' # # ', '#   #'],
  Y: ['#   #', ' # # ', '  #  ', '  #  ', '  #  '],
  Z: ['#####', '   # ', '  #  ', ' #   ', '#####'],
  '0': [' ### ', '#  ##', '# # #', '##  #', ' ### '],
  '1': ['  #  ', ' ##  ', '  #  ', '  #  ', ' ### '],
  '2': [' ### ', '#   #', '  ## ', ' #   ', '#####'],
  '3': ['#### ', '    #', ' ### ', '    #', '#### '],
  '4': ['#   #', '#   #', '#####', '    #', '    #'],
  '5': ['#####', '#    ', '#### ', '    #', '#### '],
  '6': [' ### ', '#    ', '#### ', '#   #', ' ### '],
  '7': ['#####', '    #', '   # ', '  #  ', '  #  '],
  '8': [' ### ', '#   #', ' ### ', '#   #', ' ### '],
  '9': [' ### ', '#   #', ' ####', '    #', ' ### '],
  '!': ['#', '#', '#', ' ', '#'],
  '?': [' ### ', '#   #', '  ## ', '     ', '  #  '],
  '.': [' ', ' ', ' ', ' ', '#'],
  ',': [' ', ' ', ' ', '#', '#'],
  ':': [' ', '#', ' ', '#', ' '],
  "'": ['#', '#', ' ', ' ', ' '],
  '-': ['    ', '    ', '####', '    ', '    '],
  '_': ['     ', '     ', '     ', '     ', '#####'],
  '+': ['     ', '  #  ', ' ### ', '  #  ', '     '],
  '/': ['    #', '   # ', '  #  ', ' #   ', '#    '],
  '(': [' #', '# ', '# ', '# ', ' #'],
  ')': ['# ', ' #', ' #', ' #', '# '],
  '#': [' # # ', '#####', ' # # ', '#####', ' # # '],
  ' ': ['   ', '   ', '   ', '   ', '   '],
};

export const TEXT_ART_STYLES: TextArtStyle[] = [
  { id: 'block', name: 'Block', fill: '█', empty: ' ' },
  { id: 'shade', name: 'Shade', fill: '█', empty: '░' },
  { id: 'hash', name: 'Hash', fill: '#', empty: ' ' },
  { id: 'at', name: 'At sign', fill: '@', empty: ' ' },
  { id: 'star', name: 'Star', fill: '*', empty: ' ' },
  { id: 'dotted', name: 'Dotted', fill: '@', empty: '.' },
];

const EXTRA: Record<string, string> = { 'ł': 'l', 'Ł': 'L', 'đ': 'd', 'Đ': 'D', 'ı': 'i', 'İ': 'I', 'ß': 'SS', 'æ': 'AE', 'Æ': 'AE', 'ø': 'O', 'Ø': 'O' };

const clean = (s: string): string =>
  Array.from(s)
    .map((c) => EXTRA[c] ?? c)
    .join('')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toUpperCase();

/** One line of text -> 5 rows of art. */
export function renderLine(line: string, fill: string, empty: string): string {
  const rows = ['', '', '', '', ''];
  for (const ch of Array.from(clean(line))) {
    const g = FONT[ch] ?? FONT['?'];
    for (let r = 0; r < 5; r++) {
      rows[r] += Array.from(g[r]).map((c) => (c === '#' ? fill : empty)).join('') + empty;
    }
  }
  return rows.map((r) => (empty === ' ' ? r.trimEnd() : r)).join('\n');
}

/** Whole textarea value: every non-empty line becomes its own banner. */
export function renderText(text: string, fill: string, empty: string): string {
  return text
    .split('\n')
    .filter((l) => l.trim() !== '')
    .map((l) => renderLine(l, fill, empty))
    .join('\n\n');
}

// ---- Ready-made text art (language independent) ----
export const FACES: string[] = [
  String.raw`¯\_(ツ)_/¯`,
  '(╯°□°)╯︵ ┻━┻',
  '┬─┬ノ( º _ ºノ)',
  '( ͡° ͜ʖ ͡°)',
  'ʕ•ᴥ•ʔ',
  '(づ｡◕‿‿◕｡)づ',
  'ಠ_ಠ',
  '(•‿•)',
  '(ノ◕ヮ◕)ノ*:･ﾟ✧',
  '(｡♥‿♥｡)',
  '٩(◕‿◕｡)۶',
  '(¬‿¬)',
];

// Same order as TextArtText.artNames.
export const ART: string[] = [
  String.raw` /\_/\
( o.o )
 > ^ <`,
  `  ***   ***
 ***** *****
 ***********
  *********
   *******
    *****
     ***
      *`,
  String.raw`   ( (
    ) )
  ........
  |      |]
  \      /
   '----'`,
  String.raw` (\_/)
 (o.o)
 (> <)`,
  `    *
   ***
  *****
 *******
  *****
 ***   ***`,
];

export const DIVIDERS: string[] = [
  '════════ ✦ ════════',
  '┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈',
  '·.·´¯`·.·•·.·´¯`·.·',
  '▁ ▂ ▃ ▄ ▅ ▆ ▇ █ ▇ ▆ ▅ ▄ ▃ ▂ ▁',
  '— ⋆⋅☆⋅⋆ —',
  '╔═══════════╗\n║  ✦ ✦ ✦ ✦  ║\n╚═══════════╝',
];
