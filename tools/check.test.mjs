import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join } from 'node:path'
import { test } from 'node:test'
import { fileURLToPath } from 'node:url'
import { gzipSync } from 'node:zlib'

const script = join(dirname(fileURLToPath(import.meta.url)), 'check.mjs')

const clean = {
  'index.html': '<!doctype html><link rel="stylesheet" href="./assets/app.css"><script type="module" src="./assets/app.js"></script><a href="https://github.com/evilryo0309">GitHub</a>',
  'assets/app.css': 'body{background:url(./dot.svg)}',
  'assets/app.js': 'const ns="http://www.w3.org/2000/svg";document.title="Demo";',
  'assets/dot.svg': '<svg xmlns="http://www.w3.org/2000/svg"></svg>',
}

/** Writes the files to a sample folder and runs the real command on it, as the demo named "sample" or, with no name, as the site. */
function check(files, demo = ['sample']) {
  const folder = mkdtempSync(join(tmpdir(), 'demos-check-'))
  try {
    for (const [name, content] of Object.entries(files)) {
      mkdirSync(dirname(join(folder, name)), { recursive: true })
      writeFileSync(join(folder, name), content)
    }
    const run = spawnSync(process.execPath, [script, folder, ...demo], { encoding: 'utf8', windowsHide: true })
    return { code: run.status, out: run.stdout + run.stderr }
  } finally {
    rmSync(folder, { recursive: true, force: true })
  }
}

function refuses(rule, files) {
  const { code, out } = check({ ...clean, ...files })
  assert.equal(code, 1, out)
  assert.match(out, new RegExp(`^${rule} `, 'm'))
}

test('a clean folder passes', () => {
  const { code, out } = check(clean)
  assert.equal(code, 0, out)
})

test('names the file, the line and the address it checked under', () => {
  const { out } = check({ ...clean, 'assets/data.json': '{"home":"https:\\/\\/github.com\\/x",\n"api":"https:\\/\\/api.example.net"}' })
  assert.match(out, /^other-host assets\/data\.json:2 https:\/\/api\.example\.net$/m)
  assert.match(out, /served at \/demos\/sample\/$/m)
})

test('an empty folder does not pass', () => {
  assert.equal(check({}).code, 2)
})

const sourceMaps = {
  'a .map file': { 'assets/app.js.map': '{"version":3}' },
  'a comment that names a map': { 'assets/app.js': 'let a;\n//# sourceMappingURL=app.js.map' },
  'an inline map': { 'assets/app.css': 'a{}/*# sourceMappingURL=data:application/json;base64,e30= */' },
  'a renamed map that carries the source': { 'assets/data.json': '{"mappings":"AAAA","sourcesContent":["let a"]}' },
}
for (const [name, files] of Object.entries(sourceMaps)) test(`refuses ${name}`, () => refuses('source-map', files))

// Joined at run time, so that this file holds nothing a secret scanner would stop.
const body = 'a1B2c3D4e5F6g7H8i9J0k1L2m3N4o5P6q7R8'
const keys = {
  'a Google or Firebase key': `x("${'AI' + 'za'}${body.slice(0, 35)}")`,
  'a private key block': '-----BEGIN ' + 'PRIVATE KEY-----',
  'a GitHub token': `x("${'gh' + 'p_'}${body}")`,
  'an AI service key': `x("${'sk' + '-ant-'}api03-${body}")`,
  'an AWS key': `x("${'AK' + 'IA'}ABCDEFGHIJ234567")`,
  'a signed token': `x("${'ey' + 'J'}hbGciOiJIUzI1NiJ9.${'ey' + 'J'}zdWIiOiIxMjM0NTY3ODkwIn0.c2ln")`,
  'a key of no known kind under a telling name': `let c={apiKey:"${body.slice(0, 24)}"}`,
  'an environment line': `SERVICE_TOKEN=${body}`,
  'the address of a real Firebase project': 'let c={authDomain:"some-school.firebaseapp.com"}',
  'the app ID of a real Firebase project': 'let c={appId:"1:123456789012:web:0a1b2c3d4e5f"}',
}
for (const [name, text] of Object.entries(keys)) test(`refuses ${name}`, () => refuses('key', { 'assets/app.js': text }))

test('a key in a dotfile is found, and is not printed whole', () => {
  const { code, out } = check({ ...clean, '.env': `API_KEY=${body}` })
  assert.equal(code, 1)
  assert.match(out, /^key \.env:1 /m)
  assert.ok(!out.includes(body))
})

