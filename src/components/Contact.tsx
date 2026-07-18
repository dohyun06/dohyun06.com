import Reveal from "./Reveal";
import { t, useLang } from "../i18n";
import { ui } from "../data/content";

export default function Contact() {
  const { lang } = useLang();
  return (
    <section id="contact" className="px-6 py-24 text-center">
      <div className="mx-auto max-w-5xl">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl border border-line bg-gradient-to-br from-bg-soft to-bg-elev px-10 py-16">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(124,227,139,0.15),transparent_60%)]" />
            <div className="relative">
              <h2 className="mb-4 text-3xl font-extrabold tracking-tight sm:text-5xl">
                {t(ui.contact.title, lang)}
              </h2>
              <p className="mx-auto mb-8 max-w-md text-dim">{t(ui.contact.desc, lang)}</p>
              <div className="flex flex-wrap justify-center gap-3.5">
                <a
                  href="https://github.com/dohyun06"
                  target="_blank"
                  rel="noopener"
                  className="rounded-[10px] border border-accent bg-accent px-5 py-3 text-sm font-semibold text-[#0a2913] transition-all hover:-translate-y-0.5 hover:shadow-[0_10px_30px_-10px_var(--color-accent)]"
                >
                  {t(ui.contact.github, lang)}
                </a>
                <a
                  href="mailto:aunionaiclaude@gmail.com"
                  className="rounded-[10px] border border-line bg-bg-soft px-5 py-3 text-sm font-semibold transition-all hover:-translate-y-0.5 hover:border-accent hover:text-accent"
                >
                  {t(ui.contact.email, lang)}
                </a>
                <a
                  href="https://github.com/gsainfoteam"
                  target="_blank"
                  rel="noopener"
                  className="rounded-[10px] border border-line bg-bg-soft px-5 py-3 text-sm font-semibold transition-all hover:-translate-y-0.5 hover:border-accent hover:text-accent"
                >
                  {t(ui.contact.infoteam, lang)}
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
