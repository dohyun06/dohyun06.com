import Section from "./Section";
import Rich from "./Rich";
import { t, useLang } from "../i18n";
import { stats, ui } from "../data/content";

export default function About() {
  const { lang } = useLang();
  return (
    <Section id="about" title={ui.nav.about} className="about">
      <p><Rich text={t(ui.about.p1, lang)} /></p>
      <p><Rich text={t(ui.about.lead, lang)} /></p>
      <ul className="p-hl dots">
        {ui.about.points.map((pt) => <li key={pt.en}><Rich text={t(pt, lang)} /></li>)}
      </ul>
      <ul className="stats">
        {stats.map((s) => (
          <li key={s.label.en}><span className="n num">{s.num}</span><span className="l small">{t(s.label, lang)}</span></li>
        ))}
      </ul>
    </Section>
  );
}
