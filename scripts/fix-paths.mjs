import * as cheerio from 'cheerio';
import fs from 'node:fs/promises';
import path from 'node:path';
import postcss from 'postcss';
import valueParser from 'postcss-value-parser';

const DIST_DIR = path.resolve('dist');

// Получаем все файлы рекурсивно
async function getFiles(dir) {
  const entries = await fs.readdir(dir, { withFileTypes: true });
  const result = [];

  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);

    if (entry.isDirectory()) {
      result.push(...(await getFiles(fullPath)));
    } else {
      result.push(fullPath);
    }
  }

  return result;
}

// Преобразуем абсолютный локальный URL в относительный
function toRelativeUrl(url, filePath) {
  if (
    typeof url !== 'string' ||
    !url.startsWith('/') ||
    url.startsWith('//') ||
    url.startsWith('/#')
  ) {
    return url;
  }

  // Отделяем query string и hash
  const match = url.match(/^([^?#]*)(\?[^#]*)?(#.*)?$/);

  if (!match) return url;

  const [, pathname, query = '', hash = ''] = match;

  const fileDir = path.relative(DIST_DIR, path.dirname(filePath)).split(path.sep).join('/');

  const relativePath = path.posix.relative(fileDir || '.', pathname.slice(1));

  const result = relativePath.startsWith('.') ? relativePath : `./${relativePath}`;

  return `${result}${query}${hash}`;
}

// Обрабатываем url() внутри CSS и inline styles
function rewriteCssValue(value, filePath) {
  const parsed = valueParser(value);

  parsed.walk((node) => {
    if (node.type === 'function' && node.value.toLowerCase() === 'url') {
      const urlNode = node.nodes.find((item) => item.type === 'string' || item.type === 'word');

      if (urlNode) {
        urlNode.value = toRelativeUrl(urlNode.value, filePath);
      }
    }
  });

  return parsed.toString();
}

// Обрабатываем CSS
async function processCss(filePath) {
  const css = await fs.readFile(filePath, 'utf8');

  const root = postcss.parse(css, { from: filePath });

  root.walkDecls((decl) => {
    decl.value = rewriteCssValue(decl.value, filePath);
  });

  // @import "/styles/example.css"
  root.walkAtRules('import', (rule) => {
    rule.params = rewriteCssValue(rule.params, filePath);
  });

  await fs.writeFile(filePath, root.toString(), 'utf8');
}

// Обрабатываем srcset
function rewriteSrcset(value, filePath) {
  // URL в srcset заканчивается пробелом или разделителем-кандидатом.
  // Data URL с запятой внутри сохраняется.
  return value.replace(/(^|[\s,])([^\s,]+)(?=\s|,|$)/g, (match, prefix, url) => {
    return prefix + toRelativeUrl(url, filePath);
  });
}

// Обрабатываем HTML
async function processHtml(filePath) {
  const html = await fs.readFile(filePath, 'utf8');

  const $ = cheerio.load(html, {
    decodeEntities: false,
  });

  // Атрибуты, содержащие адреса ресурсов
  const resourceAttributes = ['src', 'poster', 'data', 'xlink:href'];

  for (const attribute of resourceAttributes) {
    $('*').each((_, element) => {
      const value = $(element).attr(attribute);

      if (value) {
        $(element).attr(attribute, toRelativeUrl(value, filePath));
      }
    });
  }

  // href обрабатываем только у link, не затрагивая ссылки навигации
  $('link[href]').each((_, element) => {
    const value = $(element).attr('href');

    $(element).attr('href', toRelativeUrl(value, filePath));
  });

  // Адаптивные изображения
  $('[srcset]').each((_, element) => {
    const value = $(element).attr('srcset');

    $(element).attr('srcset', rewriteSrcset(value, filePath));
  });

  // Inline CSS
  $('[style]').each((_, element) => {
    const value = $(element).attr('style');

    $(element).attr('style', rewriteCssValue(value, filePath));
  });

  // CSS внутри style
  $('style').each((_, element) => {
    const value = $(element).html();

    if (value) {
      const root = postcss.parse(value);

      root.walkDecls((decl) => {
        decl.value = rewriteCssValue(decl.value, filePath);
      });

      $(element).text(root.toString());
    }
  });

  // Обрабатываем JSON/JS внутри <script>
  $('script').each((_, element) => {
    const content = $(element).html();
    if (!content) return;

    const fixed = content.replace(
      /(["'])\/(_astro\/[^"']+)\1/g,
      (match, quote, rest) => `${quote}${toRelativeUrl('/' + rest, filePath)}${quote}`
    );

    if (fixed !== content) {
      $(element).text(fixed);
    }
  });

  // Обрабатываем data-* атрибуты с путями
  $('*').each((_, element) => {
    const attrs = element.attribs || {};
    for (const [name, value] of Object.entries(attrs)) {
      if (name.startsWith('data-') && typeof value === 'string' && value.startsWith('/')) {
        $(element).attr(name, toRelativeUrl(value, filePath));
      }
    }
  });

  await fs.writeFile(filePath, $.html(), 'utf8');
}

// Главная функция
async function main() {
  const files = await getFiles(DIST_DIR);

  let htmlCount = 0;
  let cssCount = 0;

  for (const file of files) {
    const extension = path.extname(file).toLowerCase();

    if (extension === '.html') {
      await processHtml(file);
      htmlCount++;
    }

    if (extension === '.css') {
      await processCss(file);
      cssCount++;
    }
  }

  console.log('Постобработка dist завершена.');
  console.log(`HTML обработано: ${htmlCount}`);
  console.log(`CSS обработано: ${cssCount}`);
}

main().catch((error) => {
  console.error('Ошибка постобработки:', error);
  process.exit(1);
});
