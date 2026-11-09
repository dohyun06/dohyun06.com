import Section from "./Section";
import { t, useLang } from "../i18n";
import { skills, ui } from "../data/content";

export default function Skills() {
  const { lang } = useLang();
  return (
    <Section id="skills" title={ui.skills.title}>
      <dl>
        {skills.map((g) => (
          <div key={g.title.en} className="grid gap-x-4 py-2.5 sm:grid-cols-[minmax(130px,2fr)_6fr]">
            <dt className="font-semibold">{t(g.title, lang)}</dt>
            <dd>{g.items.join(", ")}</dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
