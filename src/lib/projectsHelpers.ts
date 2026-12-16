import type { Project, ProjectTag } from '@/types/project'

export function sortByDateDesc(items: readonly Project[]): Project[] {
  return [...items].sort((a, b) => b.date.localeCompare(a.date) || a.title.localeCompare(b.title))
}

export function filterByTag(items: readonly Project[], tag: ProjectTag): Project[] {
  return items.filter((p) => p.tags.includes(tag))
}

export function collectTags(items: readonly Project[]): ProjectTag[] {
  return [...new Set(items.flatMap((p) => p.tags))].sort()
}

export function findBySlug(items: readonly Project[], slug: string): Project | undefined {
  return items.find((p) => p.slug === slug)
}

export function getNextProject(projects: readonly Project[], slug: string): Project | undefined {
  const i = projects.findIndex((p) => p.slug === slug)
  if (i === -1) return undefined
  return projects[(i + 1) % projects.length]
}
