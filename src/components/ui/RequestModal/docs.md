# RequestModal — документация

## Что это

Один компонент модального окна с формой заявки. Размещается один раз на странице (в конце <body> или в layout). Все кнопки на странице, которым нужно открыть эту модалку, помечаются атрибутом data-request-btn и data-*-атрибутами с контекстом.

## Как подключить

```astro
---
import RequestModal from '@/components/RequestModal/RequestModal.astro';
---

<RequestModal />
```

## Как назначить кнопку

### Вариант A — заявка на товар (из карточки)

На кнопке CTA в карточке товара:

```astro
<button
  type="button"
  data-request-btn
  data-product-name={product.name}
  data-product-price={String(product.price)}
  data-product-article={product.article}
  data-page-name={pageName}
>
  Оставить заявку
</button>
```

### Вариант B — заявка на консультацию (CTA-блок, обратный звонок)

```astro
<button type="button" data-request-btn data-page-name={pageName}>
  Обратный звонок
</button>
```

Отличие: нет data-product-* → в заявке уйдёт product: null, PHP обработает как консультацию.

## Список атрибутов

| Атрибут              | Обязателен | Что передаёт                           |
| -------------------- | ---------- | -------------------------------------- |
| data-request-btn     | да         | Маркер: «эта кнопка открывает модалку» |
| data-product-name    | для товара | Название товара                        |
| data-product-price   | для товара | Цена (число строкой)                   |
| data-product-article | для товара | Артикул                                |
| data-page-name       | желательно | Название страницы (для письма)         |

Без data-product-name заявка считается консультацией — price и article игнорируются.

## Как это работает

Клик по любой кнопке с data-request-btn ловится делегированием на document — ничего дополнительно подключать не нужно.

Атрибуты кнопки читаются в currentRequest.

Модалка открывается через showModal().

При отправке в mail.php уходит JSON:

```json [Для товаров]
{
  "type": "product",
  "page": "Бытовки распашонки",
  "name": "Иван",
  "tel": "79001234567",
  "product": {
    "name": "Бытовка распашонка 6 × 2,3",
    "price": "300",
    "article": "b-3021"
  }
}
```

```json [Для консультации]
{
  "type": "consultation",
  "product": null
}
```

## Что нужно помнить при добавлении новой кнопки

Поставить data-request-btn.

Если это товар — добавить три data-product-*.

Добавить data-page-name (название страницы для письма).

Больше ничего: ни обработчиков, ни id, ни классов — модалка найдёт кнопку сама.
