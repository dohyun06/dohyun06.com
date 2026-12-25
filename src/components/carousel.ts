import type { Row } from "./cards";
import { calm } from "./motion";

const STEP = 6500; // ms between automatic moves
const GLIDE = 1100; // ms one move takes
const HOLD = 250; // ms of touch before a race replays, so a swipe does not start one

/** Narrow screens: a native scroll-snap row that moves on by itself until the visitor swipes or uses it. */
export function carousel(row: Row, signal: AbortSignal) {
  const { ul, cards } = row;
  const dots = [...ul.nextElementSibling!.children] as HTMLElement[];
  let stops = [0], timer = 0, frame = 0, dir = 1, onScreen = false;

  const at = () => stops.reduce((best, s, i) => (Math.abs(s - ul.scrollLeft) < Math.abs(stops[best] - ul.scrollLeft) ? i : best), 0);
  const mark = () => {
    const now = at();
    dots.forEach((d, i) => d.classList.toggle("on", i === now));
  };
  // The last cards share the end of the row, so there is one dot per reachable position, not per card.
  const measure = () => {
    const end = ul.scrollWidth - ul.clientWidth, first = cards[0].li.offsetLeft;
    stops = [];
    for (const { li } of cards) {
      const s = Math.min(li.offsetLeft - first, end);
      if (!stops.length || s - stops[stops.length - 1] > 1) stops.push(s);
    }
    dots.forEach((d, i) => { d.hidden = i >= stops.length; });
    mark();
  };

  const halt = () => {
    cancelAnimationFrame(frame);
    frame = 0;
    ul.style.scrollSnapType = "";
  };
  /** Browsers' own smooth scroll is too quick on phones. */
  const glide = (i: number) => {
    const x = ul.scrollLeft, t0 = performance.now();
    ul.style.scrollSnapType = "none"; // snapping would fight every frame
    const tick = (now: number) => {
      const k = Math.min(Math.max(now - t0, 0) / GLIDE, 1);
      ul.scrollLeft = x + ((stops[i] ?? x) - x) * k * k * (3 - 2 * k);
      if (k < 1) frame = requestAnimationFrame(tick); else halt();
    };
    frame = requestAnimationFrame(tick);
  };
  /** One card on, turning around at the ends. */
  const next = () => {
    const i = at();
    if (stops[i + dir] === undefined) dir = -dir;
    if (stops[i + dir] !== undefined) glide(i + dir);
  };

  let from: Touch | null = null, caught = false;
  const run = () => {
    clearInterval(timer);
    if (calm || row.touched || from || !onScreen || document.hidden || signal.aborted) return;
    timer = setInterval(next, STEP);
  };
  if (ul.contains(document.activeElement)) row.touched = true;
  const touch = () => { row.touched = true; run(); };
  // Safari does not focus a tapped link, so click is needed too.
  for (const type of ["focusin", "click"]) ul.addEventListener(type, touch, { signal });
  ul.addEventListener("wheel", (e) => { if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) touch(); }, { signal, passive: true });
  // Scrolling the page often starts on a card, so only a sideways swipe stops the row; any finger holds it.
  ul.addEventListener("touchstart", (e) => { from = e.touches[0]; run(); }, { signal, passive: true });
  ul.addEventListener("touchmove", (e) => {
    const to = e.touches[0];
    const dx = from ? Math.abs(to.clientX - from.clientX) : 0, dy = from ? Math.abs(to.clientY - from.clientY) : 0;
    if (!frame || dx <= 10 || dx <= dy) return;
    cancelAnimationFrame(frame);
    frame = 0;
    caught = true;
  }, { signal, passive: true });
  // Snapping back on between two stops would make the row jump, so it glides to the nearest one first.
  const settle = () => { if (caught) { caught = false; glide(at()); } };
  ul.addEventListener("touchend", (e) => {
    const to = e.changedTouches[0], dx = from ? Math.abs(to.clientX - from.clientX) : 0, dy = from ? Math.abs(to.clientY - from.clientY) : 0;
    from = null;
    settle();
    if (dx > 10 && dx > dy) touch(); else run();
  }, { signal, passive: true });
  ul.addEventListener("touchcancel", () => { from = null; settle(); run(); }, { signal, passive: true });
  ul.addEventListener("scroll", mark, { signal, passive: true });
  document.addEventListener("visibilitychange", run, { signal });

  const sizes = new ResizeObserver(measure);
  [ul, ...cards.map((c) => c.li)].forEach((el) => sizes.observe(el));
  const seen = new IntersectionObserver((entries) => { onScreen = entries.at(-1)!.isIntersecting; run(); }, { threshold: 0.5 });
  seen.observe(ul);

  // Not 1: fractional widths can keep a fully visible card just below it.
  const whole = new IntersectionObserver((entries) => entries.forEach(async (e) => {
    if (!e.isIntersecting) return;
    whole.unobserve(e.target);
    // The fast bar would be over before the card has popped in.
    await Promise.allSettled(e.target.getAnimations().map((a) => a.finished));
    if (!signal.aborted) cards.find((c) => c.li === e.target)!.race!.start(true);
  }), { threshold: 0.98 });

  for (const { el, li, race } of cards) {
    if (!race) continue;
    if (!calm && !race.played) whole.observe(li);
    let hold = 0;
    el.addEventListener("pointerdown", (e) => {
      if (e.pointerType !== "mouse") hold = setTimeout(() => race.start(true), HOLD);
    }, { signal });
    for (const type of ["pointerup", "pointercancel", "pointerleave"]) el.addEventListener(type, () => clearTimeout(hold), { signal });
  }

  signal.addEventListener("abort", () => {
    clearInterval(timer);
    halt();
    sizes.disconnect();
    seen.disconnect();
    whole.disconnect();
  });
}