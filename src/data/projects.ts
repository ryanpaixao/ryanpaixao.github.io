import type { Project, ProjectTag } from '@/types/project'
import { sortByDateDesc, collectTags } from '@/lib/projectsHelpers'

// new URL() rather than an import so Node (Playwright) can load this module too
const defaultImg = new URL('../assets/images/default-img.png', import.meta.url).href
const playwrightReport = new URL('../assets/images/playwright-report.png', import.meta.url).href
const typeList = new URL('../assets/images/type-list.png', import.meta.url).href
const qwenResults = new URL('.../assets/images/qwen-benchmark-results.png', import.meta.url).href

// default coming soon text place holder
const textPlaceholder = 'Work in progress...'

export const projects = [
  {
    slug: 'i-have-notions',
    title: 'I Have Notions',
    tagline:
      'A Vue client for the Notion API that turns database pages into a browsable reading view.',
    image: {
      src: typeList,
      alt: 'Screenshot of the Tipos list grouped by Enneagram type',
    },
    problem:
      "A therapist kept detailed notes on the Enneagram types, in Portuguese, in a Notion database and wanted to share them. Sharing the Notion pages directly would have meant giving people access to her account, and Notion isn't built for quick reading on a phone.",
    approach: [
      'Put a small Express server between the browser and Notion, so the integration key never reaches the client.',
      "Reshaped Notion's deeply nested API responses on the server into flat JSON, so the Vue components only deal with titles and text.",
      "Added an aggregate endpoint that fetches a page's properties and body in parallel and returns them in one response.",
      "Built a mobile-first layout with Vuetify, with bottom navigation and expandable sections, and deployed the backend on Netlify's free plan, which handles the app's occasional traffic at no cost.",
    ],
    retrospective: [
      'The hardest part was working out the shape of the data each Notion endpoint returns, because the documentation was missing or out of date in places. When I came back to the project, I saved trimmed API responses as fixtures and wrote unit tests for the formatting functions. The tests immediately caught a crash on untitled pages.',
      'Only paragraph blocks are rendered. Headings, lists and toggles in a page are skipped, so supporting more block types is the main missing feature.',
      'Property names and the E1-E9 types are hard-coded for one database. Moving them into configuration would let the app serve any Notion knowledge base.',
    ],
    tags: ['Vue', 'Express', 'Notion SDK', 'TypeScript'],
    stack: [
      {
        name: 'Vue 3 + Vuetify',
        reason:
          'Ready-made mobile components (bottom nav, expansion panels, theming) let me focus on the data.',
      },
      {
        name: 'Express',
        reason:
          'A thin proxy that keeps the Notion key server-side and shapes responses for the UI.',
      },
      { name: 'Notion SDK', reason: 'The official client handles auth and API versioning.' },
    ],
    repoUrl: 'https://github.com/ryanpaixao/I-have-notions',
    liveUrl: 'https://i-have-notions.netlify.app',
    date: '2025-07',
    featured: true,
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
  {
    slug: 'local-llm-bench',
    title: 'Local LLM Bench',
    tagline:
      'Running coding models on a 4 GB laptop GPU, with a test harness that checks the code they write.',
    image: {
      src: qwenResults,
      alt: 'Qwen4-35B-A3B vs Qwen3.5-9B benchmark results',
    },
    problem:
      'I wanted to learn how to run a language model on my own laptop, whose GPU has only 4 GB of memory, instead of through a hosted service. Once a model ran, the real question was whether its answers were any good, and I had no way to measure that.',
    approach: [
      'Version 1 used Hugging Face Transformers with 4-bit and 8-bit quantization and manual CPU offloading to fit DeepSeek Coder 6.7B onto the GPU.',
      'Version 2 switched to llama.cpp running in a pinned CUDA container, with a profile for each model that sets its GPU/CPU split, sampling and thinking mode.',
      'Built a pytest harness that gives each model 20 Python tasks, runs every answer in a locked-down container (no network, read-only, memory and time limits), and measures tokens per second.',
      'Tested the harness itself: every task must accept a known-good solution and reject a stub, and the sandbox is checked against infinite loops, memory bombs and network access.',
    ],
    retrospective: [
      'I spent version 1 forcing a training library onto a 4 GB GPU. Switching to llama.cpp, a tool built for this, made the 35B model run faster than version 1 ran a 6.7B one.',
      "Version 1 could only tell me whether a model ran, not whether it was useful. Measuring correctness changed which model I'd pick: the fastest model solved fewer than half the tasks.",
      'The best model for a small GPU was the biggest one. A 35B mixture-of-experts model uses only about 3B parameters per token, so with its experts in RAM it solved 56 of 60 attempts at twice the speed of a 9B model.',
      "With only 20 tasks, close scores could be luck. Next I'd add more tasks, or tasks from a public benchmark.",
    ],
    tags: ['Python', 'LLM', 'Testing', 'AI'],
    stack: [
      {
        name: 'llama.cpp',
        reason:
          'Built for running models on small hardware, with fine control over which layers go on the GPU.',
      },
      {
        name: 'pytest',
        reason:
          'Turns each coding task into a test, so a wrong answer is a failing test with a reason.',
      },
      {
        name: 'Podman',
        reason:
          'Runs the model server on the GPU and runs untrusted, model-written code in an isolated sandbox.',
      },
      {
        name: 'Hugging Face Transformers',
        reason: 'Version 1. It showed me why a training library is the wrong tool for a 4 GB GPU.',
      },
    ],
    repoUrl: 'https://github.com/ryanpaixao/local-llm-bench',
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
    problem: textPlaceholder,
    approach: [textPlaceholder],
    retrospective: [textPlaceholder],
    tags: ['Python', 'Printify API', 'Automation'],
    stack: [{ name: 'Python', reason: textPlaceholder }],
    repoUrl: 'https://github.com/ryanpaixao/printify-integration',
    liveUrl: null,
    date: '2026-06',
    featured: false,
  },
  {
    slug: 'productivity-dashboard',
    title: 'Productivity Dashboard',
    tagline: 'A React dashboard for tracking daily work and mood, with visualization.',
    image: {
      src: defaultImg,
      alt: 'Default image',
    },
    problem: textPlaceholder,
    approach: [textPlaceholder],
    retrospective: [textPlaceholder],
    tags: ['React', 'Vite', 'TypeScript'],
    stack: [{ name: 'React', reason: textPlaceholder }],
    repoUrl: 'https://github.com/ryanpaixao/productivity-dashboard-frontend',
    liveUrl: null,
    date: '2025-05',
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
    problem: textPlaceholder,
    approach: [textPlaceholder],
    retrospective: [textPlaceholder],
    tags: ['Python', 'Data Processing'],
    stack: [{ name: 'Python', reason: textPlaceholder }],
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
