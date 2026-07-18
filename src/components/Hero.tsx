import { t, useLang } from "../i18n";
import { ui } from "../data/content";

export default function Hero() {
  const { lang } = useLang();
  return (
    <header id="top" className="flex min-h-screen items-center px-6 pb-20 pt-32">
      <div className="mx-auto grid w-full max-w-5xl items-center gap-14 md:grid-cols-[1.3fr_1fr]">
        {/* Text */}
        <div className="order-2 text-center md:order-1 md:text-left">
          <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-line bg-bg-soft px-3.5 py-1.5 text-xs text-dim">
            <span className="h-2 w-2 animate-pulse-ring rounded-full bg-accent" />
            {t(ui.hero.badge, lang)}
          </span>
          <h1 className="mb-5 text-[2.6rem] font-extrabold leading-[1.05] tracking-tight sm:text-6xl md:text-[4.2rem]">
            {t(ui.hero.title1, lang)}
            <br />
            {t(ui.hero.title2Pre, lang)}
            <span className="text-accent">{t(ui.hero.title2Accent, lang)}</span>
            {t(ui.hero.title2Post, lang)}
          </h1>
          <p className="mx-auto mb-8 max-w-lg text-lg text-dim md:mx-0">
            {t(ui.hero.sub, lang)}
          </p>
          <div className="flex flex-wrap justify-center gap-3.5 md:justify-start">
            <a
              href="#projects"
              className="rounded-[10px] border border-accent bg-accent px-5 py-3 text-sm font-semibold text-[#0a2913] transition-all hover:-translate-y-0.5 hover:shadow-[0_10px_30px_-10px_var(--color-accent)]"
            >
              {t(ui.hero.cta, lang)}
            </a>
            <a
              href="https://github.com/dohyun06"
              target="_blank"
              rel="noopener"
              className="rounded-[10px] border border-line bg-bg-soft px-5 py-3 text-sm font-semibold transition-all hover:-translate-y-0.5 hover:border-accent hover:text-accent"
            >
              GitHub ↗
            </a>
          </div>
        </div>

        {/* Portrait */}
        <div className="relative order-1 justify-self-center md:order-2">
          <div className="relative grid aspect-square w-[min(340px,78vw)] place-items-center overflow-hidden rounded-[28px] border border-line bg-gradient-to-br from-bg-soft to-bg-elev shadow-[0_30px_60px_-20px_rgba(0,0,0,0.6)]">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,rgba(124,227,139,0.15),transparent_60%)]" />
            <img
              src="/profile.png"
              alt="Dohyun Kim"
              className="relative z-10 h-[82%] w-[82%] object-contain drop-shadow-[0_8px_20px_rgba(0,0,0,0.4)]"
            />
          </div>
          <span className="absolute -bottom-3.5 -right-3.5 rounded-xl border border-line bg-bg-elev px-3.5 py-2.5 font-mono text-[0.78rem] text-accent shadow-[0_10px_30px_-10px_rgba(0,0,0,0.7)]">
            $ whoami → dohyun06
          </span>
        </div>
      </div>
    </header>
  );
}
