/** What the site adds to the page of a demo: the bar, the scripts that set its language, and the tags a shared link shows. */
const host = 'https://evilryo0309.github.io'

const kinds = {
  game: { styles: 'game.css', bar: 'bar', line: '\n  ', innerLine: '\n    ' },
  // React drops the bar when the page has one new line break, so these go in without any.
  app: { styles: 'app.css', bar: 'demo-bar', line: '', innerLine: '' },
}

const stylesOf = ({ styles }) => `<link rel="stylesheet" href="../${styles}">`
const barOf = ({ bar }) => `<nav class="${bar}">`
const both = (zh, en) => `<span lang="zh-Hant">${zh}</span><span lang="en">${en}</span>`

function headTags({ name, title, description }, page) {
  const address = `${host}/demos/${name}/`
  const words = `${description.zh} ${description.en}`
  return [
    '<script src="../language.js"></script>',
    '<script src="../demo.js"></script>',
    ...(/<meta name="description"/i.test(page) ? [] : [`<meta name="description" content="${words}">`]),
    '<meta property="og:type" content="website">',
    `<meta property="og:title" content="${title} | Ian Ho">`,
    `<meta property="og:description" content="${words}">`,
    `<meta property="og:url" content="${address}">`,
    `<meta property="og:image" content="${host}/demos/share.png">`,
    '<meta name="twitter:card" content="summary_large_image">',
    `<link rel="canonical" href="${address}">`,
  ]
}

const barLinks = ({ work, source }) => [
  `<a href="${host}/">Ian Ho</a>`,
  `<a href="/demos/">${both('所有試玩', 'All demos')}</a>`,
  `<a href="${host}/work/${work}/">${both('作品介紹', 'About it')}</a>`,
  ...(source ? [`<a href="${source}">${both('原始碼', 'Source')}</a>`] : []),
]

function cut(text, from, to, kept = '') {
  const start = text.indexOf(from)
  return start < 0 ? text : text.slice(0, start) + kept + text.slice(text.indexOf(to, start) + to.length)
}

/** The page as its own repo built it. In the head, everything from the styles on is ours. */
function undress(page, kind) {
  const bare = cut(page, kind.line.slice(1) + stylesOf(kind), '</head>', '</head>')
  return cut(bare, kind.line + barOf(kind), '</nav>')
}

/** The page with the bar and the tags of the demo, or undefined when it has no place for them. */
export function dress(page, demo) {
  const kind = kinds[demo.kind]
  const bare = undress(page, kind)
  const [, head, body] = /^([\s\S]*)(<\/head>\s*<body>)/.exec(bare) ?? []
  if (!body) return undefined
  const tags = [stylesOf(kind), ...headTags(demo, bare)].join(kind.line)
  const bar = barOf(kind) + barLinks(demo).map((link) => kind.innerLine + link).join('') + kind.line + '</nav>'
  return head + kind.line.slice(1) + tags + kind.line.slice(0, 1) + body + kind.line + bar + bare.slice(head.length + body.length)
}
