import Section from "./Section";
import { t, useLang } from "../i18n";
import { skills, ui } from "../data/content";

export default function Skills() {
  const { lang } = useLang();
  return (
    <Section id="skills" title={ui.nav.skills}>
      <dl className="skills">
        {skills.map((g) => (
          <div key={g.title.en}>
            <dt>{t(g.title, lang)}</dt>
            <dd>{g.items.map((s) => <span key={s}>{s}</span>)}</dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
