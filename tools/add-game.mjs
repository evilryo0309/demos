/**
 * Puts a web build of a game in the site, with a bar above it that links to the portfolio and to the game's source.
 *
 *   node tools/add-game.mjs <build folder> <repo name>
 *   node tools/add-game.mjs <build folder> <app name> --app
 *
 * The game goes to site/<repo name>/ and replaces what was there. --app is for an app whose source is not public: its bar
 * links to the portfolio only.
 */
import { cpSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { parseArgs } from 'node:util'

const styles = (file) => `<link rel="stylesheet" href="../${file}">`
const home = '<a href="https://evilryo0309.github.io/">&larr; Ian Ho</a>'

const gameParts = (repo) => ({
  link: `  ${styles('game.css')}\n`,
  bar: `\n  <nav class="bar">
    ${home}
    <a href="https://github.com/evilryo0309/${repo}"><span lang="zh-Hant">原始碼</span> <span lang="en">Source</span></a>
  </nav>`,
})
// React drops the bar when the page has one new line break, so these go in without any.
const appParts = { link: styles('app.css'), bar: `<nav class="demo-bar">${home}</nav>` }

function withBar(page, { link, bar }) {
  const [, head, body] = /^([\s\S]*)(<\/head>\s*<body>)/.exec(page) ?? []
  if (!body) return undefined
  return head + link + body + bar + page.slice(head.length + body.length)
}

function readArguments(args) {
  try {
    const { positionals, values } = parseArgs({ args, allowPositionals: true, options: { app: { type: 'boolean' } } })
    const [build, name, site = join(dirname(fileURLToPath(import.meta.url)), '../site')] = positionals
    if (build && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(name ?? '')) return { build, name, site, app: values.app }
  } catch {}
  return undefined
}

function main(args) {
  const { build, name, site, app } = readArguments(args) ?? {}
  if (!build) {
    console.log('usage: node tools/add-game.mjs <build folder> <repo name> [--app]')
    return 2
  }
  const page = withBar(readFileSync(join(build, 'index.html'), 'utf8'), app ? appParts : gameParts(name))
  if (!page) {
    console.log(`No place for the bar in ${join(build, 'index.html')}`)
    return 1
  }
  const folder = join(site, name)
  rmSync(folder, { recursive: true, force: true })
  cpSync(build, folder, { recursive: true })
  writeFileSync(join(folder, 'index.html'), page)
  console.log(`Added ${name}`)
  return 0
}

process.exitCode = main(process.argv.slice(2))
