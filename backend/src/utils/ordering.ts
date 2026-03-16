export type OrderedVideo = { id: number; section_order_index: number; video_order_index: number };

export function computePrevNext(videoId: number, orderedVideos: OrderedVideo[]): { previous_video_id: number | null; next_video_id: number | null } {
  const sorted = [...orderedVideos].sort((a, b) =>
    a.section_order_index - b.section_order_index || a.video_order_index - b.video_order_index
  );
  const index = sorted.findIndex((v) => v.id === videoId);

  return {
    previous_video_id: index > 0 ? sorted[index - 1].id : null,
    next_video_id: index >= 0 && index < sorted.length - 1 ? sorted[index + 1].id : null
  };
}
