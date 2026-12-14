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
            <Link href="/" className="logo">Prop<span>Scope</span> Lucknow</Link>
            <nav className="main">
              <Link href="/">Browse</Link>
              <Link href="/insights">Market insights</Link>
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
