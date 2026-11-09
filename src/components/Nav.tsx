import { useState } from "react";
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

export default function Nav() {
  const { lang } = useLang();
  const [open, setOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-40 bg-white/95 lg:static" aria-label={lang === "en" ? "Main" : "주요 메뉴"}>
      <div className="mx-auto flex max-w-[1120px] items-center gap-4 px-6 py-3">
        <a href="#top" className="font-bold">{lang === "ko" ? "김도현" : "Dohyun Kim"}</a>
        <div className="ml-auto"><LangToggle /></div>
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
