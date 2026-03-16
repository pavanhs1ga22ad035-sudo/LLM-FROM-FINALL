import { ReactNode } from 'react';

export default function SubjectLayout({ children }: { children: ReactNode }) {
  return <div style={{ display: 'grid', gridTemplateColumns: '260px 1fr', gap: '16px' }}>{children}</div>;
}
