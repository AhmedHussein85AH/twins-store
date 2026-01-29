import type { Product } from "./store";

// Use environment variable or fallback to localhost for development
export const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:5000";

async function handleResponse<T>(res: Response): Promise<T> {
  if (!res.ok) {
    const text = await res.text();
    throw new Error(text || `Request failed with status ${res.status}`);
  }
  return res.json() as Promise<T>;
}

export async function apiGetProducts(): Promise<Product[]> {
  const res = await fetch(`${API_BASE}/api/products`);
  return handleResponse<Product[]>(res);
}

export async function apiGetProduct(id: string): Promise<Product | null> {
  const res = await fetch(`${API_BASE}/api/products/${id}`);
  if (res.status === 404) return null;
  return handleResponse<Product>(res);
}

export async function apiCreateProduct(product: Product): Promise<Product> {
  const res = await fetch(`${API_BASE}/api/products`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(product)
  });
  return handleResponse<Product>(res);
}

export async function apiUpdateProduct(id: string, product: Product): Promise<Product> {
  const res = await fetch(`${API_BASE}/api/products/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(product)
  });
  return handleResponse<Product>(res);
}

export async function apiDeleteProduct(id: string): Promise<void> {
  const res = await fetch(`${API_BASE}/api/products/${id}`, {
    method: "DELETE"
  });
  if (!res.ok && res.status !== 204 && res.status !== 404) {
    const text = await res.text();
    throw new Error(text || `Failed to delete product`);
  }
}



