import { useEffect, useState } from "react";
import { t, useLang } from "../i18n";
import { ui } from "../data/content";

const links = [
  { href: "#about", key: "about" },
  { href: "#projects", key: "projects" },
  { href: "#skills", key: "skills" },
  { href: "#experience", key: "experience" },
  { href: "#contact", key: "contact" },
] as const;

function LangToggle() {
  const { lang, toggle } = useLang();
  return (
    <button
      onClick={toggle}
      className="flex items-center gap-1 rounded-full border border-line bg-bg-soft px-2.5 py-1 font-mono text-xs text-dim transition-colors hover:border-accent hover:text-accent"
      aria-label="Toggle language"
    >
      <span className={lang === "en" ? "text-accent" : ""}>EN</span>
      <span className="text-faint">/</span>
      <span className={lang === "ko" ? "text-accent" : ""}>KO</span>
    </button>
  );
}

export default function Nav() {
  const { lang } = useLang();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`fixed inset-x-0 top-0 z-50 backdrop-blur-md transition-colors ${
        scrolled ? "border-b border-line-soft bg-bg/85" : "border-b border-transparent bg-bg/70"
      }`}
    >
      <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
        <a href="#top" className="flex items-center gap-2 text-[1.05rem] font-extrabold tracking-tight">
          Dohyun Kim<span className="text-accent">.</span>
        </a>

        <div className="flex items-center gap-7">
          <div className="hidden gap-7 text-sm md:flex">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="group relative text-dim transition-colors hover:text-ink"
              >
                {t(ui.nav[l.key], lang)}
                <span className="absolute -bottom-1 left-0 h-0.5 w-0 bg-accent transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </div>
          <LangToggle />
          <button
            className="text-2xl md:hidden"
            aria-label="Toggle menu"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? "✕" : "☰"}
          </button>
        </div>
      </div>

      {open && (
        <div className="mx-6 mb-3 flex flex-col gap-3 rounded-xl border border-line bg-bg-elev px-5 py-4 md:hidden">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-dim transition-colors hover:text-ink"
              onClick={() => setOpen(false)}
            >
              {t(ui.nav[l.key], lang)}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
}
