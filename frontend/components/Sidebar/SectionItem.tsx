import Link from 'next/link';
import { CourseSection } from '@/lib/courseData';

type SectionItemProps = {
  subjectId: string;
  section: CourseSection;
  activeLessonId?: number;
};

export function SectionItem({ subjectId, section, activeLessonId }: SectionItemProps) {
  return (
    <div className="section-item">
      <div className="section-item__header">
        <div>
          <p className="section-item__kicker">Module {section.id}</p>
          <h3>{section.title}</h3>
        </div>
        <span>{section.lessons.length} lessons</span>
      </div>
      <p className="section-item__summary">{section.summary}</p>
      <div className="section-item__lessons">
        {section.lessons.map((lesson) => {
          const isActive = lesson.id === activeLessonId;
          return (
            <Link
              key={lesson.id}
              href={`/subjects/${subjectId}/video/${lesson.id}`}
              className={`section-item__lesson${isActive ? ' section-item__lesson--active' : ''}`}
            >
              <span className="section-item__lesson-icon">{lesson.completed ? '✓' : lesson.id}</span>
              <span>
                <strong>{lesson.title}</strong>
                <small>{lesson.duration}</small>
              </span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
