// Runs before first paint. The portfolio on the same host saves the visitor's language under the same name.
{
  const root = document.documentElement
  const titles = { zh: document.title, en: root.dataset.titleEn }
  // The address carries the language too, for a browser that refuses storage.
  const point = () => {
    for (const link of document.querySelectorAll('.work')) link.search = root.dataset.lang === 'en' ? '?lang=en' : ''
  }
  const show = (lang) => {
    root.dataset.lang = lang
    root.lang = lang === 'en' ? 'en' : 'zh-Hant'
    document.title = titles[lang]
    point()
  }
  show(visitorLanguage())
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
