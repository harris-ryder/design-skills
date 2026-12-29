import { useEffect, useMemo, useState } from 'react'
import { Artifacts } from './components/Artifacts'
import { Gallery } from './components/Gallery'
import { Header } from './components/Header'
import { Lightbox } from './components/Lightbox'
import { TipsReader } from './components/TipsReader'
import { Toolbar } from './components/Toolbar'
import { useSection } from './hooks/useSection'
import { useTheme } from './hooks/useTheme'
import { loadPosts, matchesKind, matchesQuery } from './lib/archive'
import type { ArchivePost, KindFilter, ViewMode } from './types'

export default function App() {
  const { theme, toggleTheme } = useTheme()
  const section = useSection()
  const [posts, setPosts] = useState<ArchivePost[]>([])
  const [error, setError] = useState<string | null>(null)
  const [kind, setKind] = useState<KindFilter>('all')
  const [category, setCategory] = useState('all')
  const [query, setQuery] = useState('')
  const [view, setView] = useState<ViewMode>('gallery')
  const [openId, setOpenId] = useState<string | null>(null)

  useEffect(() => {
    let cancelled = false
    loadPosts()
      .then((data) => {
        if (!cancelled) setPosts(data)
      })
      .catch((reason: unknown) => {
        if (!cancelled) {
          setError(reason instanceof Error ? reason.message : 'Could not load the archive')
        }
      })
    return () => {
      cancelled = true
    }
  }, [])

  const filtered = useMemo(() => {
    return posts.filter((post) => {
      if (!matchesKind(post, kind)) return false
      if (category !== 'all' && post.category !== category) return false
      return matchesQuery(post, query)
    })
  }, [posts, kind, category, query])

  const counts = useMemo(
    () => ({
      all: posts.length,
      tips: posts.filter((post) => post.kind === 'tip').length,
      showcases: posts.filter((post) => post.kind === 'reference').length,
      visible: filtered.length,
    }),
    [posts, filtered.length],
  )

  useEffect(() => {
    if (openId && !filtered.some((post) => post.id === openId)) {
      setOpenId(null)
    }
  }, [filtered, openId])

  const onPosts = section === 'posts'

  return (
    <div className="page">
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Header section={section} theme={theme} onToggleTheme={toggleTheme} />
      <main id="main">
        {section === 'artifacts' ? <Artifacts theme={theme} /> : null}
        {onPosts && error ? <p className="empty-state">{error}</p> : null}
        {onPosts && !error && posts.length === 0 ? <p className="empty-state">Loading the archive…</p> : null}
        {onPosts && posts.length > 0 ? (
          <>
            <Toolbar
              kind={kind}
              category={category}
              query={query}
              view={view}
              counts={counts}
              onKind={setKind}
              onCategory={setCategory}
              onQuery={setQuery}
              onView={setView}
            />
            {view === 'gallery' ? (
              <Gallery posts={filtered} onOpen={setOpenId} />
            ) : (
              <TipsReader posts={filtered} onOpen={setOpenId} />
            )}
          </>
        ) : null}
      </main>
      {onPosts && openId ? (
        <Lightbox
          posts={filtered}
          postId={openId}
          onClose={() => setOpenId(null)}
          onNavigate={setOpenId}
        />
      ) : null}
    </div>
  )
}
