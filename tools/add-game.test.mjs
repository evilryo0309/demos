import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join } from 'node:path'
import { test } from 'node:test'
import { fileURLToPath } from 'node:url'
import { demos } from './demos.mjs'

const script = join(dirname(fileURLToPath(import.meta.url)), 'add-game.mjs')
const builtPage = '<!doctype html>\n<html>\n<head>\n  <title>Game</title>\n</head>\n<body>\n  <canvas id="game"></canvas>\n</body>\n</html>\n'

/** Runs the real command on a sample build and a sample site, and gives what it left in the site. */
function add(name, { build = { 'index.html': builtPage }, site = {}, flags = [], args = (root) => [join(root, 'build'), name, join(root, 'site')] } = {}) {
  const root = mkdtempSync(join(tmpdir(), 'demos-add-'))
  const put = (folder, files) => {
    mkdirSync(join(root, folder), { recursive: true })
    for (const [file, content] of Object.entries(files)) {
      mkdirSync(dirname(join(root, folder, file)), { recursive: true })
      writeFileSync(join(root, folder, file), content)
    }
  }
  try {
    put('build', build)
    put('site', site)
    const run = spawnSync(process.execPath, [script, ...args(root), ...flags], { encoding: 'utf8', windowsHide: true })
    const names = readdirSync(join(root, 'site'), { recursive: true }).filter((file) => statSync(join(root, 'site', file)).isFile())
    const left = Object.fromEntries(names.map((file) => [file.replaceAll('\\', '/'), readFileSync(join(root, 'site', file), 'utf8')]))
    return { code: run.status, out: run.stdout + run.stderr, page: left[`${name}/index.html`], left }
  } finally {
    rmSync(root, { recursive: true, force: true })
  }
}

const share = 'https://evilryo0309.github.io/demos/share.png'
/** The links of the bar: where each goes, and what it says in each language. */
const barLinks = (page) => [...page.match(/<nav[\s\S]*<\/nav>/)[0].matchAll(/<a href="([^"]*)">(.*?)<\/a>/g)].map(([, address, text]) => [address, text.replace(/<[^>]*>/g, '')])
/** The page without what the tool adds to it. */
const bare = (page) => page.replace(/\n? *<nav[\s\S]*<\/nav>/, '').replace(/ *<link rel="stylesheet"[\s\S]*<link rel="canonical"[^>]*>\n?/, '')

test('the bar of a game links to the portfolio, to all demos, to its page in the portfolio and to its source', () => {
  const { code, out, page } = add('laser-defender')
  assert.equal(code, 0, out)
  assert.deepEqual(barLinks(page), [
    ['https://evilryo0309.github.io/', 'Ian Ho'],
    ['/demos/', '所有試玩All demos'],
    ['https://evilryo0309.github.io/work/laser-defender/', '作品介紹About it'],
    ['https://github.com/evilryo0309/laser-defender', '原始碼Source'],
  ])
})

test('a game with no page of its own in the portfolio links to the one it shares', () => {
  assert.equal(barLinks(add('text101').page)[2][0], 'https://evilryo0309.github.io/work/first-steps-in-unity/')
})

test('the bar of an app names no source', () => {
  const { code, out, page } = add('ledgerly')
  assert.equal(code, 0, out)
  assert.deepEqual(barLinks(page).map(([address]) => address), ['https://evilryo0309.github.io/', '/demos/', 'https://evilryo0309.github.io/work/ledgerly/'])
  assert.doesNotMatch(page, /github\.com|game\.css/)
})

test('the bar is on the page before the game, with its styles after the styles of the game', () => {
  const { page } = add('laser-defender')
  assert.match(page, /<title>Game<\/title>\s*<link rel="stylesheet" href="\.\.\/game\.css">/)
  assert.match(page, /<body>\s*<nav class="bar">[\s\S]*<\/nav>\s*<canvas id="game"><\/canvas>\s*<\/body>\s*<\/html>\s*$/)
})

test('the page sets its language before the game starts', () => {
  assert.match(add('laser-defender').page, /<script src="\.\.\/language\.js"><\/script>\s*<script src="\.\.\/demo\.js"><\/script>[\s\S]*<\/head>/)
})