const localPaths = {
  'a Windows path': 'let f="C:\\Users\\someone\\app\\a.ts"',
  'a Windows path with escaped slashes': 'let f="C:\\\\Users\\\\someone\\\\app"',
  'a Windows path with forward slashes': 'let f="c:/Users/someone/app/a.ts"',
  'a Windows path outside the user folder': 'let f="D:\\\\work\\\\app\\\\a.ts"',
  'a Windows path outside the user folder with forward slashes': 'let f="D:/work/app/a.ts"',
  'a Git Bash path': 'let f="/c/Users/someone/app"',
  'a macOS path': 'let f="/Users/someone/app/a.ts"',
  'a Linux path': 'let f="/home/runner/work/app/a.ts"',
  'a file address': 'let f="file:///srv/app/a.ts"',
}
for (const [name, text] of Object.entries(localPaths)) test(`refuses ${name}`, () => refuses('local-path', { 'assets/app.js': text }))

test('refuses a local path inside a binary file', () => {
  refuses('local-path', { 'assets/app.wasm': Buffer.concat([Buffer.from([0, 97, 115, 109, 255]), Buffer.from('/home/someone/app/lib.rs')]) })
})

const packed = {
  'a local path': ['local-path', 'Build/game.wasm.unityweb', Buffer.concat([Buffer.from([0, 97, 115, 109, 255]), Buffer.from('/home/someone/app/lib.rs')])],
  'a call to another host': ['other-host', 'Build/game.framework.js.unityweb', 'fetch("https://api.example.net/v1")'],
  'an absolute link in a .gz file': ['absolute-link', 'app.js.gz', 'fetch("/api/orders")'],
}
for (const [name, [rule, file, content]] of Object.entries(packed)) test(`refuses ${name} inside a gzip file`, () => refuses(rule, { [file]: gzipSync(content) }))

test('a clean gzip file passes', () => {
  const { code, out } = check({ ...clean, 'Build/game.data.unityweb': gzipSync('level one') })
  assert.equal(code, 0, out)
})

const partsOfUnity = {
  'the folder Unity installs to on every computer': { 'Build/game.wasm': 'x C:/Program Files/Unity/Hub/Editor/6000.7.1f1/Editor/Data/il2cpp/a.h y' },
  'the names of its make-believe terminal': { 'Build/game.framework.js': 'FS.open("/dev/stdin",0);FS.open("/dev/stdout",1);FS.open("/dev/stderr",1)' },
}
for (const [name, files] of Object.entries(partsOfUnity)) test(`accepts ${name}`, () => {
  const { code, out } = check({ ...clean, ...files })
  assert.equal(code, 0, out)
})

test('refuses any other program folder', () => refuses('local-path', { 'a.js': 'let f="C:/Program Files/Other/a.dll"' }))

test('a short key is not printed whole either', () => {
  const short = 'AK' + 'IA' + 'ABCDEFGHIJ234567'
  assert.ok(!check({ ...clean, 'assets/app.js': `x("${short}")` }).out.includes(short))
})

const page = (html) => ({ 'index.html': `<!doctype html>${html}` })
const code = (js) => ({ 'assets/app.js': js })

const absoluteLinks = {
  'a script tag': page('<script src="/assets/app.js"></script>'),
  'an attribute with no quotes': page('<script src=/assets/app.js></script>'),
  'a stylesheet link': page("<link rel=stylesheet href='/assets/app.css'>"),
  'a link to the site root': page('<a href="/">home</a>'),
  'a later picture in a srcset': page('<img src="./a.png" srcset="./a.png 1x, /b.png 2x">'),
  'a refresh': page('<meta http-equiv="refresh" content="0; url=/next/">'),
  'a style sheet picture': { 'assets/app.css': 'a{background:url(/dot.svg)}' },
  'a style sheet import': { 'assets/app.css': '@import "/more.css";' },
  'a fetch': code('fetch("/api/orders")'),
  'a fetch with a template': code('fetch(`/api/${id}`)'),
  'a request with a method': code('r.open("GET","/api/orders")'),
  'a service worker': code('navigator.serviceWorker.register("/sw.js")'),
  'a module import': code('import"/assets/more.js"'),
  'a module import with no file ending': code('import"/assets/more"'),
  'a file name in a string': code('const v="/version.json";'),
  'an element made in code': code('h("a",{href:"/budgets"})'),
  'a redirect': code('location.assign("/login")'),
  'a redirect by assignment': code('location.href="/login"'),
  'an inline script': page('<script>fetch("/data")</script>'),
  'a web app manifest': { 'app.webmanifest': '{"start_url":"/","icons":[]}' },
  'a link to a neighbour that would work only on the real site': page('<a href="/demos/other/">x</a>'),
  'a missing file under the right address': page('<script src="/demos/sample/assets/gone.js"></script>'),
}
for (const [name, files] of Object.entries(absoluteLinks)) test(`refuses an absolute link in ${name}`, () => refuses('absolute-link', files))

