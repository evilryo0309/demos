/**
 * Puts a web build of a game in the site, with a bar above it that links to the portfolio and to the game's source.
 *
 *   node tools/add-game.mjs <build folder> <repo name>
 *
 * The game goes to site/<repo name>/ and replaces what was there.
 */
import { cpSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const bar = (repo) => `<nav class="bar">
    <a href="https://evilryo0309.github.io/">&larr; Ian Ho</a>
    <a href="https://github.com/evilryo0309/${repo}"><span lang="zh-Hant">原始碼</span> <span lang="en">Source</span></a>
  </nav>`

function withBar(page, repo) {
  const [, head, body] = /^([\s\S]*)(<\/head>\s*<body>)/.exec(page) ?? []
  if (!body) return undefined
  const rest = page.slice(head.length + body.length)
  return `${head}  <link rel="stylesheet" href="../game.css">\n${body}\n  ${bar(repo)}${rest}`
}

function main([build, repo, site = join(dirname(fileURLToPath(import.meta.url)), '../site')]) {
  if (!build || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(repo ?? '')) {
    console.log('usage: node tools/add-game.mjs <build folder> <repo name>')
    return 2
  }
  const page = withBar(readFileSync(join(build, 'index.html'), 'utf8'), repo)
  if (!page) {
    console.log(`No place for the bar in ${join(build, 'index.html')}`)
    return 1
  }
  const folder = join(site, repo)
  rmSync(folder, { recursive: true, force: true })
  cpSync(build, folder, { recursive: true })
  writeFileSync(join(folder, 'index.html'), page)
  console.log(`Added ${repo}`)
  return 0
}

process.exitCode = main(process.argv.slice(2))
