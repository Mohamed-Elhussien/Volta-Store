export interface Product {
  id: string;
  name: string;
  description: string;
  category: string;
  price: number;
  /** Price before the discount, or null when the product is not discounted. */
  originalPrice: number | null;
  image: string;
  /** Short description of what the photo shows (used as alt text). */
  imageAlt: string;
  featured: boolean;
  bestseller: boolean;
}

/** What the cart stores: only the product id and the quantity. */
export interface CartItem {
  id: string;
  quantity: number;
}

/** A cart entry joined with its product from the catalogue, so the price is always current. */
export interface CartLine {
  product: Product;
  quantity: number;
}

/** A purchased item frozen at the price that was paid. Lives inside an Order. */
export interface OrderItem {
  id: string;
  name: string;
  price: number;
  image: string;
  quantity: number;
}

export interface SessionUser {
  id: string;
  name: string;
  email: string;
}

export interface StoredUser extends SessionUser {
  passwordHash: string;
}

export interface CustomerInfo {
  fullName: string;
  email: string;
  phone: string;
  address: string;
}

export interface Bill {
  subtotal: number;
  shipping: number;
  tax: number;
  total: number;
}

export interface Order {
  id: string;
  userId: string;
  date: string; // ISO string
  customer: CustomerInfo;
  items: OrderItem[];
  bill: Bill;
}

export type Result<T = void> = { ok: true; data: T } | { ok: false; error: string };
