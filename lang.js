function language(en) {
  document.documentElement.lang = en ? 'en' : 'zh-Hans'
  document.title = document.querySelector('main[lang="' + document.documentElement.lang + '"] h1').textContent + ' · Scrimark'
  document.querySelectorAll('a[href^="./"]').forEach(a => {
    a.href = a.getAttribute('href').split('?')[0] + (en ? '?lang=en' : '?lang=zh')
  })
  const button = document.querySelector('button')
  button.textContent = en ? '简体中文' : 'English'
  button.onclick = () => language(!en)
}
const lang = new URLSearchParams(location.search).get('lang')
language(lang ? lang === 'en' : !navigator.language.startsWith('zh'))
