import Reveal from "./Reveal";
import { t, useLang } from "../i18n";
import { stats, ui } from "../data/content";

export default function About() {
  const { lang } = useLang();
  return (
    <section id="about" className="px-6 py-24">
      <div className="mx-auto max-w-5xl">
        <Reveal className="mb-12">
          <div className="mb-3.5 flex items-center gap-2.5 font-mono text-sm tracking-wide text-accent">
            <span className="h-px w-7 bg-accent" />
            {t(ui.about.kicker, lang)}
          </div>
          <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl md:text-[2.6rem]">
            {t(ui.about.title, lang)}
          </h2>
        </Reveal>

        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr]">
          <Reveal className="space-y-4 text-[1.05rem] text-dim">
            <p>{t(ui.about.p1, lang)}</p>
            <p>{t(ui.about.p2, lang)}</p>
            <p>{t(ui.about.p3, lang)}</p>
          </Reveal>

          <div className="grid grid-cols-2 gap-4 self-start max-[480px]:grid-cols-1">
            {stats.map((s, i) => (
              <Reveal key={s.num + i} delay={(i % 4) * 60}>
                <div className="rounded-2xl border border-line-soft bg-bg-soft p-5 transition-all hover:-translate-y-1 hover:border-accent-dim">
                  <div className="font-mono text-3xl font-extrabold tracking-tight text-accent">
                    {s.num}
                  </div>
                  <div className="mt-1 text-sm text-dim">{t(s.label, lang)}</div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
