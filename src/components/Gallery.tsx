import type { ArchivePost } from '../types'
import { PostCard } from './PostCard'

type GalleryProps = {
  posts: ArchivePost[]
  onOpen: (id: string) => void
}

export function Gallery({ posts, onOpen }: GalleryProps) {
  if (posts.length === 0) {
    return <p className="empty-state">No posts match these filters.</p>
  }

  return (
    <div className="gallery">
      {posts.map((post) => (
        <PostCard key={post.id} post={post} onOpen={onOpen} />
      ))}
    </div>
  )
}
