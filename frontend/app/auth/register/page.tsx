import Link from 'next/link';

export default function RegisterPage() {
  return (
    <div className="auth-shell">
      <section className="auth-panel">
        <p className="eyebrow">Join the cohort</p>
        <h1>Create your account and unlock the premium LMS build</h1>
        <p>Get immediate access to the course overview, module breakdown, and cinematic lesson player experience.</p>
      </section>
      <section className="auth-card">
        <h2>Create account</h2>
        <div className="form-grid">
          <label>
            Full name
            <input type="text" placeholder="Maya Warren" />
          </label>
          <label>
            Email
            <input type="email" placeholder="maya@example.com" />
          </label>
          <label>
            Password
            <input type="password" placeholder="Choose a secure password" />
          </label>
          <button className="button button--primary" type="button">
            Create account
          </button>
        </div>
        <p className="auth-card__footer">
          Already enrolled? <Link href="/auth/login">Sign in</Link>
        </p>
      </section>
    </div>
  );
}
