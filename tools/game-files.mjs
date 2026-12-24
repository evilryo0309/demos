/** How the page of a Unity game and the files in its Build folder belong together. File names here leave out `Build/`. */
const reference = /(["'`])Build\/([^"'`?#\s]+)/g
const part = /^(.+)\.(loader\.js|data|framework\.js|wasm)(?:\.(?:unityweb|gz|br))?$/
const kinds = ['loader.js', 'data', 'framework.js', 'wasm']

/** The Build files a page asks for. */
export const namedOn = (page) => [...new Set([...page.matchAll(reference)].map(([, , file]) => file))]

export const isGame = (page, files) => namedOn(page).length > 0 || files.some((file) => file.endsWith('.loader.js'))

/** What each build of a game is called on the site, or undefined when its provenance file names no commit. */
export function buildName(game, provenance) {
  const commit = /"revision"\s*:\s*"([0-9a-f]{8})[0-9a-f]{32}"/.exec(provenance)?.[1]
  return commit && `${game}-${commit}`
}

/** Why a game would not start from this page with these Build files, one line each. Letter case counts, as it does on the host. */
export function misfits(page, files) {
  const named = namedOn(page)
  const parts = named.map((file) => part.exec(file) ?? [])
  const isOneBuild = new Set(parts.map(([, stem]) => stem)).size === 1 && kinds.every((kind) => parts.filter(([, , is]) => is === kind).length === 1)
  return [
    ...named.filter((file) => !files.includes(file)).map((file) => `Build/${file} is on the page and not in the folder`),
    ...(isOneBuild ? [] : ['the page does not name the loader, data, framework and wasm files of one build']),
  ]
}

/** The page and its files under the name of their build. Only for a page and files that fit. */
export function renamed(page, name) {
  const renames = new Map(namedOn(page).map((file) => [file, name + file.slice(part.exec(file)[1].length)]))
  return { renames, page: page.replace(reference, (_, quote, file) => `${quote}Build/${renames.get(file)}`) }
}
