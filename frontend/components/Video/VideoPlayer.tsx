type VideoPlayerProps = {
  youtubeId: string;
  title: string;
};

export function VideoPlayer({ youtubeId, title }: VideoPlayerProps) {
  return (
    <div className="video-player">
      <iframe
        src={`https://www.youtube.com/embed/${youtubeId}?rel=0`}
        title={title}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        referrerPolicy="strict-origin-when-cross-origin"
        allowFullScreen
      />
    </div>
  );
}
