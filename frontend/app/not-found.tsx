import Link from 'next/link';

export default function NotFoundPage() {
  return (
    <div className="not-found-shell">
      <section className="not-found-card">
        <p className="eyebrow">404 page not found</p>
        <h1>This lesson went missing.</h1>
        <p>
          The page you requested does not exist, may have been moved, or is not available for this course path.
          Use the links below to get back to the main learning flow.
        </p>
        <div className="hero-card__actions">
          <Link href="/" className="button button--primary">
            Back to home
          </Link>
          <Link href="/subjects/1" className="button button--ghost">
            Open the sample course
          </Link>
        </div>
      </section>
    </div>
  );
}
