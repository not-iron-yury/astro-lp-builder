// Источник мета-данных для head страниц

import type { HeadData } from '@/lib/head/types';

export const meta = {
  home: {
    title: 'Первая страница',
    description: 'Описание страницы',
  },
  features: {
    title: 'Вторая страница',
    description: 'Описание страницы',
  },
  catalog: {
    title: 'Каталог',
    description: 'Описание страницы',
  },
  delivery: {
    title: 'Доставка',
    description: 'Описание страницы',
  },
  warranty: {
    title: 'Гарантия',
    description: 'Описание страницы',
  },
  certificates: {
    title: 'Сертификаты',
    description: 'Описание страницы',
  },
  pricing: {
    title: 'Цены',
    description: 'Описание страницы',
  },
} as const satisfies Record<string, HeadData>;

/**
 * satisfies Record<string, HeadData> гарантирует,
 * что каждое значение соответствует контракту head — при росте полей (og, jsonld) компилятор проверит все записи разом.
 */