const fineLinks = {
  'an absolute link to a file that is there': page('<script src="/demos/sample/assets/app.js?v=1"></script>'),
  'an absolute link to the demo itself': page('<a href="/demos/sample/#top">top</a>'),
  'a file name that is added to a base': code('const u=base+"/data.json"'),
  'the way out of the crash page that Next.js builds in': code('history.length>1?history.back():window.location.href="/"'),
  'text that starts with a slash': code('s.split("/");s.replace("/a","b")'),
  'a file name that is only compared': code('p.endsWith("/index.txt")||p==="/index.html"'),
}
for (const [name, files] of Object.entries(fineLinks)) test(`accepts ${name}`, () => {
  const { code, out } = check({ ...clean, ...files })
  assert.equal(code, 0, out)
})

const otherHosts = {
  'a script': page('<script src="https://cdn.example.net/a.js"></script>'),
  'a script with no protocol': page('<script src="//cdn.example.net/a.js"></script>'),
  'a font style sheet': page('<link href="https://fonts.googleapis.com/css2?family=X" rel="stylesheet">'),
  'a picture': page('<img src=https://example.net/a.png>'),
  'a frame': page('<iframe src="http://example.net/"></iframe>'),
  'a form': page('<form action="https://example.net/send"></form>'),
  'a style sheet font': { 'assets/app.css': '@font-face{src:url("https://example.net/a.woff2")}' },
  'a style sheet import': { 'assets/app.css': '@import url(https://example.net/a.css);' },
  'a picture in an SVG': { 'assets/dot.svg': '<svg><image href="https://example.net/a.png"/></svg>' },
  'a fetch': code('fetch("https://api.example.net/v1")'),
  'a socket': code('new WebSocket("wss://example.net/live")'),
  'an address kept in a variable': code('const api="https://api.example.net";fetch(api+"/v1")'),
  'an address with escaped slashes': { 'assets/data.json': '{"api":"https:\\/\\/api.example.net\\/v1"}' },
  'this machine': code('const api="http://localhost:8000"'),
  'a bare IPv6 address': code('fetch("http://[::1]:8000/")'),
  'a host whose links are fine': code('fetch("https://github.com/evilryo0309")'),
  'an inline script': page('<script>const a="https://api.example.net"</script>'),
}
for (const [name, files] of Object.entries(otherHosts)) test(`refuses a call to another host in ${name}`, () => refuses('other-host', files))

const fineHosts = {
  'a link a visitor may follow': page('<a href="https://www.linkedin.com/in/evilryo0309/">LinkedIn</a>'),
  'a canonical address': page('<link rel="canonical" href="https://example.net/">'),
  'a namespace and an error page named in code': code('n("http://www.w3.org/1999/xlink");e="https://react.dev/errors/"+c'),
  'a sample address with no real host in it': code('new URL("https://a@b")'),
  'a licence comment': code('/*! see https://example.net/licence */let a'),
  'the site itself': page('<img src="https://evilryo0309.github.io/share.png">'),
}
for (const [name, files] of Object.entries(fineHosts)) test(`accepts ${name}`, () => {
  const { code, out } = check({ ...clean, ...files })
  assert.equal(code, 0, out)
})

const gamePage = (name, { loader = name, data = name } = {}) => `<!doctype html><script src="Build/${loader}.loader.js"></script><script>start({
dataUrl: 'Build/${data}.data.unityweb', frameworkUrl: 'Build/${name}.framework.js.unityweb', codeUrl: 'Build/${name}.wasm.unityweb' })</script>`
const buildOf = (name) => Object.fromEntries(['loader.js', 'data.unityweb', 'framework.js.unityweb', 'wasm.unityweb'].map((kind) => [`Build/${name}.${kind}`, 'packed']))
const madeFrom = (commit) => ({ 'unity-build.provenance.json': JSON.stringify({ source: { revision: commit.repeat(40) } }, null, 2) })
const inGame = (files) => Object.fromEntries(Object.entries(files).map(([file, content]) => [`game/${file}`, content]))

