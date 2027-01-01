/** What this host adds to the page of a demo: the bar above it, its styles and language script, and the tags a shared link shows. */
const portfolio = 'https://evilryo0309.github.io/'
const demos = `${portfolio}demos/`

const card = /<a class="work" href="\.\/([a-z0-9-]+)\/"(?: data-work="([a-z0-9-]*)")?(?: data-licence="([\w.-]+)")?>([\s\S]*?)<\/a>/g
const words = /<strong>([^<]+)<\/strong>\s*<span class="say"><span class="t" lang="zh-Hant">([^<]+)<\/span><span class="t" lang="en">([^<]+)<\/span>/

/**
 * The demos the front page shows, by folder name. `work` is the page of the demo on the portfolio, empty when it has none.
 * `licence` is the file in its folder with its own licence, for a demo that is not under the licence of this repo.
 */
export function demosOn(frontPage) {
  return new Map([...frontPage.matchAll(card)].map(([, name, work = name, licence, inside]) => {
    const [, title, zh, en] = words.exec(inside) ?? []
    if (!title) throw new Error(`The card of ${name} on the front page has no name or no words`)
    return [name, { name, work, licence, title, about: `${zh} ${en}` }]
  }))
}

const inBoth = (zh, en) => `<span class="t" lang="zh-Hant">${zh}</span><span class="t" lang="en">${en}</span>`
const links = ({ name, work, licence }, isApp) => [
  `<a href="${portfolio}">&larr; Ian Ho</a>`,
  `<a href="../">${inBoth('所有試玩', 'All demos')}</a>`,
  ...(work ? [`<a href="${portfolio}work/${work}/">${inBoth('作品介紹', 'About')}</a>`] : []),
  ...(isApp ? [] : [`<a href="https://github.com/evilryo0309/${name}">${inBoth('原始碼', 'Source')}</a>`]),
  ...(licence ? [`<a href="./${licence}">${inBoth('使用授權', 'Licence')}</a>`] : []),
]

const quoted = (text) => text.replaceAll('"', '&quot;').replaceAll('>', '&gt;')
const shareTags = ({ name, title, about }, describesItself) => [
  ...(describesItself ? [] : [`<meta name="description" content="${quoted(about)}">`]),
  `<link rel="canonical" href="${demos}${name}/">`,
  '<meta property="og:type" content="website">',
  '<meta property="og:site_name" content="Ian Ho">',
  `<meta property="og:title" content="${quoted(title)} | Ian Ho">`,
  `<meta property="og:description" content="${quoted(about)}">`,
  `<meta property="og:url" content="${demos}${name}/">`,
  `<meta property="og:image" content="${demos}share/${name}.jpg">`,
  '<meta property="og:image:width" content="1200">',
  '<meta property="og:image:height" content="630">',
  '<meta name="twitter:card" content="summary_large_image">',
]

const styles = (file) => `<link rel="stylesheet" href="../${file}">`
const place = /<\/head>\s*<body>/

/** Takes off what an earlier `dressed` put on, so a page can be dressed again. */
const undressed = (page) => page
  .replace(/ *<link rel="stylesheet" href="\.\.\/game\.css">[\s\S]*?(?=<\/head>)/, '')
  .replace(/\s*<nav class="bar">[\s\S]*?<\/nav>/, '')
  .replace(/<link rel="stylesheet" href="\.\.\/app\.css">[\s\S]*?(?=<\/head>)/, '')
  .replace(/<nav class="demo-bar">[\s\S]*?<\/nav>/, '')

const noindex = '<meta name="robots" content="noindex">'

/** A game is unlisted when its page asks search engines to leave it out. Nothing else on the site may name it. */
export const isUnlisted = (page) => page.includes(noindex)

/** The page of an unlisted game: as it was built, with no bar, or undefined when it has no head. */
export const unlisted = (page) => (page.includes('</head>') ? page.replace('</head>', `  ${noindex}\n</head>`) : undefined)

export const isAppPage = (page) => page.includes('<nav class="demo-bar">')

/** The page with this host's parts on it, or undefined when it has no place for them. */
export function dressed(built, demo, isApp) {
  const page = undressed(built)
  if (!place.test(page)) return undefined
  const tags = shareTags(demo, /<meta\s+name="description"/.test(page))
  if (isApp) {
    // React drops the bar when the page has one new line break, so these go in without any.
    const head = [styles('app.css'), '<script src="../lang.js" data-app></script>', ...tags].join('')
    return page.replace(place, (found) => `${head}${found}<nav class="demo-bar">${links(demo, isApp).join('')}</nav>`)
  }
  const head = [styles('game.css'), '<script src="../lang.js"></script>', ...tags].map((line) => `  ${line}\n`).join('')
  const bar = `\n  <nav class="bar">\n${links(demo, isApp).map((link) => `    ${link}\n`).join('')}  </nav>`
  return page.replace(/<title>[^<]*/, () => `<title>${demo.title} | Ian Ho`).replace(/ *<\/head>\s*<body>/, (found) => head + found.trimStart() + bar)
}
