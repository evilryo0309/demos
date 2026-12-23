/**
 * Puts a web build of a demo in the site, with this host's bar above it and its tags in the head.
 *
 *   node tools/add-game.mjs <build folder> <repo name>
 *   node tools/add-game.mjs <build folder> <app name> --app
 *   node tools/add-game.mjs --refresh
 *
 * The demo goes to site/<repo name>/ and replaces what was there. Its name and words come from its card on the front page,
 * so that card comes first. --app is for an app whose source is not public: its bar has no link to a source.
 * --refresh does only the bar and the tags, on every page that is there.
 */
import { cpSync, existsSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { parseArgs } from 'node:util'
import { demosOn, dressed, isAppPage } from './page.mjs'

const ownSite = join(dirname(fileURLToPath(import.meta.url)), '../site')
const demosIn = (site) => demosOn(readFileSync(join(site, 'index.html'), 'utf8'))

function options(args) {
  try {
    const { values, positionals } = parseArgs({ args, allowPositionals: true, options: { app: { type: 'boolean' }, refresh: { type: 'boolean' } } })
    if (values.refresh) return { refresh: true, site: positionals[0] ?? ownSite }
    const [build, name, site = ownSite] = positionals
    return build && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(name ?? '') ? { build, name, site, app: values.app } : undefined
  } catch {
    return undefined
  }
}

function refresh(site) {
  for (const [name, demo] of demosIn(site)) {
    const file = join(site, name, 'index.html')
    if (!existsSync(file)) continue
    const page = readFileSync(file, 'utf8')
    writeFileSync(file, dressed(page, demo, isAppPage(page)))
    console.log(`Refreshed ${name}`)
  }
  return 0
}

function add({ build, name, site, app }) {
  const demo = demosIn(site).get(name)
  if (!demo) {
    console.log(`${name} is not in ${join(site, 'index.html')}. Give it a card there first.`)
    return 1
  }
  const page = dressed(readFileSync(join(build, 'index.html'), 'utf8'), demo, app)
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

function main(args) {
  const asked = options(args)
  if (!asked) {
    console.log('usage: node tools/add-game.mjs <build folder> <repo name> [--app]\n       node tools/add-game.mjs --refresh')
    return 2
  }
  return asked.refresh ? refresh(asked.site) : add(asked)
}

process.exitCode = main(process.argv.slice(2))
