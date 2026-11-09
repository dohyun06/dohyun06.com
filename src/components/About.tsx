import Section from "./Section";
import { t, useLang } from "../i18n";
import { stats, ui } from "../data/content";

export default function About() {
  const { lang } = useLang();
  return (
    <Section id="about" title={ui.about.title}>
      <div className="grid max-w-[68ch] gap-3.5 text-[1.05rem]">
        <p>{t(ui.about.p1, lang)}</p>
        <p>{t(ui.about.p2, lang)}</p>
        <p>{t(ui.about.p3, lang)}</p>
      </div>
      <ul className="mt-7 grid gap-1.5 text-mute">
        {stats.map((s) => (
          <li key={s.label.en}><b className="tabular-nums text-ink">{s.num}</b> {t(s.label, lang)}</li>
        ))}
      </ul>
    </Section>
  );
}
