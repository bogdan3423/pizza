export interface CartItem {
  productId: string;
  name: string;
  price: number;
  quantity: number;
  imageUrl: string;
}

export interface CartState {
  items: CartItem[];
  total: number;
  itemCount: number;
}

export interface CheckoutFormData {
  customerName: string;
  phone: string;
  address: string;
  notes: string;
}

export interface OrderPayload {
  customerName: string;
  phone: string;
  address: string;
  notes: string;
  paymentMethod: "cash";
  items: {
    productId: string;
    name: string;
    quantity: number;
    price: number;
  }[];
  total: number;
}
