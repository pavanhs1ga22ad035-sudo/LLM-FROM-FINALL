import { progressRepository } from '../progress/progress.repository.js';
import { subjectRepository } from '../subjects/subject.repository.js';

export const videoService = {
  getVideo(videoId: number, userId: number) {
    const found = subjectRepository.findVideo(videoId);
    if (!found) throw new Error('Video not found');

    const flat = [...found.subject.sections]
      .sort((a, b) => a.order_index - b.order_index)
      .flatMap((section) =>
        [...section.videos].sort((a, b) => a.order_index - b.order_index).map((video) => ({ video, section }))
      );

    const idx = flat.findIndex((x) => x.video.id === videoId);
    const prev = idx > 0 ? flat[idx - 1].video : null;
    const next = idx < flat.length - 1 ? flat[idx + 1].video : null;
    const prevProgress = prev ? progressRepository.getVideoProgress(userId, prev.id) : undefined;
    const locked = !!prev && !prevProgress?.is_completed;

    return {
      id: found.video.id,
      title: found.video.title,
      description: found.video.description,
      youtube_url: found.video.youtube_url,
      order_index: found.video.order_index,
      duration_seconds: found.video.duration_seconds,
      section_id: found.section.id,
      section_title: found.section.title,
      subject_id: found.subject.id,
      subject_title: found.subject.title,
      previous_video_id: prev?.id ?? null,
      next_video_id: next?.id ?? null,
      locked,
      unlock_reason: locked ? 'Complete previous video' : null
    };
  }
};
