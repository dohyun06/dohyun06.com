import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from "react";
import { t, useLang } from "../i18n";
import { proofs, ui, type Proof } from "../data/content";
import { scaleNumbers } from "../rich";
import { calm, fine, useTween } from "./motion";

/** Up-right arrow for links that leave the site. */
export function Arrow() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <path d="M3 11l8-8M5 3h6v6" />
    </svg>
  );
}

const drift = [26, 31, 23, 29];
const depth = [1, 0.55, 0.8, 0.45];

function Chip({ proof, i }: { proof: Proof; i: number }) {
  const { lang } = useLang();
  const [k, start] = useTween(600, calm ? 1 : 0);

  // Count up as the chip pops in.
  useEffect(() => {
    if (!calm) start(800 + i * 120);
  }, [i, start]);

  return (
    <li className="chip" style={{ "--r": i, "--d": `${700 + i * 120}ms`, "--dur": `${drift[i]}s` } as CSSProperties}>
      <div className="chip-k"><span>{proof.project}</span><span>{t(proof.label, lang)}</span></div>
      <p className="chip-v">
        {proof.from && <><span className="from">{scaleNumbers(t(proof.from, lang), k)}</span> → </>}
        <span className="to">{scaleNumbers(t(proof.to, lang), k)}</span>
      </p>
      <p className="chip-n">{t(proof.note, lang)}</p>
    </li>
  );
}

export default function Hero() {
  const { lang } = useLang();
  const list = useRef<HTMLUListElement>(null);
  const [settled, setSettled] = useState(false);

  // After the entrance the chips only drift, so a re-render never replays the pop-in.
  useEffect(() => {
    const id = setTimeout(() => setSettled(true), 700 + 3 * 120 + 500);
    return () => clearTimeout(id);
  }, []);

  const parallax = (e: PointerEvent) => {
    if (innerWidth <= 900) return;
    const x = e.clientX / innerWidth - 0.5;
    const y = e.clientY / innerHeight - 0.5;
    [...list.current!.children].forEach((c, i) => {
      (c as HTMLElement).style.setProperty("--px", `${(x * 16 * depth[i]).toFixed(1)}px`);
      (c as HTMLElement).style.setProperty("--py", `${(y * 16 * depth[i]).toFixed(1)}px`);
    });
  };

  return (
    <div className="hero-shell" id="top">
      <div className="hero" id="hero" onPointerMove={fine ? parallax : undefined}>
        <div className="hero-body frame">
          <div className="hero-copy">
            <p className="hero-eyebrow" style={{ "--i": 0 } as CSSProperties}>{t(ui.hero.eyebrow, lang)}</p>
            <h1 className="hero-name" style={{ "--i": 1 } as CSSProperties}>{t(ui.hero.name, lang)}</h1>
            <p className="hero-role" style={{ "--i": 2 } as CSSProperties}>{t(ui.hero.role, lang)}</p>
            <p className="hero-sub" style={{ "--i": 3 } as CSSProperties}>{t(ui.hero.sub, lang)}</p>
            <div className="hero-actions" style={{ "--i": 4 } as CSSProperties}>
              <a className="btn btn-ghost" href="https://github.com/dohyun06" target="_blank" rel="noopener">GitHub<Arrow /></a>
              <a className="btn btn-ghost" href="https://www.linkedin.com/in/dohyun06/" target="_blank" rel="noopener">LinkedIn<Arrow /></a>
              <a className="btn btn-ghost" href="https://blog.dohyun06.com">{t(ui.meta.blog, lang)}</a>
              <a className="btn btn-ghost" href="/cv">CV</a>
              <a className="btn btn-white" href="#contact">{t(ui.hero.contact, lang)}</a>
            </div>
          </div>
          <ul ref={list} className={settled ? "proofs settled" : "proofs"} aria-label={t(ui.hero.proofs, lang)}>
            {proofs.map((p, i) => <Chip key={i} proof={p} i={i} />)}
          </ul>
        </div>
      </div>
    </div>
  );
}
