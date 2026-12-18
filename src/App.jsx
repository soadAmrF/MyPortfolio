import { useCallback, useEffect, useRef, useState } from 'react'
import { useLang } from './i18n/LanguageProvider.jsx'
import { Masthead, Rail, BottomBar, MobileBar, Sheet, BackToTop } from './components/Chrome.jsx'
import Cursor from './components/Cursor.jsx'
import ProjectModal from './components/ProjectModal.jsx'
import Hero from './sections/Hero.jsx'
import About from './sections/About.jsx'
import Work from './sections/Work.jsx'
import Skills from './sections/Skills.jsx'
import Contact from './sections/Contact.jsx'
import { gsap, ScrollTrigger, prefersReduced, scrollToId, attachMagnetic } from './lib/anim.js'

export default function App() {
  const { t, lang, toggle } = useLang()
  const [theme, setTheme] = useState(() => {
    try {
      const saved = window.localStorage.getItem('soad-theme')
      if (saved === 'light' || saved === 'dark') return saved
    } catch (e) {
      /* storage blocked */
    }
    return 'dark'
  })
  const [showTop, setShowTop] = useState(false)
  const [active, setActive] = useState('home')
  const [menu, setMenu] = useState(false)
  const [modal, setModal] = useState(null)
  const rootRef = useRef(null)
  const railFill = useRef(null)
  const topFill = useRef(null)
  const activeRef = useRef('home')

  /* ---------- theme ---------- */
  useEffect(() => {
    document.documentElement.dataset.theme = theme
    try {
      window.localStorage.setItem('soad-theme', theme)
    } catch (e) {
      /* storage blocked */
    }
  }, [theme])

  const toggleTheme = useCallback(() => setTheme((v) => (v === 'dark' ? 'light' : 'dark')), [])

  /* ---------- always start at the top ---------- */
  useEffect(() => {
    if ('scrollRestoration' in window.history) window.history.scrollRestoration = 'manual'
    window.scrollTo(0, 0)
  }, [])

  const toTop = useCallback(() => {
    window.scrollTo({ top: 0, behavior: prefersReduced() ? 'auto' : 'smooth' })
  }, [])

  const onNav = useCallback((id) => {
    setMenu(false)
    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => scrollToId(id))
    })
  }, [])

  const openModal = useCallback((payload, rect) => {
    setModal({ ...payload, rect: rect ? { ...rect.toJSON(), width: rect.width, height: rect.height } : null })
  }, [])

  const closeModal = useCallback(() => setModal(null), [])

  /* ---------- scroll progress + active section ---------- */
  useEffect(() => {
    const els = gsap.utils.toArray('[data-section]')
    const st = ScrollTrigger.create({
      start: 0,
      end: 'max',
      onUpdate: (self) => {
        if (railFill.current) railFill.current.style.transform = `scaleY(${self.progress})`
        if (topFill.current) topFill.current.style.transform = `scaleX(${self.progress})`
      },
    })

    let raf = 0
    const measure = () => {
      raf = 0
      const probe = window.scrollY + window.innerHeight * 0.42
      let current = els[0]
      els.forEach((el) => {
        if (el.offsetTop <= probe) current = el
      })
      if (current && current.id && current.id !== activeRef.current) {
        activeRef.current = current.id
        setActive(current.id)
      }
    }
    const onScroll = () => {
      if (!raf) raf = window.requestAnimationFrame(measure)
      setShowTop(window.scrollY > window.innerHeight * 0.9)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    measure()

    return () => {
      st.kill()
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (raf) window.cancelAnimationFrame(raf)
    }
  }, [lang])

  /* ---------- reveals ---------- */
  useEffect(() => {
    if (prefersReduced()) return
    const ctx = gsap.context(() => {
      gsap.utils.toArray('[data-mask]').forEach((el) => {
        const lines = el.querySelectorAll('.mask > span')
        if (!lines.length) return
        gsap.from(lines, {
          yPercent: 112,
          duration: 1.05,
          ease: 'power3.out',
          stagger: 0.09,
          scrollTrigger: { trigger: el, start: 'top 88%' },
        })
      })

      gsap.utils.toArray('[data-fade]').forEach((el) => {
        gsap.from(el, {
          y: 16,
          opacity: 0,
          duration: 0.8,
          ease: 'power2.out',
          scrollTrigger: { trigger: el, start: 'top 94%' },
        })
      })

      gsap.utils.toArray('[data-rule]').forEach((rule) => {
        gsap.from(rule, {
          scaleX: 0,
          transformOrigin: 'left center',
          duration: 1.1,
          ease: 'power2.out',
          scrollTrigger: { trigger: rule, start: 'top 94%' },
        })
      })

      gsap.utils.toArray('[data-count]').forEach((el) => {
        const end = Number(el.dataset.count) || 0
        const suffix = el.dataset.suffix || ''
        const state = { v: 0 }
        el.textContent = `0${suffix}`
        gsap.to(state, {
          v: end,
          duration: 1.5,
          ease: 'power2.out',
          snap: { v: 1 },
          onUpdate: () => {
            el.textContent = `${state.v}${suffix}`
          },
          scrollTrigger: { trigger: el, start: 'top 96%' },
        })
      })

      gsap.utils.toArray('[data-parallax]').forEach((img) => {
        const frame = img.closest('.plate__frame') || img
        gsap.fromTo(
          img,
          { yPercent: -5 },
          {
            yPercent: 5,
            ease: 'none',
            scrollTrigger: { trigger: frame, start: 'top bottom', end: 'bottom top', scrub: 0.6 },
          },
        )
      })
    }, rootRef)

    const id = window.setTimeout(() => ScrollTrigger.refresh(), 400)
    return () => {
      window.clearTimeout(id)
      ctx.revert()
    }
  }, [lang])

  /* ---------- magnetic buttons ---------- */
  useEffect(() => {
    const els = Array.from(document.querySelectorAll('[data-magnetic]'))
    return attachMagnetic(els)
  }, [lang, modal])

  /* ---------- scroll lock ---------- */
  useEffect(() => {
    const open = Boolean(modal) || menu
    document.documentElement.style.overflow = open ? 'hidden' : ''
    return () => {
      document.documentElement.style.overflow = ''
    }
  }, [modal, menu])

  return (
    <div className="app" ref={rootRef}>
      <div className="grain" aria-hidden="true" />
      <div className="frame" aria-hidden="true" />
      <div className="edge top-0" aria-hidden="true" />
      <div className="edge bottom-0" aria-hidden="true" />

      <Cursor />
      <Masthead t={t} onToggleLang={toggle} theme={theme} onToggleTheme={toggleTheme} />
      <Rail nav={t.nav} active={active} onNav={onNav} fillRef={railFill} />
      <BottomBar nav={t.nav} active={active} t={t} />
      <MobileBar t={t} onMenu={() => setMenu(true)} progressRef={topFill} />
      <Sheet
        open={menu}
        onClose={() => setMenu(false)}
        nav={t.nav}
        active={active}
        t={t}
        onNav={onNav}
        onToggleLang={toggle}
        theme={theme}
        onToggleTheme={toggleTheme}
      />
      <BackToTop t={t} show={showTop} onClick={toTop} />

      <main className="main">
        <Hero t={t} onNav={onNav} />
        <About t={t} />
        <Work t={t} onOpen={openModal} />
        <Skills t={t} />
        <Contact t={t} />
      </main>

      {modal && <ProjectModal payload={modal} onClose={closeModal} t={t} />}
    </div>
  )
}
