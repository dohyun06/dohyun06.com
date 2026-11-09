import { useEffect, useRef, useState } from "react";
import { t, useLang } from "../i18n";
import { ui } from "../data/content";
import { sections } from "./Nav";

/** Fixed desktop navigation: a line that fills with scroll and marks the current section. */
export default function RouteRail() {
  const { lang } = useLang();
  const ref = useRef<HTMLElement>(null);
  const [progress, setProgress] = useState(0);
  const [current, setCurrent] = useState<string | undefined>();

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - innerHeight;
      // Scroll position at which each section becomes current; short last sections are reached at max scroll.
      const reach = sections.map((k) => Math.min(document.getElementById(k)!.offsetTop - innerHeight * 0.4, max));
      const stations = [...ref.current!.querySelectorAll("a")].map((a) => {
        const r = a.getBoundingClientRect();
        return r.top + r.height / 2;
      });
      // Piecewise: the fill arrives at station N exactly when section N becomes current.
      const xs = [0, ...reach, Math.max(max, reach[reach.length - 1] + 1)];
      const ys = [0, ...stations, innerHeight];
      const n = xs.findIndex((x, i) => i > 0 && scrollY <= x);
      const seg = n === -1 ? xs.length - 1 : n;
      const span = xs[seg] - xs[seg - 1];
      const y = ys[seg - 1] + (span > 0 ? (scrollY - xs[seg - 1]) / span : 1) * (ys[seg] - ys[seg - 1]);
      setProgress(Math.min(y / innerHeight, 1));
      setCurrent(sections.filter((_, i) => scrollY >= reach[i] - 1).at(-1));
    };
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll);
    return () => {
      removeEventListener("scroll", onScroll);
      removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <nav
      ref={ref}
      className="rail fixed inset-y-0 left-0 z-20 hidden w-[190px] items-center pl-7 lg:flex"
      style={{ "--progress": progress } as React.CSSProperties}
      aria-label={lang === "en" ? "Sections" : "섹션"}
    >
      <ol className="relative z-10 grid gap-11">
        {sections.map((k) => (
          <li key={k}>
            <a
              href={`#${k}`}
              aria-current={current === k ? "true" : undefined}
              className="flex items-center gap-3 text-[0.92rem] font-semibold text-mute hover:text-ink aria-[current]:font-extrabold aria-[current]:text-ink"
            >
              {t(ui.nav[k], lang)}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
