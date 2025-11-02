import type { Metadata } from 'next';

type Product = {
  id: number;
  title: string;
  description: string;
  price: number;
  category: string;
  brand?: string;
  thumbnail?: string;
  images?: string[];
};

async function getProduct(id: string): Promise<Product> {
  const res = await fetch(`https://dummyjson.com/products/${id}`, { cache: 'no-store' });
  if (!res.ok) throw new Error('Failed to load');
  return res.json();
}

export async function generateMetadata({ params }: { params: { id: string } }): Promise<Metadata> {
  try {
    const p = await getProduct(params.id);
    return { title: `${p.title} | Products`, description: p.description };
  } catch {
    return { title: 'Product | Products' };
  }
}

export default async function ProductPage({ params }: { params: { id: string } }) {
  const p = await getProduct(params.id);
  const img = p.images?.[0] ?? p.thumbnail;

  return (
    <div>
      <nav style={{ marginBottom: 18, fontSize: 14 }}>
        <a href="/" className="badge">← Back</a>
      </nav>

      <section className="card" style={{ overflow: 'hidden' }}>
        {img ? <img src={img} alt={p.title} className="card-img" /> : <div className="card-img" />}

        <div className="card-body">
          <div className="card-meta" style={{ marginBottom: 6 }}>
            <span className="badge">{p.category}</span>
            <span className="price">${p.price}</span>
          </div>
          <h1 className="card-title" style={{ fontSize: 22, marginBottom: 8 }}>{p.title}</h1>
          <p style={{ color: 'var(--muted)', lineHeight: 1.65 }}>{p.description}</p>
          <div style={{ marginTop: 16, display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            {p.brand ? <span className="badge">Brand: {p.brand}</span> : null}
          </div>
        </div>
      </section>
    </div>
  );
}
