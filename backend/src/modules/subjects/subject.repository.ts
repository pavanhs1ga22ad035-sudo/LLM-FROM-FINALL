export type Video = {
  id: number;
  section_id: number;
  title: string;
  description: string;
  youtube_url: string;
  order_index: number;
  duration_seconds: number | null;
};

export type Section = { id: number; subject_id: number; title: string; order_index: number; videos: Video[] };
export type Subject = {
  id: number;
  title: string;
  slug: string;
  description: string;
  is_published: boolean;
  sections: Section[];
};

const subjects: Subject[] = [
  {
    id: 1,
    title: 'Intro to TypeScript',
    slug: 'intro-to-typescript',
    description: 'Learn TS fundamentals',
    is_published: true,
    sections: [
      {
        id: 1,
        subject_id: 1,
        title: 'Basics',
        order_index: 1,
        videos: [
          {
            id: 1,
            section_id: 1,
            title: 'Why TypeScript',
            description: 'Introduction',
            youtube_url: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
            order_index: 1,
            duration_seconds: 240
          },
          {
            id: 2,
            section_id: 1,
            title: 'Types & Inference',
            description: 'Core concepts',
            youtube_url: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
            order_index: 2,
            duration_seconds: 360
          }
        ]
      }
    ]
  }
];

export const subjectRepository = {
  listPublished() {
    return subjects.filter((s) => s.is_published).map(({ sections, ...subject }) => subject);
  },
  findById(subjectId: number) {
    return subjects.find((s) => s.id === subjectId);
  },
  findVideo(videoId: number) {
    for (const subject of subjects) {
      for (const section of subject.sections) {
        const video = section.videos.find((v) => v.id === videoId);
        if (video) {
          return { subject, section, video };
        }
      }
    }
    return undefined;
  }
};