const fits = { 'index.html': gamePage('game-22222222'), ...buildOf('game-22222222'), ...buildOf('Game'), ...madeFrom('2') }

test('a game whose page names one whole build passes, with an older build beside it', () => {
  const { code, out } = check(inGame(fits), [])
  assert.equal(code, 0, out)
})

test('a build that still has the names Unity gave it passes before it is copied', () => {
  const { code, out } = check({ 'index.html': gamePage('Game'), ...buildOf('Game'), ...madeFrom('2') })
  assert.equal(code, 0, out)
})

const { 'Build/game-22222222.wasm.unityweb': _, ...noWasm } = fits
for (const [name, files] of Object.entries({
  'names a file that is not there': noWasm,
  'names a file in another letter case': { ...fits, 'index.html': gamePage('game-22222222', { data: 'Game-22222222' }) },
  'mixes two builds': { ...fits, 'index.html': gamePage('game-22222222', { data: 'Game' }) },
  'names no data file': { ...fits, 'index.html': gamePage('game-22222222').replace(/dataUrl: '[^']*',/, '') },
  'names none of the files in its Build folder': { ...fits, 'index.html': '<!doctype html>' },
  'names a build of another commit than the provenance file': { ...fits, ...madeFrom('3') },
  'names files that do not carry their commit': { ...fits, 'index.html': gamePage('Game') },
  'has no provenance file': { ...fits, 'unity-build.provenance.json': '{}' },
})) test(`refuses a game when its page ${name}`, () => {
  const { code, out } = check(inGame(files), [])
  assert.equal(code, 1, out)
  assert.match(out, /^game-files game\/index\.html:1 /m)
})

test('refuses a build whose page mixes two builds before it is copied', () => {
  refuses('game-files', { 'index.html': gamePage('Game', { data: 'Old' }), ...buildOf('Game'), ...buildOf('Old') })
})

const linkTo = (address) => `<!doctype html><a href="${address}">Play</a>`
const hidden = '<!doctype html><head><meta name="robots" content="noindex"></head>'
const withHidden = { 'index.html': linkTo('./shown-game/'), 'shown-game/index.html': '<!doctype html>', 'new-game/index.html': hidden, 'new-game/notices.html': hidden }

test('an unlisted game passes when nothing links to it and its pages say noindex', () => {
  const { code, out } = check(withHidden, [])
  assert.equal(code, 0, out)
})

for (const [name, files, where] of [
  ['is linked from the front page', { 'index.html': `${linkTo('./shown-game/')}\n${linkTo('./new-game/')}` }, 'index.html:2'],
  ['is linked with no quotes', { 'index.html': `${linkTo('./shown-game/')}<a href=new-game/>x</a>` }, 'index.html:1'],
  ['is linked from another game', { 'shown-game/index.html': linkTo('../new-game/?lang=en') }, 'shown-game/index.html:1'],
  ['is named by a script', { 'lang.js': 'const newest = "new-game"' }, 'lang.js:1'],
  ['is in a sitemap', { 'sitemap.xml': '<urlset>\n<loc>https://evilryo0309.github.io/demos/new-game/</loc></urlset>' }, 'sitemap.xml:2'],
  ['loses its noindex', { 'new-game/index.html': '<!doctype html>' }, 'new-game/index.html:1'],
  ['has a second page without noindex', { 'new-game/notices.html': '<!doctype html>' }, 'new-game/notices.html:1'],
]) test(`refuses an unlisted game that ${name}`, () => {
  const { code, out } = check({ ...withHidden, ...files }, [])
  assert.equal(code, 1, out)
  assert.match(out, new RegExp(`^unlisted ${where.replaceAll('.', '\\.')} `, 'm'))
})

test('a longer name that holds the name of an unlisted game is no link to it', () => {
  const { code, out } = check({ ...withHidden, 'index.html': linkTo('./shown-game/') + linkTo('./new-game-two/'), 'new-game-two/index.html': '<!doctype html>' }, [])
  assert.equal(code, 0, out)
})
