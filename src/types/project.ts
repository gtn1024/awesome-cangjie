export interface LocalizedText {
  zh: string
  en: string
}

export interface Category {
  id: string
  name: LocalizedText
  icon: string
  description: LocalizedText
}

export interface Project {
  id: string
  name: LocalizedText
  category: string
  repository: string
  description: LocalizedText
  tags: string[]
  package?: string | string[]
}

export interface ProjectsData {
  categories: Category[]
  projects: Project[]
}

export interface PackageMetadata {
  group: string
  name: string
  description: string | null
  latestVersion: string | null
  downloads: number | null
  latestDownloads: number | null
  license: string | null
  cangjieVersion: string | null
  size: number | null
  sizeLabel: string | null
  versionCount: number | null
  publisher: string | null
  repository: string | null
  homepage: string | null
  documentation: string | null
  modified: number | null
  yanked: boolean
}

export type BadgeMetric = 'version' | 'cangjie' | 'license' | 'downloads' | 'size'
