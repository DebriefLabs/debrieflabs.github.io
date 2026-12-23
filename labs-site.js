// The public explanation has no wallet provider, RPC or account connection.
const el = (id) => document.getElementById(id)
// Keep language local to this URL so English and Korean tabs can stay open together.
function requestedLanguage() {
  const query = new URL(location.href).searchParams
  return (query.get('lang') ?? query.get('profile')) === 'ko' ? 'ko' : 'en'
}
let language = requestedLanguage()
const tr = (en, ko) => (language === 'ko' ? ko : en)
const languageUpdates = []
function localize(update) {
  languageUpdates.push(update)
  update()
}

// Translate direct text only. Links, illustrations, form fields and their listeners stay in place.
// A vertical bar separates text on either side of a child element such as a line break.
const copyNodes = [...document.querySelectorAll('[data-ko]')].flatMap((element) => {
  const korean = element.dataset.ko.split('|')
  return [...element.childNodes]
    .filter((node) => node.nodeType === Node.TEXT_NODE && node.data.trim())
    .map((node, index) => ({ node, en: node.data, ko: korean[index] }))
})
const translatedAttributes = [
  ['aria-label', 'koLabel'],
  ['title', 'koTitle'],
  ['content', 'koContent'],
].flatMap(([attr, key]) =>
  [...document.querySelectorAll('[' + attr + ']')]
    .filter((node) => node.dataset[key])
    .map((node) => ({ node, attr, en: node.getAttribute(attr), ko: node.dataset[key] })),
)
const profile = el('company')
const languageButtons = document.querySelectorAll('.site-language button, .profile-language button')
localize(() => {
  document.documentElement.lang = language
  for (const { node, en, ko } of copyNodes) node.data = tr(en, ko)
  for (const { node, attr, en, ko } of translatedAttributes) node.setAttribute(attr, tr(en, ko))
  languageButtons.forEach((button) => button.setAttribute('aria-pressed', String(button.lang === language)))
  for (const link of document.querySelectorAll('a[data-site-link]')) {
    const url = new URL(link.href)
    if (language === 'ko') url.searchParams.set('lang', 'ko')
    else url.searchParams.delete('lang')
    link.href = url.href
  }
  if (!profile) return
  profile.lang = language
  el('profile-label').textContent = tr('Company profile', '회사 소개')
  profile.querySelectorAll('.profile-body [lang], .profile-print-only [lang]').forEach((node) => {
    node.hidden = node.lang !== language
  })
})
const menu = document.querySelector('.menu')
function menuOpen(open) {
  menu.setAttribute('aria-expanded', String(open))
  el('nav').classList.toggle('open', open)
}
menu.onclick = () => menuOpen(menu.getAttribute('aria-expanded') !== 'true')
el('nav').onclick = () => menuOpen(false)
document.querySelector('.profile-link').addEventListener('click', () => menuOpen(false))
window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    menuOpen(false)
    menu.focus()
  }
})

function changeLanguage(next) {
  if (language === next) return
  const focusLine = Math.min(innerHeight * 0.35, 220)
  const anchor = [...document.querySelectorAll('main > *,footer')].find(
    (node) => node.getBoundingClientRect().bottom > focusLine,
  )
  const top = anchor?.getBoundingClientRect().top
  language = next
  languageUpdates.forEach((update) => update())
  if (anchor) window.scrollBy({ top: anchor.getBoundingClientRect().top - top, behavior: 'instant' })
}
window.addEventListener('popstate', () => changeLanguage(requestedLanguage()))
languageButtons.forEach((button) => {
  button.addEventListener('click', () => {
    const url = new URL(location.href)
    url.searchParams.delete('profile')
    if (button.lang === 'ko') url.searchParams.set('lang', 'ko')
    else url.searchParams.delete('lang')
    if (profile?.contains(button)) url.hash = 'company'
    history.replaceState(history.state, '', url)
    changeLanguage(button.lang)
  })
})
