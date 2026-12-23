/**
 * Puts a web build of a demo in the site, with a bar above it and the tags that a shared link shows. Both come from the
 * demo's entry in demos.mjs.
 *
 *   node tools/add-game.mjs <build folder> <demo name>     replaces site/<demo name>/
 *   node tools/add-game.mjs --pages                        writes the bar and the tags again on every demo in the site
 */
import { cpSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { parseArgs } from 'node:util'
import { demos } from './demos.mjs'
import { dress } from './page.mjs'

const ownSite = join(dirname(fileURLToPath(import.meta.url)), '../site')

function readArguments(args) {
  try {
    const { positionals, values } = parseArgs({ args, allowPositionals: true, options: { pages: { type: 'boolean' } } })
    if (values.pages) return { pages: true, site: positionals[0] ?? ownSite }
    const [build, name, site = ownSite] = positionals
    if (build && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(name ?? '')) return { build, name, site }
  } catch {}
  return undefined
}

function dressedPage(folder, demo) {
  const file = join(folder, 'index.html')
  const page = dress(readFileSync(file, 'utf8'), demo)
  if (!page) console.log(`No place for the bar in ${file}`)
  return page
}

function add({ build, name, site }) {
  const demo = demos.find((one) => one.name === name)
  if (!demo) {
    console.log(`${name} is not in tools/demos.mjs. Add it there first.`)
    return 1
  }
  const page = dressedPage(build, demo)
  if (!page) return 1
  const folder = join(site, name)
  rmSync(folder, { recursive: true, force: true })
  cpSync(build, folder, { recursive: true })
  writeFileSync(join(folder, 'index.html'), page)
  console.log(`Added ${name}`)
  return 0
}

function writePages({ site }) {
  const pages = demos.map((demo) => ({ folder: join(site, demo.name), page: dressedPage(join(site, demo.name), demo) }))
  if (pages.some(({ page }) => !page)) return 1
  for (const { folder, page } of pages) writeFileSync(join(folder, 'index.html'), page)
  console.log(`Wrote ${pages.length} pages`)
  return 0
}

function main(args) {
  const wanted = readArguments(args)
  if (!wanted) {
    console.log('usage: node tools/add-game.mjs <build folder> <demo name>\n       node tools/add-game.mjs --pages')
    return 2
  }
  return wanted.pages ? writePages(wanted) : add(wanted)
}

process.exitCode = main(process.argv.slice(2))
