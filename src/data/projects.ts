import type { Project, ProjectTag } from '@/types/project'
import { sortByDateDesc, collectTags } from '@/lib/projectsHelpers'
// new URL() rather than an import so Node (Playwright) can load this module too
const defaultImg = new URL('../assets/images/defaultImg.png', import.meta.url).href

export const projects = [
  {
    slug: 'i-have-notions',
    title: 'I Have Notions',
    tagline:
      'A Vue client for the Notion API that turns database pages into a browsable reading view.',
    image: {
      src: defaultImg,
      alt: 'Default image',
    },
    problem: 'TODO: Fill me in later!!',
    approach: ['TODO: Fill me in later!!'],
    retrospective: ['TODO: Fill me in later!!'],
    tags: ['Vue', 'TypeScript', 'Notion API'],
    stack: [{ name: 'Vue 3', reason: '...' }],
    repoUrl: 'https://github.com/ryanpaixao/I-have-notions',
    liveUrl: null,
    date: '2025-07',
    featured: true,
  },
  {
    slug: 'productivity-dashboard',
    title: 'Productivity Dashboard',
    tagline: 'A React dashboard for tracking daily work and mood, with visualization.',
    image: {
      src: defaultImg,
      alt: 'Default image',
    },
    problem: 'TODO: Fill me in later!!',
    approach: ['TODO: Fill me in later!!'],
    retrospective: ['TODO: Fill me in later!!'],
    tags: ['React', 'Vite', 'TypeScript'],
    stack: [{ name: 'React', reason: '...' }],
    repoUrl: 'https://github.com/ryanpaixao/productivity-dashboard-frontend',
    liveUrl: null,
    date: '2025-05',
    featured: false,
  },
  {
    slug: 'local-deepseek',
    title: 'Local DeepSeek',
    tagline: 'Running DeepSeek models locally, with a thin interface loop.',
    image: {
      src: defaultImg,
      alt: 'Default image',
    },
    problem: 'TODO: REPLACE ME',
    approach: ['TODO: REPLACE ME'],
    retrospective: ['TODO: REPLACE ME'],
    tags: ['Python', 'LLM', 'Local Inference'],
    stack: [{ name: 'Python', reason: '...' }],
    repoUrl: 'https://github.com/ryanpaixao/local_deepseek',
    liveUrl: null,
    date: '2025-08',
    featured: true,
  },
  {
    slug: 'printify-integration',
    title: 'Printify Integration',
    tagline: 'Automating product listing for a print-on-demand storefront.',
    image: {
      src: defaultImg,
      alt: 'Default image',
    },
    problem: 'TODO: Replace me',
    approach: ['TODO: REPLACE ME'],
    retrospective: ['TODO: REPLACE ME'],
    tags: ['Python', 'Printify API', 'Automation'],
    stack: [{ name: 'Python', reason: '...' }],
    repoUrl: 'https://github.com/ryanpaixao/printify-integration',
    liveUrl: null,
    date: '2026-06',
    featured: true,
  },
  {
    slug: 'excel-lent-extruder',
    title: 'Excel-lent Extruder',
    tagline:
      'Pulls structured data out of messy spreadsheets and normalises it for downstream use.',
    image: {
      src: defaultImg,
      alt: 'Default image',
    },
    problem: 'TODO: REPLACE ME',
    approach: ['TODO: REPLACE ME'],
    retrospective: ['TODO: REPLACE ME'],
    tags: ['Python', 'Data Processing'],
    stack: [{ name: 'Python', reason: '...' }],
    repoUrl: 'https://github.com/ryanpaixao/excel-lent-extruder',
    liveUrl: null,
    date: '2026-06',
    featured: false,
  },
] as const satisfies readonly Project[]

// Union of valid slugs, e.g. 'i-have-notions' | 'productivity-dashboard' | ...
export type ProjectSlug = (typeof projects)[number]['slug']

// // Newest first (YYYY-MM)
export const projectsByDate: readonly Project[] = sortByDateDesc(projects)

export const featuredProjects: readonly Project[] = projectsByDate.filter((p) => p.featured)

// Every tag in use, deduped and alphabetised. Drives filter UI
export const allTags: readonly ProjectTag[] = collectTags(projects)

/**
 * Narrows untrusted string to a ProjectTag. Use this at the boundary --
 * route params and query strings arrive as `string`, and this is the one
 * place a cast is warranted.
 */
export function isProjectTag(value: string): value is ProjectTag {
  return (allTags as readonly string[]).includes(value)
}

export { findBySlug, getNextProject } from '@/lib/projectsHelpers'
