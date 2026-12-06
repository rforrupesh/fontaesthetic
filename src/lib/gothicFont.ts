// Gothic (blackletter / Fraktur) text from the Unicode Mathematical Alphanumeric Symbols block.
// Letters A to Z and a to z are swapped for Fraktur look-alikes; everything else stays as typed.

export interface GothicStyle {
  id: 'bold' | 'light';
  upper: number; // code point for "A"
  lower: number; // code point for "a"
  holes?: Record<string, number>; // letters Unicode placed elsewhere (light Fraktur only)
}

export const GOTHIC_STYLES: GothicStyle[] = [
  // 𝕬 𝕭 … 𝖆 𝖇 …
  { id: 'bold', upper: 0x1d56c, lower: 0x1d586 },
  // 𝔄 𝔅 … 𝔞 𝔟 …  (C, H, I, R and Z live in the Letterlike Symbols block: ℭ ℌ ℑ ℜ ℨ)
  { id: 'light', upper: 0x1d504, lower: 0x1d51e, holes: { C: 0x212d, H: 0x210c, I: 0x2111, R: 0x211c, Z: 0x2128 } },
];

export const gothicText = (text: string, style: GothicStyle): string =>
  Array.from(text, (c) => {
    const hole = style.holes?.[c];
    if (hole) return String.fromCodePoint(hole);
    if (c >= 'A' && c <= 'Z') return String.fromCodePoint(style.upper + c.charCodeAt(0) - 65);
    if (c >= 'a' && c <= 'z') return String.fromCodePoint(style.lower + c.charCodeAt(0) - 97);
    return c;
  }).join('');
