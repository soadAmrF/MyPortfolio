export default function SectionHead({ num, label }) {
  return (
    <div className="flex items-center gap-3.5" data-fade>
      <span className="min-w-[22px] font-serif text-[15px] italic leading-none text-accent rtl:font-ar rtl:font-semibold rtl:not-italic">
        {num}
      </span>
      <span className="text-[10.5px] uppercase tracking-[0.2em] text-muted rtl:font-ar rtl:text-[11.5px] rtl:tracking-[0.06em]">
        {label}
      </span>
      <span className="h-px flex-1 bg-rule" data-rule />
    </div>
  )
}
