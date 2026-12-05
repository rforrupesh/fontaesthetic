// After the build, add the site's pages (tools, home, about ...) to each search page,
// using every page's own <title> and meta description. Blog posts are already in the data.
// Note: runs on `astro build` only, so `astro dev` search shows posts only.
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const decode = (s) =>
  s.replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)))
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
    .replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');

export default function searchPages() {
  return {
    name: 'search-pages',
    hooks: {
      'astro:build:done': ({ dir, pages }) => {
        const out = fileURLToPath(dir);
        const byLang = {};
        const searchFiles = [];
        for (const { pathname } of pages) {
          const parts = pathname.split('/').filter(Boolean);
          const lang = parts[0]?.length === 2 ? parts.shift() : 'en';
          // blog posts are already in the search data; 404 and noindex pages stay out
          const isPost = parts[0] === 'blog' && parts.length === 2 && !/^\d+$/.test(parts[1]);
          if (isPost || parts[0] === '404') continue;
          const file = out + pathname.replace(/\/?$/, pathname ? '/' : '') + 'index.html';
          if (parts[0] === 'search') {
            searchFiles.push({ lang, file });
            continue;
          }
          const html = readFileSync(file, 'utf8');
          if (/<meta name="robots" content="noindex/.test(html)) continue;
          const title = decode(html.match(/<title>([^<]*)<\/title>/)?.[1] ?? '');
          const description = decode(html.match(/<meta name="description" content="([^"]*)"/)?.[1] ?? '');
          // about, contact, blog lists, categories, authors: shown after tools and posts
          const low = ['about', 'contact', 'privacy-policy', 'blog'].includes(parts[0]);
          (byLang[lang] ??= { top: [], low: [] })[low ? 'low' : 'top'].push({
            title,
            description,
            url: '/' + pathname.replace(/^\/|\/$/g, '') + (pathname ? '/' : ''),
            // NFKC turns fancy Unicode letters into normal ones, so they are searchable
            text: `${title} ${description} ${parts.join(' ')}`.normalize('NFKC').toLowerCase(),
          });
        }
        for (const { lang, file } of searchFiles) {
          const html = readFileSync(file, 'utf8').replace(
            /(<script type="application\/json" id="search-data">)([\s\S]*?)(<\/script>)/,
            (_, open, json, close) =>
              open + JSON.stringify([...(byLang[lang]?.top ?? []), ...JSON.parse(json), ...(byLang[lang]?.low ?? [])]).replace(/</g, '\\u003c') + close,
          );
          writeFileSync(file, html);
        }
      },
    },
  };
}
