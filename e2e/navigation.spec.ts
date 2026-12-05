import { test, expect } from '@playwright/test'

test('navigates from home to the projects page', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('link', { name: 'Projects' }).click()

  await expect(page).toHaveURL('/projects')
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Projects')
})

test('navigates to the about page', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('link', { name: 'About' }).click()

  await expect(page).toHaveURL('/about')
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('About')
})

test('about page links to email and LinkedIn', async ({ page }) => {
  await page.goto('/about')

  const email = page.getByRole('link', { name: 'dev@ryanpaixao.com' })
  await expect(email).toHaveAttribute('href', 'mailto:dev@ryanpaixao.com')
  await expect(email).not.toHaveAttribute('target', '_blank')

  const linkedIn = page.getByRole('link', { name: 'LinkedIn' })
  await expect(linkedIn).toHaveAttribute('href', 'https://www.linkedin.com/in/ryanpaixao/')
  await expect(linkedIn).toHaveAttribute('target', '_blank')
  await expect(linkedIn).toHaveAttribute('rel', 'noopener noreferrer')
})
