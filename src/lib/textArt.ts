// Text art (ASCII art) generator: renders text with FIGlet fonts, entirely in the browser.
// Needs the "figlet" npm package (npm i figlet). Font files live in ./figletFonts and are loaded lazily.
// Only fonts made of plain ASCII characters are used, so every result copies and pastes cleanly
// (block and box-drawing fonts such as ANSI Regular/Shadow were left out on purpose).
// Style names are the labels shown on the page; `font` is the FIGlet font that produces that look.

export interface TextArtStyle { name: string; font: string; }

export const TEXT_ART_STYLES: TextArtStyle[] = [
  { name: 'Text art', font: 'Standard' },
  { name: 'Standard text art', font: 'Big' },
  { name: 'Squared letters', font: 'Bulbhead' },
  { name: 'Shadows', font: 'Rectangles' },
  { name: 'Rectangles', font: 'Ogre' },
  { name: 'Ogre', font: 'Italic' },
  { name: 'Italic letters', font: 'Slant' },
  { name: 'Slant', font: 'Small' },
  { name: 'Small letters', font: 'Stick-Letters' },
  { name: 'Stick letters', font: 'Sub-Zero' },
  { name: 'Sub-Zero', font: '3D-ASCII' },
  { name: '3D text art', font: 'Ivrit' },
  { name: 'Block letters', font: 'AMC-3-Line' },
  { name: 'Lines and dots', font: 'Broadway-KB' },
  { name: 'Broadway letters', font: 'Acrobatic' },
  { name: 'Acrobats', font: 'Serifcap' },
];

// Vite inlines each .flf as a string, and only when this module is imported.
const loaders = import.meta.glob('./figletFonts/*.flf', { query: '?raw', import: 'default' }) as Record<string, () => Promise<string>>;

let figletPromise: Promise<any> | null = null;
const loaded = new Set<string>();

async function engine(font: string): Promise<any> {
  figletPromise ??= import('figlet').then((m) => m.default ?? m);
  const figlet = await figletPromise;
  if (!loaded.has(font)) {
    const load = loaders[`./figletFonts/${font}.flf`];
    figlet.parseFont(font, await load());
    loaded.add(font);
  }
  return figlet;
}

// Renders one line or several. Trailing spaces are trimmed so the copied text stays clean.
export async function renderTextArt(text: string, font: string): Promise<string> {
  const figlet = await engine(font);
  const out: string = figlet.textSync(text, { font, width: 4000, whitespaceBreak: false });
  return out.split('\n').map((l) => l.replace(/\s+$/, '')).join('\n').replace(/^\n+|\n+$/g, '');
}
