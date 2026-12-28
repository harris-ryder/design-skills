import { useRef, useState } from 'react'
import { archiveUrl, coverMedia, isPlayable } from '../lib/archive'
import type { ArchivePost } from '../types'
import { AuthorMeta } from './AuthorMeta'

type PostCardProps = {
  post: ArchivePost
  onOpen: (id: string) => void
}

function PlayMark() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
      <path d="M8 5.5v13l11-6.5-11-6.5z" fill="currentColor" />
    </svg>
  )
}

export function PostCard({ post, onOpen }: PostCardProps) {
  const media = coverMedia(post)
  const videoRef = useRef<HTMLVideoElement>(null)
  const [previewing, setPreviewing] = useState(false)
  const extraCount = post.media.length > 1 ? post.media.length : 0

  function startPreview() {
    const video = videoRef.current
    if (!video) return
    setPreviewing(true)
    void video.play().catch(() => {
      setPreviewing(false)
    })
  }

  function stopPreview() {
    const video = videoRef.current
    if (!video) return
    video.pause()
    video.currentTime = 0
    setPreviewing(false)
  }

  return (
    <article className="card">
      <button
        type="button"
        className="card-hit"
        aria-label={`Open ${post.title}`}
        onClick={() => onOpen(post.id)}
        onMouseEnter={media && isPlayable(media) ? startPreview : undefined}
        onMouseLeave={media && isPlayable(media) ? stopPreview : undefined}
        onFocus={media && isPlayable(media) ? startPreview : undefined}
        onBlur={media && isPlayable(media) ? stopPreview : undefined}
      >
        {media ? (
          <div
            className="card-media"
            style={{ aspectRatio: `${media.width} / ${media.height}` }}
          >
            {isPlayable(media) ? (
              <>
                <img
                  src={archiveUrl(media.poster ?? media.src)}
                  alt={media.alt ?? ''}
                  width={media.width}
                  height={media.height}
                  loading="lazy"
                />
                <video
                  ref={videoRef}
                  className={previewing ? 'is-previewing' : undefined}
                  src={archiveUrl(media.src)}
                  poster={media.poster ? archiveUrl(media.poster) : undefined}
                  muted
                  loop
                  playsInline
                  preload="none"
                  aria-hidden="true"
                />
                <span className="play-indicator" aria-hidden="true">
                  <PlayMark />
                </span>
              </>
            ) : (
              <img
                src={archiveUrl(media.src)}
                alt={media.alt ?? ''}
                width={media.width}
                height={media.height}
                loading="lazy"
              />
            )}
            {extraCount > 0 ? (
              <span className="media-count">{extraCount}</span>
            ) : null}
          </div>
        ) : (
          <div className="card-tip">
            <p className="card-tip-kicker">{post.kind === 'tip' ? 'Tip' : 'Showcase'}</p>
            <p className="card-tip-text">{post.tips[0] ?? post.text}</p>
          </div>
        )}

        <div className="card-body">
          <h2>{post.title}</h2>
          <AuthorMeta post={post} />
        </div>
      </button>
    </article>
  )
}
