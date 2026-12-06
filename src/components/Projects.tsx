import { useRef } from "react";
import Section from "./Section";
import { useDrawIn } from "./useDrawIn";
import { Arrow } from "./Hero";
import { hubs } from "./StackMap";
import { t, useLang } from "../i18n";
import { lineColors, lineInk, orgLabels, projects, ui } from "../data/content";

export default function Projects() {
  const { lang } = useLang();
  return (
    <Section id="projects" title={ui.projects.title} desc={ui.projects.desc}>
      {projects.map((p, i) => (
        <article
          key={p.title}
          className="mb-8 border-b border-rule pb-8 last:mb-0 last:border-0 last:pb-0"
          style={{ "--line": lineColors[i] } as React.CSSProperties}
        >
          <header className="flex flex-wrap items-center gap-2.5">
            <i className="grid h-[26px] w-[26px] flex-none place-items-center rounded-full bg-[var(--line)] text-[0.82rem] font-extrabold not-italic" style={{ color: lineInk[i] }}>
              {i + 1}
            </i>
            <h3 className="text-[1.3rem] font-bold tracking-tight">
              {p.url ? <a href={p.url} target="_blank" rel="noopener" className="inline-flex items-center gap-1.5 hover:underline">{p.title}<Arrow external /></a> : p.title}
            </h3>
            <span className="ml-auto whitespace-nowrap text-[0.86rem] text-mute">{t(orgLabels[p.org], lang)}</span>
          </header>
          <p className="mt-1.5 max-w-[70ch] font-semibold">{t(p.summary, lang)}</p>
          <p className="mt-1 max-w-[70ch] text-mute">{t(p.description, lang)}</p>
          {p.highlights && (
            <details className="group mt-2 max-w-[70ch]">
              <summary className="inline-flex cursor-pointer list-none items-center gap-1.5 text-[0.92rem] font-semibold text-ink [&::-webkit-details-marker]:hidden">
                <span aria-hidden className="text-[var(--line)] transition-transform group-open:rotate-90">▸</span>
                {t(ui.projects.highlights, lang)} {p.highlights.length}
              </summary>
              <ul className="mt-1 list-disc pl-5 text-[0.95rem] text-mute marker:text-[var(--line)]">
                {p.highlights.map((h) => <li key={h.en} className="mt-1">{t(h, lang)}</li>)}
              </ul>
            </details>
          )}
          <Stops tags={p.tags} />
        </article>
      ))}
    </Section>
  );
}

function Stops({ tags }: { tags: string[] }) {
  const ref = useRef<HTMLOListElement>(null);
  const draw = useDrawIn(ref);
  return (
    <ol ref={ref} className={`stops ${draw} mt-4 flex flex-wrap gap-y-2.5`}>
      {tags.map((tag, k) => (
        <li key={tag} className={hubs.includes(tag) ? "hub" : ""} style={{ "--k": k } as React.CSSProperties}>{tag}</li>
      ))}
    </ol>
  );
}
