import Link from 'next/link';
import { notFound } from 'next/navigation';
import { AppShell } from '@/components/Layout/AppShell';
import { SubjectSidebar } from '@/components/Sidebar/SubjectSidebar';
import { VideoProgressBar } from '@/components/Video/VideoProgressBar';
import { getCourseById, getCourses, getLessonProgress } from '@/lib/courseData';

export function generateStaticParams() {
  return getCourses().map((course) => ({ subjectId: course.id }));
}

export const dynamicParams = false;

export default async function SubjectPage({ params }: { params: Promise<{ subjectId: string }> }) {
  const { subjectId } = await params;
  const course = getCourseById(subjectId);

  if (!course) {
    notFound();
  }

  const progress = getLessonProgress(course);

  return (
    <AppShell sidebar={<SubjectSidebar course={course} />} sidebarTitle="Curriculum">
      <div className="page-stack">
        <section className="subject-hero">
          <div>
            <p className="eyebrow">{course.eyebrow}</p>
            <h1>{course.title}</h1>
            <p>{course.subtitle}</p>
          </div>
          <div className="subject-hero__meta">
            <span>{course.level}</span>
            <span>{course.duration}</span>
            <span>{course.rating}</span>
          </div>
        </section>

        <section className="showcase-grid showcase-grid--course">
          <article className="content-card content-card--tall">
            <p className="eyebrow">Why this experience stands out</p>
            <div className="bullet-list">
              {course.outcomes.map((outcome) => (
                <div key={outcome} className="bullet-list__item">
                  <strong>Outcome</strong>
                  <span>{outcome}</span>
                </div>
              ))}
            </div>
          </article>
          <article className="content-card">
            <p className="eyebrow">Your progress</p>
            <VideoProgressBar value={progress.percentage} label="Course completion" />
            <p>{progress.completed} of {progress.total} lessons completed.</p>
            <Link href={`/subjects/${course.id}/video/1`} className="button button--primary">
              Enter lesson player
            </Link>
          </article>
        </section>
      </div>
    </AppShell>
  );
}
