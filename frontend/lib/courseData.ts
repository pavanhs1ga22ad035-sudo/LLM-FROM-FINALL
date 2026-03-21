export type CourseLesson = {
  id: number;
  title: string;
  duration: string;
  description: string;
  youtubeId: string;
  completed?: boolean;
  preview?: boolean;
};

export type CourseSection = {
  id: number;
  title: string;
  summary: string;
  lessons: CourseLesson[];
};

export type CourseResource = {
  label: string;
  value: string;
};

export type Course = {
  id: string;
  title: string;
  eyebrow: string;
  subtitle: string;
  description: string;
  instructor: string;
  instructorRole: string;
  heroVideoId: string;
  level: string;
  duration: string;
  enrolledCount: string;
  rating: string;
  completionRate: number;
  accentColor: string;
  outcomes: string[];
  resources: CourseResource[];
  sections: CourseSection[];
};

const courses: Course[] = [
  {
    id: '1',
    eyebrow: 'Signature cohort program',
    title: 'Build a premium LMS experience from scratch',
    subtitle: 'A cinematic course dashboard with curriculum, progress tracking, and a focused lesson player.',
    description:
      'This polished mock course turns the scaffolded LMS into a premium learning product. It blends a marketing-style hero, curated modules, and a distraction-free lesson viewer that feels production ready.',
    instructor: 'Maya Warren',
    instructorRole: 'Product Designer & Frontend Mentor',
    heroVideoId: 'XZj4hmbNdSE',
    level: 'Intermediate',
    duration: '6h 24m',
    enrolledCount: '12.4k learners',
    rating: '4.9/5',
    completionRate: 68,
    accentColor: '#8b5cf6',
    outcomes: [
      'Design a high-converting course landing page with compelling social proof.',
      'Create a structured curriculum sidebar with section and lesson state.',
      'Ship a distraction-free lesson player with notes, metrics, and CTA areas.',
      'Use reusable data-driven React components to scale the LMS UI quickly.'
    ],
    resources: [
      { label: 'Lessons', value: '9 structured videos' },
      { label: 'Templates', value: 'UI sections & card patterns' },
      { label: 'Support', value: 'Lifetime access mockup' }
    ],
    sections: [
      {
        id: 1,
        title: 'Launch the learning experience',
        summary: 'Set the tone with a bold hero, social proof, and conversion-focused messaging.',
        lessons: [
          {
            id: 1,
            title: 'Course overview & visual direction',
            duration: '12:10',
            description: 'Map the premium layout, identify conversion zones, and establish the visual system used throughout the product.',
            youtubeId: 'XZj4hmbNdSE',
            completed: true,
            preview: true
          },
          {
            id: 2,
            title: 'Hero section composition',
            duration: '18:42',
            description: 'Arrange the headline, supporting copy, metrics, and showcase media so the page feels editorial.',
            youtubeId: 'XZj4hmbNdSE',
            completed: true
          },
          {
            id: 3,
            title: 'Trust-building stats & badges',
            duration: '10:31',
            description: 'Turn abstract product claims into concise metrics that feel credible and premium.',
            youtubeId: 'XZj4hmbNdSE'
          }
        ]
      },
      {
        id: 2,
        title: 'Shape the curriculum surface',
        summary: 'Build expandable curriculum sections with lesson metadata, progress state, and concise summaries.',
        lessons: [
          {
            id: 4,
            title: 'Section accordion patterns',
            duration: '16:24',
            description: 'Define the structure for module groups and add enough detail for learners to scan content fast.',
            youtubeId: 'XZj4hmbNdSE'
          },
          {
            id: 5,
            title: 'Active lesson states & completion UI',
            duration: '14:50',
            description: 'Communicate watch progress, active context, and next steps inside the sidebar.',
            youtubeId: 'XZj4hmbNdSE'
          },
          {
            id: 6,
            title: 'Responsive layouts that keep focus',
            duration: '11:05',
            description: 'Adapt the dense desktop layout into a clean tablet/mobile reading flow without losing hierarchy.',
            youtubeId: 'XZj4hmbNdSE'
          }
        ]
      },
      {
        id: 3,
        title: 'Polish the lesson player',
        summary: 'Turn lesson consumption into a guided workflow with notes, resources, and progression prompts.',
        lessons: [
          {
            id: 7,
            title: 'Player chrome & metadata layout',
            duration: '20:14',
            description: 'Balance the embedded video, context labels, supporting copy, and helpful action buttons.',
            youtubeId: 'XZj4hmbNdSE'
          },
          {
            id: 8,
            title: 'Progress bar & sticky actions',
            duration: '13:38',
            description: 'Use compact progress indicators and sticky controls to reinforce momentum through the course.',
            youtubeId: 'XZj4hmbNdSE'
          },
          {
            id: 9,
            title: 'Final refinement pass',
            duration: '17:46',
            description: 'Tighten spacing, contrast, and narrative flow so the experience feels launch ready.',
            youtubeId: 'XZj4hmbNdSE'
          }
        ]
      }
    ]
  }
];

export function getCourses() {
  return courses;
}

export function getCourseById(subjectId: string) {
  return courses.find((course) => course.id === subjectId) ?? courses[0];
}

export function getLessonById(course: Course, lessonId: string) {
  const lessonNumericId = Number(lessonId);
  for (const section of course.sections) {
    const lesson = section.lessons.find((item) => item.id === lessonNumericId);
    if (lesson) {
      return { lesson, section };
    }
  }

  const firstSection = course.sections[0];
  return { lesson: firstSection.lessons[0], section: firstSection };
}

export function getFlattenedLessons(course: Course) {
  return course.sections.flatMap((section) =>
    section.lessons.map((lesson) => ({
      ...lesson,
      sectionId: section.id,
      sectionTitle: section.title
    }))
  );
}

export function getLessonProgress(course: Course) {
  const lessons = getFlattenedLessons(course);
  const completed = lessons.filter((lesson) => lesson.completed).length;

  return {
    completed,
    total: lessons.length,
    percentage: Math.round((completed / lessons.length) * 100)
  };
}
