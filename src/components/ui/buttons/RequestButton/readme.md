# Пример использования компонента

## 1. Для товара:

```ASTRO
<RequestButton
  dataRequestType="product"
  name={product.name}
  price={product.price}
  article={product.article}
  pageName={pageName}
/>
```

---

## 2. Для консультации:

```ASTRO
<RequestButton
  dataRequestType="consultation"
  pageName="Главная страница"
>
  Заказать звонок
</RequestButton>
```

Слот тоже работает. По умолчанию - "Оставить заявку".

---

## 3. С индивидуальным оформлением:

```ASTRO
<RequestButton
  dataRequestType="consultation"
  pageName="Контакты"
  class="w-full rounded-lg bg-blue-600 px-6 py-4 text-white"
>
  Получить консультацию
</RequestButton>
```

Можно переопределить стили снаружи компонента, через props.class

---

## При создании нового проекта:

1. Копируешь базовый RequestButton.astro.
2. Определяешь необходимые типы заявок и обязательные свойства.
3. Добавляешь соответствующие data-* атрибуты.
4. Адаптируешь mail.php под новые данные.
5. RequestModal.astro и саму библиотеку PHPMailer оставляешь без изменений, если состав полей формы и протокол обмена не меняются.
