import { Fragment, useEffect, useState } from "react";
import { t, useLang, type Lang } from "../i18n";
import { ui } from "../data/content";
import { calm } from "./motion";

const sections = ["about", "projects", "experience", "contact"] as const;
const langs: Lang[] = ["ko", "en"];

function readSaved() {
  try { return localStorage.getItem("theme"); } catch { return null; }
}

const isDark = () => document.documentElement.getAttribute("saved-theme") === "dark";

function ThemeButton() {
  const { lang } = useLang();
  const [dark, setDark] = useState(isDark);

  useEffect(() => {
    // Follow the OS while the visitor has not picked a theme themselves.
    const media = matchMedia("(prefers-color-scheme: dark)");
    const follow = (e: MediaQueryListEvent) => {
      if (readSaved()) return;
      document.documentElement.setAttribute("saved-theme", e.matches ? "dark" : "light");
      setDark(e.matches);
    };
    media.addEventListener("change", follow);
    return () => media.removeEventListener("change", follow);
  }, []);

  const toggle = () => {
    const root = document.documentElement;
    const next = isDark() ? "light" : "dark";
    const apply = () => root.setAttribute("saved-theme", next);
    setDark(next === "dark");
    if (document.startViewTransition && !calm) document.startViewTransition(apply);
    else apply();
    // Same key and attribute as the blog's Quartz theme.
    try { localStorage.setItem("theme", next); } catch { /* storage blocked: the choice lasts this visit */ }
  };

  return (
    <button className="theme" type="button" onClick={toggle} aria-label={t(ui.meta.theme, lang)} aria-pressed={dark}>
      <svg className="sun" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.3" aria-hidden="true"><circle cx="8" cy="8" r="3" /><path d="M8 1v1.6M8 13.4V15M1 8h1.6M13.4 8H15M3.05 3.05l1.13 1.13M11.82 11.82l1.13 1.13M3.05 12.95l1.13-1.13M11.82 4.18l1.13-1.13" /></svg>
      <svg className="moon" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.3" aria-hidden="true"><path d="M13.5 9.6A5.6 5.6 0 0 1 6.4 2.5a5.6 5.6 0 1 0 7.1 7.1Z" /></svg>
    </button>
  );
}

/** Top bar: white over the hero field, a blurred hairline bar once the field has scrolled away. */
export default function Nav() {
  const { lang, setLang } = useLang();
  const [solid, setSolid] = useState(false);
  const [raised, setRaised] = useState(false);
  const [current, setCurrent] = useState<string>();

  useEffect(() => {
    const hero = document.getElementById("hero")!;
    const onScroll = () => {
      setSolid(hero.getBoundingClientRect().bottom <= 56);
      setRaised(scrollY > 4);
    };
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll);
    return () => {
      removeEventListener("scroll", onScroll);
      removeEventListener("resize", onScroll);
    };
  }, []);

  useEffect(() => {
    const io = new IntersectionObserver((entries) => entries.forEach((e) => {
      if (e.isIntersecting) setCurrent(e.target.id);
    }), { rootMargin: "-40% 0px -55% 0px" });
    sections.forEach((id) => io.observe(document.getElementById(id)!));
    return () => io.disconnect();
  }, []);

  return (
    <header className={["bar", solid && "solid", raised && "raised"].filter(Boolean).join(" ")}>
      <div className="frame">
        <a className="brand" href="#top">{t(ui.meta.brand, lang)}</a>
        <div className="bar-right">
          <nav className="nav" aria-label={t(ui.meta.sections, lang)}>
            {sections.map((k) => (
              <a key={k} href={`#${k}`} aria-current={solid && current === k ? "true" : undefined}>{t(ui.nav[k], lang)}</a>
            ))}
          </nav>
          <div className="tools">
            <div className="site-links">
              <a href="https://blog.dohyun06.com">{t(ui.meta.blog, lang)}</a>
              <a href="https://cv.dohyun06.com">CV</a>
            </div>
            <div className="lang" role="group" aria-label={t(ui.meta.language, lang)}>
              {langs.map((l, i) => (
                <Fragment key={l}>
                  {i > 0 && <span aria-hidden="true">/</span>}
                  <button type="button" aria-pressed={lang === l} onClick={() => setLang(l)}>{l.toUpperCase()}</button>
                </Fragment>
              ))}
            </div>
            <ThemeButton />
          </div>
        </div>
      </div>
    </header>
  );
}
