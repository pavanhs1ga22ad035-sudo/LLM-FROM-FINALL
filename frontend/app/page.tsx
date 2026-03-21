import Link from 'next/link';
import { getFeaturedCourse, getFlattenedLessons } from '@/lib/courseData';

export default function HomePage() {
  const course = getFeaturedCourse();
  const lessons = getFlattenedLessons(course);

  return (
    <div className="page-stack">
      <section className="hero-card">
        <div className="hero-card__content">
          <p className="eyebrow">{course.eyebrow}</p>
          <h1>{course.title}</h1>
          <p className="hero-card__subtitle">{course.subtitle}</p>
          <p className="hero-card__description">{course.description}</p>
          <div className="hero-card__actions">
            <Link href={`/subjects/${course.id}`} className="button button--primary">
              Start learning
            </Link>
            <Link href={`/subjects/${course.id}/video/1`} className="button button--ghost">
              Jump to lesson player
            </Link>
          </div>
          <div className="stats-grid">
            <article>
              <strong>{course.enrolledCount}</strong>
              <span>Actively enrolled</span>
            </article>
            <article>
              <strong>{course.rating}</strong>
              <span>Learner satisfaction</span>
            </article>
            <article>
              <strong>{course.duration}</strong>
              <span>Total runtime</span>
            </article>
            <article>
              <strong>{lessons.length}</strong>
              <span>Concise lessons</span>
            </article>
          </div>
        </div>
        <div className="hero-card__panel">
          <div className="hero-card__panel-screen">
            <div className="hero-card__panel-pill">Featured build</div>
            <h2>Premium lesson flow</h2>
            <p>Structured modules, sticky progress, sleek video presentation, and strong visual hierarchy.</p>
            <ul>
              {course.outcomes.map((outcome) => (
                <li key={outcome}>{outcome}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="showcase-grid">
        <article className="content-card">
          <p className="eyebrow">What you will build</p>
          <h2>Landing page, curriculum, and lesson player</h2>
          <div className="bullet-list">
            {course.resources.map((resource) => (
              <div key={resource.label} className="bullet-list__item">
                <strong>{resource.label}</strong>
                <span>{resource.value}</span>
              </div>
            ))}
          </div>
        </article>

        <article className="content-card content-card--tall">
          <p className="eyebrow">Curriculum snapshot</p>
          <div className="curriculum-preview">
            {course.sections.map((section) => (
              <div key={section.id} className="curriculum-preview__section">
                <div>
                  <span>Module {section.id}</span>
                  <h3>{section.title}</h3>
                </div>
                <small>{section.lessons.length} lessons</small>
              </div>
            ))}
          </div>
        </article>
      </section>
    </div>
  );
}
