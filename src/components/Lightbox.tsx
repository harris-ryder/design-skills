import { useEffect, useId, useRef, useState } from 'react'
import { archiveUrl, isPlayable, kindLabel } from '../lib/archive'
import type { ArchiveMedia, ArchivePost } from '../types'
import { AuthorMeta } from './AuthorMeta'

type LightboxProps = {
  posts: ArchivePost[]
  postId: string
  onClose: () => void
  onNavigate: (id: string) => void
}

function MediaStage({ media, title }: { media: ArchiveMedia; title: string }) {
  if (isPlayable(media)) {
    const isGif = media.type === 'gif'
    return (
      <video
        key={media.src}
        className="lightbox-video"
        src={archiveUrl(media.src)}
        poster={media.poster ? archiveUrl(media.poster) : undefined}
        controls
        playsInline
        loop={isGif}
        muted={isGif}
        autoPlay={isGif}
        width={media.width}
        height={media.height}
      >
        {title}
      </video>
    )
  }

  return (
    <img
      className="lightbox-image"
      src={archiveUrl(media.src)}
      alt={media.alt ?? title}
      width={media.width}
      height={media.height}
    />
  )
}

export function Lightbox({ posts, postId, onClose, onNavigate }: LightboxProps) {
  const post = posts.find((item) => item.id === postId)
  const index = posts.findIndex((item) => item.id === postId)
  const titleId = useId()
  const dialogRef = useRef<HTMLDivElement>(null)
  const [mediaIndex, setMediaIndex] = useState(0)

  useEffect(() => {
    setMediaIndex(0)
  }, [postId])

  useEffect(() => {
    const previousOverflow = document.body.style.overflow
    const previouslyFocused = document.activeElement
    document.body.style.overflow = 'hidden'
    dialogRef.current?.focus()
    return () => {
      document.body.style.overflow = previousOverflow
      if (previouslyFocused instanceof HTMLElement) previouslyFocused.focus()
    }
  }, [])

  useEffect(() => {
    function trapFocus(event: KeyboardEvent) {
      if (event.key !== 'Tab' || !dialogRef.current) return
      const focusable = [
        ...dialogRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), video[controls], [tabindex]:not([tabindex="-1"])',
        ),
      ]
      if (focusable.length === 0) return
      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    window.addEventListener('keydown', trapFocus)
    return () => window.removeEventListener('keydown', trapFocus)
  }, [postId, mediaIndex])

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        event.preventDefault()
        onClose()
        return
      }
      if (event.key === 'ArrowRight' && index < posts.length - 1) {
        event.preventDefault()
        onNavigate(posts[index + 1].id)
      }
      if (event.key === 'ArrowLeft' && index > 0) {
        event.preventDefault()
        onNavigate(posts[index - 1].id)
      }
    }

    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [index, onClose, onNavigate, posts])

  if (!post) return null

  const media = post.media[mediaIndex]
  const hasPrevPost = index > 0
  const hasNextPost = index < posts.length - 1

  return (
    <div className="lightbox-backdrop" onClick={onClose}>
      <div
        ref={dialogRef}
        className="lightbox"
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        tabIndex={-1}
        onClick={(event) => event.stopPropagation()}
      >
        <div className="lightbox-toolbar">
          <p className="lightbox-position">
            {index + 1} of {posts.length}
          </p>
          <div className="lightbox-nav">
            <button
              type="button"
              className="text-button"
              onClick={() => hasPrevPost && onNavigate(posts[index - 1].id)}
              disabled={!hasPrevPost}
            >
              Previous
            </button>
            <button
              type="button"
              className="text-button"
              onClick={() => hasNextPost && onNavigate(posts[index + 1].id)}
              disabled={!hasNextPost}
            >
              Next
            </button>
            <button type="button" className="text-button" onClick={onClose}>
              Close
            </button>
          </div>
        </div>

        <div className={`lightbox-layout${post.media.length ? '' : ' is-text'}`}>
          {media ? (
            <div className="lightbox-media">
              <MediaStage media={media} title={post.title} />
              {post.media.length > 1 ? (
                <div className="media-switcher">
                  <button
                    type="button"
                    className="text-button"
                    onClick={() => setMediaIndex((current) => Math.max(0, current - 1))}
                    disabled={mediaIndex === 0}
                  >
                    Previous item
                  </button>
                  <p>
                    {mediaIndex + 1} / {post.media.length}
                  </p>
                  <button
                    type="button"
                    className="text-button"
                    onClick={() =>
                      setMediaIndex((current) => Math.min(post.media.length - 1, current + 1))
                    }
                    disabled={mediaIndex === post.media.length - 1}
                  >
                    Next item
                  </button>
                </div>
              ) : null}
              {post.media.length > 1 ? (
                <div className="media-thumbs" role="tablist" aria-label="Post media">
                  {post.media.map((item, itemIndex) => (
                    <button
                      key={`${item.src}-${itemIndex}`}
                      type="button"
                      role="tab"
                      aria-selected={itemIndex === mediaIndex}
                      className="media-thumb"
                      onClick={() => setMediaIndex(itemIndex)}
                    >
                      <img
                        src={archiveUrl(isPlayable(item) ? item.poster ?? item.src : item.src)}
                        alt=""
                        width={72}
                        height={72}
                      />
                    </button>
                  ))}
                </div>
              ) : null}
            </div>
          ) : null}

          <div className="lightbox-copy">
            <p className="lightbox-kicker">
              {kindLabel(post.kind)} · {post.category}
            </p>
            <h2 id={titleId}>{post.title}</h2>
            <AuthorMeta post={post} />

            {post.tips.length > 0 ? (
              <section className="lightbox-section">
                <h3>Tips</h3>
                <ol className="tip-list">
                  {post.tips.map((tip) => (
                    <li key={tip}>{tip}</li>
                  ))}
                </ol>
              </section>
            ) : null}

            <section className="lightbox-section">
              <h3>Original post</h3>
              <p className="post-text">{post.text}</p>
            </section>

            {post.quotedPost ? (
              <section className="lightbox-section">
                <h3>Quoted post</h3>
                <blockquote className="quoted-post">
                  <p className="quoted-attr">
                    {post.quotedPost.authorName} @{post.quotedPost.handle}
                  </p>
                  <p className="post-text">{post.quotedPost.text}</p>
                  <a href={post.quotedPost.url} target="_blank" rel="noreferrer">
                    Open quoted post
                  </a>
                </blockquote>
              </section>
            ) : null}

            {post.links.length > 0 ? (
              <section className="lightbox-section">
                <h3>Linked resources</h3>
                <ul className="link-list">
                  {post.links.map((link) => (
                    <li key={link.url}>
                      <a href={link.url} target="_blank" rel="noreferrer">
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </section>
            ) : null}

            {post.tags.length > 0 ? (
              <p className="tag-line">{post.tags.join(' · ')}</p>
            ) : null}

            <p className="original-link">
              <a href={post.url} target="_blank" rel="noreferrer">
                Open original post on X
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
