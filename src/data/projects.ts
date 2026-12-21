import type { Project, ProjectTag } from '@/types/project'
import { sortByDateDesc, collectTags } from '@/lib/projectsHelpers'
// new URL() rather than an import so Node (Playwright) can load this module too
const defaultImg = new URL('../assets/images/default-img.png', import.meta.url).href
const playwrightReport = new URL('../assets/images/playwright-report.png', import.meta.url).href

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
    featured: false,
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
  {
    slug: 'playwright-api-tests',
    title: 'Playwright API tests',
    tagline: 'API test suite for the Restful Booker API, built with Playwright and TypeScript.',
    image: {
      src: playwrightReport,
      alt: 'Playwright HTML report showing all Restful Booker API tests passing',
    },
    problem:
      "I'm moving from frontend development into QA and SDET roles. I had tested UIs before, but I wanted proof that I could test an API on its own: checking that responses are actually correct, not just that the server answered. Restful Booker is a public practice API built with deliberate quirks, which made it a realistic target.",
    approach: [
      "Used Playwright's request fixture to test the API directly, with no browser launched, so the suite stays fast and focused on HTTP behavior.",
      'Covered the core booking flow: health check, listing bookings, creating a booking with response-shape validation, and authenticating to update one.',
      'Kept tests readable by moving test data, API helpers and fixtures (auth token, setup and teardown) into a separate support/ folder.',
      'Ran the suite in GitHub Actions on every push, with a status badge in the README.',
    ],
    retrospective: [
      'A 200 status isn\'t proof of success: POST /auth returns 200 OK with "Bad credentials" on a failed login, so a status-only check would have passed. I now assert on the response body by default.',
      'My first CI run took 28 minutes, mostly installing browsers the tests never used. Removing that step brought runs down to about 15 seconds, and I now check what a workflow installs before assuming tests are slow.',
      "Next time I'd validate response shapes with a schema library like Zod instead of hand-written checks, so the expected shape lives in one place.",
    ],
    tags: ['Playwright', 'API-testing', 'TypeScript', 'Test-Automation'],
    stack: [
      {
        name: 'Playwright',
        reason:
          "Its request fixture sends HTTP calls directly, with no browser, and it's the same tool QA teams use for UI tests, so one framework covers both.",
      },
      {
        name: 'TypeScript',
        reason:
          'Typed test data and helpers catch mistakes in request payloads before the tests run.',
      },
      {
        name: 'GitHub Actions',
        reason:
          'Runs the suite on every push. After removing an unneeded browser install, a run takes about 15 seconds.',
      },
      {
        name: 'Restful Booker',
        reason:
          'A public practice API with deliberate quirks, so it tests whether assertions check the right things.',
      },
    ],
    repoUrl: 'https://github.com/ryanpaixao/playwright-api-tests',
    liveUrl: null,
    date: '2026-12',
    featured: true,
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
