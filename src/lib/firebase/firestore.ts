import {
  collection,
  getDocs,
  getDoc,
  addDoc,
  doc,
  query,
  where,
  orderBy,
  Timestamp,
  DocumentData,
} from "firebase/firestore";
import { db } from "./firebase";

// Types
export interface Category {
  id: string;
  name: string;
  slug: string;
  imageUrl: string;
  description?: string;
  order?: number;
  createdAt: Date;
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  description: string;
  price: number;
  imageUrl: string;
  categoryId: string;
  categoryName?: string;
  weight?: string;
  featured: boolean;
  available: boolean;
  createdAt: Date;
}

export interface OrderItem {
  productId: string;
  name: string;
  quantity: number;
  price: number;
}

export interface Order {
  id?: string;
  customerName: string;
  phone: string;
  address: string;
  notes: string;
  paymentMethod: "cash";
  items: OrderItem[];
  total: number;
  status: "pending" | "confirmed" | "preparing" | "delivered" | "cancelled";
  createdAt: Date;
}

// Helper to convert Firestore doc
function convertDoc<T>(doc: DocumentData): T {
  const data = doc.data();
  return {
    id: doc.id,
    ...data,
    createdAt: data.createdAt instanceof Timestamp
      ? data.createdAt.toDate()
      : new Date(data.createdAt),
  } as T;
}

// Categories
export async function getCategories(): Promise<Category[]> {
  try {
    const q = query(collection(db, "categories"), orderBy("order", "asc"));
    const snapshot = await getDocs(q);
    return snapshot.docs.map((doc) => convertDoc<Category>(doc));
  } catch (error) {
    console.error("Error fetching categories:", error);
    return [];
  }
}

export async function getCategoryBySlug(slug: string): Promise<Category | null> {
  try {
    const q = query(collection(db, "categories"), where("slug", "==", slug));
    const snapshot = await getDocs(q);
    if (snapshot.empty) return null;
    return convertDoc<Category>(snapshot.docs[0]);
  } catch (error) {
    console.error("Error fetching category:", error);
    return null;
  }
}

// Products
export async function getProducts(): Promise<Product[]> {
  try {
    const q = query(collection(db, "products"), orderBy("createdAt", "desc"));
    const snapshot = await getDocs(q);
    return snapshot.docs
      .map((doc) => convertDoc<Product>(doc))
      .filter((p) => p.available);
  } catch (error) {
    console.error("Error fetching products:", error);
    return [];
  }
}

export async function getProductsByCategory(categoryId: string): Promise<Product[]> {
  try {
    const q = query(
      collection(db, "products"),
      where("categoryId", "==", categoryId),
      where("available", "==", true)
    );
    const snapshot = await getDocs(q);
    return snapshot.docs.map((doc) => convertDoc<Product>(doc));
  } catch (error) {
    console.error("Error fetching products by category:", error);
    return [];
  }
}

export async function getFeaturedProducts(): Promise<Product[]> {
  try {
    const q = query(
      collection(db, "products"),
      where("featured", "==", true),
      where("available", "==", true)
    );
    const snapshot = await getDocs(q);
    return snapshot.docs.map((doc) => convertDoc<Product>(doc));
  } catch (error) {
    console.error("Error fetching featured products:", error);
    return [];
  }
}

export async function getProductBySlug(slug: string): Promise<Product | null> {
  try {
    const q = query(collection(db, "products"), where("slug", "==", slug));
    const snapshot = await getDocs(q);
    if (snapshot.empty) return null;
    return convertDoc<Product>(snapshot.docs[0]);
  } catch (error) {
    console.error("Error fetching product:", error);
    return null;
  }
}

// Orders
export async function createOrder(order: Omit<Order, "id" | "createdAt" | "status">): Promise<string> {
  try {
    const docRef = await addDoc(collection(db, "orders"), {
      ...order,
      status: "pending",
      createdAt: Timestamp.now(),
    });
    return docRef.id;
  } catch (error) {
    console.error("Error creating order:", error);
    throw new Error("Failed to create order");
  }
}

export async function getOrderById(orderId: string): Promise<Order | null> {
  try {
    const docRef = doc(db, "orders", orderId);
    const snapshot = await getDoc(docRef);
    if (!snapshot.exists()) return null;
    return convertDoc<Order>(snapshot);
  } catch (error) {
    console.error("Error fetching order:", error);
    return null;
  }
}
