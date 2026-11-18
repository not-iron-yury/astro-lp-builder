export interface Product {
  id: number;
  price: number;
  name: string;
  article: string;
  props: Array<{ name: string; value: string }>;
}
