import { Fragment, useEffect, useRef, type CSSProperties, type MouseEvent } from "react";
import { t, useLang } from "../i18n";
import { projectId, proofs, ui, type Proof } from "../data/content";
import { scaleNumbers } from "../rich";
import { useCards } from "./cards";
import { calm, useTween } from "./motion";
import { useTerrain } from "./terrain";

/** Brand marks for the outbound profile buttons; the logo already says the link leaves the site. */
export function GitHubMark() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
      <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z" />
    </svg>
  );
}

export function LinkedInMark() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
      <path d="M13.63 0H2.37A2.37 2.37 0 000 2.37v11.26A2.37 2.37 0 002.37 16h11.26A2.37 2.37 0 0016 13.63V2.37A2.37 2.37 0 0013.63 0zM4.9 13.4H2.53V6.03H4.9v7.37zM3.71 5a1.37 1.37 0 110-2.74 1.37 1.37 0 010 2.74zm9.75 8.4h-2.37V9.8c0-.86-.02-1.96-1.2-1.96-1.2 0-1.38.93-1.38 1.9v3.66H6.14V6.03h2.27v1.01h.03c.32-.6 1.09-1.23 2.24-1.23 2.4 0 2.84 1.58 2.84 3.63v3.96z" />
    </svg>
  );
}

function Chip({ proof, i }: { proof: Proof; i: number }) {
  const { lang } = useLang();
  const [k, start] = useTween(600, calm ? 1 : 0);
  const id = projectId(proof.project);

  // Count up as the chip pops in.
  useEffect(() => {
    if (!calm) start(800 + i * 120);
  }, [i, start]);

  // The link itself scrolls there; a throw has already cancelled the click.
  const open = (e: MouseEvent) => {
    if (e.defaultPrevented || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
    (document.getElementById(id) as HTMLDetailsElement).open = true;
  };

  return (
    <li style={{ "--r": i, "--d": `${700 + i * 120}ms` } as CSSProperties}>
      <a className="chip" href={`#${id}`} draggable={false} onClick={open}>
        <div className="chip-k"><span>{proof.project}</span><span>{t(proof.label, lang)}</span></div>
        <p className="chip-v">
          {proof.from && <><span className="was"><span className="from">{scaleNumbers(t(proof.from, lang), k)}</span> →</span> </>}
          <span className="to">{scaleNumbers(t(proof.to, lang), k)}</span>
        </p>
        <p className="chip-n">{t(proof.note, lang)}</p>
        {proof.race && (
          <div className="race" aria-hidden="true">
            {proof.race.map(({ label, s }) => (
              <Fragment key={s}>
                <span>{t(label, lang)}</span>
                <i><b data-s={s} /></i>
                {/* race.ts writes the running seconds into the empty span. */}
                <span className="s"><span />{t(ui.hero.seconds, lang)}</span>
              </Fragment>
            ))}
          </div>
        )}
      </a>
    </li>
  );
}

export default function Hero() {
  const { lang } = useLang();
  const list = useRef<HTMLUListElement>(null);
  const terrain = useRef<HTMLCanvasElement>(null);
  useCards(list);
  useTerrain(terrain);

  return (
    <div className="hero-shell" id="top">
      <div className="hero" id="hero">
        <canvas ref={terrain} className="terrain" aria-hidden="true" />
        <div className="hero-body frame">
          <div className="hero-copy">
            <p className="hero-eyebrow" style={{ "--i": 0 } as CSSProperties}>{t(ui.hero.eyebrow, lang)}</p>
            <h1 className="hero-name" style={{ "--i": 1 } as CSSProperties}>{t(ui.hero.name, lang)}</h1>
            <p className="hero-role" style={{ "--i": 2 } as CSSProperties}>{t(ui.hero.role, lang)}</p>
            <p className="hero-sub" style={{ "--i": 3 } as CSSProperties}>{t(ui.hero.sub, lang)}</p>
            <div className="hero-actions" style={{ "--i": 4 } as CSSProperties}>
              <a className="btn btn-white" href="#projects">{t(ui.hero.projects, lang)}</a>
              <a className="btn btn-ghost" href="https://github.com/dohyun06" target="_blank" rel="noopener"><GitHubMark />GitHub</a>
              <a className="btn btn-ghost" href="https://www.linkedin.com/in/dohyun06/" target="_blank" rel="noopener"><LinkedInMark />LinkedIn</a>
              <a className="btn btn-ghost" href="#contact">{t(ui.hero.contact, lang)}</a>
            </div>
          </div>
          <ul ref={list} className="proofs" aria-label={t(ui.hero.proofs, lang)}>
            {proofs.map((p, i) => <Chip key={i} proof={p} i={i} />)}
          </ul>
          <div className="proof-dots" aria-hidden="true">{proofs.map((_, i) => <i key={i} />)}</div>
        </div>
      </div>
    </div>
  );
}
