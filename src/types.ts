export type PostKind = 'tip' | 'reference'

export type MediaType = 'image' | 'video' | 'gif'

export type ArchiveMedia = {
  type: MediaType
  src: string
  width: number
  height: number
  poster?: string
  alt?: string
  linkPreview?: boolean
}

export type QuotedPost = {
  handle: string
  authorName: string
  url: string
  text: string
}

export type ArchiveLink = {
  label: string
  url: string
}

export type ArchivePost = {
  id: string
  handle: string
  authorName: string
  avatar: string
  date: string
  url: string
  category: string
  kind: PostKind
  title: string
  tips: string[]
  text: string
  quotedPost: QuotedPost | null
  links: ArchiveLink[]
  media: ArchiveMedia[]
  tags: string[]
}

export type KindFilter = 'all' | 'tip' | 'showcase'

export type ViewMode = 'gallery' | 'tips'

export type Theme = 'light' | 'dark'

export type Section = 'posts' | 'artifacts'

export type Artifact = {
  slug: string
  title: string
  description: string
  date: string
  cover: { light: string; dark: string; width: number; height: number }
}
