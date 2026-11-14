// Меню и позиция шапки. URL берёт из routes, а не пишет строками

// src/projects/bb/data/header.ts
import { pathOf } from './routes';

type Link = { name: string; url: string };
type Group = { name: string; children: Link[] };

const links: (Link | Group)[] = [
  { name: 'home', url: pathOf.home }, // pathOf.home не скомпилируется, если ключа нет в routes.ts
  { name: 'features', url: pathOf.features },
  {
    name: 'Информация',
    children: [
      { name: 'Доставка', url: pathOf.delivery },
      { name: 'Гарантия', url: pathOf.warranty },
      { name: 'Сертификаты', url: pathOf.certificates },
    ],
  },
  { name: 'pricing', url: pathOf.pricing },
];

export const header = {
  links,
  position: 'static' as const, // 'static' | 'overlay' | 'sticky'
  shadow: false,
};

/**
 * Опечатка в URL невозможна — pathOf.home не скомпилируется, если ключа нет.
 *
 * Переименование маршрута — меняете одну строку в routes.ts, и меню подхватывает. Компилятор подскажет все места.
 *
 * Формат слэша — задан в routes.ts, header.ts его не повторяет.
 *
 * «URL без meta» или «meta без URL» ловит satisfies в routes.ts + meta.ts.
 */
