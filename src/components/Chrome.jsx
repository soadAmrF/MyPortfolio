import { useEffect, useRef } from 'react'
import { Arrow } from './Icons.jsx'

/* Small text styles reused across the chrome. */
const label = 'text-[10px] uppercase tracking-[0.2em] text-muted rtl:font-ar rtl:text-[11px] rtl:tracking-[0.05em]'
const switchLink =
  'inline-flex items-center gap-2 border-b border-ink pb-0.5 text-[11px] uppercase tracking-[0.14em] transition-colors duration-300 hover:border-accent hover:text-accent rtl:font-ar rtl:text-xs rtl:tracking-[0.02em]'

export function Masthead({ t, onToggleLang, theme, onToggleTheme }) {
  return (
    <header className="fixed inset-x-frame top-frame z-[47] hidden h-topbar items-center justify-between border-b border-rulesoft bg-paper px-7 lg:flex">
      <div className="flex items-baseline gap-3">
        <span className="font-serif text-[19px] tracking-[0.01em] rtl:font-ar rtl:text-[17px] rtl:font-semibold">
          {t.chrome.masthead}
        </span>
        <span className={label}>{t.chrome.mastheadSub}</span>
      </div>

      <div className="flex items-center gap-[18px]">
        <a
          href="./cv/Soad_Amr_Fathy.pdf"
          download
          className="border-b border-rule pb-0.5 text-[10px] uppercase tracking-[0.16em] text-ink72 transition-colors duration-300 hover:border-accent hover:text-accent rtl:font-ar rtl:text-[11px] rtl:tracking-[0.02em]"
        >
          {t.chrome.cv}
        </a>
        <button
          onClick={onToggleTheme}
          className="inline-flex items-center gap-[7px] text-[10px] uppercase tracking-[0.16em] text-muted transition-colors duration-300 hover:text-ink rtl:font-ar rtl:text-[11px] rtl:tracking-[0.02em]"
          aria-label={theme === 'dark' ? t.chrome.themeToLight : t.chrome.themeToDark}
        >
          <span
            aria-hidden="true"
            className={`h-[9px] w-[9px] rounded-full border border-ink50 transition-colors duration-300 ${
              theme === 'dark' ? 'bg-ink' : 'bg-transparent'
            }`}
          />
          {theme === 'dark' ? t.chrome.themeToLight : t.chrome.themeToDark}
        </button>
        <button className={switchLink} onClick={onToggleLang}>
          {t.chrome.langSwitch}
        </button>
      </div>
    </header>
  )
}

/* Side dots: one per section. Active dot is clay and bigger,
   the section name shows on hover. Hidden below lg. */
export function Rail({ nav, active, onNav, fillRef }) {
  return (
    <nav
      aria-label="Sections"
      className="fixed bottom-[calc(var(--frame)+var(--bottom))] start-frame top-[calc(var(--frame)+var(--top))] z-[44] hidden w-rail flex-col justify-center gap-[13px] ps-[11px] lg:flex"
    >
      <span className="absolute inset-y-0 start-[14px] w-px bg-rulesoft" aria-hidden="true">
        <i ref={fillRef} className="block h-full w-full origin-top scale-y-0 bg-accent" />
      </span>

      {nav.map((item) => {
        const isActive = active === item.id
        return (
          <button
            key={item.id}
            onClick={() => onNav(item.id)}
            aria-current={isActive ? 'true' : undefined}
            aria-label={item.label}
            className="group relative flex items-center py-1"
          >
            <span
              aria-hidden="true"
              className={`block h-[7px] w-[7px] rounded-full transition-all duration-300 ease-ease ${
                isActive
                  ? 'scale-[1.7] bg-accent shadow-[0_0_0_4px_rgba(196,85,42,0.14)]'
                  : 'bg-ink50 group-hover:scale-125 group-hover:bg-ink'
              }`}
            />
            <span
              className={`pointer-events-none absolute start-5 top-1/2 -translate-x-1 -translate-y-1/2 whitespace-nowrap text-[9.5px] uppercase tracking-[0.16em] opacity-0 transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:opacity-100 rtl:font-ar rtl:text-[11px] rtl:tracking-[0.02em] ${
                isActive ? 'text-accent' : 'text-muted group-hover:text-ink'
              }`}
            >
              {item.label}
            </span>
          </button>
        )
      })}
    </nav>
  )
}

