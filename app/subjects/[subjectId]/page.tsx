import Link from 'next/link';

export default async function SubjectPage({ params }: { params: Promise<{ subjectId: string }> }) {
  const { subjectId } = await params;
  return (
    <div>
      <h2>Subject {subjectId}</h2>
      <Link href={`/subjects/${subjectId}/video/1`}>Go to first video</Link>
    </div>
  );
}
