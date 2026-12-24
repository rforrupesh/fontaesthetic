// Text for the Instagram Fonts tool UI. The long article below the tool is written by hand
// in the page file (src/pages/instagram-fonts.astro). English only for now.

export interface InstagramFontsText {
  nav: string; // breadcrumb
  title: string; // <title>
  description: string;
  h1: string;
  subtitle: string;
  label: string;
  placeholder: string;
  sample: string; // default text shown before the visitor types
  styles: string;
  copy: string;
  copied: string;
  copyAria: string; // {style}
  note: string;
}

const T: Record<string, InstagramFontsText> = {
  en: {
    nav: 'Instagram Fonts',
    title: 'Instagram Fonts Generator (𝓬𝓸𝓹𝔂 𝕒𝕟𝕕 𝓅𝒶𝓈𝓉𝑒)',
    description: 'Free Instagram fonts generator. Type your text, preview cursive, bold, aesthetic and more styles live, then copy and paste into your Instagram bio, captions and comments.',
    h1: 'Instagram Fonts Generator',
    subtitle: 'Type your text, pick a stylish font, and copy it for your Instagram bio, username or caption. Free, no sign-up needed.',
    label: 'Your text', placeholder: 'Type your Instagram bio or caption here', sample: 'Living my best life',
    styles: 'Instagram font styles', copy: 'Copy', copied: 'Copied!', copyAria: 'Copy {style}',
    note: 'These are Unicode characters, not real fonts. Some letters may look different or show as empty boxes on older phones.',
  },
};

export const instagramFontsText = (lang: string): InstagramFontsText => T[lang] ?? T.en;
