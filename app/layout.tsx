import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Products | Chili Labs Task',
  description: 'Simple product list with search and details (dummyjson API)',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <header className="sticky top-0 z-50 bg-white border-b" style={{ borderColor: 'var(--hair)' }}>
          <div className="container-max h-14 flex items-center justify-center">
            <div style={{ fontSize: 18, fontWeight: 600, letterSpacing: '-0.01em' }}>Products Demo Page for Chili Labs</div>
          </div>
        </header>
        <main className="container-max" style={{ paddingTop: 32, paddingBottom: 24 }}>
          {children}
        </main>
      </body>
    </html>
  );
}
