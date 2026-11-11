import { useEffect, useRef, useState } from "react";
import { t, useLang } from "../i18n";
import { lineColors, lineInk, projects, ui } from "../data/content";

// Tags used by more than one project become interchange columns.
export const hubs = ["NestJS", "Prisma", "PostgreSQL", "Bun", "FastAPI"];
const hubX = [520, 650, 780, 910, 1040];
const leftX = [90, 220, 350];
const rightX = [1160, 1270, 1380];
const bendEnd = 495;
const leftY = (i: number) => 60 + i * 100;
const midY = (i: number) => 170 + i * 54;

const lines = projects.map((p, i) => {
  const own = p.tags.filter((tag) => !hubs.includes(tag));
  const y0 = leftY(i);
  const y1 = midY(i);
  const stops = [
    ...own.slice(0, 3).map((name, k) => ({ name, x: leftX[k], y: y0, hub: false })),
    ...hubs.flatMap((name, k) => (p.tags.includes(name) ? [{ name, x: hubX[k], y: y1, hub: true }] : [])),
    ...own.slice(3).map((name, k) => ({ name, x: rightX[k], y: y1, hub: false })),
  ];
  // 45° bend from the fanned-out left end into the tight middle band.
  const d = `M${leftX[0]} ${y0}H${bendEnd - Math.abs(y1 - y0)}L${bendEnd} ${y1}H${stops[stops.length - 1].x}`;
  return { stops, d };
});

/** Every project as a line; shared technology as interchanges. */
export default function StackMap() {
  const { lang } = useLang();
  const [hover, setHover] = useState<number | null>(null);
  const [selected, setSelected] = useState<number | null>(null);
  const shown = hover ?? selected;
  const scroller = useRef<HTMLDivElement>(null);
  const [draw, setDraw] = useState<"" | "armed" | "drawn">("");

  // Lay the lines down the first time the map comes into view; reduced motion keeps it static.
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setDraw("armed");
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      setDraw("drawn");
      io.disconnect();
    }, { threshold: 0.35 });
    io.observe(scroller.current!);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const el = scroller.current!;
    // On phones, open on the interchanges rather than the line starts.
    if (innerWidth < 768) el.scrollLeft = 350;
    // Fade an edge only while there is more map beyond it.
    const updateFades = () => {
      const rest = el.scrollWidth - el.clientWidth - el.scrollLeft;
      el.style.setProperty("--fade-left", el.scrollLeft > 1 ? "40px" : "0px");
      el.style.setProperty("--fade-right", rest > 1 ? "40px" : "0px");
    };
    updateFades();
    el.addEventListener("scroll", updateFades, { passive: true });
    addEventListener("resize", updateFades);
    return () => {
      el.removeEventListener("scroll", updateFades);
      removeEventListener("resize", updateFades);
    };
  }, []);

  return (
    <div>
      <div className="mx-auto max-w-[1120px] border-t border-rule px-6 pt-14 md:pt-24">
        <h2 className="text-balance text-[1.6rem] font-bold leading-tight tracking-tight">{t(ui.map.title, lang)}</h2>
        <p className="mt-2.5 max-w-[62ch] text-[0.95rem] text-mute">{t(ui.map.desc, lang)}</p>
      </div>
      <div ref={scroller} className={`map-scroller map-${draw || "static"} mx-auto mt-4 max-w-[1392px] overflow-x-auto`} tabIndex={0} role="img" aria-label={t(ui.map.desc, lang)}>
        <svg viewBox="0 0 1440 610" className="mx-auto block h-auto w-full min-w-[1100px]" aria-hidden>
          {hubs.map((hub, k) => {
            const ys = projects.flatMap((p, i) => (p.tags.includes(hub) ? [midY(i)] : []));
            return (
              <g key={hub} className="map-interchange">
                <line x1={hubX[k]} x2={hubX[k]} y1={Math.min(...ys)} y2={Math.max(...ys)} className="map-link" />
                <text x={hubX[k]} y={Math.min(...ys) - 24} textAnchor="middle" className="map-hub">{hub}</text>
              </g>
            );
          })}
          {lines.map((l, i) => (
            <g
              key={i}
              className={`map-line ${shown !== null && shown !== i ? "dim" : ""}`}
              style={{ "--i": i } as React.CSSProperties}
              onMouseEnter={() => setHover(i)}
              onMouseLeave={() => setHover(null)}
              onClick={() => setSelected(selected === i ? null : i)}
            >
              <path d={l.d} pathLength={1} style={{ stroke: lineColors[i] }} className="map-track" />
              <path d={l.d} className="map-hit" />
              <circle cx={30} cy={leftY(i)} r={17} style={{ fill: lineColors[i] }} />
              <text x={30} y={leftY(i) + 6} textAnchor="middle" className="map-num" style={{ fill: lineInk[i] }}>{i + 1}</text>
              {l.stops.map((s) => (
                <g key={s.name} className="map-station">
                  <circle cx={s.x} cy={s.y} r={s.hub ? 10 : 7} className="map-stop" style={{ stroke: s.hub ? "var(--color-ink)" : lineColors[i] }} />
                  {!s.hub && <text x={s.x} y={s.y - 16} textAnchor="middle" className="map-name">{s.name}</text>}
                </g>
              ))}
            </g>
          ))}
        </svg>
      </div>

      <div className="mx-auto max-w-[1120px] px-6 pb-10 pt-4 md:pb-16">
        <div className="flex flex-wrap gap-1.5">
          {projects.map((p, i) => (
            <button
              key={p.title}
              aria-pressed={selected === i}
              onClick={() => setSelected(selected === i ? null : i)}
              onMouseEnter={() => setHover(i)}
              onMouseLeave={() => setHover(null)}
              onFocus={() => setHover(i)}
              onBlur={() => setHover(null)}
              className="inline-flex items-center gap-1.5 rounded-full border border-rule py-1 pl-1 pr-3 text-sm font-semibold transition-colors hover:border-ink aria-pressed:border-ink aria-pressed:bg-ink aria-pressed:text-paper"
            >
              <i className="grid h-[22px] w-[22px] place-items-center rounded-full text-xs font-extrabold not-italic" style={{ background: lineColors[i], color: lineInk[i] }}>{i + 1}</i>
              {p.title}
            </button>
          ))}
        </div>
        {/* Height is reserved so choosing a line never moves the page. */}
        <p className="mt-3 min-h-[1.65em] text-mute" aria-live="polite">
          {shown !== null && <><b className="text-ink">{projects[shown].title}</b> — {t(projects[shown].note, lang)}</>}
        </p>
      </div>
    </div>
  );
}
