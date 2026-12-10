import { useCallback, useEffect, useRef, useState } from "react";

export const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
/** Pointer touches (parallax, spotlight, magnetic pull) only for mice and trackpads. */
export const fine = !calm && matchMedia("(pointer: fine)").matches;

/** Eased 0..1 progress that runs once per `start(delay)`; starts at `from` until then. */
export function useTween(ms: number, from: number) {
  const [k, setK] = useState(from);
  const timer = useRef(0);
  const frame = useRef(0);

  useEffect(() => () => {
    clearTimeout(timer.current);
    cancelAnimationFrame(frame.current);
  }, []);

  const start = useCallback((delay: number) => {
    const run = () => {
      cancelAnimationFrame(frame.current); // a restart replaces a count still running
      setK(0);
      const t0 = performance.now();
      const step = (now: number) => {
        const p = Math.min(1, (now - t0) / ms);
        setK(1 - Math.pow(1 - p, 3));
        if (p < 1) frame.current = requestAnimationFrame(step);
      };
      frame.current = requestAnimationFrame(step);
    };
    if (delay > 0) timer.current = setTimeout(run, delay);
    else run();
  }, [ms]);

  return [k, start] as const;
}

const revealed = ".rail-h, .intro, .about p, .stats li, .project, .timeline li, .skills > div, .close-h, .close-p, .mail, .contact .links";
const lined = ".projects, .timeline, .skills, .stats";
const pulled = ".btn, .p-link";

/** Page-wide motion: scroll reveal, hairlines drawn on scroll, and a <=4px magnetic pull on primary links. */
export function usePageMotion() {
  useEffect(() => {
    if (calm) return;
    const off: (() => void)[] = [];

    if ("IntersectionObserver" in window) {
      // Hidden states are armed here, after render, so content never depends on this script to show.
      const io = new IntersectionObserver((entries) => entries.forEach((e) => {
        if (!e.isIntersecting) return;
        const el = e.target as HTMLElement;
        if (el.dataset.line !== undefined) el.dataset.line = "in";
        else el.dataset.reveal = "in";
      }), { rootMargin: "0px 0px -8% 0px" });
      // Re-arm only once an element is fully below the viewport, so scrolling back down replays it
      // while anything still on screen or above it stays put.
      const rearm = new IntersectionObserver((entries) => entries.forEach((e) => {
        if (e.isIntersecting || e.boundingClientRect.top <= 0) return;
        const el = e.target as HTMLElement;
        if (el.dataset.line !== undefined) el.dataset.line = "";
        else el.dataset.reveal = "";
      }));
      document.querySelectorAll<HTMLElement>(revealed).forEach((el) => {
        if (el.dataset.reveal === undefined) el.dataset.reveal = "";
        el.style.setProperty("--i", String(Array.prototype.indexOf.call(el.parentNode!.children, el)));
        io.observe(el);
        rearm.observe(el);
      });
      document.querySelectorAll<HTMLElement>(lined).forEach((el) => {
        if (el.dataset.line === undefined) el.dataset.line = "";
        io.observe(el);
        rearm.observe(el);
      });
      off.push(() => { io.disconnect(); rearm.disconnect(); });
    }

    if (fine) {
      const root = document.documentElement;
      root.classList.add("spot");
      const move = (e: PointerEvent) => {
        const el = (e.target as Element).closest?.<HTMLElement>(pulled);
        if (!el) return;
        const r = el.getBoundingClientRect();
        const dx = (e.clientX - r.left) / r.width - 0.5;
        const dy = (e.clientY - r.top) / r.height - 0.5;
        el.style.translate = `${(dx * 8).toFixed(1)}px ${(dy * 8).toFixed(1)}px`;
      };
      const out = (e: PointerEvent) => {
        const el = (e.target as Element).closest?.<HTMLElement>(pulled);
        if (el && !el.contains(e.relatedTarget as Node | null)) el.style.translate = "";
      };
      document.addEventListener("pointermove", move);
      document.addEventListener("pointerout", out);
      off.push(() => {
        root.classList.remove("spot");
        document.removeEventListener("pointermove", move);
        document.removeEventListener("pointerout", out);
      });
    }

    return () => off.forEach((f) => f());
  }, []);
}
