import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "PropScope Lucknow — property search & market insights",
  description: "Search Lucknow property listings, compare locality prices per sq ft and estimate home-loan EMIs.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <header className="site">
          <div className="container">
            <Link href="/" className="logo">
              <svg viewBox="0 0 120 100" aria-hidden="true"><path d="M6 100V46c0-8 6-12 12-14 4-10 12-14 18-14 4-8 14-14 24-16 10 2 20 8 24 16 6 0 14 4 18 14 6 2 12 6 12 14v54z" fill="#0f766e" /></svg>
              PropScope
            </Link>
            <nav className="main">
              <Link href="/">Browse</Link>
              <Link href="/insights">Prices</Link>
              <Link href="/api-docs">API</Link>
            </nav>
          </div>
        </header>
        <main className="container">{children}</main>
        <footer className="site">
          <div className="container">
            Built with Next.js, TypeScript and REST route handlers by Aleena Ayesha Alvi. Listing data is synthetic and for demonstration only.
          </div>
        </footer>
      </body>
    </html>
  );
}
