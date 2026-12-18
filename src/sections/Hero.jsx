import { useEffect, useRef, useState } from 'react'
import { Arrow } from '../components/Icons.jsx'
import { gsap, prefersReduced } from '../lib/anim.js'

export default function Hero({ t, onNav }) {
  const roles = t.hero.roles
  const [i, setI] = useState(0)
  const swapRef = useRef(null)

  useEffect(() => {
    setI(0)
  }, [t])

  useEffect(() => {
    if (prefersReduced()) return
    const id = window.setInterval(() => setI((v) => (v + 1) % roles.length), 3400)
    return () => window.clearInterval(id)
  }, [roles.length])

  useEffect(() => {
    if (prefersReduced() || !swapRef.current) return
    const anim = gsap.fromTo(
      swapRef.current,
      { yPercent: 55, opacity: 0 },
      { yPercent: 0, opacity: 1, duration: 0.6, ease: 'power3.out' },
    )
    return () => anim.kill()
  }, [i])

  return (
    <section id="home" data-section className="section" aria-labelledby="hero-title">
      <div className="grid items-start gap-[clamp(28px,4vw,72px)] lg:grid-cols-[minmax(0,1.32fr)_minmax(0,0.68fr)]">
        <div>
          <p className="mb-[clamp(18px,2.4vw,30px)] inline-flex items-center gap-3.5 text-[10.5px] font-medium uppercase tracking-[0.2em] text-muted rtl:font-ar rtl:text-[11.5px] rtl:tracking-[0.06em]">
            <span className="h-px w-10 bg-rule" aria-hidden="true" />
            {t.hero.eyebrow}
          </p>

          <h1
            id="hero-title"
            className="font-serif text-[clamp(3.4rem,8.6vw,8.6rem)] font-normal leading-[0.9] tracking-[-0.025em] rtl:font-ar rtl:text-[clamp(2.9rem,7.4vw,7rem)] rtl:font-bold rtl:leading-[1.06] rtl:tracking-normal"
          >
            <span className="mask" data-mask>
              <span>{t.hero.titleLines[0]}</span>
            </span>
            <span className="mask" data-mask>
              <span className="italic text-accent rtl:not-italic">{t.hero.titleLines[1]}</span>
            </span>
          </h1>

          <p className="mt-[clamp(16px,1.8vw,24px)] flex items-baseline gap-2.5 text-[clamp(15px,1.3vw,19px)] text-ink72">
            <span>{t.hero.im}</span>
            <span className="inline-block overflow-hidden" ref={swapRef}>
              <b className="font-serif text-[clamp(18px,1.7vw,25px)] font-normal italic text-ink rtl:font-ar rtl:font-semibold rtl:not-italic">
                {roles[i]}
              </b>
            </span>
          </p>

          <p className="mt-[clamp(18px,2vw,26px)] max-w-text text-[clamp(15px,1.12vw,17px)] leading-[1.66] text-ink72" data-fade>
            {t.hero.lead}
          </p>

          <div className="mt-[clamp(22px,2.4vw,32px)] flex flex-wrap items-center gap-[clamp(18px,2.4vw,34px)]" data-fade>
            <button
              className="link-underline inline-flex items-center gap-2.5 py-[9px] text-[11px] uppercase tracking-[0.18em] text-ink rtl:font-ar rtl:text-xs rtl:tracking-[0.04em]"
              data-magnetic="9"
              onClick={() => onNav('work')}
            >
              {t.hero.cta1}
              <Arrow />
            </button>
            <button
              className="link-underline inline-flex items-center gap-2.5 py-[9px] text-[11px] uppercase tracking-[0.18em] text-ink72 rtl:font-ar rtl:text-xs rtl:tracking-[0.04em]"
              data-magnetic="7"
              onClick={() => onNav('contact')}
            >
              {t.hero.cta2}
            </button>
            <a
              className="inline-flex items-center gap-2 border-b border-rule py-3 text-[11px] uppercase tracking-[0.14em] text-ink72 transition-colors duration-300 hover:border-accent hover:text-accent rtl:font-ar rtl:text-xs rtl:tracking-[0.02em]"
              href="./cv/Soad_Amr_Fathy.pdf"
              download
              data-magnetic="6"
            >
              {t.chrome.cv}
            </a>
          </div>

          <div className="mt-[clamp(26px,3vw,42px)] grid grid-cols-3 gap-[clamp(14px,2vw,28px)]" data-fade>
            {t.hero.stats.map((s) => (
              <div className="border-t border-rule pt-3" key={s.label}>
                <div className="font-serif text-[clamp(26px,2.6vw,34px)] leading-none tabular-nums rtl:font-ar rtl:font-semibold">
                  <span className="inline-block" dir="ltr" data-count={s.value} data-suffix={s.suffix || ''}>
                    {s.value}
                    {s.suffix || ''}
                  </span>
                </div>
                <div className="mt-1.5 text-[10px] uppercase tracking-[0.16em] text-muted rtl:font-ar rtl:text-[11px] rtl:tracking-[0.03em]">
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div data-fade>
          <figure className="relative mt-1.5">
            <div className="relative aspect-[3/4] overflow-hidden border border-rule bg-paper2 sm:aspect-[4/5] lg:max-h-[calc(100svh-15rem)]">
              <span className="absolute start-3 top-3 z-10 bg-paper px-2 py-1 text-[9px] uppercase tracking-[0.18em] text-ink72 rtl:font-ar rtl:text-[10px] rtl:tracking-[0.04em]">
                {t.hero.plate.tag}
              </span>
              <img
                src={t.hero.plate.src}
                alt={t.hero.plate.alt}
                width="1440"
                height="900"
                data-parallax
                decoding="async"
                className="h-[112%] w-full object-cover object-top will-change-transform"
              />
            </div>
            <figcaption className="mt-2.5 text-[11.5px] text-muted">{t.hero.plate.caption}</figcaption>
          </figure>

          <dl className="mt-[18px] border-t border-rule">
            {t.hero.meta.map((m) => (
              <div key={m.k} className="flex justify-between gap-3 border-b border-rulesoft py-[7px] text-[11.5px]">
                <dt className="text-muted">{m.k}</dt>
                <dd className="text-end text-ink72">{m.v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
