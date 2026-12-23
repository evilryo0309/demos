/**
 * Draws share-card.html to site/share.png, the picture that a shared link shows. It needs Playwright, which this repo does
 * not install.
 *
 *   node tools/make-share.mjs
 */
import { createRequire } from 'node:module'
import { fileURLToPath } from 'node:url'

const { chromium } = createRequire(import.meta.url)('playwright')
const here = (path) => fileURLToPath(new URL(path, import.meta.url))

const browser = await chromium.launch()
try {
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 } })
  await page.goto(new URL('./share-card.html', import.meta.url).href)
  await page.evaluate(() => document.fonts.ready)
  await page.screenshot({ path: here('../site/share.png') })
} finally {
  await browser.close()
}
