// Тип отделки
export type WallMaterial = 'оргалит' | 'вагонка' | 'имитация бруса' | 'сайдинг';

// Имена параметров — единый источник правды
export type ParamName =
  | 'Площадь'
  | 'Высота бытовки'
  | 'Каркас'
  | 'Внутренняя отделка'
  | 'Внешняя отделка'
  | 'Кровля'
  | 'Окна'
  | 'Дверь'
  | 'Пол'
  | 'Утепление';

// Характеристики первой вкладки
export const primaryProps = [
  'Площадь',
  'Внешняя отделка',
  'Внутренняя отделка',
  'Кровля',
  'Утепление',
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
  insulation: string;

  paramsOverrides?: Partial<Record<ParamName, string>>; // точечные переопределения базовых параметров
}

export interface Product extends Omit<ProductRaw, 'name' | 'paramsOverrides'> {
  name: string;
  props: ProductProps[];
}

// Параметры paramsOverrides - значения по умолчанию
// Вычисляемые (Площадь, отделка) сюда не входят.
export const baseParams: ProductProps[] = [
  { name: 'Высота бытовки', value: '2.2м' },
  { name: 'Каркас', value: 'брус 50x50мм' },
  { name: 'Окна', value: 'дерево 70x50см' },
  { name: 'Дверь', value: 'дерево 180x80см' },
  { name: 'Кровля', value: 'оцинкованный лист' },
  { name: 'Пол', value: 'доска обрезная 25 мм' },
];

export const productsRaw: ProductRaw[] = [
  {
    id: '1',
    imgName: 'hozblok.jpg',
    price: '49 000',
    name: 'Бытовка',
    article: '0000',
    sizeA: 4,
    sizeB: 2.3,
    inside: 'оргалит',
    outside: 'вагонка',
    insulation: 'отсутствует',
    paramsOverrides: {
      Окна: 'дерево 70x50см',
      Дверь: 'дерево 180x80см',
      Утепление: 'отсутствует',
    },
  },
  {
    id: '2',
    bestSails: true,
    imgName: 'hozblok.jpg',
    price: '30 000',
    name: 'Бытовка',
    article: '0000',
    sizeA: 6,
    sizeB: 2.3,
    inside: 'оргалит',
    outside: 'вагонка',
    insulation: 'отсутствует',
    paramsOverrides: {},
  },
  {
    id: '3',
    bestSails: true,
    imgName: 'hozblok.jpg',
    price: '87 000',
    name: 'Бытовка',
    article: '0000',
    sizeA: 6,
    sizeB: 2.3,
    inside: 'оргалит',
    outside: 'имитация бруса',
    insulation: 'отсутствует',
    paramsOverrides: {},
  },
  {
    id: '4',
    bestSails: false,
    imgName: 'hozblok.jpg',
    price: '48 000',
    name: 'Бытовка',
    article: '0000',
    sizeA: 3,
    sizeB: 2,
    inside: 'оргалит',
    outside: 'вагонка',
    insulation: 'мембрана + минвата 50мм',
    paramsOverrides: {},
  },
  {
    id: '5',
    imgName: 'hozblok.jpg',
    price: '49 000',
    name: 'Бытовка',
    article: '0000',
    sizeA: 4,
    sizeB: 2.3,
    inside: 'оргалит',
    outside: 'вагонка',
    insulation: 'отсутствует',
    paramsOverrides: {
      Окна: 'дерево 70x50см',
      Дверь: 'дерево 180x80см',
      Утепление: 'отсутствует',
    },
  },
  {
    id: '6',
    bestSails: false,
    imgName: 'hozblok.jpg',
    price: '30 000',
    name: 'Бытовка',
    article: '0000',
    sizeA: 6,
    sizeB: 2.3,
    inside: 'оргалит',
    outside: 'вагонка',
    insulation: 'отсутствует',
    paramsOverrides: {},
  },
  {
    id: '7',
    bestSails: false,
    imgName: 'hozblok.jpg',
    price: '87 000',
    name: 'Бытовка',
    article: '0000',
    sizeA: 6,
    sizeB: 2.3,
    inside: 'оргалит',
    outside: 'имитация бруса',
    insulation: 'отсутствует',
    paramsOverrides: {},
  },
  {
    id: '8',
    bestSails: true,
    imgName: 'hozblok.jpg',
    price: '48 000',
    name: 'Бытовка',
    article: '0000',
    sizeA: 3,
    sizeB: 2,
    inside: 'оргалит',
    outside: 'вагонка',
    insulation: 'мембрана + минвата 50мм',
    paramsOverrides: {},
  },
];
