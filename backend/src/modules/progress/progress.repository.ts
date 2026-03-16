type VideoProgress = {
  user_id: number;
  video_id: number;
  last_position_seconds: number;
  is_completed: boolean;
  completed_at: string | null;
  updated_at: string;
};

const rows: VideoProgress[] = [];

export const progressRepository = {
  getVideoProgress(userId: number, videoId: number): VideoProgress | undefined {
    return rows.find((r) => r.user_id === userId && r.video_id === videoId);
  },
  upsertVideoProgress(userId: number, videoId: number, lastPositionSeconds: number, isCompleted: boolean): VideoProgress {
    const now = new Date().toISOString();
    const existing = this.getVideoProgress(userId, videoId);
    if (existing) {
      existing.last_position_seconds = lastPositionSeconds;
      existing.is_completed = isCompleted;
      existing.completed_at = isCompleted ? now : null;
      existing.updated_at = now;
      return existing;
    }

    const created: VideoProgress = {
      user_id: userId,
      video_id: videoId,
      last_position_seconds: lastPositionSeconds,
      is_completed: isCompleted,
      completed_at: isCompleted ? now : null,
      updated_at: now
    };
    rows.push(created);
    return created;
  },
  getBySubject(userId: number, videoIds: number[]): VideoProgress[] {
    return rows.filter((r) => r.user_id === userId && videoIds.includes(r.video_id));
  }
};
