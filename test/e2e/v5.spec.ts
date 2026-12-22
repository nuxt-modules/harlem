import { fileURLToPath } from 'node:url'
import { $fetch, createPage, setup, url } from '@nuxt/test-utils'
import { describe, expect, it } from 'vitest'

const playground = fileURLToPath(new URL('../../playground-v5', import.meta.url))

await setup({
  rootDir: playground,
  server: true,
  browser: true,
})

describe('module (nuxt 5)', () => {
  it('should render the home page', async () => {
    const html = await $fetch('/')
    expect(html).toContain('<h1>Hello John Doe</h1>')
  }, 50000)

  it('should hydrate with server state and update in the browser', async () => {
    const errors: string[] = []
    const page = await createPage()
    page.on('console', (msg) => {
      if (msg.type() === 'error') {
        errors.push(msg.text())
      }
    })
    page.on('pageerror', error => errors.push(error.message))

    try {
      await page.goto(url('/'), { waitUntil: 'hydration' })
      await expect.poll(() => page.locator('h1').textContent()).toBe('Hello John Doe')
      await page.fill('input[placeholder="First name"]', 'Jane')
      await expect.poll(() => page.locator('h1').textContent()).toBe('Hello Jane Doe')
      expect(errors).toEqual([])
    } finally {
      await page.close()
    }
  }, 50000)
})
