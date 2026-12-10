import Section from "./Section";
import { t, useLang } from "../i18n";
import { ui } from "../data/content";
import { GitHubMark, LinkedInMark } from "./Hero";

function PenMark() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" aria-hidden="true">
      <path d="M10.5 2.5l3 3L5 14H2v-3l8.5-8.5z" />
    </svg>
  );
}

export default function Contact() {
  const { lang } = useLang();
  const links = [
    { label: "GitHub", href: "https://github.com/dohyun06", icon: <GitHubMark /> },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/dohyun06/", icon: <LinkedInMark /> },
    { label: t(ui.meta.blog, lang), href: "https://blog.dohyun06.com", icon: <PenMark /> },
  ];
  return (
    <Section id="contact" title={ui.nav.contact} className="contact">
      <p className="close-h">{t(ui.contact.title, lang)}</p>
      <p className="close-p">{t(ui.contact.desc, lang)}</p>
      <a className="mail" href="mailto:contact@dohyun06.com">contact@dohyun06.com<span className="ext" aria-hidden="true">→</span></a>
      <ul className="links">
        {links.map((l) => (
          <li key={l.href}>
            <a href={l.href} target="_blank" rel="noopener">{l.icon}{l.label}</a>
          </li>
        ))}
      </ul>
    </Section>
  );
}
