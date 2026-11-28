# Использование

Компонент принимает:

- Массив faqItems
- cols (опционально) - количество колонок в сетке на большом экране - 2 или 3 (дефолт)
- class (опционально)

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

<!-- Заголовок через slot -->
  <Faq2 items={faqItems} cols={2}>
    <Fragment slot="header">
      <h2 class="text-h2">Вопросы и ответы</h2>
      <p class="text-body text-muted-foreground">Всё, что нужно знать о продукте.</p>
    </Fragment>
  </Faq2>

```
