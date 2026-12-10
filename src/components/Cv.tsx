import type { ReactNode } from "react";
import { t, useLang, type L } from "../i18n";
import { orgLabels, projects, skills, timeline, ui, type TimelineItem } from "../data/content";
import { plain } from "../rich";

const contacts = [
  { label: "contact@dohyun06.com", href: "mailto:contact@dohyun06.com" },
  { label: "github.com/dohyun06", href: "https://github.com/dohyun06" },
  { label: "linkedin.com/in/dohyun06", href: "https://www.linkedin.com/in/dohyun06/" },
  { label: "dohyun06.com", href: "https://dohyun06.com" },
];

function LangToggle() {
  const { lang, toggle } = useLang();
  return (
    <button
      onClick={toggle}
      className="px-1 py-2 text-sm font-semibold text-mute transition-colors hover:text-blue"
      aria-label={lang === "en" ? "한국어로 보기" : "View in English"}
    >
      {lang === "en" ? "KO" : "EN"}
    </button>
  );
}

// The CV is a plain document to submit, so it stays out of the portfolio's visual system.
function Block({ title, children }: { title: L; children: ReactNode }) {
  const { lang } = useLang();
  return (
    <section className="mt-7">
      <h2 className="border-b border-black pb-1 text-[0.95rem] font-bold uppercase tracking-[0.06em]">{t(title, lang)}</h2>
      <div className="mt-3">{children}</div>
    </section>
  );
}

function Row({ title, sub, right }: { title: ReactNode; sub?: ReactNode; right?: ReactNode }) {
  return (
    <div className="flex items-baseline justify-between gap-6">
      <div className="min-w-0">
        <b>{title}</b>
        {sub && <div className="text-[#4b5563]">{sub}</div>}
      </div>
      {right && <span className="shrink-0 text-[0.9rem] tabular-nums text-[#4b5563]">{right}</span>}
    </div>
  );
}

function Entries({ kind }: { kind: TimelineItem["kind"] }) {
  const { lang } = useLang();
  const present = t(ui.experience.present, lang);
  return (
    <div className="grid gap-2.5">
      {timeline.filter((e) => e.kind === kind).map((e) => (
        <Row key={e.title.en} title={t(e.title, lang)} sub={t(e.org, lang)} right={<time>{e.date.replace("present", present)}</time>} />
      ))}
    </div>
  );
}

/** One-page CV at /cv: the portfolio's facts set as a document to submit. */
export default function Cv() {
  const { lang } = useLang();
  return (
    <div className="min-h-screen bg-white text-[#111]">
      <nav className="mx-auto flex max-w-[800px] items-center gap-2 px-6 py-3 text-sm print:hidden">
        <a href="https://dohyun06.com" className="font-semibold text-[#4b5563] hover:text-black">← {t(ui.cv.back, lang)}</a>
        <div className="ml-auto"><LangToggle /></div>
        <button onClick={() => print()} className="rounded border border-[#d1d5db] px-3 py-1.5 font-semibold hover:border-black">{t(ui.cv.print, lang)}</button>
      </nav>

      <main className="mx-auto max-w-[800px] px-6 pb-16 pt-6 text-[0.95rem] leading-[1.55] print:p-0">
        <header>
          <h1 className="text-[2rem] font-bold leading-tight tracking-[-0.02em]">{lang === "ko" ? "김도현" : "Dohyun Kim"}</h1>
          <p className="mt-1">{t(ui.cv.role, lang)}</p>
          <p className="mt-1 text-[0.9rem] text-[#4b5563]">
            {contacts.map((c, i) => (
              <span key={c.href}>{i > 0 && " · "}<a href={c.href} className="hover:underline">{c.label}</a></span>
            ))}
          </p>
        </header>

        <Block title={ui.cv.work}><Entries kind="work" /></Block>

        <Block title={ui.cv.projects}>
          <div className="grid gap-4">
            {projects.map((p) => (
              <article key={p.title} className="print:break-inside-avoid">
                <Row
                  title={<>{p.title}<span className="font-normal text-[#4b5563]"> · {t(orgLabels[p.org], lang)}</span></>}
                  right={p.url?.replace(/^https?:\/\//, "")}
                />
                <ul className="mt-1 list-disc pl-5 marker:text-[#9ca3af]">
                  {plain(t(p.summary, lang)).split("\n").map((line) => <li key={line}>{line}</li>)}
                  {p.highlights?.map((h) => <li key={h.en}>{plain(t(h, lang))}</li>)}
                  <li className="text-[#4b5563]">{p.tags.join(", ")}</li>
                </ul>
              </article>
            ))}
          </div>
        </Block>

        <Block title={ui.cv.skills}>
          <dl className="grid gap-x-6 gap-y-1 sm:grid-cols-[110px_1fr]">
            {skills.map((g) => (
              <div key={g.title.en} className="contents">
                <dt className="font-semibold">{t(g.title, lang)}</dt>
                <dd className="mb-1.5 sm:mb-0">{g.items.join(", ")}</dd>
              </div>
            ))}
          </dl>
        </Block>

        <Block title={ui.cv.awards}><Entries kind="award" /></Block>
        <Block title={ui.cv.education}><Entries kind="education" /></Block>
      </main>
    </div>
  );
}
