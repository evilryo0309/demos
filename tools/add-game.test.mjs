import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join } from 'node:path'
import { test } from 'node:test'
import { fileURLToPath } from 'node:url'

const script = join(dirname(fileURLToPath(import.meta.url)), 'add-game.mjs')
const builtPage = '<!doctype html>\n<html>\n<head>\n  <title>Game</title>\n</head>\n<body>\n  <canvas id="game"></canvas>\n</body>\n</html>\n'

const card = (name, title, rest = '') => `<a class="work" href="./${name}/"${rest}>
  <strong>${title}</strong>
  <span class="say"><span class="t" lang="zh-Hant">${title} 的說明，5 > 3。</span><span class="t" lang="en">What "${title}" is &amp; does.</span></span>
</a>`
const frontPage = card('sample-game', 'Sample Game') + card('small-game', 'Small Game', ' data-work="first-games"') + card('sample-app', 'Sample App')

/** Runs the real command on a sample site, and gives what it left there. */
function run(files, args) {
  const root = mkdtempSync(join(tmpdir(), 'demos-add-'))
  try {
    for (const [file, content] of Object.entries(files)) {
      mkdirSync(dirname(join(root, file)), { recursive: true })
      writeFileSync(join(root, file), content)
    }
    const site = join(root, 'site')
    const done = spawnSync(process.execPath, [script, ...args(root)], { encoding: 'utf8', windowsHide: true })
    const names = readdirSync(site, { recursive: true }).filter((file) => statSync(join(site, file)).isFile())
    const left = Object.fromEntries(names.map((file) => [file.replaceAll('\\', '/'), readFileSync(join(site, file), 'utf8')]))
    return { code: done.status, out: done.stdout + done.stderr, left }
  } finally {
    rmSync(root, { recursive: true, force: true })
  }
}

const under = (folder, files) => Object.fromEntries(Object.entries(files).map(([file, content]) => [`${folder}/${file}`, content]))

function add(name, { build = { 'index.html': builtPage }, site = {}, flags = [] } = {}) {
  const files = { ...under('build', build), ...under('site', { 'index.html': frontPage, ...site }) }
  const done = run(files, (root) => [join(root, 'build'), name, join(root, 'site'), ...flags])
  return { ...done, page: done.left[`${name}/index.html`] }
}

const refresh = (site) => run(under('site', site), (root) => ['--refresh', join(root, 'site')])

test('the page links to the portfolio and to the source of the game', () => {
  const { code, out, page } = add('sample-game')
  assert.equal(code, 0, out)
  assert.match(page, /<a href="https:\/\/evilryo0309\.github\.io\/"/)
  assert.match(page, /<a href="https:\/\/github\.com\/evilryo0309\/sample-game"/)
})

test('the bar is on the page before the game, with its styles after the styles of the game', () => {
  const { page } = add('sample-game')
  assert.match(page, /<\/title>\s*<link rel="stylesheet" href="\.\.\/game\.css">[\s\S]*<\/head>/)
  assert.match(page, /<body>\s*<nav class="bar">[\s\S]*<\/nav>\s*<canvas id="game"><\/canvas>\s*<\/body>\s*<\/html>\s*$/)
})

test('an app has a bar with its styles, and names no source', () => {
  const { code, out, page } = add('sample-app', { flags: ['--app'] })
  assert.equal(code, 0, out)
  assert.match(page, /<link rel="stylesheet" href="\.\.\/app\.css">[\s\S]*<\/head>\s*<body><nav class="demo-bar"><a href="https:\/\/evilryo0309\.github\.io\/">[^<]*<\/a>[^\n]*<\/nav>/)
  assert.doesNotMatch(page, /github\.com|game\.css/)
})

