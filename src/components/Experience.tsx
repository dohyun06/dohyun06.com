import Section from "./Section";
import { t, useLang } from "../i18n";
import { timeline, ui } from "../data/content";

export default function Experience() {
  const { lang } = useLang();
  const present = t(ui.experience.present, lang);
  return (
    <Section id="experience" title={ui.experience.title}>
      <ol className="route">
        {timeline.map((item) => (
          <li key={item.title.en}>
            <time className="text-[0.84rem] tabular-nums text-mute">{item.date.replace("present", present)}</time>
            <b className="text-[1.08rem]">{t(item.title, lang)}</b>
            <span>{t(item.org, lang)}</span>
          </li>
        ))}
      </ol>
    </Section>
  );
}
