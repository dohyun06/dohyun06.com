import Section from "./Section";
import { t, useLang } from "../i18n";
import { ui } from "../data/content";

export default function Contact() {
  const { lang } = useLang();
  const links = [
    { label: "GitHub", href: "https://github.com/dohyun06" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/dohyun06/" },
    { label: t(ui.meta.blog, lang), href: "https://blog.dohyun06.com" },
    { label: "Infoteam", href: "https://github.com/gsainfoteam" },
  ];
  return (
    <Section id="contact" title={ui.nav.contact} className="contact">
      <p className="close-h">{t(ui.contact.title, lang)}</p>
      <p className="close-p">{t(ui.contact.desc, lang)}</p>
      <a className="mail" href="mailto:dohyun06b@gmail.com">dohyun06b@gmail.com<span className="ext" aria-hidden="true">→</span></a>
      <ul className="links">
        {links.map((l) => (
          <li key={l.href}>
            <a href={l.href} target="_blank" rel="noopener">{l.label}<span className="ext" aria-hidden="true">↗</span></a>
          </li>
        ))}
      </ul>
    </Section>
  );
}
