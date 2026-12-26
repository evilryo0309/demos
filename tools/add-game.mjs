/**
 * Puts a web build of a demo in the site, with this host's bar above it and its tags in the head.
 *
 *   node tools/add-game.mjs <build folder> <repo name>
 *   node tools/add-game.mjs <build folder> <app name> --app
 *   node tools/add-game.mjs <build folder> <repo name> --unlisted
 *   node tools/add-game.mjs --refresh
 *
 * The demo goes to site/<repo name>/ and replaces what was there. Its name and words come from its card on the front page,
 * so that card comes first. --app is for an app whose source is not public: its bar has no link to a source.
 * --unlisted is for a game that only people with its address should find: it has no card and no bar, and its pages say noindex.
 * The files of a Unity game are named after the commit of its build. Any other build has names with a hash in assets/.
 * The one build that is live on origin/main stays beside the new one, for a player whose browser still holds the old page.
 * --refresh does only the bar and the tags, on every page that is there.
 */
import { spawnSync } from 'node:child_process'
import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { parseArgs } from 'node:util'
import { buildName, isGame, misfits, namedOn, renamed } from './game-files.mjs'
import { demosOn, dressed, isAppPage, unlisted } from './page.mjs'

const ownSite = join(dirname(fileURLToPath(import.meta.url)), '../site')
const demosIn = (site) => demosOn(readFileSync(join(site, 'index.html'), 'utf8'))

