import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'
import { runInNewContext } from 'node:vm'

const script = readFileSync(new URL('../site/lang.js', import.meta.url), 'utf8')
const demos = 'https://evilryo0309.github.io/demos/'

/** Runs the real script on a stand-in for a page, and gives what a visitor would see and what the page's own code would read. */
function visit({ address = demos, saved, browser = 'zh-TW', app = false, titles = {}, links = [], storage = true } = {}) {
  const location = new URL(address)
  const store = new Map(saved ? [['lang', saved]] : [])
  const listeners = {}
  const anchors = links.map((href) => ({ href: new URL(href, location).href }))
  const document = {
    title: titles.zh ?? 'Game',
    documentElement: { lang: 'as written', dataset: titles.en ? { titleEn: titles.en } : {} },
    currentScript: { dataset: app ? { app: '' } : {} },
    querySelectorAll: () => anchors,
  }
  const usable = (use) => (...given) => {
    if (!storage) throw new Error('SecurityError')
    return use(...given)
  }
  runInNewContext(script, {
    document,
    location,
    URL,
    navigator: { language: browser },
    localStorage: { getItem: usable((key) => store.get(key) ?? null), setItem: usable((key, value) => store.set(key, value)) },
    history: { state: null, replaceState: (state, title, to) => (location.href = new URL(to, location).href) },
    addEventListener: (event, listener) => (listeners[event] = listener),
  })
  listeners.DOMContentLoaded()
  return {
    shown: () => document.documentElement.dataset.lang,
    pageLang: () => document.documentElement.lang,
    title: () => document.title,
    address: () => location.href,
    links: () => anchors.map(({ href }) => href),
    saved: () => store.get('lang'),
    /** A click on the element that `selector` finds. */
    click: (selector, element = {}) => listeners.click({ target: { closest: (asked) => (asked === selector ? element : null) } }),
  }
}

for (const [browser, shown] of [['en-US', 'en'], ['zh-TW', 'zh'], ['zh', 'zh'], ['ja', 'en']])
  test(`a first visit with a browser in ${browser} opens in ${shown}`, () => assert.equal(visit({ browser }).shown(), shown))

test('the language saved on the portfolio wins over the browser', () => {
  assert.equal(visit({ saved: 'en', browser: 'zh-TW' }).shown(), 'en')
  assert.equal(visit({ saved: 'zh', browser: 'en-US' }).shown(), 'zh')
})

test('a language in the address wins over the saved one, and is not saved', () => {
  const page = visit({ address: `${demos}?lang=en`, saved: 'zh' })
  assert.equal(page.shown(), 'en')
  assert.equal(page.saved(), 'zh')
  assert.equal(visit({ address: `${demos}?lang=zh-TW`, browser: 'en-US' }).shown(), 'zh')
})

test('a language the site does not have is ignored', () => assert.equal(visit({ address: `${demos}?lang=fr` }).shown(), 'zh'))

test('a browser that keeps nothing still gets a language', () => assert.equal(visit({ storage: false, browser: 'en-US' }).shown(), 'en'))

test('the page says which language it is in, and its title follows', () => {
  const titles = { zh: '試玩', en: 'Try it' }
  const english = visit({ browser: 'en-US', titles })
  assert.deepEqual([english.pageLang(), english.title()], ['en', 'Try it'])
  const chinese = visit({ titles })
  assert.deepEqual([chinese.pageLang(), chinese.title()], ['zh-Hant', '試玩'])
})

test('a page with one title keeps it', () => assert.equal(visit({ browser: 'en-US', titles: { zh: 'ScrewMan' } }).title(), 'ScrewMan'))

test('an app says itself which language it is in', () => {
  const app = visit({ browser: 'en-US', app: true })
  assert.deepEqual([app.shown(), app.pageLang()], ['en', 'as written'])
})

// A game or an app reads its language from its address and nowhere else. The games know "en", and Ledgerly also "zh-TW".
test('an English page has the language in its address, where a game reads it', () => {
  assert.equal(visit({ address: `${demos}zombier/`, browser: 'en-US' }).address(), `${demos}zombier/?lang=en`)
  assert.equal(visit({ address: `${demos}zombier/?probe=1#top`, saved: 'en' }).address(), `${demos}zombier/?probe=1&lang=en#top`)
})

test('a Chinese page has a plain address when that opens in Chinese, so a copied link follows its reader', () => {
  assert.equal(visit({ address: `${demos}zombier/` }).address(), `${demos}zombier/`)
})

test('a Chinese page says so in its address when the browser or the saved language is English', () => {
  assert.equal(visit({ address: `${demos}ledgerly/`, saved: 'zh', browser: 'en-US' }).address(), `${demos}ledgerly/?lang=zh-TW`)
  assert.equal(visit({ address: `${demos}ledgerly/?lang=zh-TW`, saved: 'en' }).address(), `${demos}ledgerly/?lang=zh-TW`)
})

test('links to other pages on this host carry the language, and links elsewhere do not change', () => {
  const links = ['./zombier/', 'https://evilryo0309.github.io/work/zombier/', 'https://github.com/evilryo0309/zombier']
  assert.deepEqual(visit({ browser: 'en-US', links }).links(), [
    `${demos}zombier/?lang=en`,
    'https://evilryo0309.github.io/work/zombier/?lang=en',
    'https://github.com/evilryo0309/zombier',
  ])
  assert.deepEqual(visit({ links }).links(), [`${demos}zombier/`, 'https://evilryo0309.github.io/work/zombier/', 'https://github.com/evilryo0309/zombier'])
})

test('the switch changes the page, its address and its links, and is remembered', () => {
  const page = visit({ address: `${demos}?lang=en`, links: ['./zombier/'] })
  page.click('[data-lang-switch]')
  assert.deepEqual([page.shown(), page.saved(), page.address()], ['zh', 'zh', demos])
  assert.deepEqual(page.links(), [`${demos}zombier/`])
  page.click('[data-lang-switch]')
  assert.deepEqual([page.shown(), page.saved(), page.address()], ['en', 'en', `${demos}?lang=en`])
  assert.deepEqual(page.links(), [`${demos}zombier/?lang=en`])
})

test('the switch works in a browser that keeps nothing', () => {
  const page = visit({ storage: false })
  page.click('[data-lang-switch]')
  assert.equal(page.shown(), 'en')
})

test('a click elsewhere changes nothing', () => {
  const page = visit()
  page.click('p')
  assert.deepEqual([page.shown(), page.saved()], ['zh', undefined])
})

// kinder-track's own switch is a link: "?lang=en", and "./" for Chinese.
test("the switch inside kinder-track is remembered, so Chinese stays in a browser that is not", () => {
  const page = visit({ address: `${demos}kinder-track/?lang=en`, browser: 'en-US', app: true })
  page.click('a#language', { href: `${demos}kinder-track/` })
  assert.equal(page.saved(), 'zh')
  page.click('a#language', { href: `${demos}kinder-track/?lang=en` })
  assert.equal(page.saved(), 'en')
})
