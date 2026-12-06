// Bubble text: swaps letters (and in some styles digits) for Unicode characters that look like bubbles.
// Every style is a plain code-point offset from A or a, so no lookup tables are needed.

export interface BubbleStyle {
  id: 'circle' | 'filled' | 'squared' | 'negsq' | 'paren';
  upper: number;          // code point for "A"
  lower?: number;         // code point for "a"; when missing, lowercase maps to the capitals
  digits?: (d: number) => string | undefined; // d is 0 to 9
}

const cp = (n: number) => String.fromCodePoint(n);

export const BUBBLE_STYLES: BubbleStyle[] = [
  // ⓐ ⓑ … and Ⓐ Ⓑ …, digits ⓪ ① ② …
  { id: 'circle', upper: 0x24b6, lower: 0x24d0, digits: (d) => cp(d === 0 ? 0x24ea : 0x2460 + d - 1) },
  // 🅐 🅑 … (capitals only), digits ⓿ ❶ ❷ …
  { id: 'filled', upper: 0x1f150, digits: (d) => cp(d === 0 ? 0x24ff : 0x2776 + d - 1) },
  // 🄰 🄱 … (capitals only), no digits
  { id: 'squared', upper: 0x1f130 },
  // 🅰 🅱 … (capitals only), no digits
  { id: 'negsq', upper: 0x1f170 },
  // ⒜ ⒝ … and 🄐 🄑 …, digits ⑴ ⑵ … (no zero)
  { id: 'paren', upper: 0x1f110, lower: 0x249c, digits: (d) => (d === 0 ? undefined : cp(0x2474 + d - 1)) },
];

export const bubbleText = (text: string, style: BubbleStyle): string =>
  Array.from(text, (c) => {
    if (c >= 'A' && c <= 'Z') return cp(style.upper + c.charCodeAt(0) - 65);
    if (c >= 'a' && c <= 'z') return cp((style.lower ?? style.upper) + c.charCodeAt(0) - 97);
    if (c >= '0' && c <= '9' && style.digits) return style.digits(c.charCodeAt(0) - 48) ?? c;
    return c;
  }).join('');
