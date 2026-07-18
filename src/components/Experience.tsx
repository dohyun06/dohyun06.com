import Reveal from "./Reveal";
import SectionHead from "./SectionHead";
import { t, useLang } from "../i18n";
import { timeline, ui } from "../data/content";

export default function Experience() {
  const { lang } = useLang();
  const present = t(ui.experience.present, lang);

  return (
    <section id="experience" className="px-6 py-24">
      <div className="mx-auto max-w-5xl">
        <SectionHead kicker={ui.experience.kicker} title={ui.experience.title} />

        <div className="relative pl-7">
          <span className="absolute bottom-1.5 left-1.5 top-1.5 w-0.5 bg-gradient-to-b from-accent to-line" />
          {timeline.map((item, i) => (
            <Reveal key={i}>
              <div className="relative pb-8 last:pb-0">
                <span
                  className={`absolute -left-7 top-1 h-3.5 w-3.5 rounded-full border-2 bg-bg ${
                    item.dim ? "border-line" : "border-accent"
                  }`}
                />
                <div
                  className={`mb-1 font-mono text-[0.78rem] ${
                    item.dim ? "text-faint" : "text-accent"
                  }`}
                >
                  {item.date.replace("present", present)}
                </div>
                <div className="text-[1.05rem] font-bold">{t(item.title, lang)}</div>
                <div className="mt-0.5 text-[0.92rem] text-dim">{t(item.org, lang)}</div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
