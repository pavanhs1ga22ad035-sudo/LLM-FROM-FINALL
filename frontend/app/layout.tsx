import Link from 'next/link';
import '../styles/globals.css';
import { ReactNode } from 'react';

const navItems = [
  { href: '/', label: 'Home' },
  { href: '/subjects/1', label: 'Course' },
  { href: '/profile', label: 'Profile' },
  { href: '/auth/login', label: 'Login' }
];

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <div className="site-shell">
          <header className="site-header">
            <Link href="/" className="site-brand">
              <span className="site-brand__badge">LMS</span>
              <span>
                <strong>StudioLearn</strong>
                <small>Premium cohort interface</small>
              </span>
            </Link>
            <nav className="site-nav">
              {navItems.map((item) => (
                <Link key={item.href} href={item.href}>
                  {item.label}
                </Link>
              ))}
            </nav>
          </header>
          <main className="container">{children}</main>
        </div>
      </body>
    </html>
  );
}
