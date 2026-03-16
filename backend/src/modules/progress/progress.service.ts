import { subjectRepository } from '../subjects/subject.repository.js';
import { progressRepository } from './progress.repository.js';

export const progressService = {
  getVideoProgress(userId: number, videoId: number) {
    const row = progressRepository.getVideoProgress(userId, videoId);
    return {
      last_position_seconds: row?.last_position_seconds ?? 0,
      is_completed: row?.is_completed ?? false
    };
  },
  upsertVideoProgress(userId: number, videoId: number, lastPositionSeconds: number, isCompleted: boolean) {
    const found = subjectRepository.findVideo(videoId);
    if (!found) throw new Error('Video not found');
    const capped = Math.max(0, Math.min(lastPositionSeconds, found.video.duration_seconds ?? Number.MAX_SAFE_INTEGER));
    return progressRepository.upsertVideoProgress(userId, videoId, capped, isCompleted);
  },
  getSubjectProgress(userId: number, subjectId: number) {
    const subject = subjectRepository.findById(subjectId);
    if (!subject) throw new Error('Subject not found');
    const videoIds = subject.sections.flatMap((section) => section.videos.map((video) => video.id));
    const rows = progressRepository.getBySubject(userId, videoIds);

    const completed = rows.filter((r) => r.is_completed).length;
    const last = rows.sort((a, b) => (a.updated_at > b.updated_at ? -1 : 1))[0];

    return {
      total_videos: videoIds.length,
      completed_videos: completed,
      percent_complete: videoIds.length ? Math.round((completed / videoIds.length) * 100) : 0,
      last_video_id: last?.video_id ?? null,
      last_position_seconds: last?.last_position_seconds ?? 0
    };
  }
};
