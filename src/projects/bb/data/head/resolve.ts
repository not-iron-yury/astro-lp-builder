import { meta } from '@/projects/bb/data';
import { routes, type PageKey } from '@/projects/bb/data/head/routes';
import type { HeadData } from './types';

export function normalizePath(pathname: string): string {
  if (pathname === '/') return '/';
  return pathname.endsWith('/') ? pathname : `${pathname}/`;
}

export function getPageKey(pathname: string): PageKey | null {
  const path = normalizePath(pathname);
  return path in routes ? routes[path as keyof typeof routes] : null;
}

export function getHeadData(pathname: string): HeadData {
  const key = getPageKey(pathname);
  if (!key) throw new Error(`Отсутствуют мета-данные для ${Astro.url.pathname}`);
  return meta[key];
}
