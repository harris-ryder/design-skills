import type { ArchiveMedia, ArchivePost, KindFilter } from '../types'

export const CATEGORIES = [
  'Typography',
  'Colour & Surfaces',
  'Layout & UI',
  'Motion & Interaction',
  'AI Workflows & Process',
  'Showcases & Tools',
] as const

export function archiveUrl(path: string): string {
  const base = import.meta.env.BASE_URL
  const clean = path.replace(/^\.\//, '').replace(/^\//, '')
  return `${base}archive/${clean}`
}

export function kindLabel(kind: ArchivePost['kind']): string {
  return kind === 'tip' ? 'Tip' : 'Showcase'
}

export function formatDate(iso: string): string {
  return new Intl.DateTimeFormat('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(new Date(iso))
}

export function isPlayable(media: ArchiveMedia): boolean {
  return media.type === 'video' || media.type === 'gif'
}

export function coverMedia(post: ArchivePost): ArchiveMedia | undefined {
  return post.media[0]
}

export function matchesKind(post: ArchivePost, kind: KindFilter): boolean {
  if (kind === 'all') return true
  if (kind === 'tip') return post.kind === 'tip'
  return post.kind === 'reference'
}

export function matchesQuery(post: ArchivePost, query: string): boolean {
  const needle = query.trim().toLowerCase()
  if (!needle) return true

  const haystack = [
    post.title,
    post.text,
    post.authorName,
    post.handle,
    post.category,
    kindLabel(post.kind),
    ...post.tips,
    ...post.tags,
    post.quotedPost?.text ?? '',
    post.quotedPost?.authorName ?? '',
    post.quotedPost?.handle ?? '',
    ...post.links.map((link) => `${link.label} ${link.url}`),
  ]
    .join('\n')
    .toLowerCase()

  return haystack.includes(needle)
}

export async function loadPosts(): Promise<ArchivePost[]> {
  const response = await fetch(archiveUrl('posts.json'))
  if (!response.ok) {
    throw new Error(`Could not load the archive (${response.status})`)
  }
  const data: unknown = await response.json()
  if (!Array.isArray(data)) {
    throw new Error('Archive data is not a list of posts')
  }
  return data as ArchivePost[]
}
