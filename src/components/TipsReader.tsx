import { archiveUrl, coverMedia, isPlayable } from '../lib/archive'
import type { ArchivePost } from '../types'
import { AuthorMeta } from './AuthorMeta'

type TipsReaderProps = {
  posts: ArchivePost[]
  onOpen: (id: string) => void
}

export function TipsReader({ posts, onOpen }: TipsReaderProps) {
  if (posts.length === 0) {
    return <p className="empty-state">No posts match these filters.</p>
  }

  return (
    <div className="tips-reader">
      {posts.map((post) => {
        const media = coverMedia(post)
        const thumb = media
          ? isPlayable(media)
            ? media.poster ?? media.src
            : media.src
          : null

        return (
          <article key={post.id} className="tip-row">
            <button
              type="button"
              className="tip-row-hit"
              aria-label={`Open ${post.title}`}
              onClick={() => onOpen(post.id)}
            >
              <div className="tip-thumb">
                {thumb ? (
                  <img
                    src={archiveUrl(thumb)}
                    alt=""
                    width={media?.width ?? 160}
                    height={media?.height ?? 120}
                    loading="lazy"
                  />
                ) : (
                  <span className="tip-thumb-fallback">{post.tips[0]}</span>
                )}
              </div>
              <div className="tip-row-copy">
                <h2>{post.title}</h2>
                <AuthorMeta post={post} />
                <ol className="tip-list">
                  {post.tips.map((tip) => (
                    <li key={tip}>{tip}</li>
                  ))}
                </ol>
              </div>
            </button>
          </article>
        )
      })}
    </div>
  )
}
