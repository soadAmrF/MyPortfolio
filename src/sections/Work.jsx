import SectionHead from '../components/SectionHead.jsx'

const chip =
  'inline-flex items-center gap-[7px] border border-rule px-2.5 py-[5px] text-[10px] uppercase tracking-[0.14em] text-ink72 transition-colors duration-300 hover:border-accent hover:text-accent rtl:font-ar rtl:text-[11px] rtl:tracking-[0.02em]'

export default function Work({ t, onOpen }) {
  const w = t.work

  const openModal = (item, e) => {
    const thumb = e.currentTarget.closest('.work-row').querySelector('[data-thumb]')
    onOpen({ kind: 'project', data: item }, thumb?.getBoundingClientRect())
  }

  return (
    <section id="work" data-section className="section" aria-labelledby="work-title">
      <div className="mb-[clamp(18px,2.4vw,30px)] grid items-end gap-6 lg:grid-cols-[minmax(0,1fr)_auto]">
        <div>
          <SectionHead num={w.num} label={w.label} />
          <h2
            id="work-title"
            className="mt-3.5 font-serif text-[clamp(2rem,3.6vw,3.4rem)] font-normal leading-[1.02] tracking-[-0.015em] rtl:font-ar rtl:font-bold rtl:leading-[1.25] rtl:tracking-normal"
            data-mask
          >
            <span className="mask">
              <span>{w.title}</span>
            </span>
          </h2>
          <p className="mt-2 text-sm text-muted" data-fade>
            {w.sub}
          </p>
        </div>
        <span className="hidden font-serif text-[13px] tracking-[0.08em] text-muted lg:block" data-fade>
          ({String(w.items.length).padStart(2, '0')})
        </span>
      </div>

      <div className="border-b border-rule">
        {w.items.map((item) => {
          const live = Boolean(item.demo)
          return (
            <div
              key={item.id}
              className="work-row border-t border-rule transition-colors duration-300 hover:bg-accent/[0.045]"
              data-fade
            >
              <button
                className="grid w-full items-center gap-[clamp(16px,2.2vw,30px)] py-[clamp(12px,1.5vw,20px)] text-start md:grid-cols-[40px_minmax(0,0.92fr)_minmax(0,1.08fr)_236px]"
                onClick={(e) => openModal(item, e)}
                aria-label={`${item.name} — ${w.hint}`}
              >
                <span className="hidden font-serif text-sm italic text-muted md:block rtl:font-ar rtl:not-italic">
                  {item.index}
                </span>

                <span className="block">
                  <span className="block font-serif text-[clamp(1.55rem,2.5vw,2.3rem)] leading-[1.05] tracking-[-0.01em] rtl:font-ar rtl:font-semibold rtl:tracking-normal">
                    {item.name}
                  </span>
                  <span className="mt-1.5 flex flex-wrap items-center gap-2.5 text-[11.5px] text-muted">
                    <span>{item.tag}</span>
                    <span className="h-[3px] w-[3px] rounded-full bg-rule" aria-hidden="true" />
                    <span dir="ltr">{item.year}</span>
                  </span>
                </span>

                <span className="hidden max-w-text text-[13px] leading-[1.55] text-muted md:line-clamp-3 md:block">
                  {item.summary}
                </span>

                <span
                  data-thumb
                  className="mt-3.5 block aspect-[16/10] overflow-hidden border border-rule bg-paper2 md:mt-0"
                >
                  {item.cover.type === 'image' ? (
                    <img
                      src={item.cover.src}
                      alt={item.cover.alt}
                      width="1440"
                      height="900"
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover object-top transition-transform duration-700 hover:scale-[1.045]"
                    />
                  ) : (
                    <span
                      className="plate-card grid h-full w-full place-items-center gap-0.5"
                      data-tone={item.cover.tone || 'teal'}
                    >
                      <b className="font-serif text-[clamp(18px,1.7vw,24px)] font-normal tracking-[0.01em] rtl:font-ar rtl:font-semibold">
                        {item.cover.word}
                      </b>
                      <span className="text-[8.5px] uppercase tracking-[0.2em] opacity-75 rtl:font-ar rtl:text-[9.5px] rtl:tracking-[0.04em]">
                        {item.cover.sub}
                      </span>
                    </span>
                  )}
                </span>
              </button>

              <div className="flex flex-wrap justify-end gap-2 pb-3.5">
                {live ? (
                  <>
                    <a className={chip} href={item.demo} target="_blank" rel="noreferrer">
                      {w.live}
                      <span aria-hidden="true">↗</span>
                    </a>
                    {item.repo ? (
                      <a className={chip} href={item.repo} target="_blank" rel="noreferrer">
                        {w.code}
                        <span aria-hidden="true">↗</span>
                      </a>
                    ) : null}
                  </>
                ) : (
                  <span className="inline-flex items-center gap-[7px] border border-dashed border-rule px-2.5 py-[5px] text-[10px] uppercase tracking-[0.1em] text-muted rtl:font-ar rtl:text-[11px] rtl:tracking-[0.02em]">
                    {w.linkPending}
                  </span>
                )}
                <button
                  className="inline-flex items-center gap-[7px] border border-rule px-2.5 py-[5px] text-[10px] uppercase tracking-[0.14em] text-muted transition-colors duration-300 hover:border-accent hover:text-accent rtl:font-ar rtl:text-[11px] rtl:tracking-[0.02em]"
                  onClick={(e) => openModal(item, e)}
                >
                  {w.hint}
                </button>
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}
