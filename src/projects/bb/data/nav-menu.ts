// Меню и позиция шапки. URL берёт из routes (не пишем руками!).

import { pathOf } from './head/routes';

type Link = { name: string; url: string };
type Group = { name: string; children: Link[] };

const links: (Link | Group)[] = [
  { name: 'Главная', url: pathOf.home },
  {
    name: 'категории',
    children: [
      { name: 'Распашонки', url: '' },
      { name: 'Большие', url: '' },
      { name: 'Маленькие', url: '' },
      { name: 'Утеплённые', url: '' },
      { name: 'Летние', url: '' },
      { name: 'С дровником', url: '' },
      { name: 'С верандой', url: '' },
      { name: 'С сайдингом', url: '' },
      { name: 'Сараи', url: '' },
      { name: 'Металлические', url: '' },
      { name: 'Домики', url: '' },
    ],
  },
  {
    name: 'размеры',
    children: [
      { name: '3 на 3', url: '' },
      { name: '3 на 4', url: '' },
      { name: '4 на 4', url: '' },
      { name: '4 на 5', url: '' },
      { name: '4 на 7', url: '' },
      { name: '4 на 8', url: '' },
      { name: '5 на 2,3', url: '' },
      { name: '5 на 3', url: '' },
      { name: '5 на 5', url: '' },
      { name: '6 на 2,3', url: '' },
      { name: '6 на 3', url: '' },
      { name: '6 на 4', url: '' },
      { name: '6 на 5', url: '' },
      { name: '6 на 6', url: '' },
      { name: '6 на 7', url: '' },
      { name: '6 на 8', url: '' },
      { name: '7 на 2,3', url: '' },
      { name: '7 на 3', url: '' },
      { name: '7 на 7', url: '' },
      { name: '8 на 3', url: '' },
    ],
  },

  { name: 'доставка', url: '' },
  { name: 'сборка на участке', url: '' },
  { name: 'Каталог', url: '' },
  { name: 'Контакты', url: '' },
];

// const links: (Link | Group)[] = [
//   { name: 'home', url: pathOf.home }, // pathOf.home не скомпилируется, если ключа нет в routes.ts
//   { name: 'features', url: pathOf.features },
//   {
//     name: 'Информация',
//     children: [
//       { name: 'Доставка', url: pathOf.delivery },
//       { name: 'Гарантия', url: pathOf.warranty },
//       { name: 'Сертификаты', url: pathOf.certificates },
//     ],
//   },
//   { name: 'pricing', url: pathOf.pricing },
// ];

export const navMenu = {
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
