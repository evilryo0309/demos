/**
 * Refuses to publish a folder of built files that would leak something or break under its address.
 *
 *   node tools/check.mjs                     checks site/, served at /demos/
 *   node tools/check.mjs <folder> <name>     checks one build before it is copied to site/<name>/
 *
 * Exit 0: safe to publish. Exit 1: something was found. Exit 2: nothing to check.
 *
 * It reads files, unpacks the gzip ones, and does not run them. An address that code puts together from pieces is
 * only seen by opening the page in a browser and watching its requests.
 */
import { readdirSync, readFileSync, statSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { gunzipSync } from 'node:zlib'
import { buildName, isGame, misfits, namedOn } from './game-files.mjs'
import { isUnlisted } from './page.mjs'

const ownHost = 'evilryo0309.github.io'
/** Named in code as a namespace, an error page or a link to follow. Loading from one is still refused. */
const namedHosts = new Set([ownHost, 'www.w3.org', 'react.dev', 'reactjs.org', 'github.com', 'www.linkedin.com'])

const keys = [
  /AIza[\w-]{35}/,
  /-----BEGIN [A-Z ]*PRIVATE KEY-----/,
  /\b(?:gh[pousr]_|github_pat_|glpat-|npm_|xox[abeprs]-|[srp]k_(?:live|test)_|GOCSPX-)[\w-]{16,}/,
  /\bsk-(?=[\w-]*\d)[\w-]{32,}/,
  /\b(?:AKIA|ASIA)[A-Z0-9]{16}\b/,
  /\beyJ[\w-]{10,}\.eyJ[\w-]{10,}\./,
  /(?:api_?key|secret|token|password|credential)\w{0,20}["']?\s*[:=]\s*["'`](?=[^"'`]*\d)[\w+/=.-]{16,}["'`]/i,
  /^[A-Z0-9_]*(?:KEY|SECRET|TOKEN|PASSWORD)[A-Z0-9_]*\s*=\s*[^\s"'`;,]{8,}/m,
  // Which real project an app talks to.
  /[\w-]{3,63}\.(?:firebaseapp\.com|firebaseio\.com|firebasestorage\.app|appspot\.com)\b/,
  /\b1:\d{6,}:(?:web|android|ios):[0-9a-f]{8,}/,
]
const localPaths = [
  /(?<![A-Za-z])[A-Za-z]:(\\\\|\\)[\w .-]{2,}\1[\w.-]/,
  // Unity's own error texts name the folder its installer uses on every computer.
  /(?<![A-Za-z])[A-Za-z]:\/(?!Program Files\/Unity\/)(?:Users|Windows|Program Files|source|repos|projects|work|dev|src|te?mp)\/[\w.-]/i,
  /(?<![\w.])\/(?:mnt\/)?[a-z]\/Users\/[\w.-]/i,
  /(?<![\w.])\/(?:Users|home)\/[\w.-]+\//,
  /\bfile:\/\/\/[\w.]/,
]
const leaks = [
  ['source-map', /[#@]\s*sourceMappingURL=/],
  ['source-map', /"sourcesContent"\s*:/],
  ...keys.map((find) => ['key', find]),
  ...localPaths.map((find) => ['local-path', find]),
].map(([rule, find]) => ({ rule, find: new RegExp(find, `${find.flags}g`) }))

const tag = /<([a-z][\w:-]*)((?:"[^"]*"|'[^']*'|[^'">])*)>/gi
const attribute = /([\w:-]+)\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'>]+))/g
const script = /<script\b[^>]*>([\s\S]*?)<\/script>/gi
const loading = new Set(['src', 'href', 'xlink:href', 'poster', 'action', 'formaction', 'data', 'background'])
/** `link` relations that name an address and load nothing from it. */
const naming = /\b(?:canonical|alternate|author|license|me)\b/i
const styleLoads = [/url\(\s*["']?([^"')\s]+)/gi, /@import\s+["']([^"']+)/gi]

const quoted = '["\'`]([^"\'`\\s]+)'
const codeLoads = [
  `\\b(?:fetch|import|importScripts|register|sendBeacon|URL|Request|Worker|SharedWorker|WebSocket|EventSource|Audio)\\(\\s*${quoted}`,
  `\\.open\\(\\s*(?:["'\`][A-Z]+["'\`]\\s*,\\s*)?${quoted}`,
  `\\blocation\\.(?:assign|replace)\\(\\s*${quoted}`,
  // Next.js builds a crash page into every app, with a button to "/". On this host that opens Ian's own site.
  `\\blocation(?:\\.href)?\\s*=\\s*(?!["'\`]/["'\`])${quoted}`,
  `\\b(?:import|from)\\s*${quoted}`,
  `\\b(?:src|srcset|poster|action|url|baseURL|start_url|scope)["']?\\s*[:=]\\s*${quoted}`,
].map((find) => new RegExp(find, 'g'))
/** Addresses in code that may be loaded or only shown. */
const codeNames = [
  `(?<!\\blocation\\.)\\bhref["']?\\s*[:=]\\s*${quoted}`,
  `(?<!(?:\\+|[=!]==?|\\b(?:endsWith|startsWith|includes|indexOf|split|replace)\\()\\s*)["'\`](/[\\w./%@-]*\\.(?:m?js|css|json|webmanifest|html|txt|csv|pdf|wasm|png|jpe?g|gif|svg|webp|avif|ico|woff2?|ttf|mp[34]|webm|ogg|wav))(?=["'\`?])`,
  `["'\`]((?:(?:https?|wss?):)?//(?:localhost|[\\w-]+(?:\\.[\\w-]+)+)[^"'\`\\s]*)`,
].map((find) => new RegExp(find, 'gi'))

function* matches(text, finds, start = 0) {
  for (const find of finds) for (const hit of text.matchAll(find)) yield { at: start + hit.index, address: hit[1] }
}

function* codeAddresses(text, start) {
  for (const hit of matches(text, codeLoads, start)) yield { ...hit, loads: true }
  for (const hit of matches(text, codeNames, start)) yield { ...hit, loads: false }
}

function* tagAddresses(text) {
  for (const { index: at, 1: element, 2: rest } of text.matchAll(tag)) {
    const attributes = Object.fromEntries([...rest.matchAll(attribute)].map(([, name, ...values]) => [name.toLowerCase(), values.find((v) => v !== undefined)]))
    const follows = /^(?:a|area)$/i.test(element) || (/^link$/i.test(element) && naming.test(attributes.rel))
    for (const [name, value] of Object.entries(attributes)) {
      if (loading.has(name)) yield { at, address: value.trim(), loads: !follows, follows }
      if (name === 'srcset') for (const one of value.split(',')) yield { at, address: one.trim().split(/\s/)[0], loads: true }
      if (name === 'content' && /refresh/i.test(attributes['http-equiv'])) yield { at, address: value.replace(/^.*url\s*=\s*/i, ''), loads: true }
    }
  }
}

/** Every address a file mentions. `loads`: the page calls it. `follows`: a visitor may click it. */
function* addresses(name, text) {
  if (/\.(?:html?|svg|css|m?js)$/i.test(name)) for (const hit of matches(text, styleLoads)) yield { ...hit, loads: true }
  if (/\.(?:html?|svg)$/i.test(name)) {
    yield* tagAddresses(text)
    for (const hit of text.matchAll(script)) yield* codeAddresses(hit[1], hit.index)
  }
  if (/\.(?:[cm]?js|json|webmanifest)$/i.test(name)) yield* codeAddresses(text, 0)
}

/** Files of the make-believe computer inside a WebAssembly build. */
const terminal = /^\/dev\/std(?:in|out|err)$/

/** What is wrong with an address, if anything. `isServed` says whether a path on the host has a file behind it. */
function judge({ address, loads, follows }, isServed) {
  const host = /^(?:(?:https?|wss?):)?\/\/([^/:?#]+)/i.exec(address)?.[1].toLowerCase()
  // A name with no dot in it is a sample in code, not a host on the internet.
  if (host && !/[.[]|^localhost$/.test(host)) return undefined
  if (host) return follows || host === ownHost || (!loads && namedHosts.has(host)) ? undefined : 'other-host'
  if (terminal.test(address)) return undefined
  return address.startsWith('/') && !isServed(address) ? 'absolute-link' : undefined
}

/** A file's text and the name that says what it holds. Unity packs a web build and adds `.unityweb` to each name. */
function read(folder, name) {
  const bytes = readFileSync(join(folder, name))
  const isGzip = bytes[0] === 0x1f && bytes[1] === 0x8b
  return isGzip
    ? { name: name.replace(/\.(?:unityweb|gz)$/i, ''), text: gunzipSync(bytes).toString('latin1') }
    : { name, text: bytes.toString('latin1') }
}

const lineOf = (text, at) => text.slice(0, at).split('\n').length

function* findings(name, text, isServed) {
  if (name.endsWith('.map')) yield { rule: 'source-map', line: 1, hint: 'a source map file' }
  // A key is cut short, because the output of a public check run is public too.
  for (const { rule, find } of leaks) for (const hit of text.matchAll(find)) yield { rule, line: lineOf(text, hit.index), hint: rule === 'key' ? `${hit[0].slice(0, 8)}...` : hit[0] }
  const plain = text.replaceAll('\\/', '/')
  const seen = new Set()
  for (const found of addresses(name, plain)) {
    const rule = judge(found, isServed)
    if (!rule || seen.has(rule + found.address)) continue
    seen.add(rule + found.address)
    yield { rule, line: lineOf(plain, found.at), hint: found.address.slice(0, 100) }
  }
}

/** Why the game in a folder of the site would not start, or would give a returning player old code with new data. */
function gameProblems(folder, game, names, isOnSite) {
  const text = (name) => (names.includes(`${game}${name}`) ? readFileSync(join(folder, game, name), 'utf8') : '')
  const page = text('index.html')
  const files = names.filter((name) => name.startsWith(`${game}Build/`)).map((name) => name.slice(`${game}Build/`.length))
  if (!isGame(page, files)) return []
  const problems = misfits(page, files)
  const name = buildName(game.slice(0, -1), text('unity-build.provenance.json'))
  const isNamed = !isOnSite || (name && namedOn(page).every((file) => file.startsWith(`${name}.`)))
  return isNamed ? problems : [...problems, `the page does not name files of ${name ?? 'a commit in unity-build.provenance.json'}. Put the build in with tools/add-game.mjs`]
}

/** Finds the folder of a game as part of an address, or as a whole string in code. */
const addressOf = (game) => new RegExp(`[/"'\`=]${game}(?![\\w-])`)

/** Every game is linked from the front page, or it is unlisted: all its pages say noindex, and no other file names it. */
function* listingProblems(texts) {
  const frontPage = texts.get('index.html')
  if (frontPage === undefined) return
  for (const game of [...texts.keys()].flatMap((name) => /^([^/]+)\/index\.html$/.exec(name)?.[1] ?? [])) {
    const find = addressOf(game)
    if (!isUnlisted(texts.get(`${game}/index.html`))) {
      if (!find.test(frontPage)) yield { name: `${game}/index.html`, line: 1, hint: 'is not on the front page and does not say noindex' }
      continue
    }
    for (const [name, text] of texts) {
      if (name.startsWith(`${game}/`)) {
        if (name.endsWith('.html') && !isUnlisted(text)) yield { name, line: 1, hint: `does not say noindex, and ${game} is unlisted` }
        continue
      }
      const at = text.search(find)
      if (at >= 0) yield { name, line: lineOf(text, at), hint: `names ${game}, which is unlisted` }
    }
  }
}

function main([folder = join(dirname(fileURLToPath(import.meta.url)), '../site'), demo]) {
  const served = demo ? `/demos/${demo}/` : '/demos/'
  const names = readdirSync(folder, { recursive: true, encoding: 'utf8' })
    .filter((name) => statSync(join(folder, name)).isFile())
    .map((name) => name.replaceAll('\\', '/'))
  if (names.length === 0) {
    console.log(`Nothing to check in ${folder}`)
    return 2
  }
  const files = new Set(names)
  const isServed = (address) => {
    if (!address.startsWith(served)) return false
    const path = address.slice(served.length).replace(/[?#].*$/, '')
    return files.has(path) || files.has(`${path}${path === '' || path.endsWith('/') ? '' : '/'}index.html`)
  }
  let count = 0
  const texts = new Map()
  for (const name of names) {
    const inside = read(folder, name)
    texts.set(name, inside.text)
    for (const { rule, line, hint } of findings(inside.name, inside.text, isServed)) {
      count++
      console.log(`${rule} ${name}:${line} ${hint}`)
    }
  }
  for (const page of names.filter((name) => /(?:^|\/)index\.html$/.test(name))) {
    for (const problem of gameProblems(folder, page.slice(0, -'index.html'.length), names, !demo)) {
      count++
      console.log(`game-files ${page}:1 ${problem}`)
    }
  }
  if (!demo) {
    for (const { name, line, hint } of listingProblems(texts)) {
      count++
      console.log(`unlisted ${name}:${line} ${hint}`)
    }
  }
  console.log(count ? `Do not publish: ${count} found in ${names.length} files, served at ${served}` : `Safe to publish: ${names.length} files, served at ${served}`)
  return count ? 1 : 0
}

process.exitCode = main(process.argv.slice(2))
