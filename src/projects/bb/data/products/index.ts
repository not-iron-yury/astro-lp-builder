import { createProducts } from './productFactory';
import { productsRaw } from './productsData';

export const products = createProducts(productsRaw);

export { primaryProps, type Product } from './productsData';

export { pagesData } from './pagesData';
