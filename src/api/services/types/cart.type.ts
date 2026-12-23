export interface CartProductInfo {
  _id: string;
  title: string;
  imageCover: string;
  ratingsAverage: number;
  category: { _id: string; name: string };
  brand?: { _id: string; name: string };
}

export interface CartItem {
  _id: string;
  count: number;
  price: number;
  product: CartProductInfo;
}

export interface CartData {
  _id: string;
  cartOwner: string;
  products: CartItem[];
  totalCartPrice: number;
}

export interface CartResponse {
  status: string;
  numOfCartItems: number;
  cartId: string;
  data: CartData;
}