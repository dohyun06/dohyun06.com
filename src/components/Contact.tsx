import Section from "./Section";
import { Arrow, buttonClass, primaryClass } from "./Hero";
import { t, useLang } from "../i18n";
import { ui } from "../data/content";

export default function Contact() {
  const { lang } = useLang();
  return (
    <Section id="contact" title={ui.contact.title}>
      <p className="max-w-[68ch] text-[1.05rem]">{t(ui.contact.desc, lang)}</p>
      <div className="mt-6 flex flex-wrap gap-2.5">
        <a className={primaryClass} href="mailto:dohyun06b@gmail.com">{t(ui.contact.email, lang)}</a>
        <a className={buttonClass} href="https://github.com/dohyun06" target="_blank" rel="noopener">{t(ui.contact.github, lang)}<Arrow external /></a>
        <a className={buttonClass} href="https://www.linkedin.com/in/dohyun06/" target="_blank" rel="noopener">LinkedIn<Arrow external /></a>
        <a className={buttonClass} href="https://github.com/gsainfoteam" target="_blank" rel="noopener">{t(ui.contact.infoteam, lang)}<Arrow external /></a>
      </div>
    </Section>
  );
}
