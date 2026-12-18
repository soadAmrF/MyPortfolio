import { useEffect, useLayoutEffect, useRef } from 'react'
import { gsap, prefersReduced } from '../lib/anim.js'

const chip =
  'inline-flex items-center gap-[7px] border border-rule px-2.5 py-[5px] text-[10px] uppercase tracking-[0.14em] text-ink72 transition-colors duration-300 hover:border-accent hover:text-accent rtl:font-ar rtl:text-[11px] rtl:tracking-[0.02em]'

/* Opens from the thumbnail (FLIP), closes with Escape or a click outside. */
export default function ProjectModal({ payload, onClose, t }) {
  const panelRef = useRef(null)
  const scrimRef = useRef(null)
  const closeRef = useRef(null)
  const closing = useRef(false)
  const origin = payload.rect

  const requestClose = () => {
    if (closing.current) return
    closing.current = true
    const panel = panelRef.current
    const scrim = scrimRef.current  
    if (prefersReduced() || !panel || !origin) {
      onClose()
      return
    }
    const r1 = panel.getBoundingClientRect()
    gsap.to(scrim, { opacity: 0, duration: 0.3, ease: 'power1.out' })
    gsap.to(panel, {
      x: origin.left - r1.left,
      y: origin.top - r1.top,
      scaleX: origin.width / r1.width,
      scaleY: origin.height / r1.height,
      opacity: 0.2,
      transformOrigin: 'top left',
      duration: 0.42,
      ease: 'power3.inOut',
      onComplete: onClose,
    })
  }

  useLayoutEffect(() => {
    const panel = panelRef.current
    const scrim = scrimRef.current
    if (prefersReduced()) return
    const r1 = panel.getBoundingClientRect()
    const from =
      origin && origin.width > 0
        ? {
            x: origin.left - r1.left,
            y: origin.top - r1.top,
            scaleX: origin.width / r1.width,
            scaleY: origin.height / r1.height,
            transformOrigin: 'top left',
            opacity: 0.4,
          }
        : { y: 26, opacity: 0 }
    gsap.fromTo(panel, from, { x: 0, y: 0, scaleX: 1, scaleY: 1, opacity: 1, duration: 0.52, ease: 'power3.out' })
    gsap.fromTo(scrim, { opacity: 0 }, { opacity: 1, duration: 0.35, ease: 'power1.out' })
    gsap.fromTo(
      panel.querySelectorAll('[data-modal-in]'),
      { y: 12, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.5, stagger: 0.045, delay: 0.12, ease: 'power2.out' },
    )
    closeRef.current?.focus()
  }, [origin])

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') requestClose()
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  })

  const isProject = payload.kind === 'project'
  const item = payload.data

  return (
    <div
      className="fixed inset-0 z-[90] grid place-items-center p-[clamp(12px,3vw,40px)]"
      role="dialog"
      aria-modal="true"
      aria-label={isProject ? item.name : item.copy.name}
    >
      <div className="modal__scrim absolute inset-0 opacity-0" ref={scrimRef} onClick={requestClose} />

      <div
        className="relative max-h-[min(88svh,900px)] w-[min(980px,100%)] overflow-y-auto overscroll-contain border border-rule bg-paper p-[clamp(20px,3vw,46px)] will-change-transform"
        ref={panelRef}
      >
        <div className="mb-[clamp(14px,2vw,22px)] flex items-center justify-between gap-4">
          <span className="text-[10.5px] uppercase tracking-[0.2em] text-muted rtl:font-ar rtl:text-[11.5px] rtl:tracking-[0.06em]">
            {isProject ? item.tag : item.copy.issuer}
          </span>
          <button
            className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.18em] text-muted transition-colors duration-300 hover:text-accent rtl:font-ar rtl:text-[11px] rtl:tracking-[0.03em]"
            onClick={requestClose}
            ref={closeRef}
          >
            {t.work.close}
            <span className="modal__x" aria-hidden="true" />
          </button>
        </div>

        {isProject ? (
          <>
            <h3
              className="font-serif text-[clamp(1.9rem,3.4vw,3rem)] leading-[1.02] tracking-[-0.015em] rtl:font-ar rtl:font-bold"
              data-modal-in
            >
              {item.name}
            </h3>
            <p className="mt-2 text-[11.5px] text-muted" data-modal-in>
              {item.tag} · <span dir="ltr">{item.year}</span>
            </p>
            <p className="mt-[18px] max-w-[62ch] text-[15px] leading-[1.65] text-ink72" data-modal-in>
              {item.summary}
            </p>

            <div className="mt-3.5 flex gap-2" data-modal-in>
              {item.demo ? (
                <>
                  <a className={chip} href={item.demo} target="_blank" rel="noreferrer">
                    {t.work.live}
                    <span aria-hidden="true">↗</span>
                  </a>
                  {item.repo ? (
                    <a className={chip} href={item.repo} target="_blank" rel="noreferrer">
                      {t.work.code}
                      <span aria-hidden="true">↗</span>
                    </a>
                  ) : null}
                </>
              ) : (
                <span className="inline-flex items-center gap-[7px] border border-dashed border-rule px-2.5 py-[5px] text-[10px] uppercase tracking-[0.1em] text-muted rtl:font-ar rtl:text-[11px] rtl:tracking-[0.02em]">
                  {t.work.linkPending}
                </span>
              )}
            </div>

            <div className="mt-[clamp(18px,2.4vw,28px)] grid gap-[clamp(18px,3vw,40px)] lg:grid-cols-[minmax(0,1.4fr)_minmax(0,0.6fr)]">
              <div data-modal-in>
                <div className="border-b border-rule pb-2 text-[10px] uppercase tracking-[0.18em] text-muted rtl:font-ar rtl:text-[11px] rtl:tracking-[0.03em]">
                  {t.work.highlights}
                </div>
                <ul>
                  {item.bullets.map((b, idx) => (
                    <li
                      key={idx}
                      className="grid grid-cols-[26px_1fr] gap-2.5 border-b border-rulesoft py-[9px] text-[13.5px] leading-[1.55] text-ink72"
                    >
                      <i className="font-serif text-[11px] not-italic text-accent">
                        {String(idx + 1).padStart(2, '0')}
                      </i>
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-col gap-5" data-modal-in>
                <div>
                  <div className="border-b border-rule pb-2 text-[10px] uppercase tracking-[0.18em] text-muted rtl:font-ar rtl:text-[11px] rtl:tracking-[0.03em]">
                    {t.work.stackLabel}
                  </div>
                  <div className="flex flex-wrap gap-1.5 pt-2.5">
                    {item.stack.map((s) => (
                      <span
                        key={s}
                        className="border border-rule px-2 py-[3px] text-[10.5px] tracking-[0.04em] text-ink72"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
                <div>
                  <div className="border-b border-rule pb-2 text-[10px] uppercase tracking-[0.18em] text-muted rtl:font-ar rtl:text-[11px] rtl:tracking-[0.03em]">
                    {t.work.roleLabel}
                  </div>
                  <p className="mt-2 text-[13.5px] text-ink72">{item.role}</p>
                </div>
              </div>
            </div>

            {/* Screenshots: only shows when the project has shots in content.js. */}
            {item.shots && item.shots.length > 0 ? (
              <div className="mt-[clamp(20px,3vw,34px)] border-t border-rule pt-[clamp(14px,2vw,22px)]" data-modal-in>
                <div className="flex flex-col gap-[clamp(14px,2.2vw,24px)]">
                  {item.shots.map((shot, idx) => (
                    <figure key={idx} className="min-w-0 data-[phone=true]:mx-auto data-[phone=true]:w-[min(260px,100%)]">
                      <img
                        src={shot.src}
                        alt={shot.caption}
                        loading="lazy"
                        decoding="async"
                        onLoad={(e) => {
                          const img = e.currentTarget
                          if (img.naturalHeight > img.naturalWidth) img.closest('figure').dataset.phone = 'true'
                        }}
                        className="w-full border border-rule bg-paper2"
                      />
                      <figcaption className="mt-2 text-[10px] uppercase tracking-[0.14em] text-muted rtl:font-ar rtl:text-[11px] rtl:tracking-[0.02em]">
                        {shot.caption}
                      </figcaption>
                    </figure>
                  ))}
                </div>
              </div>
            ) : null}
          </>
        ) : (
          <>
            <h3 className="font-serif text-[clamp(1.9rem,3.4vw,3rem)] leading-[1.02] rtl:font-ar rtl:font-bold" data-modal-in>
              {item.copy.name}
            </h3>
            <p className="mt-2 text-[11.5px] text-muted" data-modal-in>
              {item.copy.issuer} · {item.copy.detail}
            </p>
            <div className="mt-[18px] border border-rule" data-modal-in>
              <img src={item.src} alt={`${item.copy.name}, ${item.copy.issuer}`} className="w-full" />
            </div>
          </>
        )}
      </div>
    </div>
  )
}
