import { meta } from '@/projects/bb/data';
import { routes, type PageKey } from '@/projects/bb/data/head/routes';
import type { HeadData } from './types';

export function normalizePath(pathname: string): string {
  // 1. Декодируем (безопасно)
  let decoded: string;
  try {
    decoded = decodeURIComponent(pathname);
  } catch {
    decoded = pathname; // битые %-последовательности — оставляем как есть
  }

  // 2. Корень — отдельный случай (как в текущей логике)
  if (decoded === '/') return '/';

  // 3. Единый trailing slash
  return decoded.endsWith('/') ? decoded : `${decoded}/`;
}

export function getPageKey(pathname: string): PageKey | null {
  const path = normalizePath(pathname);
  return path in routes ? routes[path as keyof typeof routes] : null;
}

export function getPathname(url: URL): string {
  try {
    return decodeURIComponent(url.pathname);
  } catch {
    return url.pathname;
  }
}

export function getHeadData(pathname: string): HeadData {
  const normalized = normalizePath(pathname);
  console.log(normalized);
  const key = getPageKey(normalized);
  if (!key) throw new Error(`Отсутствуют мета-данные для ${normalized}`);
  return meta[key];
}
