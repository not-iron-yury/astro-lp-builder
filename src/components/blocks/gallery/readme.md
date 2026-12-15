# Инструкция к компонентам Gallery_1 и Gallery_2

---

## Вариант 1: Ручное управление (ручной srcset)

1. Изображения кладёте в public/images/ и вручную готовите три версии: photo-400.jpg, photo-800.jpg, photo-1600.jpg.
2. Или используете CDN, который умеет отдавать разные размеры по URL.
3. В dist/ — ровно эти файлы, без обработки.

- Плюс: компонент не меняется, можно использовать CDN.
- Минус: ручная работа с размерами, нет webp/avif автоматически.

### Пример использования

```JS [Astro]

import Gallery from '@/components/blocks/gallery/Gallery_1.astro';

const images = [
  {
    thumb: 'https://picsum.photos/id/1015/400/267',
    medium: 'https://picsum.photos/id/1015/800/533',
    full: 'https://picsum.photos/id/1015/1600/1067',
    caption: 'Горная река на рассвете',
    alt: 'Горная река',
    orientation: 'landscape' as const,
  },
  {
    thumb: 'https://picsum.photos/id/1016/400/600',
    medium: 'https://picsum.photos/id/1016/800/1200',
    full: 'https://picsum.photos/id/1016/1600/2400',
    caption: 'Каньон',
    alt: 'Каньон',
    orientation: 'portrait' as const,
  }
];

---
<Gallery images={images} layout="uniform" id="1" />
<Gallery images={images2} layout="uniform" id="2"/>
```

---

## Вариант 2: Автоматическое генерирование webp/avif/jpg

1. Изображения кладёте в src/assets/ — один оригинал на картинку.
2. В компоненте используете getImage() для генерации thumb/medium/full на этапе сборки, или <Picture /> с widths={[400, 800, 1600]}.
3. В dist/ — автоматически сгенерированные webp/avif/jpg нужных размеров.

- Плюс: автоматическая оптимизация, меньше ручной работы.
- Минус: можно использовать только файлы изображений, CDN - нельзя.

### Пример использования

```JS [Astro]

import Gallery from '@/components/blocks/gallery/Gallery_2.astro';
import photo1 from '@/assets/gallery/photo-1.jpg';
import photo2 from '@/assets/gallery/photo-2.jpg';

const images = [
  { src: photo1, alt: 'Горная река', caption: 'Рассвет', orientation: 'landscape' as const },
  { src: photo2, alt: 'Каньон', caption: 'Глубина', orientation: 'portrait' as const },
];
---
<Gallery images={images} layout="uniform" id="1" />
<Gallery images={images2} layout="uniform" id="2"/>
```

---

## Вариант 3: Мини-галерея с авто генерированием webp/avif/jpg

1. Изображения исходник кладёте в src/assets/ — один оригинал на картинку.
2. В компоненте используете getImage() для генерации thumb/medium/full на этапе сборки, или <Picture /> с widths={[400, 800, 1200]}.
3. В dist/ — автоматически сгенерированные webp/avif/jpg нужных размеров.

- Плюс: автоматическая оптимизация, меньше ручной работы.
- Минус: можно использовать только файлы изображений, CDN - нельзя.

layouts:

- mosaic-a и mosaic-b - используют 4 изображения
- mosaic-с - использует 5 изображений

### Пример использования

```JS [Astro]

import Gallery from '@/components/blocks/gallery/Gallery_3.astro';
import photo1 from '@/assets/gallery/photo-1.jpg';
import photo2 from '@/assets/gallery/photo-2.jpg';

const images = [
  { src: photo1, alt: 'Горная река', caption: 'Рассвет' },
  { src: photo2, alt: 'Каньон', caption: 'Глубина' },
];
---
<Gallery images={images} layout="mosaic-b" id="1"/>
<Gallery images={images2} layout="mosaic-a" id="2"/>
```

## Вариант 4: Мини-галерея с авто генерированием webp/avif/jpg

Используется только раскладка mosaic-d из варианта 3.

```JS [Astro]

import Gallery from '@/components/blocks/gallery/Gallery_3.astro';
import photo1 from '@/assets/gallery/photo-1.jpg';
import photo2 from '@/assets/gallery/photo-2.jpg';

const images = [
  { src: photo1, alt: 'Горная река', caption: 'Рассвет' },
  { src: photo2, alt: 'Каньон', caption: 'Глубина' },
];
---
<Gallery images={images} id="1"/>
<Gallery images={images2} id="2"/>
```
