import { useEffect, type RefObject } from "react";
import { ease } from "../physics";
import { grid, LEVELS, project, type Scene } from "../relief";
import { calm } from "./motion";

/** The dot terrain on the hero's background. Drawn on a canvas, never through React state. */
export function useTerrain(ref: RefObject<HTMLCanvasElement | null>) {
  useEffect(() => {
    const canvas = ref.current!, ctx = canvas.getContext("2d")!;
    const hero = canvas.closest<HTMLElement>(".hero")!, copy = hero.querySelector<HTMLElement>(".hero-copy")!;
    const narrow = matchMedia("(max-width: 900px)");
    const all = new AbortController();
    const { signal } = all;
    const full = grid(72, 31), sparse = grid(44, 24);
    const look = { x: 0, y: 0, o: 0 }, mouse = { x: 0, y: 0, in: false };
    const scene: Scene = { w: 0, h: 0, copy: { x0: 0, y0: 0, x1: 0, y1: 0 }, look };
    let clock = 0, dpr = 0;

    const draw = () => {
      const d = narrow.matches ? sparse : full;
      project(d, scene, clock);
      ctx.clearRect(0, 0, scene.w, scene.h);
      for (let l = 1; l <= LEVELS; l++) {
        ctx.globalAlpha = l / LEVELS;
        ctx.beginPath();
        for (let i = 0; i < d.n; i++) if (d.level[i] === l) { ctx.moveTo(d.px[i] + d.r[i], d.py[i]); ctx.arc(d.px[i], d.py[i], d.r[i], 0, 2 * Math.PI); }
        ctx.fill();
      }
    };
    const paint = () => { ctx.fillStyle = getComputedStyle(hero).getPropertyValue("--field-dot"); };
    const measure = () => {
      const { width, height } = canvas.getBoundingClientRect();
      dpr = Math.min(devicePixelRatio, 2);
      scene.w = width; scene.h = height;
      canvas.width = Math.round(width * dpr); canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      // Relative to its parent, whose scroll-out transform would skew the numbers.
      const body = copy.parentElement!, b = body.getBoundingClientRect(), c = copy.getBoundingClientRect();
      const x = body.offsetLeft - b.left, y = body.offsetTop - b.top, range = document.createRange();
      // The lines are full-width blocks; only their text says how wide the copy looks.
      const right = Math.max(...[...copy.children].map((el) => { range.selectNodeContents(el); return range.getBoundingClientRect().right; }));
      scene.copy = { x0: c.left + x, y0: c.top + y, x1: right + x, y1: c.bottom + y };
      paint(); // resizing a canvas resets its state
      draw();
    };

    let frame = 0, last = 0;
    const tick = (now: number) => {
      const dt = last ? Math.min((now - last) / 1000, 0.05) : 0;
      last = now;
      if (dpr !== Math.min(devicePixelRatio, 2)) measure(); // another monitor can change it without a resize
      clock += dt;
      if (mouse.in) {
        const k = look.o < 0.02 ? 1 : ease(6, dt); // a new hill starts under the pointer
        look.x += (mouse.x - look.x) * k; look.y += (mouse.y - look.y) * k;
      }
      look.o += ((mouse.in ? 1 : 0) - look.o) * ease(3, dt);
      draw();
      frame = requestAnimationFrame(tick);
    };

    const sizes = new ResizeObserver(measure);
    [hero, copy].forEach((el) => sizes.observe(el));
    // Another language or font can change the text width without resizing any box.
    const words = new MutationObserver(measure);
    words.observe(copy, { childList: true, characterData: true, subtree: true });
    document.fonts.addEventListener("loadingdone", measure, { signal });
    const theme = new MutationObserver(() => { paint(); draw(); });
    theme.observe(document.documentElement, { attributeFilter: ["saved-theme"] });

    const seen = new IntersectionObserver((entries) => {
      cancelAnimationFrame(frame);
      last = 0;
      if (entries.at(-1)!.isIntersecting) frame = requestAnimationFrame(tick);
    });
    if (!calm) {
      hero.addEventListener("pointermove", (e) => {
        if (e.pointerType !== "mouse") return;
        const r = hero.getBoundingClientRect();
        mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top; mouse.in = true;
      }, { signal });
      hero.addEventListener("pointerleave", () => { mouse.in = false; }, { signal });
      seen.observe(hero);
    }

    return () => {
      all.abort();
      [sizes, words, theme, seen].forEach((o) => o.disconnect());
      cancelAnimationFrame(frame);
    };
  }, [ref]);
}