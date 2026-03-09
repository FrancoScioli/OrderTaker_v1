export interface AdminOrder {
  id: number;
  createdAt: string;
  delivered: boolean;
  client: {
    name: string;
    surname: string;
    phone: string;
    email: string;
  };
  items: {
    id: number;
    product: {
      name: string;
    };
    size: {
      type: string;
    };
    addons: {
      addon: {
        name: string;
      };
    }[];
  }[];
}

export type ProductSizeType = 'SIMPLE' | 'DOBLE' | 'TRIPLE';

export interface ProductSize {
  id: number;
  type: ProductSizeType;
  price: number;
}

export interface Product {
  id: number;
  name: string;
  description: string;
  basePrice: number;
  sizes: ProductSize[];
  type: 'BURGER' | 'OTHER';
}

export interface Addon {
  id: number;
  name: string;
  price: number;
}

export interface CartItem {
  productId: number;
  sizeId: number | null;
  addonIds: number[];
  productName: string;
  sizeType: string | null;
  addons: { id: number; name: string }[];
  total: number;
}


