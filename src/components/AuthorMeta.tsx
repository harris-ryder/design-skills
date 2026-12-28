import { archiveUrl, formatDate, kindLabel } from '../lib/archive'
import type { ArchivePost } from '../types'

type AuthorMetaProps = {
  post: ArchivePost
}

export function AuthorMeta({ post }: AuthorMetaProps) {
  return (
    <div className="author-meta">
      <img
        className="avatar"
        src={archiveUrl(post.avatar)}
        alt=""
        width={28}
        height={28}
      />
      <div className="author-meta-copy">
        <p className="author-line">
          <span className="author-name">{post.authorName}</span>
          <span className="author-handle">@{post.handle}</span>
        </p>
        <p className="meta-line">
          <time dateTime={post.date}>{formatDate(post.date)}</time>
          <span>{post.category}</span>
          <span>{kindLabel(post.kind)}</span>
        </p>
      </div>
    </div>
  )
}
