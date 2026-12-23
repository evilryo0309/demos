import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { test } from 'node:test'
import { fileURLToPath } from 'node:url'
import { createContext, runInContext } from 'node:vm'

const site = join(dirname(fileURLToPath(import.meta.url)), '../site')

/** Runs the scripts of a page as a browser does before it draws the page. `storage: false` is a browser that refuses it. */
function visit(scripts, { saved, languages = ['en-US'], address = 'https://evilryo0309.github.io/demos/', referrer = '', storage = true } = {}) {
  const kept = new Map(saved === undefined ? [] : [['lang', saved]])
  const listeners = {}
  const cards = [{ search: '' }]
  const root = { lang: 'zh-Hant', dataset: { lang: 'zh', titleEn: 'English title' } }
  const page = createContext({
    URL,
    navigator: { languages, language: languages[0] },
    location: { href: address },
    history: { state: null, replaceState: (_state, _title, next) => { page.location.href = String(next) } },
    document: { documentElement: root, title: '中文標題', referrer, querySelectorAll: () => cards },
    addEventListener: (type, listener) => { listeners[type] = listener },
    localStorage: {
      getItem: (key) => { if (!storage) throw new Error('refused'); return kept.get(key) ?? null },
      setItem: (key, value) => { if (!storage) throw new Error('refused'); kept.set(key, value) },
    },
  })
  for (const script of scripts) runInContext(readFileSync(join(site, script), 'utf8'), page)
  listeners.DOMContentLoaded?.()
  return { page, root, cards, kept, click: () => listeners.click({ target: { closest: () => ({}) } }) }
}

const pickLanguage = visit(['language.js']).page.pickLanguage

for (const [saved, preferred, expected] of [
  [null, 'en-US', 'en'],
  [null, 'ja', 'en'],
  [null, undefined, 'en'],
  [null, 'zh-TW', 'zh'],
  [null, 'zh', 'zh'],
  [null, 'ZH-Hant-HK', 'zh'],
  ['zh', 'en-US', 'zh'],
  ['en', 'zh-TW', 'en'],
  ['fr', 'zh-TW', 'zh'],
]) {
  test(`with ${saved} saved and a browser in ${preferred}, the language is ${expected}`, () => {
    assert.equal(pickLanguage({ saved, preferred }), expected)
  })
}

const frontPageScripts = [...readFileSync(join(site, 'index.html'), 'utf8').matchAll(/<script src="\.\/([^"]+)"/g)].map(([, script]) => script)
const frontPage = (visitor) => visit(frontPageScripts, visitor)

test('the front page opens in English in an English browser, and its cards open the demos in English', () => {
  const { page, root, cards } = frontPage({ languages: ['en-US', 'zh-TW'] })
  assert.equal(root.lang, 'en')
  assert.equal(root.dataset.lang, 'en')
  assert.equal(page.document.title, 'English title')
  assert.equal(cards[0].search, '?lang=en')
})

test('the front page stays in Chinese in a Chinese browser', () => {
  const { page, root, cards } = frontPage({ languages: ['zh-TW', 'en-US'] })
  assert.equal(root.lang, 'zh-Hant')
  assert.equal(page.document.title, '中文標題')
  assert.equal(cards[0].search, '')
})

test('the switch on the front page saves the choice, and the choice beats the browser on the next visit', () => {
  const first = frontPage({ languages: ['en-US'] })
  first.click()
  assert.equal(first.root.lang, 'zh-Hant')
  assert.equal(frontPage({ languages: ['en-US'], saved: first.kept.get('lang') }).root.lang, 'zh-Hant')
})

test('the front page takes the browser language when the browser refuses storage', () => {
  assert.equal(frontPage({ storage: false }).root.lang, 'en')
})

const demoAddress = 'https://evilryo0309.github.io/demos/kinder-track/'
/** What a demo gets to read before it starts, and the language its bar shows. */
function openDemo(visitor) {
  const { page, root } = visit(['language.js', 'demo.js'], { address: demoAddress, ...visitor })
  return { address: page.location.href, bar: root.dataset.demoLang }
}

test('a demo opened without a language takes the one of the visitor', () => {
  assert.deepEqual(openDemo({ languages: ['en-US'] }), { address: `${demoAddress}?lang=en`, bar: 'en' })
  assert.deepEqual(openDemo({ languages: ['zh-TW'] }), { address: `${demoAddress}?lang=zh-TW`, bar: 'zh' })
  assert.deepEqual(openDemo({ languages: ['en-US'], saved: 'zh' }), { address: `${demoAddress}?lang=zh-TW`, bar: 'zh' })
})

test('a language in the address of a demo wins over the choice and the browser', () => {
  assert.deepEqual(openDemo({ address: `${demoAddress}?lang=en`, languages: ['zh-TW'], saved: 'zh' }), { address: `${demoAddress}?lang=en`, bar: 'en' })
  assert.deepEqual(openDemo({ address: `${demoAddress}?lang=zh-TW`, saved: 'en' }), { address: `${demoAddress}?lang=zh-TW`, bar: 'zh' })
})

test('the rest of the address of a demo stays', () => {
  assert.equal(openDemo({ address: `${demoAddress}?level=2#top` }).address, `${demoAddress}?level=2&lang=en#top`)
})

test('a demo in English that links to its bare address for Chinese opens in Chinese', () => {
  assert.deepEqual(openDemo({ saved: 'en', referrer: `${demoAddress}?lang=en` }), { address: `${demoAddress}?lang=zh-TW`, bar: 'zh' })
  assert.equal(openDemo({ saved: 'en', referrer: 'https://evilryo0309.github.io/demos/zombier/?lang=en' }).bar, 'en')
})
