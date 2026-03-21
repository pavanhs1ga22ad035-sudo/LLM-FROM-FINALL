import Link from 'next/link';

type VideoMetaProps = {
  courseTitle: string;
  sectionTitle: string;
  title: string;
  description: string;
  duration: string;
  nextLessonId?: number;
  previousLessonId?: number;
  subjectId: string;
};

export function VideoMeta({
  courseTitle,
  sectionTitle,
  title,
  description,
  duration,
  nextLessonId,
  previousLessonId,
  subjectId
}: VideoMetaProps) {
  return (
    <div className="video-meta">
      <div className="video-meta__breadcrumbs">
        <span>{courseTitle}</span>
        <span>/</span>
        <span>{sectionTitle}</span>
      </div>
      <div className="video-meta__topline">
        <p className="eyebrow">Now watching</p>
        <span>{duration}</span>
      </div>
      <h1>{title}</h1>
      <p className="video-meta__description">{description}</p>
      <div className="video-meta__actions">
        <Link href={`/subjects/${subjectId}`} className="button button--ghost">
          Course overview
        </Link>
        {previousLessonId ? (
          <Link href={`/subjects/${subjectId}/video/${previousLessonId}`} className="button button--secondary">
            Previous lesson
          </Link>
        ) : null}
        {nextLessonId ? (
          <Link href={`/subjects/${subjectId}/video/${nextLessonId}`} className="button button--primary">
            Continue to next
          </Link>
        ) : null}
      </div>
    </div>
  );
}
