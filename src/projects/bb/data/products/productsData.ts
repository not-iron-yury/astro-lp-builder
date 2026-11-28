// Тип отделки
export type WallMaterial = 'оргалит' | 'вагонка' | 'имитация бруса' | 'сайдинг';

// Имена параметров — единый источник правды
export type ParamName =
  | 'Площадь'
  | 'Внешняя отделка'
  | 'Внутренняя отделка'
  | 'Высота бытовки'
  | 'Каркас'
  | 'Окна'
  | 'Дверь'
  | 'Кровля'
  | 'Пол';

// Характеристики первой вкладки
export const primaryProps = [
  'Площадь',
  'Кол-во комнат',
  'Высота бытовки',
  'Каркас',
  'Внешняя отделка',
];

export interface ProductProps {
  name: ParamName;
  value: string;
}

export interface ProductRaw {
  id: string;
  bestSails?: boolean;
  imgName: string;
  price: string;
  name: string;
  article: string;
  sizeA: number;
  sizeB: number;
  outside: WallMaterial;
  inside: WallMaterial;
  // точечные переопределения базовых параметров
  paramsOverrides?: Partial<Record<ParamName, string>>;
}

export interface Product extends Omit<ProductRaw, 'name' | 'paramsOverrides'> {
  name: string;
  props: ProductProps[];
}

// Базовые параметры — только общие. Вычисляемые (Площадь, отделка) сюда не входят.
export const baseParams: ProductProps[] = [
  { name: 'Высота бытовки', value: '2,2м' },
  { name: 'Каркас', value: 'брус 100x50mm' },
  { name: 'Окна', value: '70x50см' },
  { name: 'Дверь', value: '180x80см' },
  { name: 'Кровля', value: 'оцинкованный лист' },
  { name: 'Пол', value: 'доска обрезная 25 мм' },
];

export const productsRaw: ProductRaw[] = [
  {
    id: '1',
    imgName: 'hozblok.jpg',
    price: '50 000',
    name: 'Бытовка распашонка',
    article: 'b-3021',
    sizeA: 6,
    sizeB: 2.4,
    outside: 'имитация бруса',
    inside: 'вагонка',
    // paramsOverrides по умолчанию
  },
  {
    id: '2',
    bestSails: true,
    imgName: 'hozblok.jpg',
    price: '30 000',
    name: 'Бытовка обычная',
    article: 'b-3022',
    sizeA: 6,
    sizeB: 2.3,
    outside: 'вагонка',
    inside: 'оргалит',
    paramsOverrides: {
      Каркас: 'брус 150x50mm',
      Окна: 'пластик 100x80см',
    },
  },
];
