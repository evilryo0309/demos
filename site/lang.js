// Runs before first paint. The portfolio on the same host saves the visitor's language under the same name.
{
  const root = document.documentElement
  const titles = { zh: document.title, en: root.dataset.titleEn }
  // A game page takes its language from its address, and is Chinese without one.
  const point = () => {
    for (const link of document.querySelectorAll('.work')) link.search = root.dataset.lang === 'en' ? '?lang=en' : ''
  }
  const show = (lang) => {
    root.dataset.lang = lang
    root.lang = lang === 'en' ? 'en' : 'zh-Hant'
    document.title = titles[lang]
    point()
  }
  try {
    if (localStorage.getItem('lang') === 'en') show('en')
  } catch {}
  addEventListener('DOMContentLoaded', point)
  addEventListener('click', (event) => {
    if (!event.target.closest('[data-lang-switch]')) return
    const lang = root.dataset.lang === 'en' ? 'zh' : 'en'
    show(lang)
    try {
      localStorage.setItem('lang', lang)
    } catch {}
  })
}
