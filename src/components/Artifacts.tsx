import { useEffect, useState } from 'react'
import { formatDate } from '../lib/archive'
import { artifactUrl, loadArtifacts } from '../lib/artifacts'
import type { Artifact, Theme } from '../types'

export function Artifacts({ theme }: { theme: Theme }) {
  const [artifacts, setArtifacts] = useState<Artifact[] | null>(null)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    let cancelled = false
    loadArtifacts()
      .then((data) => {
        if (!cancelled) setArtifacts(data)
      })
      .catch((reason: unknown) => {
        if (!cancelled) {
          setError(reason instanceof Error ? reason.message : 'Could not load the artifacts')
        }
      })
    return () => {
      cancelled = true
    }
  }, [])

  if (error) return <p className="empty-state">{error}</p>
  if (!artifacts) return <p className="empty-state">Loading artifacts…</p>
  if (artifacts.length === 0) return <p className="empty-state">No artifacts yet.</p>

  return (
    <div className="artifact-grid">
      {artifacts.map((artifact) => (
        <article key={artifact.slug} className="card">
          {/* Name index.html so the artifact's relative asset paths resolve on any host. */}
          <a className="card-hit" href={artifactUrl(`${artifact.slug}/index.html`)}>
            <div className="card-media">
              <img
                src={artifactUrl(`${artifact.slug}/${artifact.cover[theme]}`)}
                alt=""
                width={artifact.cover.width}
                height={artifact.cover.height}
              />
            </div>
            <div className="card-body">
              <h2>{artifact.title}</h2>
              <p className="artifact-description">{artifact.description}</p>
              <p className="meta-line">{formatDate(artifact.date)}</p>
            </div>
          </a>
        </article>
      ))}
    </div>
  )
}
