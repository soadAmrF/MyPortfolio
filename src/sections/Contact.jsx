import { useEffect, useState } from "react";
import { Arrow } from "../components/Icons.jsx";
import { profile } from "../i18n/content.js";
import SectionHead from "../components/SectionHead.jsx";

/* Live clock in Cairo, so the page feels current. */
function CairoClock({ label }) {
  const [time, setTime] = useState("");
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-GB", {
      timeZone: profile.timezone,
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    });
    const tick = () => setTime(fmt.format(new Date()));
    tick();
    const id = window.setInterval(tick, 20000);
    return () => window.clearInterval(id);
  }, []);
  return (
    <div className="flex items-center justify-between gap-4 border-b border-rulesoft py-[13px]">
      <span className="text-[10px] uppercase tracking-[0.16em] text-muted rtl:font-ar rtl:text-[11px] rtl:tracking-[0.03em]">
        {label}
      </span>
      <span className="text-[14.5px] tabular-nums" dir="ltr">
        {time}
      </span>
    </div>
  );
}

const rowClass =
  "flex items-center justify-between gap-4 border-b border-rulesoft py-[13px]";
const rowKey =
  "text-[10px] uppercase tracking-[0.16em] text-muted rtl:font-ar rtl:text-[11px] rtl:tracking-[0.03em]";
const rowValue =
  "inline-flex items-center gap-2.5 text-[14.5px] transition-colors duration-300 group-hover:text-accent";

export default function Contact({ t }) {
  const c = t.contact;
  return (
    <section
      id="contact"
      data-section
      className="section"
      aria-labelledby="contact-title"
    >
      <div className="grid items-start gap-[clamp(28px,5vw,80px)] lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]">
        <div>
          <SectionHead num={c.num} label={c.label} />
          <h2
            id="contact-title"
            className="mt-[18px] font-serif text-[clamp(3.4rem,8.6vw,8.6rem)] font-normal leading-[0.9] tracking-[-0.025em] rtl:font-ar rtl:text-[clamp(2.9rem,7.4vw,7rem)] rtl:font-bold rtl:leading-[1.06] rtl:tracking-normal"
            data-mask
          >
            <span className="mask">
              <span>{c.title}</span>
            </span>
          </h2>
          <p
            className="mt-4 max-w-[40ch] text-[clamp(15px,1.12vw,17px)] leading-[1.66] text-ink72"
            data-fade
          >
            {c.sub}
          </p>
          <a
            className="link-underline mt-[clamp(22px,3vw,34px)] inline-block font-serif text-[clamp(1.5rem,2.6vw,2.4rem)] tracking-[-0.01em] hover:text-accent"
            href={`mailto:${profile.email}`}
            dir="ltr"
            data-magnetic="6"
            data-fade
          >
            {profile.email}
          </a>
          <p
            className="mt-[18px] flex items-center gap-2 text-[11.5px] text-muted"
            data-fade
          >
            <span
              className="inline-block h-[5px] w-[5px] rounded-full bg-teal"
              aria-hidden="true"
            />
            {c.availability}
          </p>
        </div>

        <div data-fade>
          <div className="border-t border-ink">
            <a className={`group ${rowClass}`} href={`tel:${profile.phone}`}>
              <span className={rowKey}>{c.phone}</span>
              <span className={rowValue} dir="ltr">
                {profile.phoneLabel}
                <Arrow className="transition-transform duration-300 group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
              </span>
            </a>
            <a
              className={`group ${rowClass}`}
              href={profile.github}
              target="_blank"
              rel="noreferrer"
            >
              <span className={rowKey}>GitHub</span>
              <span className={rowValue}>
                <span dir="ltr">@soadAmrF</span>
                <Arrow className="transition-transform duration-300 group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
              </span>
            </a>
            <a
              className={`group ${rowClass}`}
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
            >
              <span className={rowKey}>LinkedIn</span>
              <span className={rowValue}>
                <span dir="ltr">soad-amr-fathy</span>
                <Arrow className="transition-transform duration-300 group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
              </span>
            </a>
            <a
              className={`group ${rowClass}`}
              href="https://vercel.com/soadamrf"
              target="_blank"
              rel="noreferrer"
            >
              <span className={rowKey}>Vercel</span>
              <span className={rowValue}>
                <span dir="ltr">soadamrf</span>
                <Arrow className="transition-transform duration-300 group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
              </span>
            </a>
            <a
              className={`group ${rowClass}`}
              href="./cv/Soad_Amr_Fathy.pdf"
              download
            >
              <span className={rowKey}>{c.cv}</span>
              <span className={rowValue}>
                PDF
                <Arrow className="transition-transform duration-300 group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
              </span>
            </a>
            <CairoClock label={c.timeLabel} />
          </div>
        </div>
      </div>

      <div
        className="mt-[clamp(36px,7vh,80px)] flex items-center justify-between gap-4 border-t border-rulesoft pt-3 text-[10.5px] text-muted rtl:font-ar rtl:text-[11px]"
        data-fade
      >
        <span>{c.built}</span>
        <span>{c.rights}</span>
      </div>
    </section>
  );
}
