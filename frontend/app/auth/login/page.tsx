import Link from 'next/link';

export default function LoginPage() {
  return (
    <div className="auth-shell">
      <section className="auth-panel">
        <p className="eyebrow">Welcome back</p>
        <h1>Sign in to continue your course journey</h1>
        <p>Access your lessons, saved progress, and premium curriculum overview from one focused dashboard.</p>
      </section>
      <section className="auth-card">
        <h2>Login</h2>
        <div className="form-grid">
          <label>
            Email
            <input type="email" placeholder="maya@example.com" />
          </label>
          <label>
            Password
            <input type="password" placeholder="••••••••" />
          </label>
          <button className="button button--primary" type="button">
            Continue
          </button>
        </div>
        <p className="auth-card__footer">
          New here? <Link href="/auth/register">Create your account</Link>
        </p>
      </section>
    </div>
  );
}
