# Использование

Компонент принимает:

- Массив faqItems
- class (опционально)

```ASTRO
---

import { Faq1 } from '@/components/blocks/faq/Faq_1';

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
  <Faq1 items={faqItems}>
    <Fragment slot="header">
      <h2 class="text-h2">Вопросы и ответы</h2>
      <p class="text-body text-muted-foreground">Всё, что нужно знать о продукте.</p>
    </Fragment>
  </Faq1>

```
