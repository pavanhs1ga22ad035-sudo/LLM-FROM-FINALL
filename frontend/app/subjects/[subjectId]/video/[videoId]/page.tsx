export default async function VideoPage({ params }: { params: Promise<{ videoId: string }> }) {
  const { videoId } = await params;
  return (
    <section>
      <h3>Video {videoId}</h3>
      <p>Video player placeholder using YouTube URL.</p>
    </section>
  );
}
