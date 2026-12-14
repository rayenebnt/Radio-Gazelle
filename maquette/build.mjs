/* Assemble la maquette en un seul fichier autonome : maquette/index.html
   Usage : node maquette/build.mjs */
import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const src = join(here, 'src');
const read = (p) => readFileSync(p, 'utf8');

const css = readdirSync(join(src, 'css')).filter((f) => f.endsWith('.css')).sort()
  .map((f) => '/* ' + f + ' */\n' + read(join(src, 'css', f))).join('\n');

const JS = ['prayer', 'data', 'i18n', 'icons', 'core', 'ui', 'pages-home', 'pages-more', 'overlays', 'app'];
const js = JS.map((f) => '/* ' + f + '.js */\n' + read(join(src, 'js', f + '.js'))).join('\n')
  .replace(/<\/script/gi, '<\\/script');

const ARABIC = 'U+0600-06FF, U+0750-077F, U+0870-088E, U+0890-0891, U+0898-08E1, U+08E3-08FF, U+200C-200E, U+2010-2011, U+204F, U+2E41, U+FB50-FDFF, U+FE70-FE74, U+FE76-FEFC';
const FONTS = [
  ['Montserrat', 'montserrat.woff2', '100 900'],
  ['Inter', 'inter.woff2', '100 900'],
  ['Cairo', 'cairo-arabic.woff2', '200 1000', ARABIC],
  ['IBM Plex Sans Arabic', 'plex-arabic-400.woff2', '400'],
  ['IBM Plex Sans Arabic', 'plex-arabic-600.woff2', '600 700'],
  ['Noto Sans Tifinagh', 'noto-sans-tifinagh.woff2', '400'],
  ['Caveat Brush', 'caveat-brush.woff2', '400']
];
const fonts = FONTS.map(([family, file, weight, range]) => {
  const b64 = readFileSync(join(here, 'fonts', file)).toString('base64');
  return "@font-face{font-family:'" + family + "';src:url(data:font/woff2;base64," + b64 + ") format('woff2');font-weight:" + weight +
    ';font-style:normal;font-display:swap;' + (range ? 'unicode-range:' + range + ';' : '') + '}';
}).join('\n');

/* Favicon : le logo (provisoire) dessiné par icons.js */
globalThis.window = globalThis;
const require = createRequire(import.meta.url);
require(join(src, 'js', 'icons.js'));
const mark = globalThis.GZIcons.logoMark('').replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" ');
const favicon = 'data:image/svg+xml,' + encodeURIComponent(mark);

const out = read(join(src, 'index.html'))
  .replace('<!--FAVICON-->', () => favicon)
  .replace('<!--FONTS-->', () => fonts)
  .replace('<!--CSS-->', () => css)
  .replace('<!--JS-->', () => js);
writeFileSync(join(here, 'index.html'), out);
console.log('maquette/index.html : ' + (out.length / 1024).toFixed(0) + ' Ko');
