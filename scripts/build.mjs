import { spawnSync } from 'node:child_process';
import { rename } from 'node:fs/promises';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

/**
 * Исключаем catalog-blocks из итоговой сборки проекта за счет временного переименования
 * https://docs.astro.build/de/guides/routing/?utm_source=chatgpt.com#excluding-pages
 */

const root = resolve(fileURLToPath(new URL('..', import.meta.url)));

const source = resolve(root, 'src/pages/catalog-blocks');
const hidden = resolve(root, 'src/pages/_catalog-blocks');

let renamed = false;

try {
  // Временно исключаем каталог из маршрутизации
  await rename(source, hidden);
  renamed = true;

  // Запускаем обычную сборку Astro
  const result = spawnSync('npx', ['astro', 'build'], {
    cwd: root,
    stdio: 'inherit',
    shell: process.platform === 'win32',
  });

  if (result.error) {
    throw result.error;
  }

  process.exitCode = result.status ?? 1;
} finally {
  // Возвращаем исходное название папки
  if (renamed) {
    await rename(hidden, source);
  }
}
