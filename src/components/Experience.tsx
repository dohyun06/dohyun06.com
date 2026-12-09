import Section from "./Section";
import { t, useLang } from "../i18n";
import { timeline, ui } from "../data/content";

export default function Experience() {
  const { lang } = useLang();
  const present = t(ui.experience.present, lang);
  return (
    <Section id="experience" title={ui.nav.experience}>
      <ol className="timeline">
        {timeline.map((item) => (
          <li key={item.title.en} className={item.dim ? "dim" : undefined}>
            <span className="t-date caption num">{item.date.replace("present", present)}</span>
            <div>
              <p className="t-title">{t(item.title, lang)}</p>
              <p className="t-org">{t(item.org, lang)}</p>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}
