/** The front page and the page for a wrong address, laid out by Chrome at phone sizes, in both languages. */
import assert from 'node:assert/strict'
import { spawn } from 'node:child_process'
import { mkdtempSync, readFileSync, rmSync } from 'node:fs'
import { createServer } from 'node:http'
import { tmpdir } from 'node:os'
import { extname, join } from 'node:path'
import { after, before, test } from 'node:test'
import { setTimeout as sleep } from 'node:timers/promises'
import { fileURLToPath } from 'node:url'
import { chrome } from './chrome.mjs'

const site = fileURLToPath(new URL('../site/', import.meta.url))
const types = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.woff2': 'font/woff2' }
const phones = [[360, 740], [390, 844], [430, 932], [844, 390]]
const wide = [1440, 900]
const [frontPage, noPage] = ['', 'no-such-page']

/** Serves site/ the way GitHub Pages does: under /demos/, with 404.html at a wrong address. */
const server = createServer(({ url }, response) => {
  const path = new URL(url, 'http://localhost').pathname.replace(/^\/demos\//, '').replace(/(^|\/)$/, '$1index.html')
  const send = (status, file) => {
    const bytes = readFileSync(join(site, file))
    response.writeHead(status, { 'content-type': types[extname(file)] ?? 'application/octet-stream' }).end(bytes)
  }
  try {
    send(200, path)
  } catch {
    send(404, '404.html')
  }
})

let browser, profile, send

before(async () => {
  assert.ok(chrome, 'This test needs Chrome. Set CHROME to its path.')
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve))
  profile = mkdtempSync(join(tmpdir(), 'demos-phone-'))
  browser = spawn(chrome, ['--headless', '--remote-debugging-port=0', `--user-data-dir=${profile}`, '--hide-scrollbars', '--no-first-run', 'about:blank'], { stdio: 'ignore', windowsHide: true })
  let port
  for (let tries = 0; !port && tries < 120; tries++) {
    await sleep(250)
    try {
      port = readFileSync(join(profile, 'DevToolsActivePort'), 'utf8').split('\n')[0]
    } catch {}
  }
  assert.ok(port, 'Chrome did not start')
  const page = (await (await fetch(`http://127.0.0.1:${port}/json`)).json()).find(({ type }) => type === 'page')
  const socket = new WebSocket(page.webSocketDebuggerUrl)
  await new Promise((resolve) => (socket.onopen = resolve))
  const waiting = new Map()
  let last = 0
  socket.onmessage = ({ data }) => {
    const { id, result, error } = JSON.parse(data)
    waiting.get(id)?.(error ? { error } : result)
    waiting.delete(id)
  }
  send = (method, params = {}) => new Promise((resolve) => {
    waiting.set(++last, resolve)
    socket.send(JSON.stringify({ id: last, method, params }))
  })
})

after(async () => {
  await Promise.race([send?.('Browser.close'), sleep(2000)])
  browser?.kill()
  server.close()
  await sleep(300)
  if (profile) rmSync(profile, { recursive: true, force: true, maxRetries: 10, retryDelay: 200 })
})

