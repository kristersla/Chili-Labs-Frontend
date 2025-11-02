'use client';

import Link from 'next/link';
import type { Product } from '@/lib/api';

export default function ProductCard({ p }: { p: Product }) {
  const img = (p as any).thumbnail ?? (p as any).images?.[0];

  return (
    <Link href={`/product/${p.id}`} className="card group">
      {img ? <img src={img} alt={p.title} className="card-img" /> : <div className="card-img" />}
      <div className="card-body">
        <div className="card-title">{p.title}</div>
        <div className="card-meta">
          <span className="badge">{p.category}</span>
          <span className="price">€{p.price}</span>
        </div>
      </div>
    </Link>
  );
}
