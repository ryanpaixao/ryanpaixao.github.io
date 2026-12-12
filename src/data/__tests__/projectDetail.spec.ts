import { describe, it, expect, beforeEach } from 'vitest'
import { mount, flushPromises } from '@vue/test-utils'
import { createRouter, createMemoryHistory, type Router } from 'vue-router'
import ProjectDetailPage from '@/views/ProjectDetailView.vue'
import { projects } from '@/data/projects'
import { routes } from '@/router'

const first = projects[0]!
// const second = projects[1]!
// const last = projects[projects.length - 1]!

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
      expect(repo.attributes('rel')).toBe('noopener')
    })

    it('shows a live link only when the project has one', async () => {
      for (const p of projects) {
        const w = await mountAt(p.slug)
        const live = w.find('[data-test="live-link"]')

        expect(live.exists()).toBe(Boolean(p.liveUrl))
        expect(live.attributes('href')).toBe(p.liveUrl)
      }
    })
  })
})
