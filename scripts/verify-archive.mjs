import { readFileSync, existsSync } from 'node:fs'
import { join } from 'node:path'

const root = join(process.cwd(), 'public', 'archive')
const posts = JSON.parse(readFileSync(join(root, 'posts.json'), 'utf8'))

if (!Array.isArray(posts) || posts.length !== 65) {
  console.error(`Expected 65 posts, found ${Array.isArray(posts) ? posts.length : typeof posts}`)
  process.exit(1)
}

const missing = []
let mediaCount = 0
let imageCount = 0
let videoCount = 0

for (const post of posts) {
  const paths = [post.avatar]
  for (const item of post.media ?? []) {
    mediaCount += 1
    if (item.type === 'image') imageCount += 1
    if (item.type === 'video' || item.type === 'gif') videoCount += 1
    paths.push(item.src)
    if (item.poster) paths.push(item.poster)
  }
  for (const rel of paths) {
    if (!rel || !existsSync(join(root, rel))) missing.push(`${post.id}: ${rel}`)
  }
}

if (mediaCount !== 116 || imageCount !== 70 || videoCount !== 46) {
  console.error(
    `Expected 116 media (70 images, 46 videos/GIFs), found ${mediaCount} (${imageCount} images, ${videoCount} videos/GIFs)`,
  )
  process.exit(1)
}

if (missing.length) {
  console.error(`Missing ${missing.length} archive files:`)
  for (const item of missing) console.error(`  ${item}`)
  process.exit(1)
}

console.log(
  `Archive OK: ${posts.length} posts, ${mediaCount} media files (${imageCount} images, ${videoCount} videos/GIFs), all src/poster/avatar paths present.`,
)
