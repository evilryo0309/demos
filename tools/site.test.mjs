import assert from 'node:assert/strict'
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { test } from 'node:test'
import { fileURLToPath } from 'node:url'
import { demos } from './demos.mjs'
import { dress } from './page.mjs'

const site = join(dirname(fileURLToPath(import.meta.url)), '../site')
const read = (file) => readFileSync(join(site, file), 'utf8')
const games = readdirSync(site).filter((name) => existsSync(join(site, name, 'index.html')))

test('the front page links to every game, and to nothing that is not there', () => {
  const linked = [...read('index.html').matchAll(/href="\.\/([a-z0-9-]+)\/"/g)].map(([, name]) => name)
  assert.ok(games.length > 0)
  assert.deepEqual(linked.sort(), games.sort())
})

test('the README lists every game, and nothing that is not there', () => {
  const listed = [...read('../README.md').matchAll(/\]\(https:\/\/evilryo0309\.github\.io\/demos\/([a-z0-9-]+)\/\)/g)].map(([, name]) => name)
  assert.deepEqual(listed.sort(), games.sort())
})

test('every picture belongs to a game on the site', () => {
  const shown = readdirSync(join(site, 'pictures')).map((file) => file.replace(/-\d+\.webp$/, ''))
  assert.deepEqual([...new Set(shown)].sort(), games.sort())
})

test('the README says the data is made up', () => {
  assert.match(read('../README.md'), /made-up data/)
})

/** The address of the repo that the README gives as the source of a game or an app, if it has one. */
function sourceOf(name) {
  const row = read('../README.md').split(/\r?\n/).find((line) => line.includes(`(https://evilryo0309.github.io/demos/${name}/)`))
  const [, address] = /\| \[[^\]]+\]\((https:\/\/github\.com\/evilryo0309\/[^)]+)\) \|$/.exec(row) ?? []
  if (!address) assert.match(row, /\| Not public \|$/)
  return address?.toLowerCase()
}

for (const name of games) {
  test(`${name} links to the portfolio, and to its source when that is public`, () => {
    assert.match(read(`${name}/index.html`), /<a href="https:\/\/evilryo0309\.github\.io\/"/)
    const repos = [...read(`${name}/index.html`).matchAll(/https:\/\/github\.com\/evilryo0309[^"]*/g)].map(([address]) => address.toLowerCase())
    assert.deepEqual(repos, [sourceOf(name)].filter(Boolean))
  })
}

test('tools/demos.mjs lists every demo, and gives the source that the README gives', () => {
  assert.deepEqual(demos.map(({ name }) => name).sort(), games.sort())
  for (const { name, source } of demos) assert.equal(source?.toLowerCase(), sourceOf(name))
})

for (const demo of demos) {
  test(`${demo.name} has the bar and the share tags that tools/demos.mjs gives it`, () => {
    const page = read(`${demo.name}/index.html`)
    assert.ok(page === dress(page, demo), 'run node tools/add-game.mjs --pages')
  })
}

test('the 404 page links to the demos and to the portfolio, and works at any depth', () => {
  const page = read('404.html')
  assert.match(page, /<a href="\/demos\/"/)
  assert.match(page, /<a href="https:\/\/evilryo0309\.github\.io\/"/)
  const addresses = [...page.matchAll(/(?:href|src)="([^"]*)"/g)].map(([, address]) => address)
  assert.deepEqual(addresses.filter((address) => !/^(?:\/demos\/|https:\/\/evilryo0309\.github\.io\/)/.test(address)), [])
})

for (const page of ['404.html', 'index.html']) {
  test(`${page} says everything in Chinese and in English, and picks one before first paint`, () => {
    const html = read(page)
    assert.equal(html.match(/class="t" lang="zh-Hant"/g).length, html.match(/class="t" lang="en"/g).length)
    assert.match(html, /language\.js"><\/script>\s*<script src="[^"]*\/lang\.js"><\/script>[\s\S]*<\/head>/)
    assert.match(html, /<button type="button" data-lang-switch>/)
  })
}

const metaTags = (page) => Object.fromEntries([...page.matchAll(/<meta (?:name|property)="([^"]+)" content="([^"]*)"/g)].map(([, name, content]) => [name, content]))

test('the front page has the tags that a shared link shows', () => {
  const page = read('index.html')
  const tags = metaTags(page)
  for (const name of ['description', 'og:type', 'og:title', 'og:description', 'twitter:card']) assert.ok(tags[name], name)
  assert.equal(tags['og:url'], 'https://evilryo0309.github.io/demos/')
  assert.match(page, /<link rel="canonical" href="https:\/\/evilryo0309\.github\.io\/demos\/"/)
})

for (const name of ['', ...games]) {
  test(`the picture that a shared link to /demos/${name} shows is a PNG of 1200 by 630 on the site`, () => {
    const [, file] = /^https:\/\/evilryo0309\.github\.io\/demos\/(.+)$/.exec(metaTags(read(join(name, 'index.html')))['og:image'])
    const picture = readFileSync(join(site, file))
    assert.equal(picture.toString('latin1', 1, 4), 'PNG')
    assert.deepEqual([picture.readUInt32BE(16), picture.readUInt32BE(20)], [1200, 630])
  })
}
