import { ReactNode } from 'react';

type AppShellProps = {
  children: ReactNode;
  sidebar?: ReactNode;
  sidebarTitle?: string;
};

export function AppShell({ children, sidebar, sidebarTitle }: AppShellProps) {
  return (
    <div className="app-shell">
      {sidebar ? (
        <aside className="app-shell__sidebar">
          {sidebarTitle ? <p className="app-shell__sidebar-label">{sidebarTitle}</p> : null}
          {sidebar}
        </aside>
      ) : null}
      <section className="app-shell__content">{children}</section>
    </div>
  );
}
