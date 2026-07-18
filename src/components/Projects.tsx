import Reveal from "./Reveal";
import SectionHead from "./SectionHead";
import { t, useLang } from "../i18n";
import { projects, orgLabels, orgStyles, ui } from "../data/content";

export default function Projects() {
  const { lang } = useLang();
  return (
    <section id="projects" className="px-6 py-24">
      <div className="mx-auto max-w-5xl">
        <SectionHead kicker={ui.projects.kicker} title={ui.projects.title} desc={ui.projects.desc} />

        <div className="grid gap-5 md:grid-cols-2">
          {projects.map((p, i) => (
            <Reveal key={p.title} delay={(i % 2) * 60}>
              <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-line-soft bg-bg-soft p-7 transition-all duration-300 hover:-translate-y-1.5 hover:border-accent-dim hover:shadow-[0_20px_40px_-20px_rgba(0,0,0,0.7)]">
                <span className="absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 bg-gradient-to-r from-accent to-transparent transition-transform duration-300 group-hover:scale-x-100" />

                <div className="mb-4 flex items-center justify-between">
                  <div className="grid h-[46px] w-[46px] place-items-center rounded-xl border border-line bg-bg-elev text-2xl">
                    {p.icon}
                  </div>
                  <span
                    className={`rounded-full border px-2.5 py-1 font-mono text-[0.72rem] ${orgStyles[p.org]}`}
                  >
                    {t(orgLabels[p.org], lang)}
                  </span>
                </div>

                <h3 className="mb-2.5 text-xl font-bold tracking-tight">{p.title}</h3>
                <p className="mb-4 flex-1 text-[0.94rem] text-dim">{t(p.description, lang)}</p>

                <div className="flex flex-wrap gap-1.5">
                  {p.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-line-soft bg-bg-elev px-2.5 py-1 font-mono text-[0.72rem] text-dim"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <span className="mt-4 inline-flex translate-x-[-6px] items-center gap-1.5 font-mono text-[0.8rem] text-accent opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100">
                  {t(p.note, lang)}
                </span>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
