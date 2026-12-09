import type { HeadData } from '@/projects/bb/data/head/types';

export const meta = {
  home: {
    title: 'Первая страница',
    description: 'Описание страницы',
    canonical: '/', // требует абсолютный URL
  },
  raspashonki: {
    title: 'Распашонки',
    description: 'Описание страницы',
    canonical: '/', // требует абсолютный URL
  },
  features: {
    title: 'Вторая страница',
    description: 'Описание страницы',
    canonical: '/', // требует абсолютный URL
  },
  catalog: {
    title: 'Каталог',
    description: 'Описание страницы',
    canonical: '/', // требует абсолютный URL
  },
  delivery: {
    title: 'Доставка',
    description: 'Описание страницы',
    canonical: '/', // требует абсолютный URL
  },
  warranty: {
    title: 'Гарантия',
    description: 'Описание страницы',
    canonical: '/', // требует абсолютный URL
  },
  certificates: {
    title: 'Сертификаты',
    description: 'Описание страницы',
    canonical: '/', // требует абсолютный URL
  },
  pricing: {
    title: 'Цены',
    description: 'Описание страницы',
    canonical: '/', // требует абсолютный URL
  },
} as const satisfies Record<string, HeadData>;

/**
 * satisfies Record<string, HeadData> гарантирует,
 * что каждое значение соответствует контракту head — при росте полей (og, jsonld) компилятор проверит все записи разом.
 */