test('an app page gets no other change, because React drops the bar when it finds a new line break', () => {
  const { page } = add('sample-app', { flags: ['--app'] })
  assert.equal(page.replace(/<link[^>]*app\.css">.*(?=<\/head>)/, '').replace(/<nav[\s\S]*<\/nav>/, ''), builtPage)
})

for (const [name, flags, work] of [
  ['sample-game', [], 'sample-game'],
  ['small-game', [], 'first-games'],
  ['sample-app', ['--app'], 'sample-app'],
]) {
  test(`the bar of ${name} links to all demos and to its page on the portfolio, in both languages`, () => {
    const { page } = add(name, { flags })
    const [bar] = /<nav[\s\S]*<\/nav>/.exec(page)
    assert.match(bar, /<a href="\.\.\/"><span class="t" lang="zh-Hant">所有試玩<\/span><span class="t" lang="en">All demos<\/span><\/a>/)
    assert.match(bar, new RegExp(`<a href="https://evilryo0309\\.github\\.io/work/${work}/"><span class="t" lang="zh-Hant">作品介紹</span><span class="t" lang="en">About</span></a>`))
  })
}

test('a game page follows the language of the visitor before the game starts', () => {
  const { page } = add('sample-game')
  assert.match(page, /<script src="\.\.\/lang\.js"><\/script>[\s\S]*<\/head>/)
  assert.match(add('sample-app', { flags: ['--app'] }).page, /<script src="\.\.\/lang\.js" data-app><\/script>[\s\S]*<\/head>/)
})

for (const [name, flags] of [['sample-game', []], ['sample-app', ['--app']]]) {
  test(`a shared link to ${name} shows its name, what it is and its picture`, () => {
    const { page } = add(name, { flags })
    const title = name === 'sample-game' ? 'Sample Game' : 'Sample App'
    const words = `${title} 的說明，5 &gt; 3。 What &quot;${title}&quot; is &amp; does.`
    for (const tag of [
      `<meta name="description" content="${words}">`,
      `<link rel="canonical" href="https://evilryo0309.github.io/demos/${name}/">`,
      '<meta property="og:type" content="website">',
      '<meta property="og:site_name" content="Ian Ho">',
      `<meta property="og:title" content="${title} | Ian Ho">`,
      `<meta property="og:description" content="${words}">`,
      `<meta property="og:url" content="https://evilryo0309.github.io/demos/${name}/">`,
      `<meta property="og:image" content="https://evilryo0309.github.io/demos/share/${name}.jpg">`,
      '<meta property="og:image:width" content="1200">',
      '<meta property="og:image:height" content="630">',
      '<meta name="twitter:card" content="summary_large_image">',
    ]) assert.equal(page.split(tag).length, 2, tag)
  })
}

test('the title of a game page names its maker', () => assert.match(add('sample-game').page, /<title>Sample Game \| Ian Ho<\/title>/))

test('a page that describes itself keeps its own description', () => {
  const own = '<meta name="description" content="Its own words."/>'
  const { page } = add('sample-app', { build: { 'index.html': builtPage.replace('</title>', `</title>${own}`) }, flags: ['--app'] })
  assert.deepEqual(page.match(/<meta name="description"[^>]*>/g), [own])
})

test('a game that is not on the front page is refused, and the old game stays', () => {
  const { code, out, page } = add('new-game', { site: { 'new-game/index.html': 'old' } })
  assert.equal(code, 1)
  assert.match(out, /new-game is not in .*index\.html/)
  assert.equal(page, 'old')
})

test('--refresh gives the pages that are there the bar and the words of today, and changes nothing else', () => {
  const game = add('sample-game').page
  const app = add('sample-app', { flags: ['--app'] }).page
  const site = {
    'index.html': frontPage.replace('Sample Game</strong>', 'New Name</strong>'),
    'sample-game/index.html': game,
    'sample-app/index.html': app.replace(/All demos/, 'Old words'),
    'sample-game/Build/game.wasm.unityweb': 'packed',
  }
  const { code, out, left } = refresh(site)
  assert.equal(code, 0, out)
  assert.equal(left['sample-game/index.html'], game.replaceAll('Sample Game | Ian Ho', 'New Name | Ian Ho'))
  assert.equal(left['sample-app/index.html'], app)
  assert.equal(left['sample-game/Build/game.wasm.unityweb'], 'packed')
})

test('--refresh brings a page with the first kind of bar up to date', () => {
  const old = builtPage
    .replace('</head>', '  <link rel="stylesheet" href="../game.css">\n</head>')
    .replace('<body>', '<body>\n  <nav class="bar">\n    <a href="https://evilryo0309.github.io/">&larr; Ian Ho</a>\n  </nav>')
  assert.equal(refresh({ 'index.html': frontPage, 'sample-game/index.html': old }).left['sample-game/index.html'], add('sample-game').page)
})

test('an unknown option is refused', () => assert.equal(add('sample-app', { flags: ['--ap'] }).code, 2))

test('every other file of the build is copied as it is', () => {
  const { left } = add('sample-game', { build: { 'index.html': builtPage, 'Build/game.wasm.unityweb': 'packed' } })
  assert.equal(left['sample-game/Build/game.wasm.unityweb'], 'packed')
})

test('a new build replaces the old one, and leaves the other games alone', () => {
  const { left } = add('sample-game', { site: { 'sample-game/Build/old.wasm.unityweb': 'old', 'other-game/index.html': 'other' } })
  assert.equal(left['sample-game/Build/old.wasm.unityweb'], undefined)
  assert.equal(left['other-game/index.html'], 'other')
})

test('a page with no place for the bar is refused, and the old game stays', () => {
  const { code, page } = add('sample-game', { build: { 'index.html': '<canvas></canvas>' }, site: { 'sample-game/index.html': 'old' } })
  assert.equal(code, 1)
  assert.equal(page, 'old')
})

for (const name of ['../elsewhere', 'Sample', '']) test(`"${name}" is refused as a repo name`, () => assert.equal(add(name).code, 2))
