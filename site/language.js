// Shared by the front page, the 404 page and every demo page. Runs before first paint.

/** A choice saved here or in the portfolio wins. Without one, the first language of the browser decides. */
function pickLanguage({ saved, preferred }) {
  if (saved === 'en' || saved === 'zh') return saved
  return /^zh\b/i.test(preferred ?? '') ? 'zh' : 'en'
}

function visitorLanguage() {
  let saved
  try {
    saved = localStorage.getItem('lang')
  } catch {}
  return pickLanguage({ saved, preferred: navigator.languages?.[0] ?? navigator.language })
}
