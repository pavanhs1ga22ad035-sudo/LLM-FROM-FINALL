import Link from 'next/link';
import { getFeaturedCourse, getLessonProgress } from '@/lib/courseData';
import { VideoProgressBar } from '@/components/Video/VideoProgressBar';

export default function ProfilePage() {
  const course = getFeaturedCourse();
  const progress = getLessonProgress(course);

  return (
    <div className="page-stack">
      <section className="profile-hero">
        <div>
          <p className="eyebrow">Learner dashboard</p>
          <h1>Keep your momentum high</h1>
          <p>Track completed lessons, revisit the curriculum, and jump right back into the premium player experience.</p>
        </div>
        <Link href="/subjects/1/video/3" className="button button--primary">
          Resume lesson 3
        </Link>
      </section>
      <section className="showcase-grid">
        <article className="content-card">
          <h2>{course.title}</h2>
          <p>{course.subtitle}</p>
          <VideoProgressBar value={progress.percentage} label="Overall course completion" />
        </article>
        <article className="content-card">
          <p className="eyebrow">Current streak</p>
          <div className="profile-metrics">
            <div>
              <strong>{progress.completed}</strong>
              <span>Lessons completed</span>
            </div>
            <div>
              <strong>{progress.total - progress.completed}</strong>
              <span>Lessons remaining</span>
            </div>
            <div>
              <strong>{course.rating}</strong>
              <span>Average review</span>
            </div>
          </div>
        </article>
      </section>
    </div>
  );
}
