import { CATEGORIES } from '../lib/archive'
import type { KindFilter, ViewMode } from '../types'

type ToolbarProps = {
  kind: KindFilter
  category: string
  query: string
  view: ViewMode
  counts: { all: number; tips: number; showcases: number; visible: number }
  onKind: (kind: KindFilter) => void
  onCategory: (category: string) => void
  onQuery: (query: string) => void
  onView: (view: ViewMode) => void
}

function FilterButton({
  pressed,
  onClick,
  label,
}: {
  pressed: boolean
  onClick: () => void
  label: string
}) {
  return (
    <button type="button" className="filter-button" aria-pressed={pressed} onClick={onClick}>
      {label}
    </button>
  )
}

export function Toolbar({
  kind,
  category,
  query,
  view,
  counts,
  onKind,
  onCategory,
  onQuery,
  onView,
}: ToolbarProps) {
  return (
    <div className="toolbar">
      <div className="toolbar-row">
        <div className="filter-group" role="group" aria-label="Filter by kind">
          <FilterButton
            pressed={kind === 'all'}
            onClick={() => onKind('all')}
            label={`All ${counts.all}`}
          />
          <FilterButton
            pressed={kind === 'tip'}
            onClick={() => onKind('tip')}
            label={`Tips ${counts.tips}`}
          />
          <FilterButton
            pressed={kind === 'showcase'}
            onClick={() => onKind('showcase')}
            label={`Showcases ${counts.showcases}`}
          />
        </div>
        <div className="filter-group" role="group" aria-label="Switch view">
          <FilterButton
            pressed={view === 'gallery'}
            onClick={() => onView('gallery')}
            label="Gallery"
          />
          <FilterButton
            pressed={view === 'tips'}
            onClick={() => onView('tips')}
            label="Tips reader"
          />
        </div>
      </div>

      <label className="search-field">
        <span className="visually-hidden">Search the archive</span>
        <input
          type="search"
          value={query}
          onChange={(event) => onQuery(event.target.value)}
          placeholder="Search titles, tips, post text, authors, and tags"
          autoComplete="off"
        />
      </label>

      <div className="filter-group category-group" role="group" aria-label="Filter by category">
        <FilterButton
          pressed={category === 'all'}
          onClick={() => onCategory('all')}
          label="All categories"
        />
        {CATEGORIES.map((item) => (
          <FilterButton
            key={item}
            pressed={category === item}
            onClick={() => onCategory(item)}
            label={item}
          />
        ))}
      </div>

      <p className="result-count" aria-live="polite">
        {counts.visible === 1 ? '1 post' : `${counts.visible} posts`}
      </p>
    </div>
  )
}
