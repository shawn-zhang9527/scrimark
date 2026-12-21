// 上架后把 LIVE 改成 true，页面上的「即将上架」就会变成可点击的下载按钮。
const LIVE = false
const STORE = {
  'zh-Hans': 'https://apps.apple.com/cn/app/id6850356654',
  en: 'https://apps.apple.com/us/app/id6850356654'
}
const SITE = 'https://shawn-zhang9527.github.io/scrimark'
const TEXT = {
  'zh-Hans': {
    title: '幕迹 · 直接在屏幕上画',
    description: '幕迹是 Mac 菜单栏里的屏幕标注工具。按 Control + A 开始，再按一次暂停。',
    soon: '即将上架 Mac App Store',
    live: '在 Mac App Store 下载'
  },
  en: {
    title: 'Scrimark · Draw on your screen',
    description: 'Scrimark is a screen annotation tool for the Mac menu bar. Press Control + A to start, and again to pause.',
    soon: 'Coming soon to the Mac App Store',
    live: 'Download on the Mac App Store'
  }
}
const root = document.documentElement
const query = new URLSearchParams(location.search)
const asked = query.get('lang')
root.lang = (asked ? asked === 'en' : !navigator.language.startsWith('zh')) ? 'en' : 'zh-Hans'
// 只有允许动画时才先藏起笔迹，等滚动到了再写。系统开着「减弱动态效果」时直接显示写完的样子，
// 自己预览时可以在网址后面加 ?motion=on 看动画。
if ((query.get('motion') === 'on' || !matchMedia('(prefers-reduced-motion: reduce)').matches) && 'IntersectionObserver' in window) root.classList.add('motion')

function apply() {
  const lang = root.lang, text = TEXT[lang], q = '?lang=' + (lang === 'en' ? 'en' : 'zh')
  document.title = text.title
  document.querySelector('meta[name=description]').content = text.description
  document.querySelectorAll('[data-store]').forEach(a => {
    a.textContent = LIVE ? text.live : text.soon
    a.classList.toggle('live', LIVE)
    if (LIVE) a.href = STORE[lang]
  })
  document.querySelectorAll('[data-support]').forEach(a => { a.href = SITE + '/' + q })
  document.querySelectorAll('[data-privacy]').forEach(a => { a.href = SITE + '/privacy' + q })
}

addEventListener('DOMContentLoaded', () => {
  apply()
  document.querySelector('[data-language]').onclick = () => {
    root.lang = root.lang === 'en' ? 'zh-Hans' : 'en'
    const url = new URL(location.href)
    url.searchParams.set('lang', root.lang === 'en' ? 'en' : 'zh')
    try { history.replaceState(null, '', url) } catch {}
    apply()
  }
  if (!root.classList.contains('motion')) return
  const seen = new IntersectionObserver(list => list.forEach(e => {
    if (e.isIntersecting) e.target.classList.add('in')
    e.target.classList.toggle('near', e.isIntersecting)
  }), { threshold: 0.35 })
  document.querySelectorAll('[data-scene]').forEach(s => seen.observe(s))
})
