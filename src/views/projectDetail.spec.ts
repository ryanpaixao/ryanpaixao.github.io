import { describe, it, expect, beforeEach } from 'vitest'
import { mount, flushPromises } from '@vue/test-utils'
import { createRouter, createMemoryHistory, type Router } from 'vue-router'
import ProjectDetailPage from '@/views/ProjectDetailView.vue'
import { projects } from '@/data/projects'
import { routes } from '@/router'

const first = projects[0]!
const second = projects[1]!
const last = projects[projects.length - 1]!

let testRouter: Router

async function mountAt(slug: string) {
  testRouter = createRouter({ history: createMemoryHistory(), routes })
  await testRouter.push(`/projects/${slug}`)
  await testRouter.isReady()

  const wrapper = mount(ProjectDetailPage, {
    props: { slug },
    global: { plugins: [testRouter] },
  })

  await flushPromises()
  return wrapper
}

describe('ProjectDetailPage', () => {
  beforeEach(() => {
    document.title = ''
  })

  describe('hero', () => {
    it('shows the title as the only h1', async () => {
      const w = await mountAt(first.slug)
      const h1s = w.findAll('h1')

      expect(h1s).toHaveLength(1)
      expect(h1s[0]!.text()).toBe(first.title)
    })

    it('shows the tagline', async () => {
      const w = await mountAt(first.slug)

      expect(w.find('[data-test="tagline"]').text()).toBe(first.tagline)
    })

    it('sets the document title', async () => {
      await mountAt(first.slug)

      expect(document.title).toContain(first.title)
    })

    it('links to the repo in a new tab, safely', async () => {
      const w = await mountAt(first.slug)
      const repo = w.find('[data-test="repo-link"]')

      expect(repo.attributes('href')).toBe(first.repoUrl)
      expect(repo.attributes('target')).toBe('_blank')
      expect(repo.attributes('rel')).toBe('noopener noreferrer')
    })

    it('shows a live link only when the project has one', async () => {
      const p = projects.find((p) => p.liveUrl)
      if (!p) return
      const w = await mountAt(p.slug)
      expect(w.find('[data-test="live-link"]').attributes('href')).toBe(p.liveUrl)
    })

    it('hides the live link when the project has none', async () => {
      const p = projects.find((p) => !p.liveUrl)
      if (!p) return
      const w = await mountAt(p.slug)
      expect(w.find('[data-test="live-link"]').exists()).toBe(false)
    })
  })

  describe('case-study sections', () => {
    it('renders the four sections as h2s, in order', async () => {
      const w = await mountAt(first.slug)
      const headings = w.findAll('h2').map((h) => h.text())
      expect(headings).toEqual(['Problem', 'Approach', 'Stack', "What I'd do differently"])
    })

    it('labels each section by its heading (accessible landmarks)', async () => {
      const w = await mountAt(first.slug)

      for (const section of w.findAll('section')) {
        const labelledBy = section.attributes('aria-labelledby')

        expect(labelledBy).toBeTruthy()
        expect(w.find(`#${labelledBy}`).exists()).toBe(true)
      }
    })

    it('renders the problem text', async () => {
      const w = await mountAt(first.slug)
      expect(w.find('[data-test="problem"]').text()).toContain(first.problem)
    })

    it('renders every approach point', async () => {
      const w = await mountAt(first.slug)
      const items = w.findAll('[data-test="approach"] li').map((li) => li.text())
      expect(items).toEqual(first.approach)
    })

    it('renders every stack item, with its reason when given', async () => {
      const w = await mountAt(first.slug)
      const items = w.findAll('[data-test="stack"] li')
      expect(items).toHaveLength(first.stack.length)

      first.stack.forEach((s, i) => {
        expect(items[i]!.text()).toContain(s.name)
        expect(items[i]!.text()).toContain(s.reason)
      })
    })

    it('renders every retrospective point', async () => {
      const w = await mountAt(first.slug)
      const items = w.findAll('[data-test="retrospective"] li').map((li) => li.text())
      expect(items).toEqual(first.retrospective)
    })
  })

  describe('navigation', () => {
    it('links to the next project', async () => {
      const w = await mountAt(first.slug)
      const next = w.find('[data-test="next-project"]')

      expect(next.attributes('href')).toBe(`/projects/${second.slug}`)
      expect(next.text()).toContain(second.title)
    })

    it('wraps from the last project back to the first', async () => {
      const w = await mountAt(last.slug)

      expect(w.find('[data-test="next-project"]').attributes('href')).toBe(
        `/projects/${first.slug}`,
      )
    })

    it('links back to all projects', async () => {
      const w = await mountAt(first.slug)
      expect(w.find('[data-test="back-link"]').attributes('href')).toBe('/projects')
    })

    it('updates when the slug prop changes (navigating between projects)', async () => {
      const w = await mountAt(first.slug)
      await w.setProps({ slug: second.slug })

      expect(w.find('h1').text()).toBe(second.title)
    })
  })

  describe('unkown project', () => {
    it('shows a not-found message instead of crashing', async () => {
      const w = await mountAt('nope')

      expect(w.find('[data-test="not-found"]').exists()).toBe(true)
      expect(w.find('h1').text()).toMatch(/not found/i)
      expect(w.find('[data-test="problem"]').exists()).toBe(false)
    })

    it('offers a way back to the projects list', async () => {
      const w = await mountAt('nope')

      expect(w.find('[data-test="back-link"]').attributes('href')).toBe('/projects')
    })
  })
})
