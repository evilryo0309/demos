import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join } from 'node:path'
import { test } from 'node:test'
import { fileURLToPath } from 'node:url'

const script = join(dirname(fileURLToPath(import.meta.url)), 'add-game.mjs')
const builtPage = '<!doctype html>\n<html>\n<head>\n  <title>Game</title>\n</head>\n<body>\n  <canvas id="game"></canvas>\n</body>\n</html>\n'

/** Runs the real command on a sample build and a sample site, and gives what it left in the site. */
function add(name, { build = { 'index.html': builtPage }, site = {}, flags = [] } = {}) {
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
    const run = spawnSync(process.execPath, [script, join(root, 'build'), name, join(root, 'site'), ...flags], { encoding: 'utf8', windowsHide: true })
    const names = readdirSync(join(root, 'site'), { recursive: true }).filter((file) => statSync(join(root, 'site', file)).isFile())
    const left = Object.fromEntries(names.map((file) => [file.replaceAll('\\', '/'), readFileSync(join(root, 'site', file), 'utf8')]))
    return { code: run.status, out: run.stdout + run.stderr, page: left[`${name}/index.html`], left }
  } finally {
    rmSync(root, { recursive: true, force: true })
  }
}

test('the page links to the portfolio and to the source of the game', () => {
  const { code, out, page } = add('sample-game')
  assert.equal(code, 0, out)
  assert.match(page, /<a href="https:\/\/evilryo0309\.github\.io\/"/)
  assert.match(page, /<a href="https:\/\/github\.com\/evilryo0309\/sample-game"/)
})

test('the bar is on the page before the game, with its styles after the styles of the game', () => {
  const { page } = add('sample-game')
  assert.match(page, /<title>Game<\/title>\s*<link rel="stylesheet" href="\.\.\/game\.css">\s*<\/head>/)
  assert.match(page, /<body>\s*<nav class="bar">[\s\S]*<\/nav>\s*<canvas id="game"><\/canvas>\s*<\/body>\s*<\/html>\s*$/)
})

test('an app has a bar that links to the portfolio, and names no source', () => {
  const { code, out, page } = add('sample-app', { flags: ['--app'] })
  assert.equal(code, 0, out)
  assert.match(page, /<link rel="stylesheet" href="\.\.\/app\.css"><\/head>\s*<body><nav class="demo-bar"><a href="https:\/\/evilryo0309\.github\.io\/">[^<]*<\/a><\/nav>/)
  assert.doesNotMatch(page, /github\.com|game\.css|sample-app/)
})

test('an app page gets no other change, because React drops the bar when it finds a new line break', () => {
  const { page } = add('sample-app', { flags: ['--app'] })
  assert.equal(page.replace(/<link[^>]*app\.css">/, '').replace(/<nav[\s\S]*<\/nav>/, ''), builtPage)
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