async function evaluate(expression) {
  const { result, exceptionDetails } = await send('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true })
  if (exceptionDetails) throw new Error(exceptionDetails.exception?.description ?? exceptionDetails.text)
  return result?.value
}

/** Opens a page of the site at a size, and gives what `look` finds in it once its fonts are in. */
async function seen(path, [width, height], lang, look) {
  await send('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 1, mobile: width !== wide[0] })
  await send('Page.navigate', { url: 'about:blank' })
  await send('Page.navigate', { url: `http://127.0.0.1:${server.address().port}/demos/${path}?lang=${lang}` })
  for (let tries = 0; !(await evaluate(`location.pathname.startsWith('/demos/') && document.readyState === 'complete'`)); tries++) {
    assert.ok(tries < 100, 'the page did not load')
    await sleep(100)
  }
  return evaluate(`document.fonts.ready.then(${look})`)
}

/** Runs in the page. The lines of text of each shown element that `selector` finds. */
const linesOf = (selector) => `() => [...document.querySelectorAll(${JSON.stringify(selector)})].filter((element) => element.checkVisibility()).map((element) => {
  const lines = []
  const range = document.createRange()
  const text = element.firstChild
  for (const { index, 0: part } of text.data.matchAll(/\\p{Script=Han}|[^\\s\\p{Script=Han}]+/gu)) {
    range.setStart(text, index)
    range.setEnd(text, index + part.length)
    const { bottom } = range.getBoundingClientRect()
    if (lines.at(-1)?.bottom === bottom) lines.at(-1).parts.push(part)
    else lines.push({ bottom, parts: [part] })
  }
  return lines.map(({ parts }) => parts)
})`

for (const phone of phones) {
  const at = phone.join('x')

  test(`at ${at} the Chinese heading of the front page keeps its words whole`, async () => {
    const [lines] = await seen(frontPage, phone, 'zh-TW', linesOf('h1 .t'))
    assert.deepEqual(lines.map((parts) => parts.join('')), ['直接在瀏覽器裡試玩'])
  })

  for (const lang of ['zh-TW', 'en']) {
    test(`at ${at} in ${lang} no name of a demo leaves a short word alone on its last line`, async () => {
      const names = await seen(frontPage, phone, lang, linesOf('.words strong'))
      assert.ok(names.length > 0)
      assert.deepEqual(names.filter((lines) => lines.length > 1 && lines.at(-1).join(' ').length < 4), [])
    })

    test(`at ${at} in ${lang} each demo shows one picture, over half as wide as its card`, async () => {
      const cards = await seen(frontPage, phone, lang, `() => [...document.querySelectorAll('.cover')].map((cover) =>
        [...cover.querySelectorAll('img')].filter((image) => image.checkVisibility()).map((image) => image.offsetWidth / cover.offsetWidth))`)
      assert.ok(cards.length > 0)
      assert.deepEqual(cards.filter((shares) => shares.length !== 1 || shares[0] < 0.5), [])
    })

    for (const [name, path] of [['the front page', frontPage], ['the page for a wrong address', noPage]]) {
      test(`at ${at} in ${lang} a thumb can hit every button and link of ${name}`, async () => {
        const small = await seen(path, phone, lang, `() => [...document.querySelectorAll('.bar a, .bar button, .ways a, .work')].map((element) => {
          const { width, height } = element.getBoundingClientRect()
          return { text: element.innerText.trim(), width, height }
        }).filter(({ width, height }) => width < 44 || height < 44)`)
        assert.deepEqual(small, [])
      })

      test(`at ${at} in ${lang} ${name} is no wider than the screen`, async () => {
        assert.equal(await seen(path, phone, lang, '() => document.documentElement.scrollWidth'), phone[0])
      })
    }
  }
}

const barOf = `({ body }) => ({ bar: body.querySelector('.demo-bar').checkVisibility(), top: body.getBoundingClientRect().top })`

test('a page printed from an app has no bar on the paper', async () => {
  await send('Emulation.setEmulatedMedia', { media: 'print' })
  const printed = await seen('inventory/', wide, 'en', `() => (${barOf})(document)`)
  await send('Emulation.setEmulatedMedia', { media: '' })
  assert.deepEqual(printed, { bar: false, top: 0 })
  assert.deepEqual(await seen('inventory/', wide, 'en', `() => (${barOf})(document)`), { bar: true, top: 44 })
})

test('an app that shows its own page in a frame, such as a preview, has one bar and not two', async () => {
  const framed = await seen('corporate-site/', wide, 'en', `() => new Promise((resolve) => {
    const frame = document.createElement('iframe')
    frame.onload = () => resolve((${barOf})(frame.contentDocument))
    frame.src = location.href
    document.body.append(frame)
  })`)
  assert.deepEqual(framed, { bar: false, top: 0 })
})

test('a wide window still shows both pictures of each demo', async () => {
  const counts = await seen(frontPage, wide, 'en', `() => [...document.querySelectorAll('.cover')].map((cover) => [...cover.querySelectorAll('img')].filter((image) => image.checkVisibility()).length)`)
  assert.deepEqual([...new Set(counts)], [2])
})
