import type { Artifact } from '../types'

export function artifactUrl(path: string): string {
  return `${import.meta.env.BASE_URL}artifacts/${path}`
}

export async function loadArtifacts(): Promise<Artifact[]> {
  const response = await fetch(artifactUrl('artifacts.json'))
  if (!response.ok) {
    throw new Error(`Could not load the artifacts (${response.status})`)
  }
  const data: unknown = await response.json()
  if (!Array.isArray(data)) {
    throw new Error('Artifact data is not a list')
  }
  return data as Artifact[]
}
