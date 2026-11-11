import { t, useLang } from "../i18n";
import { ui } from "../data/content";

export const buttonClass =
  "inline-flex items-center gap-2 rounded-lg border border-rule px-[18px] py-[9px] text-[0.95rem] font-semibold transition-colors hover:border-ink";
export const primaryClass =
  "inline-flex items-center gap-2 rounded-lg border border-blue bg-blue px-[18px] py-[9px] text-[0.95rem] font-semibold text-paper transition-colors hover:border-blue-dark hover:bg-blue-dark";

/** Right arrow for in-page actions; `external` points it up and out. */
export function Arrow({ external = false }: { external?: boolean }) {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
      {external ? <path d="M3 11l8-8M5 3h6v6" /> : <path d="M1 7h12M8 2l5 5-5 5" />}
    </svg>
  );
}

export default function Hero() {
  const { lang } = useLang();
  return (
    <header id="top" className="mx-auto max-w-[1120px] px-6 pb-16 pt-16 md:pb-28 md:pt-32">
      <h1 className="text-balance text-[2.5rem] font-bold leading-[1.08] tracking-[-0.03em] sm:text-6xl lg:text-[4.8rem]">
        {t(ui.hero.title1, lang)}
      </h1>
      <p className="mt-6 max-w-[62ch] text-[1.16rem] text-mute text-pretty">{t(ui.hero.sub, lang)}</p>
      <div className="mt-7 flex flex-wrap gap-2.5">
        <a className={primaryClass} href="#projects">{t(ui.hero.cta, lang)}<Arrow /></a>
        <a className={buttonClass} href="https://github.com/dohyun06" target="_blank" rel="noopener">GitHub<Arrow external /></a>
        <a className={buttonClass} href="https://www.linkedin.com/in/dohyun06/" target="_blank" rel="noopener">LinkedIn<Arrow external /></a>
        <a className={buttonClass} href="/blog/">{lang === "ko" ? "블로그" : "Blog"}<Arrow /></a>
      </div>
    </header>
  );
}
