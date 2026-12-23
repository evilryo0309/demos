/**
 * Draws the picture a shared link shows, 1200 x 630, for the front page and for each demo on it.
 *
 *   node tools/share.mjs [<demo> ...]        with no name, all of them
 *
 * Each picture is the name of the demo beside its two pictures from site/pictures/, in the colour of its card.
 * It needs Chrome. Set CHROME to its path when it is not in the usual place.
 *
 * Test Exclusion: it only lays out a page and has Chrome photograph it. tools/site.test.mjs checks what it leaves.
 */
import { spawnSync } from 'node:child_process'
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { demosOn } from './page.mjs'

const site = join(dirname(fileURLToPath(import.meta.url)), '../site')
const chrome = [
  process.env.CHROME,
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome',
].find((path) => path && existsSync(path))

const frontPage = readFileSync(join(site, 'index.html'), 'utf8')
const demos = demosOn(frontPage)
const hueOf = (name) => new RegExp(`--h:(\\d+)">\\s*<a class="work" href="\\./${name}/"`).exec(frontPage)[1]

const drawing = ({ hue, title, say, pictures }) => `<!doctype html>
<meta charset="utf-8">
<base href="${pathToFileURL(site)}/">
<link rel="stylesheet" href="./style.css">
<style>
  body { display: flex; height: 630px; overflow: hidden; background: var(--night); }
  .says { display: grid; align-content: center; gap: 28px; width: 580px; padding-left: 64px; }
  .says b { font: 700 80px/0.98 var(--latin); }
  .says p { font: 900 34px/1.4 'Ming TC'; color: var(--tint); }
  .says i { font: 700 28px/1 var(--latin); font-stretch: 118%; }
  .shows { flex: 1; display: flex; justify-content: center; gap: 28px; padding-top: 56px; background: oklch(0.77 0.135 var(--h)); }
  .shows img { width: 252px; align-self: flex-start; border-radius: 12px; box-shadow: 0 18px 40px oklch(0.12 0.03 var(--h) / 0.4); }
  .shows img + img { margin-top: 56px; }
</style>
<body style="--h:${hue}">
  <div class="says"><b>${title}</b><p>${say}</p><i>Ian Ho</i></div>
  <div class="shows">${pictures.map((file) => `<img src="./pictures/${file}.webp">`).join('')}</div>
`

const pictures = new Map([
  ['demos', { hue: 72, title: 'Try my work', say: '直接在瀏覽器裡試玩', pictures: ['laser-defender-1', 'screwman-2'] }],
  ...[...demos.values()].map(({ name, title }) => [name, { hue: hueOf(name), title, say: '直接在瀏覽器裡試玩', pictures: [`${name}-1`, `${name}-2`] }]),
])

function draw(name, work) {
  const page = join(work, `${name}.html`)
  writeFileSync(page, drawing(pictures.get(name)))
  const done = spawnSync(chrome, [
    '--headless', `--user-data-dir=${join(work, 'profile')}`, '--window-size=1200,630', '--hide-scrollbars', '--force-device-scale-factor=1',
    '--allow-file-access-from-files', '--virtual-time-budget=3000', `--screenshot=${join(site, 'share', `${name}.jpg`)}`, pathToFileURL(page).href,
  ], { encoding: 'utf8', windowsHide: true })
  if (done.status !== 0) throw new Error(`Chrome could not draw ${name}: ${done.stderr}`)
  console.log(`Drew share/${name}.jpg`)
}

const asked = process.argv.slice(2)
const unknown = asked.filter((name) => !pictures.has(name))
if (!chrome || unknown.length > 0) {
  console.log(chrome ? `Not on the front page: ${unknown.join(', ')}` : 'Chrome is not in the usual place. Set CHROME to its path.')
  process.exitCode = 2
} else {
  const work = mkdtempSync(join(tmpdir(), 'demos-share-'))
  mkdirSync(join(site, 'share'), { recursive: true })
  try {
    for (const name of asked.length > 0 ? asked : pictures.keys()) draw(name, work)
  } finally {
    rmSync(work, { recursive: true, force: true, maxRetries: 5 })
  }
}
