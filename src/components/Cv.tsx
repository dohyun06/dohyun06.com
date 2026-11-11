import type { ReactNode } from "react";
import { Arrow, buttonClass } from "./Hero";
import { LangToggle, ThemeToggle } from "./Nav";
import { t, useLang, type L } from "../i18n";
import { lineColors, lineInk, orgLabels, projects, skills, timeline, ui, type TimelineItem } from "../data/content";

const contacts = [
  { label: "dohyun06b@gmail.com", href: "mailto:dohyun06b@gmail.com" },
  { label: "github.com/dohyun06", href: "https://github.com/dohyun06" },
  { label: "dohyun06.is-a.dev", href: "https://dohyun06.is-a.dev" },
  { label: "dohyun06.is-a.dev/blog", href: "https://dohyun06.is-a.dev/blog/" },
];

function Block({ title, children }: { title: L; children: ReactNode }) {
  const { lang } = useLang();
  return (
    <section className="grid gap-x-8 gap-y-3 border-t border-rule py-6 sm:grid-cols-[120px_1fr] print:break-inside-avoid-page">
      <h2 className="text-[1.05rem] font-bold tracking-tight">{t(title, lang)}</h2>
      <div className="min-w-0">{children}</div>
    </section>
  );
}

function Entries({ kind }: { kind: TimelineItem["kind"] }) {
  const { lang } = useLang();
  const present = t(ui.experience.present, lang);
  return (
    <ul className="grid gap-3">
      {timeline.filter((e) => e.kind === kind).map((e) => (
        <li key={e.title.en} className="flex flex-wrap items-baseline justify-between gap-x-6">
          <div>
            <b>{t(e.title, lang)}</b>
            <p className="text-[0.95rem] text-mute">{t(e.org, lang)}</p>
          </div>
          <time className="text-[0.86rem] tabular-nums text-mute">{e.date.replace("present", present)}</time>
        </li>
      ))}
    </ul>
  );
}

/** One-page CV at /cv: the portfolio's facts set as a printable document. */
export default function Cv() {
  const { lang } = useLang();
  return (
    <>
      <nav className="mx-auto flex max-w-[860px] items-center gap-1 px-6 py-3 print:hidden">
        <a href="/" className="text-sm font-semibold text-mute hover:text-ink">← {t(ui.cv.back, lang)}</a>
        <div className="ml-auto flex items-center gap-1">
          <ThemeToggle />
          <LangToggle />
          <button onClick={() => print()} className={`${buttonClass} ml-2 px-3 py-1.5 text-sm`}>{t(ui.cv.print, lang)}</button>
        </div>
      </nav>

      <main className="mx-auto max-w-[860px] px-6 pb-16 pt-8 print:p-0">
        <header className="flex flex-wrap items-end justify-between gap-x-10 gap-y-4 pb-6">
          <div>
            <h1 className="text-[2.4rem] font-bold leading-[1.1] tracking-[-0.03em]">{lang === "ko" ? "김도현" : "Dohyun Kim"}</h1>
            <p className="mt-2 text-[1.05rem] text-mute">{t(ui.cv.role, lang)}</p>
          </div>
          <ul className="grid gap-0.5 text-[0.9rem] sm:text-right">
            {contacts.map((c) => (
              <li key={c.href}><a href={c.href} className="hover:text-blue">{c.label}</a></li>
            ))}
          </ul>
        </header>
        <div className="cv-route" aria-hidden />

        <Block title={ui.cv.work}><Entries kind="work" /></Block>

        <Block title={ui.cv.projects}>
          <div className="grid gap-5">
            {projects.map((p, i) => (
              <article key={p.title} className="print:break-inside-avoid">
                <header className="flex flex-wrap items-center gap-2">
                  <i className="grid h-[22px] w-[22px] flex-none place-items-center rounded-full text-xs font-extrabold not-italic" style={{ background: lineColors[i], color: lineInk[i] }}>{i + 1}</i>
                  <h3 className="font-bold">
                    {p.url ? <a href={p.url} target="_blank" rel="noopener" className="inline-flex items-center gap-1 hover:underline">{p.title}<span className="print:hidden"><Arrow external /></span></a> : p.title}
                  </h3>
                  <span className="ml-auto text-[0.86rem] text-mute">{t(orgLabels[p.org], lang)}</span>
                </header>
                <p className="mt-1 font-semibold">{t(p.summary, lang)}</p>
                <p className="mt-0.5 text-[0.95rem] text-mute">{t(p.description, lang)}</p>
                <p className="mt-1 text-[0.86rem] text-mute">{p.tags.join(" · ")}</p>
              </article>
            ))}
          </div>
        </Block>

        <Block title={ui.cv.skills}>
          <dl className="grid gap-x-6 gap-y-1.5 sm:grid-cols-[110px_1fr]">
            {skills.map((g) => (
              <div key={g.title.en} className="contents">
                <dt className="font-semibold">{t(g.title, lang)}</dt>
                <dd className="mb-2 text-mute sm:mb-0">{g.items.join(", ")}</dd>
              </div>
            ))}
          </dl>
        </Block>

        <Block title={ui.cv.awards}><Entries kind="award" /></Block>
        <Block title={ui.cv.education}><Entries kind="education" /></Block>
      </main>
    </>
  );
}
