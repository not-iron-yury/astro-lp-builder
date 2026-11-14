// Единственный источник URL

// src/projects/bb/data/routes.ts
import { meta } from './meta';

export type PageKey = keyof typeof meta;

/**
 * Канонический путь → ключ meta.
 * ВСЕГДА со слэшем на конце — это единственное место, где путь задаётся.
 * Дублирование исключено: header.ts и страницы берут URL отсюда.
 */
export const routes = {
  '/': 'home',
  '/features/': 'features',
  '/catalog/': 'catalog',
  '/delivery/': 'delivery',
  '/warranty/': 'warranty',
  '/certificates/': 'certificates',
  '/pricing/': 'pricing',
} as const satisfies Record<string, PageKey>;

export type RoutePath = keyof typeof routes;

// Обратный словарь: ключ → путь. Выводится, руками не пишется.
export const pathOf = Object.fromEntries(
  Object.entries(routes).map(([path, key]) => [key, path])
) as Record<PageKey, RoutePath>;
