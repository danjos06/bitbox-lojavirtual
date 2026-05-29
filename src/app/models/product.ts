export interface Product {
  id: number;
  title: string;
  category: string;
  platform: string;
  type: 'digital' | 'fisico';
  priceOriginal: number;
  priceSale: number;
  discount: number;
  coverImage: string;
  description: string;
  developer: string;
  featured: boolean;
}
