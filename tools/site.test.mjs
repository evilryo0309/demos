import assert from 'node:assert/strict'
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { test } from 'node:test'
import { fileURLToPath } from 'node:url'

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

for (const name of games) {
  test(`${name} links to the portfolio and to its source`, () => {
    assert.match(read(`${name}/index.html`), /<a href="https:\/\/evilryo0309\.github\.io\/"/)
    assert.ok(read(`${name}/index.html`).includes(`<a href="https://github.com/evilryo0309/${name}"`))
  })
}
