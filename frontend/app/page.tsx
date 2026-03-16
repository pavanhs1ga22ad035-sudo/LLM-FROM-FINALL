import Link from 'next/link';

export default function HomePage() {
  return (
    <div>
      <h1>Subjects</h1>
      <p>Open a sample subject:</p>
      <Link href="/subjects/1">Intro to TypeScript</Link>
    </div>
  );
}
