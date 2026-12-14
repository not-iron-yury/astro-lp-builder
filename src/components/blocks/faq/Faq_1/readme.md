# Использование

FAQ1 - аккордеон

Принимает:

- Массив faqItems
- class (опционально)
- h1 и текст (опционально)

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

const faqTextData = {
  title: 'Бытовки для дачи недорого в Москве и Московской области',
  text: 'Типовые модели и изготовление Вашего варианта по цене производителя. Расчет итоговой стоимости прямо по телефону. Объясним каждый пункт сметы.',
};
---


  <Faq1 items={faqItems} textData={faqTextData} class=''/> <!-- Заголовок и class опциональные -->

```