test('the page has the tags that a shared link shows', () => {
  const { page } = add('laser-defender')
  const tags = Object.fromEntries([...page.matchAll(/<meta (?:name|property)="([^"]+)" content="([^"]*)">/g)].map(([, name, content]) => [name, content]))
  const words = '太空射擊，一共四關。 A space shooter in four levels.'
  assert.deepEqual(tags, {
    description: words,
    'og:type': 'website',
    'og:title': 'Laser Defender | Ian Ho',
    'og:description': words,
    'og:url': 'https://evilryo0309.github.io/demos/laser-defender/',
    'og:image': share,
    'twitter:card': 'summary_large_image',
  })
  assert.match(page, /<link rel="canonical" href="https:\/\/evilryo0309\.github\.io\/demos\/laser-defender\/">/)
})

test('a page that has its own description keeps it, and gets no second one', () => {
  const { page } = add('nonnai', { build: { 'index.html': builtPage.replace('</title>', '</title><meta name="description" content="Its own"/>') } })
  assert.deepEqual(page.match(/<meta name="description"[^>]*>/g), ['<meta name="description" content="Its own"/>'])
})

test('nothing else on the page changes', () => {
  assert.equal(bare(add('laser-defender').page), builtPage)
})

test('an app page gets no new white space between tags, because React drops the bar when it finds a new line break', () => {
  const added = []
  const page = add('ledgerly').page.replace(/<nav[\s\S]*<\/nav>|<link rel="stylesheet"[\s\S]*<link rel="canonical"[^>]*>/g, (part) => { added.push(part); return '' })
  assert.equal(page, builtPage)
  assert.equal(added.length, 2)
  assert.doesNotMatch(added.join(''), />\s+</)
})

test('a page that already has the bar gets it once', () => {
  for (const name of ['laser-defender', 'ledgerly', 'nonnai']) {
    const { page } = add(name)
    assert.equal(add(name, { build: { 'index.html': page } }).page, page)
  }
})

test('a demo that tools/demos.mjs does not list is refused, and the old one stays', () => {
  const { code, out, page } = add('new-game', { site: { 'new-game/index.html': 'old' } })
  assert.equal(code, 1)
  assert.match(out, /new-game is not in tools\/demos\.mjs/)
  assert.equal(page, 'old')
})

test('--pages writes the bar and the tags again on every demo in the site, and leaves its other files alone', () => {
  const old = builtPage.replace('</head>', '  <link rel="stylesheet" href="../game.css">\n</head>').replace('<body>', '<body>\n  <nav class="bar">\n    <a href="https://evilryo0309.github.io/">Old</a>\n  </nav>')
  const site = Object.fromEntries(demos.map(({ name, kind }) => [`${name}/index.html`, kind === 'game' ? old : builtPage]))
  const { code, out, left } = add('laser-defender', { site: { ...site, 'laser-defender/Build/game.wasm.unityweb': 'packed' }, args: (root) => ['--pages', join(root, 'site')] })
  assert.equal(code, 0, out)
  for (const { name } of demos) assert.equal(left[`${name}/index.html`], add(name).page)
  assert.equal(left['laser-defender/Build/game.wasm.unityweb'], 'packed')
})

test('an unknown option is refused', () => assert.equal(add('ledgerly', { flags: ['--ap'] }).code, 2))

test('every other file of the build is copied as it is', () => {
  const { left } = add('laser-defender', { build: { 'index.html': builtPage, 'Build/game.wasm.unityweb': 'packed' } })
  assert.equal(left['laser-defender/Build/game.wasm.unityweb'], 'packed')
})

test('a new build replaces the old one, and leaves the other games alone', () => {
  const { left } = add('laser-defender', { site: { 'laser-defender/Build/old.wasm.unityweb': 'old', 'block-breaker/index.html': 'other' } })
  assert.equal(left['laser-defender/Build/old.wasm.unityweb'], undefined)
  assert.equal(left['block-breaker/index.html'], 'other')
})

test('a page with no place for the bar is refused, and the old game stays', () => {
  const { code, page } = add('laser-defender', { build: { 'index.html': '<canvas></canvas>' }, site: { 'laser-defender/index.html': 'old' } })
  assert.equal(code, 1)
  assert.equal(page, 'old')
})

for (const name of ['../elsewhere', 'Sample', '']) test(`"${name}" is refused as a repo name`, () => assert.equal(add(name).code, 2))
