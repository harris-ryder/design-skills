import type { Section, Theme } from '../types'

type HeaderProps = {
  section: Section
  theme: Theme
  onToggleTheme: () => void
}

const COPY: Record<Section, { title: string; lede: string }> = {
  posts: {
    title: 'Design archive',
    lede: 'Sixty-five saved posts on design and design engineering, kept here with the original text, extracted tips, and local copies of every image and video.',
  },
  artifacts: {
    title: 'Artifacts',
    lede: 'Interactive pages I have made with Claude, with their code and assets hosted here.',
  },
}

export function Header({ section, theme, onToggleTheme }: HeaderProps) {
  const { title, lede } = COPY[section]

  return (
    <>
      <div className="site-bar">
        <nav className="site-nav" aria-label="Sections">
          <a href="#/" aria-current={section === 'posts' ? 'page' : undefined}>
            Posts
          </a>
          <a href="#/artifacts" aria-current={section === 'artifacts' ? 'page' : undefined}>
            Artifacts
          </a>
        </nav>
        <button
          type="button"
          className="theme-toggle"
          onClick={onToggleTheme}
          aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
        >
          {theme === 'dark' ? 'Light' : 'Dark'}
        </button>
      </div>
      <header className="site-header">
        <div className="site-header-copy">
          <h1>{title}</h1>
          <p className="lede">{lede}</p>
        </div>
      </header>
    </>
  )
}
