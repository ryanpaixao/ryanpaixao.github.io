import { describe, it, expect } from 'vitest'
import { isExternalLink, shouldOpenNewTab } from './links'

const BASE = 'https://ryanpaixao.github.io/projects/'

describe('isExternalLink', () => {
  it.each([
    ['/about', 'root-relative path'],
    ['projects/my-project', 'relative path'],
    ['../about', 'parent-relative path'],
    ['#contact', 'hash link'],
    ['?tab=2', 'query-only link'],
    ['', 'empty string (resolves to the base itself)'],
    ['https://ryanpaixao.github.io/about', 'absolute URL on the same origin'],
  ])('returns false for %s (%s)', (to) => {
    expect(isExternalLink(to, BASE)).toBe(false)
  })

  it.each([
    ['https://github.com/ryanpaixao', 'absolute URL on another domain'],
    ['//example.com/page', 'protocol-relative URL'],
    ['http://ryanpaixao.github.io/about', 'same host but different protocol'],
    ['https://sub.ryanpaixao.github.io', 'different subdomain'],
    ['mailto:hello@example.com', 'mailto link'],
    ['tel:+15555555555', 'tel link'],
  ])('returns true for %s (%s)', (to) => {
    expect(isExternalLink(to, BASE)).toBe(true)
  })

  it('treats malformed input as internal instead of throwing', () => {
    expect(() => isExternalLink('http://', BASE)).not.toThrow()
    expect(isExternalLink('http://', BASE)).toBe(false)
    expect(isExternalLink('/about', 'not a valid base')).toBe(false)
  })

  it('defaults the same base to window.location.href', () => {
    expect(isExternalLink(`${window.location.origin}/about`)).toBe(false)
    expect(isExternalLink('/about')).toBe(false)
    expect(isExternalLink('https://github.com')).toBe(true)
  })
})

describe('shouldOpenNewTab', () => {
  it.each([
    ['https://github.com/ryanpaixao'],
    ['http://example.com'],
    ['//example.com'],
    ['HTTPS://EXAMPLE.COM'],
  ])('returns true for external web URL %s', (to) => {
    expect(shouldOpenNewTab(to, true)).toBe(true)
  })

  it('returns false when the link is not external', () => {
    expect(shouldOpenNewTab('https://github.com', false)).toBe(false)
    expect(shouldOpenNewTab('/about', false)).toBe(false)
  })

  it('returns false for an empty string', () => {
    expect(shouldOpenNewTab('', true)).toBe(false)
  })

  it.each([['mailto:hello@example.com'], ['tel:+15555555555']])(
    'keeps non-web external links (%s) in the same tab',
    (to) => {
      expect(shouldOpenNewTab(to, true)).toBe(false)
    },
  )

  it('works together with isExternalLink', () => {
    const cases: Array<[string, boolean]> = [
      ['/projects', false],
      ['https://ryanpaixao.github.io/about', false],
      ['https://github.com/ryanpaixao', true],
      ['mailto:hello@example.com', false],
    ]

    for (const [to, expected] of cases) {
      expect(shouldOpenNewTab(to, isExternalLink(to, BASE))).toBe(expected)
    }
  })
})
