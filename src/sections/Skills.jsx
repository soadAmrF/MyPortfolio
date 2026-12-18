import SectionHead from '../components/SectionHead.jsx'

export default function Skills({ t }) {
  const s = t.skills
  return (
    <section id="skills" data-section className="section" aria-labelledby="skills-title">
      <div className="mb-[clamp(20px,2.6vw,34px)]">
        <SectionHead num={s.num} label={s.label} />
        <h2
          id="skills-title"
          className="mt-3.5 font-serif text-[clamp(2rem,3.6vw,3.4rem)] font-normal leading-[1.02] tracking-[-0.015em] rtl:font-ar rtl:font-bold rtl:leading-[1.25] rtl:tracking-normal"
          data-mask
        >
          <span className="mask">
            <span>{s.title}</span>
          </span>
        </h2>
        <p className="mt-2 text-sm text-muted" data-fade>
          {s.sub}
        </p>
      </div>

      <div className="grid gap-[clamp(20px,3vw,48px)] md:grid-cols-3">
        {s.groups.map((g) => (
          <div key={g.title} data-fade>
            <div className="flex items-baseline justify-between border-b border-ink pb-2.5">
              <h3 className="font-serif text-xl font-normal rtl:font-ar rtl:text-[17px] rtl:font-semibold">{g.title}</h3>
              <span className="text-[10px] tabular-nums tracking-[0.14em] text-muted">
                {String(g.items.length).padStart(2, '0')}
              </span>
            </div>
            {g.items.map((item, idx) => (
              <div
                key={item}
                className="group flex items-center justify-between gap-3 border-b border-rulesoft py-2 text-[13.5px] text-ink72 transition-all duration-300 hover:ps-1.5 hover:text-accent"
              >
                <span>{item}</span>
                <i className="text-[9.5px] not-italic tabular-nums tracking-[0.08em] text-muted">
                  {String(idx + 1).padStart(2, '0')}
                </i>
              </div>
            ))}
          </div>
        ))}
      </div>
    </section>
  )
}
