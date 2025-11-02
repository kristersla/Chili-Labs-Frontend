
export type Product = {
  id: number;
  title: string;
  price: number;
  category: string;
  description: string;
  thumbnail?: string;
};

export type ProductsResponse = {
  products: Product[];
  total: number;
  skip: number;
  limit: number;
};

const BASE = 'https://dummyjson.com';

export async function fetchProducts({
  q,
  limit = 12,
  skip = 0,
}: { q?: string; limit?: number; skip?: number; }): Promise<ProductsResponse> {
  const url = q && q.trim()
    ? `${BASE}/products/search?q=${encodeURIComponent(q)}&limit=${limit}&skip=${skip}`
    : `${BASE}/products?limit=${limit}&skip=${skip}`;
  const res = await fetch(url, { cache: 'no-store' });
  if (!res.ok) throw new Error('Failed to fetch products');
  return res.json();
}

export async function fetchProduct(id: string | number): Promise<Product> {
  const res = await fetch(`${BASE}/products/${id}`, { cache: 'no-store' });
  if (!res.ok) throw new Error('Failed to fetch product details');
  return res.json();
}
