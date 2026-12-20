import type { Project, ProjectsData } from '../types/project'
import { ref } from 'vue'
import projectsDataUrl from '../data/projects.json?url'

const data = ref<ProjectsData>({ categories: [], projects: [] })
const loaded = ref(false)
const loading = ref(false)
const error = ref<string | null>(null)

let inflight: Promise<void> | null = null

export async function loadProjectsData(): Promise<void> {
  if (loaded.value)
    return
  if (inflight)
    return inflight

  loading.value = true
  error.value = null

  inflight = (async () => {
    try {
      const response = await fetch(projectsDataUrl)
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`)
      }
      data.value = await response.json()
      loaded.value = true
    }
    catch (err) {
      error.value = err instanceof Error ? err.message : 'Failed to load projects'
    }
    finally {
      loading.value = false
      inflight = null
    }
  })()

  return inflight
}

export function useProjectsData() {
  if (!loaded.value && !loading.value) {
    void loadProjectsData()
  }

  return {
    data,
    loaded,
    loading,
    error,
    loadProjectsData,
  }
}

export function packageNames(value: Project['package']): string[] {
  if (!value)
    return []
  return Array.isArray(value) ? value : [value]
}

// Derive a clean host label (github / gitcode) from the repository URL.
export function hostFrom(url: string): string {
  try {
    return new URL(url).host.replace(/^www\./, '')
  }
  catch {
    return 'Repository'
  }
}
