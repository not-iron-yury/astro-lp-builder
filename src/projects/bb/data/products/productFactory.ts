import {
  baseParams,
  type ParamName,
  type Product,
  type ProductProps,
  type ProductRaw,
} from './productsData';

function getArea(a: number, b: number): number {
  return Number((a * b).toFixed(2));
}

// Мерж: базовые значения + переопределения конкретного товара
function buildParams(overrides: Partial<Record<ParamName, string>> = {}): ProductProps[] {
  return baseParams.map((p) => {
    const override = overrides[p.name];
    return override !== undefined ? { name: p.name, value: override } : p;
  });
}

export function createProduct(raw: ProductRaw): Product {
  const {
    id,
    bestSails,
    imgName,
    price,
    name,
    article,
    sizeA,
    sizeB,
    outside,
    inside,
    insulation,
    paramsOverrides,
  } = raw;

  return {
    id,
    bestSails,
    imgName,
    price,
    article,
    sizeA,
    sizeB,
    outside,
    inside,
    insulation,
    name: `${name} ${sizeA} × ${sizeB}`,
    props: [
      { name: 'Площадь', value: getArea(sizeA, sizeB) + 'м²' },
      { name: 'Внешняя отделка', value: outside },
      { name: 'Внутренняя отделка', value: inside },
      { name: 'Утепление', value: insulation },
      ...buildParams(paramsOverrides),
    ],
  };
}

export function createProducts(productsRaw: ProductRaw[]): Product[] {
  return productsRaw.map(createProduct);
}