function options(args) {
  try {
    const { values, positionals } = parseArgs({ args, allowPositionals: true, options: { app: { type: 'boolean' }, unlisted: { type: 'boolean' }, refresh: { type: 'boolean' } } })
    if (values.refresh) return { refresh: true, site: positionals[0] ?? ownSite }
    if (values.app && values.unlisted) return undefined
    const [build, name, site = ownSite] = positionals
    return build && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(name ?? '') ? { build, name, site, app: values.app, isUnlisted: values.unlisted } : undefined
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

/** Every file under a folder, by its path with forward slashes. */
function filesIn(folder) {
  if (!existsSync(folder)) return new Map()
  const names = readdirSync(folder, { recursive: true }).filter((name) => statSync(join(folder, name)).isFile())
  return new Map(names.map((name) => [name.replaceAll('\\', '/'), readFileSync(join(folder, name))]))
}

const textOf = (files, name) => String(files.get(name) ?? '')
const buildFiles = (files) => [...files.keys()].filter((name) => name.startsWith('Build/')).map((name) => name.slice('Build/'.length))

/**
 * The files of the game that players have now: those on origin/main, because a push there publishes. The folder itself may
 * hold an update that never went out. A site that is not on an origin/main is taken as it stands.
 */
function liveGame(site, name) {
  const git = (...args) => spawnSync('git', ['-C', site, ...args], { maxBuffer: Infinity, windowsHide: true })
  if (git('cat-file', '-e', 'origin/main:./index.html').status !== 0) return filesIn(join(site, name))
  const names = String(git('ls-tree', '-r', '-z', '--name-only', '--full-tree', `origin/main:./${name}`).stdout).split('\0').filter(Boolean)
  return new Map(names.map((file) => {
    const { status, stdout, stderr } = git('cat-file', 'blob', `origin/main:./${name}/${file}`)
    if (status !== 0) throw new Error(`git cannot read ${name}/${file} on origin/main: ${stderr}`)
    return [file, stdout]
  }))
}

/**
 * The files of a game after an update. A browser keeps each file for 10 minutes and may bring back the page alone, so a
 * file never changes under its name, and the build that is live now stays beside the new one.
 */
function gameUpdate(name, built, live) {
  const [misfit] = misfits(textOf(built, 'index.html'), buildFiles(built))
  if (misfit) return { problem: misfit }
  const newName = buildName(name, textOf(built, 'unity-build.provenance.json'))
  if (!newName) return { problem: 'unity-build.provenance.json in the build names no commit' }

  const { page, renames } = renamed(textOf(built, 'index.html'), newName)
  const stray = buildFiles(built).find((file) => !renames.has(file))
  if (stray) return { problem: `Build/${stray} is in the build and not on its page` }

  const files = new Map([...built].map(([file, content]) => [file.startsWith('Build/') ? `Build/${renames.get(file.slice('Build/'.length))}` : file, content]))
  files.set('index.html', page)

  const liveFiles = buildFiles(live).map((file) => `Build/${file}`)
  for (const file of liveFiles) {
    const twin = [...files.keys()].find((other) => other.toLowerCase() === file.toLowerCase())
    if (twin && (twin !== file || !files.get(twin).equals(live.get(file)))) return { problem: `${file} is already live with other content or letter case. Build the game from a new commit` }
  }
  const liveNow = namedOn(textOf(live, 'index.html')).map((file) => `Build/${file}`)
  const isLiveNow = liveNow.some((file) => files.has(file))
  for (const file of liveFiles) if (isLiveNow || liveNow.includes(file)) files.set(file, live.get(file))
  return { files }
}

/** The assets that a page can ask for: those it names, those that the named ones name, and so on. */
function assetsFrom(files) {
  const found = new Set(['index.html'])
  for (const file of found) {
    const text = textOf(files, file)
    for (const name of files.keys()) if (name.startsWith('assets/') && text.includes(name.slice(name.lastIndexOf('/') + 1))) found.add(name)
  }
  found.delete('index.html')
  return [...found]
}

/** The same for a build whose tool puts a hash of each file's content in its name, such as Vite. */
function assetUpdate(built, live) {
  const changed = [...built.keys()].find((file) => file.startsWith('assets/') && live.has(file) && !built.get(file).equals(live.get(file)))
  if (changed) return { problem: `${changed} is already live with other content. Its name must change with its content` }
  const liveNow = assetsFrom(live)
  const isLiveNow = liveNow.every((file) => built.has(file))
  const kept = isLiveNow ? [...live.keys()].filter((file) => file.startsWith('assets/')) : liveNow
  return { files: new Map([...kept.map((file) => [file, live.get(file)]), ...built]) }
}

function add({ build, name, site, app, isUnlisted }) {
  const demo = demosIn(site).get(name)
  if (isUnlisted && demo) {
    console.log(`${name} has a card in ${join(site, 'index.html')}, so it is listed. Take the card away first.`)
    return 1
  }
  if (!isUnlisted && !demo) {
    console.log(`${name} is not in ${join(site, 'index.html')}. Give it a card there first.`)
    return 1
  }
  const built = filesIn(build)
  const live = liveGame(site, name)
  const { files, problem } = isGame(textOf(built, 'index.html'), buildFiles(built)) ? gameUpdate(name, built, live) : assetUpdate(built, live)
  if (problem) {
    console.log(`${name} stays as it is: ${problem}`)
    return 1
  }
  const [change, pages, part] = isUnlisted
    ? [unlisted, [...files.keys()].filter((file) => file.endsWith('.html')), 'noindex']
    : [(page) => dressed(page, demo, app), ['index.html'], 'the bar']
  for (const file of pages) {
    const page = change(textOf(files, file))
    if (!page) {
      console.log(`No place for ${part} in ${join(build, file)}`)
      return 1
    }
    files.set(file, page)
  }
  const folder = join(site, name)
  rmSync(folder, { recursive: true, force: true })
  for (const [file, content] of files) {
    mkdirSync(dirname(join(folder, file)), { recursive: true })
    writeFileSync(join(folder, file), content)
  }
  console.log(`Added ${name}`)
  return 0
}

function main(args) {
  const asked = options(args)
  if (!asked) {
    console.log('usage: node tools/add-game.mjs <build folder> <repo name> [--app | --unlisted]\n       node tools/add-game.mjs --refresh')
    return 2
  }
  return asked.refresh ? refresh(asked.site) : add(asked)
}

process.exitCode = main(process.argv.slice(2))
