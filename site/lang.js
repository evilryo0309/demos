// Runs before first paint. The portfolio on the same host saves the visitor's language under the same name.
{
  const root = document.documentElement
  const inApp = 'app' in document.currentScript.dataset
  if (inApp && globalThis.self !== globalThis.top) root.dataset.framed = ''
  const titles = { zh: document.title, en: root.dataset.titleEn ?? document.title }
  const known = (tag) => /^(?:zh|en)\b/i.exec(tag)?.[0].toLowerCase()
  const named = (address) => known(new URL(address).searchParams.get('lang'))
  const browser = known(navigator.language) ?? 'en'
  const saved = () => {
    try {
      return known(localStorage.getItem('lang'))
    } catch {}
  }
  const save = (lang) => {
    try {
      localStorage.setItem('lang', lang)
    } catch {}
  }
  // A game or an app takes its language from its address. A game is Chinese without one, and Ledgerly follows the browser.
  const inLanguage = (address, lang) => {
    const url = new URL(address)
    if (lang === 'en') url.searchParams.set('lang', 'en')
    else if (browser === 'en' || saved() === 'en') url.searchParams.set('lang', 'zh-TW')
    else url.searchParams.delete('lang')
    return url.href
  }
  const point = () => {
    for (const link of document.querySelectorAll('.bar a, .demo-bar a, .work, .ways a')) {
      if (new URL(link.href).host === location.host) link.href = inLanguage(link.href, root.dataset.lang)
    }
  }
  const show = (lang) => {
    root.dataset.lang = lang
    history.replaceState(history.state, '', inLanguage(location.href, lang))
    point()
    // An app says itself which language it is in.
    if (inApp) return
    root.lang = lang === 'en' ? 'en' : 'zh-Hant'
    document.title = titles[lang]
  }
  show(named(location.href) ?? saved() ?? browser)
  addEventListener('DOMContentLoaded', point)
  addEventListener('click', ({ target }) => {
    if (target.closest('[data-lang-switch]')) {
      const lang = root.dataset.lang === 'en' ? 'zh' : 'en'
      save(lang)
      show(lang)
    }
    // kinder-track switches with a link to its own page, and that link names no language for Chinese.
    const link = target.closest('a#language')
    if (link) save(named(link.href) ?? 'zh')
  })
}
