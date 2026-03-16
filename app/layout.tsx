import '../styles/globals.css';
import { ReactNode } from 'react';

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <header className="header">Minimal LMS</header>
        <main className="container">{children}</main>
      </body>
    </html>
  );
}
