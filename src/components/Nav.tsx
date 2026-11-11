import { useEffect, useState } from "react";
import { t, useLang } from "../i18n";
import { ui } from "../data/content";

export const sections = ["projects", "about", "skills", "experience", "contact"] as const;

function LangToggle() {
  const { lang, toggle } = useLang();
  return (
    <button
      onClick={toggle}
      className="px-1 py-2 text-sm font-semibold text-mute transition-colors hover:text-blue"
      aria-label={lang === "en" ? "한국어로 보기" : "View in English"}
    >
      {lang === "en" ? "KO" : "EN"}
    </button>
  );
}

function ThemeToggle() {
  const { lang } = useLang();
  const [dark, setDark] = useState(() => document.documentElement.getAttribute("saved-theme") === "dark");

  useEffect(() => {
    // Follow the OS while the visitor has not picked a theme themselves.
    const media = matchMedia("(prefers-color-scheme: dark)");
    const follow = (e: MediaQueryListEvent) => {
      if (!readSaved()) setDark(e.matches);
    };
    media.addEventListener("change", follow);
    return () => media.removeEventListener("change", follow);
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute("saved-theme", dark ? "dark" : "light");
  }, [dark]);

  const toggle = () => {
    // Same key and attribute as the blog's Quartz theme, so the choice carries across the domain.
    try { localStorage.setItem("theme", dark ? "light" : "dark"); } catch {}
    setDark(!dark);
  };

  const label = dark
    ? lang === "en" ? "Switch to light mode" : "라이트 모드로 전환"
    : lang === "en" ? "Switch to dark mode" : "다크 모드로 전환";
  return (
    <button onClick={toggle} className="grid h-10 w-10 place-items-center text-mute transition-colors hover:text-blue" aria-label={label} title={label}>
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden>
        {dark ? (
          <>
            <circle cx="9" cy="9" r="3.5" />
            <path d="M9 1.5v1.8M9 14.7v1.8M1.5 9h1.8M14.7 9h1.8M3.7 3.7l1.3 1.3M13 13l1.3 1.3M3.7 14.3L5 13M13 5l1.3-1.3" />
          </>
        ) : (
          <path d="M15.5 10.6A6.5 6.5 0 0 1 7.4 2.5a6.5 6.5 0 1 0 8.1 8.1z" />
        )}
      </svg>
    </button>
  );
}

function readSaved() {
  try { return localStorage.getItem("theme"); } catch { return null; }
}

export default function Nav() {
  const { lang } = useLang();
  const [open, setOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-40 bg-paper/95 lg:static" aria-label={lang === "en" ? "Main" : "주요 메뉴"}>
      <div className="mx-auto flex max-w-[1120px] items-center gap-4 px-6 py-3">
        <a href="#top" className="font-bold">{lang === "ko" ? "김도현" : "Dohyun Kim"}</a>
        <div className="ml-auto flex items-center gap-1"><ThemeToggle /><LangToggle /></div>
        {/* From lg up the route rail is the navigation. */}
        <button
          className="-mr-2 grid h-10 w-10 place-items-center lg:hidden"
          aria-label={lang === "en" ? "Menu" : "메뉴"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <svg width="20" height="20" viewBox="0 0 20 20" stroke="currentColor" strokeWidth="2" aria-hidden>
            {open ? <path d="M4 4l12 12M16 4L4 16" /> : <path d="M2 6h16M2 14h16" />}
          </svg>
        </button>
      </div>
      {open && (
        <div className="flex flex-col border-t border-rule px-6 py-2 lg:hidden">
          {sections.map((k) => (
            <a key={k} href={`#${k}`} className="py-2 text-mute hover:text-ink" onClick={() => setOpen(false)}>
              {t(ui.nav[k], lang)}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
}
