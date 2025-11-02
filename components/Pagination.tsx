'use client';

import { useRouter, useSearchParams } from 'next/navigation';

export default function Pagination({ total, limit }: { total: number; limit: number }) {
  const params = useSearchParams();
  const router = useRouter();
  const q = params.get('q') ?? '';
  const skip = Number(params.get('skip') ?? '0');
  const hasPrev = skip > 0;
  const hasNext = skip + limit < total;

  function go(nextSkip: number) {
    const sp = new URLSearchParams(params.toString());
    sp.set('skip', String(Math.max(0, nextSkip)));
    router.push(`/?${sp.toString()}`);
  }

  if (total <= limit) return null;

  return (
    <div className="pagination">
      <button className="btn" disabled={!hasPrev} onClick={() => go(skip - limit)}>Previous</button>
      <div className="text-sm" style={{ color: 'var(--muted)' }}>
        Showing <b>{skip + 1}</b>-<b>{Math.min(skip + limit, total)}</b> of <b>{total}</b>
        {q ? <> for “{q}”</> : null}
      </div>
      <button className="btn" disabled={!hasNext} onClick={() => go(skip + limit)}>Next</button>
    </div>
  );
}
