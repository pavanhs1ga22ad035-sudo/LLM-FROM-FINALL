import { progressRepository } from '../progress/progress.repository.js';
import { subjectRepository } from './subject.repository.js';

function flattenVideos(subjectId: number) {
  const subject = subjectRepository.findById(subjectId);
  if (!subject) return [];

  return [...subject.sections]
    .sort((a, b) => a.order_index - b.order_index)
    .flatMap((section) =>
      [...section.videos]
        .sort((a, b) => a.order_index - b.order_index)
        .map((video) => ({ ...video, section_title: section.title }))
    );
}

export const subjectService = {
  listSubjects() {
    return subjectRepository.listPublished();
  },
  getSubject(subjectId: number) {
    const subject = subjectRepository.findById(subjectId);
    if (!subject) throw new Error('Subject not found');
    const { sections, ...meta } = subject;
    return meta;
  },
  getSubjectTree(subjectId: number, userId: number) {
    const subject = subjectRepository.findById(subjectId);
    if (!subject) throw new Error('Subject not found');

    const flat = flattenVideos(subjectId);
    const completed = new Set(
      progressRepository
        .getBySubject(
          userId,
          flat.map((v) => v.id)
        )
        .filter((p) => p.is_completed)
        .map((p) => p.video_id)
    );

    return {
      id: subject.id,
      title: subject.title,
      sections: [...subject.sections]
        .sort((a, b) => a.order_index - b.order_index)
        .map((section) => ({
          id: section.id,
          title: section.title,
          order_index: section.order_index,
          videos: [...section.videos]
            .sort((a, b) => a.order_index - b.order_index)
            .map((video) => {
              const currentIndex = flat.findIndex((v) => v.id === video.id);
              const previousVideo = currentIndex > 0 ? flat[currentIndex - 1] : undefined;
              const unlocked = !previousVideo || completed.has(previousVideo.id);
              return {
                id: video.id,
                title: video.title,
                order_index: video.order_index,
                is_completed: completed.has(video.id),
                locked: !unlocked
              };
            })
        }))
    };
  },
  getFirstUnlockedVideo(subjectId: number, userId: number) {
    const tree = this.getSubjectTree(subjectId, userId);
    for (const section of tree.sections) {
      const first = section.videos.find((v) => !v.locked);
      if (first) return { video_id: first.id };
    }
    return { video_id: null };
  }
};
