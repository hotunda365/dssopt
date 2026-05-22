import type { VideoItem } from '../data/mockVideos'

type VideoCardProps = {
  video: VideoItem
  onPreview: () => void
}

const toneClass: Record<VideoItem['tone'], string> = {
  Warm: 'warm',
  Neutral: 'neutral',
  Punchy: 'punchy',
}

export function VideoCard({ video, onPreview }: VideoCardProps) {
  return (
    <article className={`video-card ${toneClass[video.tone]}`}>
      <div className="card-header">
        <p>{video.duration}</p>
        <p>{video.views} views</p>
      </div>

      <h2>{video.title}</h2>
      <p className="card-description">{video.description}</p>

      <div className="card-footer">
        <p>{video.creator}</p>
        <button type="button" onClick={onPreview}>
          Preview
        </button>
      </div>
    </article>
  )
}
