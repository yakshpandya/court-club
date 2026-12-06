import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "Rally & Wicket | Pickleball and Cricket",
  description: "Book pickleball courts and cricket facilities at Rally & Wicket.",
};

const links = [
  ["Pickleball", "/pickleball"],
  ["Cricket", "/cricket"],
  ["Pricing", "/pricing"],
  ["Contact", "/contact"],
];

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <header className="site-header">
          <nav className="nav wrap" aria-label="Main navigation">
            <Link className="brand" href="/">RALLY<span>&</span>WICKET</Link>
            <div className="nav-links">
              {links.map(([label, href]) => (
                <Link key={href} href={href}>{label}</Link>
              ))}
              <Link className="button button-small" href="/book">Book a court</Link>
            </div>
          </nav>
        </header>
        <main>{children}</main>
        <footer className="footer">
          <div className="wrap footer-inner">
            <div>
              <Link className="brand footer-brand" href="/">RALLY<span>&</span>WICKET</Link>
              <p>Good games. Great people. All year round.</p>
            </div>
            <p>123 Sports Way, Your City · (555) 123-4567</p>
          </div>
        </footer>
      </body>
    </html>
  );
}
