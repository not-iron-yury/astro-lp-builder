# Использование

FAQ2 - сетка

Принимает:

- Массив faqItems
- cols (опционально) - количество колонок в сетке на большом экране - 2 или 3 (дефолт)
- class (опционально)
- h1 и текст (опционально)

```ASTRO
---

import { Faq2 } from '@/components/blocks/faq/Faq_2';

const faqItems = [
  {
  question: 'How does the product work?',
  answer: 'This is a section of some simple filler text...',
  open: true,
  },
  {
  question: 'What are the features?',
  answer: 'This is a section of some simple filler text...',
  },
  {
  question: 'What about integrations?',
  answer: 'This is a section of some simple filler text...',
  },
  {
  question: 'Is support available?',
  answer: 'This is a section of some simple filler text...',
  },
];
---

  <Faq2 items={faqItems} textData={faqTextData} class=''/> <!-- Заголовок и class опциональные -->
```
