import type { Theme } from '../types'

type HeaderProps = {
  theme: Theme
  onToggleTheme: () => void
}

export function Header({ theme, onToggleTheme }: HeaderProps) {
  return (
    <header className="site-header">
      <div className="site-header-copy">
        <h1>Design archive</h1>
        <p className="lede">
          Sixty-five saved posts on design and design engineering, kept here with
          the original text, extracted tips, and local copies of every image and
          video.
        </p>
      </div>
      <button
        type="button"
        className="theme-toggle"
        onClick={onToggleTheme}
        aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
      >
        {theme === 'dark' ? 'Light' : 'Dark'}
      </button>
    </header>
  )
}
