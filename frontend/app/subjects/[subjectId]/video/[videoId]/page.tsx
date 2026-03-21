import { notFound } from 'next/navigation';
import { AppShell } from '@/components/Layout/AppShell';
import { SubjectSidebar } from '@/components/Sidebar/SubjectSidebar';
import { VideoMeta } from '@/components/Video/VideoMeta';
import { VideoPlayer } from '@/components/Video/VideoPlayer';
import { VideoProgressBar } from '@/components/Video/VideoProgressBar';
import { getCourseById, getCourses, getFlattenedLessons, getLessonById, getLessonProgress } from '@/lib/courseData';

export function generateStaticParams() {
  return getCourses().flatMap((course) =>
    getFlattenedLessons(course).map((lesson) => ({
      subjectId: course.id,
      videoId: String(lesson.id)
    }))
  );
}

export const dynamicParams = false;

export default async function VideoLessonPage({
  params
}: {
  params: Promise<{ subjectId: string; videoId: string }>;
}) {
  const { subjectId, videoId } = await params;
  const course = getCourseById(subjectId);

  if (!course) {
    notFound();
  }

  const lessonData = getLessonById(course, videoId);

  if (!lessonData) {
    notFound();
  }

  const { lesson, section } = lessonData;
  const progress = getLessonProgress(course);
  const lessons = getFlattenedLessons(course);
  const activeIndex = lessons.findIndex((item) => item.id === lesson.id);
  const previousLessonId = activeIndex > 0 ? lessons[activeIndex - 1].id : undefined;
  const nextLessonId = activeIndex >= 0 && activeIndex < lessons.length - 1 ? lessons[activeIndex + 1].id : undefined;

  return (
    <AppShell sidebar={<SubjectSidebar course={course} activeLessonId={lesson.id} />} sidebarTitle="Course navigation">
      <div className="page-stack">
        <VideoPlayer youtubeId={lesson.youtubeId} title={lesson.title} />
        <section className="lesson-grid">
          <article className="content-card content-card--wide">
            <VideoMeta
              courseTitle={course.title}
              sectionTitle={section.title}
              title={lesson.title}
              description={lesson.description}
              duration={lesson.duration}
              previousLessonId={previousLessonId}
              nextLessonId={nextLessonId}
              subjectId={course.id}
            />
          </article>
          <aside className="content-card lesson-sidebar-card">
            <p className="eyebrow">Progress</p>
            <VideoProgressBar value={progress.percentage} label="Course completion" />
            <div className="lesson-sidebar-card__stack">
              <div>
                <strong>{section.title}</strong>
                <span>Current module</span>
              </div>
              <div>
                <strong>{lesson.duration}</strong>
                <span>Lesson duration</span>
              </div>
              <div>
                <strong>{nextLessonId ? `Lesson ${nextLessonId}` : 'Complete'}</strong>
                <span>Next milestone</span>
              </div>
            </div>
          </aside>
        </section>
      </div>
    </AppShell>
  );
}
