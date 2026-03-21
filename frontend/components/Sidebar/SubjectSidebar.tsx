import { Course } from '@/lib/courseData';
import { SectionItem } from './SectionItem';

type SubjectSidebarProps = {
  course: Course;
  activeLessonId?: number;
};

export function SubjectSidebar({ course, activeLessonId }: SubjectSidebarProps) {
  return (
    <div className="subject-sidebar">
      <div className="subject-sidebar__intro">
        <p className="eyebrow">Course content</p>
        <h2>{course.title}</h2>
        <p>{course.description}</p>
      </div>
      <div className="subject-sidebar__list">
        {course.sections.map((section) => (
          <SectionItem key={section.id} subjectId={course.id} section={section} activeLessonId={activeLessonId} />
        ))}
      </div>
    </div>
  );
}
