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
const frontPage = card('sample-game', 'Sample Game') + card('small-game', 'Small Game', ' data-work="first-games"') + card('sample-app', 'Sample App') + card('own-terms', 'Own Terms', ' data-work="" data-licence="LICENSE.txt"')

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

test('a work with no page on the portfolio has no link to one, and its bar still leads to the portfolio', () => {
  const { code, out, page } = add('own-terms', { flags: ['--app'] })
  assert.equal(code, 0, out)
  assert.doesNotMatch(page, /\/work\//)
  assert.match(page, /<nav class="demo-bar"><a href="https:\/\/evilryo0309\.github\.io\/">/)
})

test('a work under its own licence links to it in both languages, and no other work does', () => {
  const link = '<a href="./LICENSE.txt"><span class="t" lang="zh-Hant">使用授權</span><span class="t" lang="en">Licence</span></a></nav>'
  assert.ok(add('own-terms', { flags: ['--app'] }).page.includes(link))
  assert.doesNotMatch(add('sample-app', { flags: ['--app'] }).page, /LICENSE/)
})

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

test('a page that describes itself over several lines gets no second description', () => {
  const own = '<meta\n      name="description"\n      content="Its own words."\n    />'
  const { page } = add('sample-app', { build: { 'index.html': builtPage.replace('</title>', `</title>${own}`) }, flags: ['--app'] })
  assert.equal(page.match(/name="description"/g).length, 1)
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

test('--refresh changes nothing on a page whose build indents its head', () => {
  const { page } = add('sample-game', { build: { 'index.html': builtPage.replace('</head>', '  </head>').replace('<body>', '  <body>') } })
  assert.equal(refresh({ 'index.html': frontPage, 'sample-game/index.html': page }).left['sample-game/index.html'], page)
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

const kinds = ['loader.js', 'data.unityweb', 'framework.js.unityweb', 'wasm.unityweb']
const commit = { one: '1'.repeat(40), two: '2'.repeat(40), three: '3'.repeat(40) }

/** A web build as Unity leaves it. `mark` is what its files hold. */
function unityBuild(revision, { stem = 'Sample', mark = revision } = {}) {
  const files = kinds.map((kind) => [`Build/${stem}.${kind}`, `${kind} of ${mark}`])
  const [loader, data, framework, wasm] = files.map(([file]) => file)
  const calls = `<script src="${loader}"></script><script>start({ dataUrl: '${data}', frameworkUrl: '${framework}', codeUrl: '${wasm}' })</script>`
  return {
    'index.html': builtPage.replace('</canvas>', `</canvas>${calls}`),
    'unity-build.provenance.json': JSON.stringify({ source: { revision } }),
    ...Object.fromEntries(files),
  }
}

/** A clone of a published site. `publish` does what landing a change on main does. */
function publishedSite(t, game = {}) {
  const root = mkdtempSync(join(tmpdir(), 'demos-update-'))
  t.after(() => rmSync(root, { recursive: true, force: true }))
  const write = (files) => {
    for (const [file, content] of Object.entries(files)) {
      mkdirSync(dirname(join(root, file)), { recursive: true })
      writeFileSync(join(root, file), content)
    }
  }
  const git = (...args) => assert.equal(spawnSync('git', ['-C', root, '-c', 'user.name=t', '-c', 'user.email=t@example.net', '-c', 'core.autocrlf=false', ...args], { windowsHide: true }).status, 0)
  const publish = () => {
    git('add', '--all', 'site')
    git('commit', '--quiet', '--allow-empty', '--message=publish')
    git('update-ref', 'refs/remotes/origin/main', 'HEAD')
  }
  write(under('site', { 'index.html': frontPage, ...under('sample-game', game) }))
  git('init', '--quiet')
  publish()
  const read = (file) => readFileSync(join(root, 'site/sample-game', file), 'utf8')
  return {
    publish,
    read,
    update(build) {
      rmSync(join(root, 'build'), { recursive: true, force: true })
      write(under('build', build))
      const done = spawnSync(process.execPath, [script, join(root, 'build'), 'sample-game', join(root, 'site')], { encoding: 'utf8', windowsHide: true })
      return { code: done.status, out: done.stdout + done.stderr }
    },
    files: (folder = 'Build') => readdirSync(join(root, 'site/sample-game', folder)).map((file) => (folder === 'Build' ? file : `${folder}/${file}`)).sort(),
    named: () => [...read('index.html').matchAll(/Build\/([^"']+)/g)].map(([, file]) => file),
  }
}

const filesOf = (...stems) => stems.flatMap((stem) => kinds.map((kind) => `${stem}.${kind}`)).sort()

test('an update names its files after its commit, and keeps the live build for a player who still has the old page', (t) => {
  const site = publishedSite(t, unityBuild(commit.one, { stem: 'Sample-Game' }))
  const { code, out } = site.update(unityBuild(commit.two, { stem: 'Sample-Game' }))
  assert.equal(code, 0, out)
  assert.deepEqual(site.files(), filesOf('Sample-Game', 'sample-game-22222222'))
  assert.deepEqual(site.named().sort(), filesOf('sample-game-22222222'))
  for (const kind of kinds) {
    assert.equal(site.read(`Build/Sample-Game.${kind}`), `${kind} of ${commit.one}`)
    assert.equal(site.read(`Build/sample-game-22222222.${kind}`), `${kind} of ${commit.two}`)
  }
})

test('the same build put in twice gives the same site', (t) => {
  const site = publishedSite(t, unityBuild(commit.one))
  site.update(unityBuild(commit.two))
  const page = site.read('index.html')
  assert.equal(site.update(unityBuild(commit.two)).code, 0)
  assert.deepEqual(site.files(), filesOf('Sample', 'sample-game-22222222'))
  assert.equal(site.read('index.html'), page)
})

test('the live build put in again keeps the build before it, whatever was tried in between', (t) => {
  const site = publishedSite(t, unityBuild(commit.one))
  site.update(unityBuild(commit.two))
  site.publish()
  site.update(unityBuild(commit.three))
  assert.equal(site.update(unityBuild(commit.two)).code, 0)
  assert.deepEqual(site.files(), filesOf('Sample', 'sample-game-22222222'))
})

test('the next update keeps the build that is live and drops the older one', (t) => {
  const site = publishedSite(t, unityBuild(commit.one))
  site.update(unityBuild(commit.two))
  site.publish()
  site.update(unityBuild(commit.three))
  assert.deepEqual(site.files(), filesOf('sample-game-22222222', 'sample-game-33333333'))
})

test('an update that never went out is dropped, and the live build stays', (t) => {
  const site = publishedSite(t, unityBuild(commit.one))
  site.update(unityBuild(commit.two))
  site.update(unityBuild(commit.three))
  assert.deepEqual(site.files(), filesOf('Sample', 'sample-game-33333333'))
})

test('the first build of a game stands alone', (t) => {
  const site = publishedSite(t)
  site.update(unityBuild(commit.one))
  site.update(unityBuild(commit.two))
  assert.deepEqual(site.files(), filesOf('sample-game-22222222'))
})

test('a site outside git keeps the build that its page names', () => {
  const live = under('sample-game', unityBuild(commit.one))
  const { code, out, left } = add('sample-game', { build: unityBuild(commit.two), site: { ...live, 'sample-game/Build/older.loader.js': 'older' } })
  assert.equal(code, 0, out)
  assert.deepEqual(Object.keys(left).filter((file) => file.includes('/Build/')).map((file) => file.split('/').at(-1)).sort(), filesOf('Sample', 'sample-game-22222222'))
})

const { 'unity-build.provenance.json': _, ...noProvenance } = unityBuild(commit.two)
const { 'Build/Sample.data.unityweb': __, ...noData } = unityBuild(commit.two)
for (const [name, build, says] of [
  ['other content under the name of a live build', unityBuild(commit.one, { mark: 'a second build' }), /already live/],
  ['a build that names no commit', noProvenance, /names no commit/],
  ['a build without a file that its page names', noData, /Build\/Sample\.data\.unityweb is on the page/],
  ['a build with a file that its page does not name', { ...unityBuild(commit.two), 'Build/old.wasm.unityweb': 'old' }, /Build\/old\.wasm\.unityweb is in the build/],
  ['a build whose page puts the file names together in code', { ...unityBuild(commit.two), 'index.html': builtPage }, /does not name the loader/],
]) test(`${name} is refused, and the live game stays`, (t) => {
  const site = publishedSite(t)
  site.update(unityBuild(commit.one))
  site.publish()
  const page = site.read('index.html')
  const { code, out } = site.update(build)
  assert.equal(code, 1, out)
  assert.match(out, says)
  assert.equal(site.read('index.html'), page)
  assert.deepEqual(site.files(), filesOf('sample-game-11111111'))
  assert.equal(site.read('Build/sample-game-11111111.data.unityweb'), `data.unityweb of ${commit.one}`)
})

test('a name that differs from a live file only by letter case is refused', (t) => {
  const site = publishedSite(t, unityBuild(commit.one, { stem: 'Sample-Game-11111111' }))
  assert.equal(site.update(unityBuild(commit.one)).code, 1)
  assert.deepEqual(site.files(), filesOf('Sample-Game-11111111'))
})

/** A web build as Vite leaves it: each file under assets/ has a hash of its content in its name, and code names other files. */
const viteBuild = (hash) => ({
  'index.html': builtPage.replace('</canvas>', `</canvas><script type="module" src="./assets/index-${hash}.js"></script>`),
  [`assets/index-${hash}.js`]: `import('./look-${hash}.js')`,
  [`assets/look-${hash}.js`]: `new URL('town-${hash}.glb', import.meta.url)`,
  [`assets/town-${hash}.glb`]: `town of ${hash}`,
  'assets/shared-same.webp': 'shared',
})
const assetsOf = (...hashes) => ['assets/shared-same.webp', ...hashes.flatMap((hash) => [`assets/index-${hash}.js`, `assets/look-${hash}.js`, `assets/town-${hash}.glb`])].sort()

test('an update of a game not made with Unity keeps every file that the live page can still ask for', (t) => {
  const site = publishedSite(t, viteBuild('one'))
  const { code, out } = site.update(viteBuild('two'))
  assert.equal(code, 0, out)
  assert.match(site.read('index.html'), /assets\/index-two\.js/)
  assert.deepEqual(site.files('assets'), assetsOf('one', 'two'))
  assert.equal(site.read('assets/town-one.glb'), 'town of one')
})

test('the next update of such a game drops the build before the live one', (t) => {
  const site = publishedSite(t, viteBuild('one'))
  site.update(viteBuild('two'))
  site.publish()
  site.update(viteBuild('three'))
  assert.deepEqual(site.files('assets'), assetsOf('two', 'three'))
})

test('the live build of such a game put in again keeps the build before it', (t) => {
  const site = publishedSite(t, viteBuild('one'))
  site.update(viteBuild('two'))
  site.publish()
  site.update(viteBuild('two'))
  assert.deepEqual(site.files('assets'), assetsOf('one', 'two'))
})

test('such a game with other content under the name of a live file is refused, and the live game stays', (t) => {
  const site = publishedSite(t, viteBuild('one'))
  const { code, out } = site.update({ ...viteBuild('two'), 'assets/shared-same.webp': 'changed' })
  assert.equal(code, 1, out)
  assert.match(out, /assets\/shared-same\.webp is already live/)
  assert.deepEqual(site.files('assets'), assetsOf('one'))
})

test('an unlisted game needs no card, and changes only by a noindex on each of its pages', () => {
  const notices = builtPage.replace('Game', 'Notices')
  const { code, out, left } = add('new-game', { build: { 'index.html': builtPage, 'notices.html': notices, 'assets/a.js': 'let a' }, flags: ['--unlisted'] })
  assert.equal(code, 0, out)
  const noindex = '  <meta name="robots" content="noindex">\n</head>'
  assert.equal(left['new-game/index.html'], builtPage.replace('</head>', noindex))
  assert.equal(left['new-game/notices.html'], notices.replace('</head>', noindex))
  assert.equal(left['new-game/assets/a.js'], 'let a')
  assert.equal(left['index.html'], frontPage)
})

for (const [name, given, code] of [
  ['a game with a card', ['sample-game', { flags: ['--unlisted'] }], 1],
  ['a page with no head', ['new-game', { build: { 'index.html': '<canvas></canvas>' }, flags: ['--unlisted'] }], 1],
  ['an app, which has a bar,', ['new-game', { flags: ['--unlisted', '--app'] }], 2],
]) test(`${name} is refused as unlisted, and the old game stays`, () => {
  const [game, options] = given
  const done = add(game, { ...options, site: { [`${game}/index.html`]: 'old' } })
  assert.equal(done.code, code, done.out)
  assert.equal(done.page, 'old')
})
