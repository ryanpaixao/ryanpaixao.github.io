/**
 * Every technology tag used across portfolio.
 *
 * Adding a project w/new tech means adding it here first.
 * That's deliberate. Stops near-dups like 'Typescript' and 'TypeScript'
 * from becoming 2 seperate filter buttons.
 */

export type ProjectTag =
  | 'AI'
  | 'API-testing'
  | 'Automation'
  | 'Data Processing'
  | 'Express'
  | 'LLM'
  | 'Local Inference'
  | 'Notion SDK'
  | 'Playwright'
  | 'Printify API'
  | 'Python'
  | 'React'
  | 'Test-Automation'
  | 'Testing'
  | 'TypeScript'
  | 'Vite'
  | 'Vue'

export interface ProjectImg {
  src: string
  alt: string
}

export interface StackItem {
  name: string
  reason: string
}

export interface Project {
  slug: string // URL segment used as the route param. Lowercase, hyphenated
  title: string
  tagline: string // 1 sentenace for the card view
  image: ProjectImg
  problem: string // Issues/struggles/annoyances
  approach: readonly string[] // interesting technical decisions
  retrospective: readonly string[] // What I would've done differently
  tags: readonly ProjectTag[]
  stack: StackItem[]
  repoUrl: string
  liveUrl: string | null
  date: string // 'YYYY-MM', sorts correctly as a string, no Date parsing needed
  featured: boolean
}
