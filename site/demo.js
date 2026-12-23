// Runs before the demo starts. A demo reads its language from its address, so an address without one gets it here.
{
  const address = new URL(location.href)
  const asked = address.searchParams.get('lang')
  // kinder-track's own switch goes from ?lang=en to the bare address when the visitor picks Chinese.
  const leftEnglish = document.referrer === new URL('?lang=en', address).href
  const lang = asked ?? (leftEnglish ? 'zh' : visitorLanguage())
  document.documentElement.dataset.demoLang = lang === 'en' ? 'en' : 'zh'
  if (asked === null) {
    address.searchParams.set('lang', lang === 'en' ? 'en' : 'zh-TW')
    history.replaceState(history.state, '', address)
  }
}
