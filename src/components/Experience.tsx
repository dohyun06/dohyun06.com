import { useRef } from "react";
import Section from "./Section";
import { useDrawIn } from "./useDrawIn";
import { t, useLang } from "../i18n";
import { timeline, ui } from "../data/content";

export default function Experience() {
  const { lang } = useLang();
  const ref = useRef<HTMLOListElement>(null);
  const draw = useDrawIn(ref);
  const present = t(ui.experience.present, lang);
  return (
    <Section id="experience" title={ui.experience.title}>
      <ol ref={ref} className={`route ${draw}`}>
        {timeline.map((item, k) => (
          <li key={item.title.en} style={{ "--k": k } as React.CSSProperties}>
            <time className="text-[0.84rem] tabular-nums text-mute">{item.date.replace("present", present)}</time>
            <b className="text-[1.08rem]">{t(item.title, lang)}</b>
            <span>{t(item.org, lang)}</span>
          </li>
        ))}
      </ol>
    </Section>
  );
}
