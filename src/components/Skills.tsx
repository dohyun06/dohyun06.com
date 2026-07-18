import Reveal from "./Reveal";
import SectionHead from "./SectionHead";
import { t, useLang } from "../i18n";
import { skills, ui } from "../data/content";

export default function Skills() {
  const { lang } = useLang();
  return (
    <section id="skills" className="px-6 py-24">
      <div className="mx-auto max-w-5xl">
        <SectionHead kicker={ui.skills.kicker} title={ui.skills.title} />

        <div className="grid gap-5 [grid-template-columns:repeat(auto-fit,minmax(240px,1fr))]">
          {skills.map((group, i) => (
            <Reveal key={group.emoji} delay={(i % 4) * 60}>
              <div className="h-full rounded-2xl border border-line-soft bg-bg-soft p-6">
                <h4 className="mb-4 flex items-center gap-2 text-[0.95rem] font-semibold">
                  <span className="text-lg">{group.emoji}</span>
                  {t(group.title, lang)}
                </h4>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="cursor-default rounded-lg border border-line-soft bg-bg-elev px-3 py-1.5 text-sm text-dim transition-all hover:-translate-y-0.5 hover:border-accent-dim hover:text-accent"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
