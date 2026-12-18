import SectionHead from '../components/SectionHead.jsx'

export default function About({ t }) {
  const a = t.about
  return (
    <section id="about" data-section className="section" aria-labelledby="about-title">
      <div className="grid items-start gap-[clamp(26px,5vw,84px)] lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
        <div>
          <SectionHead num={a.num} label={a.label} />
          <h2
            id="about-title"
            className="mt-[26px] border-s border-accent ps-5 font-serif text-[clamp(1.7rem,2.9vw,2.7rem)] leading-[1.12] tracking-[-0.01em] rtl:font-ar rtl:text-[clamp(1.5rem,2.5vw,2.3rem)] rtl:font-semibold rtl:leading-[1.5]"
            data-mask
          >
            <span className="mask">
              <span>{a.quote}</span>
            </span>
          </h2>
        </div>

        <div>
          <div className="text-[15.5px] leading-[1.72] text-ink72 [&>p+p]:mt-4" data-fade>
            {a.paragraphs.map((p, idx) => (
              <p key={idx}>{p}</p>
            ))}
          </div>

          <div className="mt-[clamp(24px,3vw,36px)] border-t border-rule" data-fade>
            <div className="py-2.5 text-[10.5px] uppercase tracking-[0.2em] text-muted rtl:font-ar rtl:text-[11.5px] rtl:tracking-[0.06em]">
              {a.factsLabel}
            </div>
            {a.facts.map((f) => (
              <div
                key={f.k}
                className="grid grid-cols-[minmax(96px,132px)_1fr] items-baseline gap-4 border-t border-rulesoft py-[9px]"
              >
                <span className="text-[10px] uppercase tracking-[0.16em] text-muted rtl:font-ar rtl:text-[11px] rtl:tracking-[0.03em]">
                  {f.k}
                </span>
                <span className="text-[14.5px] text-ink">{f.v}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
