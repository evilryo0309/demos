import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { test } from 'node:test'
import { fileURLToPath } from 'node:url'
import { demosOn, dressed, isAppPage, isUnlisted } from './page.mjs'

const site = join(dirname(fileURLToPath(import.meta.url)), '../site')
const read = (file) => readFileSync(join(site, file), 'utf8')
const games = readdirSync(site).filter((name) => existsSync(join(site, name, 'index.html')) && !isUnlisted(read(`${name}/index.html`)))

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

const demos = 'https://evilryo0309.github.io/demos/'
const tagsOf = (page) => Object.fromEntries([...page.matchAll(/<meta\s+(?:name|property)="([^"]+)"\s+content="([^"]*)"/g)].map(([, name, content]) => [name, content]))
const hasBoth = (text) => /\p{Script=Han}/u.test(text) && /[a-z]{3} [a-z]{2}/i.test(text)

/** Width and height of a JPEG file, from its frame header. */
function sizeOf(jpeg) {
  assert.equal(jpeg.readUInt16BE(0), 0xffd8, 'not a JPEG file')
  for (let at = 2; at < jpeg.length; at += 2 + jpeg.readUInt16BE(at + 2)) {
    const marker = jpeg[at + 1]
    if (marker >= 0xc0 && marker <= 0xc2) return [jpeg.readUInt16BE(at + 7), jpeg.readUInt16BE(at + 5)]
  }
  return undefined
}

for (const [name, address, picture] of [['', demos, 'demos'], ...games.map((game) => [`${game}/`, `${demos}${game}/`, game])]) {
  test(`a shared link to /demos/${name} shows a title, words in both languages and a picture`, () => {
    const page = read(`${name}index.html`)
    const tags = tagsOf(page)
    assert.match(page, /<title>[^<]+<\/title>/)
    assert.ok(tags.description)
    assert.ok(hasBoth(tags['og:description']), tags['og:description'])
    assert.match(tags['og:title'], / \| Ian Ho$/)
    assert.equal(tags['og:url'], address)
    assert.ok(page.includes(`<link rel="canonical" href="${address}"`))
    assert.equal(tags['twitter:card'], 'summary_large_image')
    assert.equal(tags['og:image'], `${demos}share/${picture}.jpg`)
    assert.deepEqual(sizeOf(readFileSync(join(site, `share/${picture}.jpg`))), [1200, 630])
  })
}

for (const name of games) {
  test(`${name} has today's bar and words. If not, run: node tools/add-game.mjs --refresh`, () => {
    const page = read(`${name}/index.html`)
    assert.equal(page, dressed(page, demosOn(read('index.html')).get(name), isAppPage(page)))
  })
}

test('a clone on Windows gets every page as it is published, with no line end changed', () => {
  const git = (...args) => execFileSync('git', ['-c', 'core.autocrlf=true', ...args], { cwd: join(site, '..') })
  const changed = ['index.html', ...games.map((name) => `${name}/index.html`)]
    .filter((file) => !git('cat-file', '--filters', `HEAD:site/${file}`).equals(git('cat-file', 'blob', `HEAD:site/${file}`)))
  assert.deepEqual(changed, [])
})

// The three first games share one page on the portfolio.
for (const [name, work] of [['laser-defender', 'laser-defender'], ['number-wizard', 'first-steps-in-unity'], ['number-wizard-ui', 'first-steps-in-unity'], ['text101', 'first-steps-in-unity'], ['ledgerly', 'ledgerly'], ['one-screw', 'one-screw']]) {
  test(`${name} links to /work/${work}/ on the portfolio`, () => assert.ok(read(`${name}/index.html`).includes(`href="https://evilryo0309.github.io/work/${work}/"`)))
}

const ownLicences = [...demosOn(read('index.html')).values()].filter(({ licence }) => licence)

test('the works that are not under the licence of this repo are these three', () => {
  assert.deepEqual(ownLicences.map(({ name }) => name), ['corporate-site', 'inventory', 'equipment-monitor'])
})

for (const { name, licence } of ownLicences) {
  test(`${name} links to its own licence, which is there, and to no page on the portfolio that is not`, () => {
    const [bar] = /<nav[\s\S]*?<\/nav>/.exec(read(`${name}/index.html`))
    assert.ok(bar.includes(`<a href="./${licence}">`))
    assert.doesNotMatch(bar, /\/work\//)
    assert.match(read(`${name}/${licence}`), /^使用授權\n\n著作權所有 © 2026 Ian Ho\n/)
  })

  test(`the README and the credits say that ${name} is not under the MIT licence`, () => {
    const [, licences] = read('../README.md').split('## Licences')
    assert.ok(licences.includes(`[\`site/${name}/${licence}\`](site/${name}/${licence})`))
    assert.ok(read('CREDITS.txt').includes(`${name}/${licence}`))
    for (const text of [licences, read('CREDITS.txt')]) assert.match(text, /not\s+under\s+the\s+MIT\s+licence/i)
  })
}

test('a wrong address shows a page of this site, with a way to the demos and to the portfolio', () => {
  const page = read('404.html')
  assert.match(page, /找不到這一頁/)
  assert.match(page, /That page is not here/)
  assert.match(page, /<a href="\/demos\/"/)
  assert.match(page, /<a href="https:\/\/evilryo0309\.github\.io\/"/)
})

test('the page for a wrong address works at any depth', () => {
  const addresses = [...read('404.html').matchAll(/(?:href|src)="([^"]+)"/g)].map(([, address]) => address)
  assert.deepEqual(addresses.filter((address) => !/^(?:\/demos\/|https:\/\/evilryo0309\.github\.io\/)/.test(address)), [])
  for (const address of addresses) if (address.startsWith('/demos/') && address !== '/demos/') assert.ok(existsSync(join(site, address.slice('/demos/'.length))), address)
})

test('the NonnAI card says that the page has both languages and the recorded answers are Chinese', () => {
  const { about } = demosOn(read('index.html')).get('nonnai')
  assert.match(about, /畫面有中文和英文，錄下來的回答是中文。/)
  assert.match(about, /The page is in Chinese and English\. The recorded answers are in Chinese/)
  assert.doesNotMatch(about, /The page is in Chinese\./)
})

test('kinder-track still has the switch that lang.js listens to', () => assert.match(read('kinder-track/index.html'), /<a id="language"/))
