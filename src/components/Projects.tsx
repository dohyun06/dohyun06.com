import { useEffect, type PointerEvent, type SyntheticEvent } from "react";
import Section from "./Section";
import Rich from "./Rich";
import { calm, fine, useTween } from "./motion";
import { t, useLang } from "../i18n";
import { orgLabels, projectId, projects, ui, type Project } from "../data/content";

const host = (u: string) => u.replace(/^https?:\/\//, "").replace(/\/$/, "");

// Pointer spotlight inside the hovered row.
const spot = (e: PointerEvent<HTMLElement>) => {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--mx", `${(e.clientX - r.left).toFixed(0)}px`);
  e.currentTarget.style.setProperty("--my", `${(e.clientY - r.top).toFixed(0)}px`);
};

function Item({ p }: { p: Project }) {
  const { lang } = useLang();
  const [k, start] = useTween(700, 1);

  // Figures count up every time a project opens.
  const onToggle = (e: SyntheticEvent<HTMLDetailsElement>) => {
    if (e.currentTarget.open && !calm) start(0);
  };

  return (
    <details className="project" id={projectId(p.title)} onToggle={onToggle}>
      <summary onPointerMove={fine ? spot : undefined}>
        <div>
          <div className="p-head">
            <h3 className="p-title">{p.title}</h3>
            <span className="p-org caption">{t(orgLabels[p.org], lang)}</span>
          </div>
          <p className="p-note small">{t(p.note, lang)}</p>
          <p className="p-tags caption">{p.tags.map((tag) => <span key={tag}>{tag}</span>)}</p>
        </div>
        <span className="plus" aria-hidden="true" />
      </summary>
      <div className="p-body">
        {t(p.summary, lang).split("\n").map((line) => <p key={line} className="p-summary"><Rich text={line} k={k} /></p>)}
        {p.highlights && (
          <ul className="p-hl">
            {p.highlights.map((h) => <li key={h.en}><Rich text={t(h, lang)} k={k} /></li>)}
          </ul>
        )}
        {p.url && (
          <a className="p-link" href={p.url} target="_blank" rel="noopener">
            {host(p.url)}<span className="ext" aria-hidden="true">↗</span>
          </a>
        )}
      </div>
    </details>
  );
}

export default function Projects() {
  const { lang } = useLang();

  // The browser looks for the hash before React has rendered the row.
  useEffect(() => {
    const row = document.getElementById(location.hash.slice(1));
    if (!(row instanceof HTMLDetailsElement)) return;
    row.open = true;
    const [nav] = performance.getEntriesByType("navigation") as PerformanceNavigationTiming[];
    // A reload or Back restores the old scroll position instead.
    if (nav?.type === "navigate") row.scrollIntoView();
  }, []);

  return (
    <Section id="projects" title={ui.nav.projects}>
      <p className="intro">{t(ui.projects.intro, lang)}</p>
      <div className="projects">
        {projects.map((p) => <Item key={p.title} p={p} />)}
      </div>
    </Section>
  );
}
