'use client';

import { useEffect, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import ProductCard from '@/components/ProductCard';
import Pagination from '@/components/Pagination';
import { fetchProducts, type Product } from '@/lib/api';
import { useDebounce } from '@/hooks/useDebounce';

const LIMIT = 12;

export default function HomePage() {
  const params = useSearchParams();
  const router = useRouter();

  const initialQ = params.get('q') ?? '';
  const initialSkip = Number(params.get('skip') ?? '0');

  const [q, setQ] = useState(initialQ);
  const dq = useDebounce(q, 350);

  const [skip, setSkip] = useState(initialSkip);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [items, setItems] = useState<Product[]>([]);
  const [total, setTotal] = useState(0);

  useEffect(() => {
    const sp = new URLSearchParams(params.toString());
    if (dq) sp.set('q', dq); else sp.delete('q');
    sp.set('skip', '0');
    router.replace(`/?${sp.toString()}`);
    setSkip(0);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dq]);

  useEffect(() => {
    let alive = true;
    (async () => {
      setLoading(true);
      setError(null);
      try {
        if (dq) {
          const res = await fetch('https://dummyjson.com/products?limit=200&skip=0', { cache: 'no-store' });
          if (!res.ok) throw new Error('Failed to load');
          const data = await res.json();
          const all: Product[] = data.products ?? [];
          const ql = dq.toLowerCase();
          const filtered = all.filter(p => (p.title || '').toLowerCase().includes(ql));
          const page = filtered.slice(skip, skip + LIMIT);
          if (!alive) return;
          setItems(page);
          setTotal(filtered.length);
        } else {
          const resp = await fetchProducts({ q: '', limit: LIMIT, skip });
          if (!alive) return;
          setItems(resp.products);
          setTotal(resp.total);
        }
      } catch (e: any) {
        if (!alive) return;
        setError(e?.message ?? 'Error');
      } finally {
        if (alive) setLoading(false);
      }
    })();
    return () => { alive = false; };
  }, [dq, skip]);

  useEffect(() => {
    const s = Number(params.get('skip') ?? '0');
    setSkip(s);
  }, [params]);

  return (
    <div>
      <header className="header">
        <h1 className="h1">Products</h1>
      </header>

      <div className="search" role="search">
        <svg className="icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 -0.5 25 25" fill="none" aria-hidden="true">
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M5.5 10.7655C5.50003 8.01511 7.44296 5.64777 10.1405 5.1113C12.8381 4.57483 15.539 6.01866 16.5913 8.55977C17.6437 11.1009 16.7544 14.0315 14.4674 15.5593C12.1804 17.0871 9.13257 16.7866 7.188 14.8415C6.10716 13.7604 5.49998 12.2942 5.5 10.7655Z"
            stroke="#000" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"
          />
          <path d="M17.029 16.5295L19.5 19.0005" stroke="#000" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search products…"
          aria-label="Search products"
        />
      </div>

      {error ? (
        <article className="card" style={{ padding: 16, marginBottom: 16, color: '#d92d20' }}>Error: {error}</article>
      ) : null}

      <main>
        {loading ? (
          <div className="grid" aria-hidden="true">
            {Array.from({ length: LIMIT }).map((_, i) => (
              <article key={i} className="card">
                <div className="card-img" />
                <div className="card-body">
                  <div style={{ height: 14, width: '70%', background: '#ececf1', borderRadius: 6, marginBottom: 10 }} />
                  <div style={{ height: 10, width: '40%', background: '#f0f0f3', borderRadius: 6 }} />
                </div>
              </article>
            ))}
          </div>
        ) : (
          <>
            <div className="grid">
              {items.map(p => <ProductCard key={p.id} p={p} />)}
            </div>
            <div style={{ marginTop: 20 }}>
              <Pagination total={total} limit={LIMIT} />
            </div>
          </>
        )}
      </main>
    </div>
  );
}