export function BottomBar({ nav, active, t }) {
  const index = Math.max(0, nav.findIndex((n) => n.id === active))
  return (
    <footer className="fixed inset-x-frame bottom-frame z-[47] hidden h-bottombar items-center justify-between border-t border-rulesoft bg-paper px-7 text-[10px] uppercase tracking-[0.18em] text-muted rtl:font-ar rtl:text-[11px] rtl:tracking-[0.04em] lg:flex">
      <div className="flex items-center gap-2.5">
        <span className="inline-block h-[5px] w-[5px] rounded-full bg-teal" aria-hidden="true" />
        <span>{t.chrome.availability}</span>
      </div>
      <div className="flex items-center gap-3.5">
        <span className="tabular-nums text-ink" dir="ltr">
          {nav[index]?.num} <span className="text-muted">/ {nav[nav.length - 1].num}</span>
        </span>
        <Arrow />
      </div>
    </footer>
  )
}

export function MobileBar({ t, onMenu, progressRef }) {
  return (
    <>
      <div className="fixed inset-x-0 top-0 z-[47] h-0.5 lg:hidden" aria-hidden="true">
        <i ref={progressRef} className="block h-full w-full origin-left scale-x-0 bg-accent rtl:origin-right" />
      </div>
      <header className="fixed inset-x-0 top-0 z-[46] flex h-[58px] items-center justify-between border-b border-rulesoft bg-paper px-5 lg:hidden">
        <span className="font-serif text-[17px] rtl:font-ar rtl:font-semibold">{t.chrome.masthead}</span>
        <button
          onClick={onMenu}
          aria-label={t.chrome.menu}
          className="flex h-6 w-6 flex-col justify-center gap-[6px]"
        >
          <span className="block h-px w-full bg-ink" />
          <span className="block h-px w-full bg-ink" />
        </button>
      </header>
    </>
  )
}

export function BackToTop({ t, show, onClick }) {
  return (
    <button
      onClick={onClick}
      aria-label={t.chrome.top}
      className={`fixed bottom-[calc(var(--bottom)+16px)] end-5 z-[60] grid h-[42px] w-[42px] place-items-center rounded-full border border-rule bg-paper text-sm text-ink transition-all duration-300 ease-ease hover:border-accent hover:text-accent ${
        show ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-2 opacity-0'
      }`}
    >
      <span aria-hidden="true">↑</span>
    </button>
  )
}

/* Full screen menu on phones. */
export function Sheet({ open, onClose, nav, t, onNav, onToggleLang, theme, onToggleTheme }) {
  const firstRef = useRef(null)

  useEffect(() => {
    if (!open) return
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKey)
    firstRef.current?.focus()
    return () => document.removeEventListener('keydown', onKey)
  }, [open, onClose])

  if (!open) return null

  return (
    <div
      className="fixed inset-0 z-[95] flex flex-col bg-paper px-5 pb-[calc(22px+env(safe-area-inset-bottom))] pt-[22px] lg:hidden"
      role="dialog"
      aria-modal="true"
      aria-label={t.chrome.menu}
    >
      <div className="flex items-center justify-between">
        <span className={label}>{t.chrome.edition}</span>
        <button
          onClick={onClose}
          ref={firstRef}
          className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.18em] text-muted rtl:font-ar rtl:text-[11px] rtl:tracking-[0.03em]"
        >
          {t.chrome.close}
          <span className="modal__x" aria-hidden="true" />
        </button>
      </div>

      <nav className="mt-[26px] flex flex-col border-t border-rule" aria-label="Sections">
        {nav.map((item) => (
          <button
            key={item.id}
            className="flex items-baseline gap-3.5 border-b border-rulesoft py-4 text-start"
            onClick={() => onNav(item.id)}
          >
            <span className="min-w-[22px] font-serif text-xs italic text-accent rtl:font-ar rtl:not-italic">
              {item.num}
            </span>
            <span className="font-serif text-3xl leading-none rtl:font-ar rtl:text-[25px] rtl:font-semibold">
              {item.label}
            </span>
          </button>
        ))}
      </nav>

      <div className="mt-auto flex items-center justify-between border-t border-rule pt-6">
        <span className="text-xs text-muted">{t.chrome.availability}</span>
        <span className="inline-flex items-center gap-4">
          <button className="text-xs" onClick={onToggleTheme}>
            {theme === 'dark' ? t.chrome.themeToLight : t.chrome.themeToDark}
          </button>
          <button className="text-xs" onClick={onToggleLang}>
            {t.chrome.langSwitch}
          </button>
        </span>
      </div>
    </div>
  )
}
