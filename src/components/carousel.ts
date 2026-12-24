import type { Row } from "./cards";
import { calm } from "./motion";

const STEP = 4000; // ms between automatic moves
const HOLD = 250; // ms of touch before a race replays, so a swipe does not start one

/** Narrow screens: a native scroll-snap row that moves on by itself until the visitor touches it. */
export function carousel(row: Row, signal: AbortSignal) {
  const { ul, cards } = row;
  const dots = [...ul.nextElementSibling!.children] as HTMLElement[];
  let stops = [0], timer = 0, onScreen = false;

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

  const run = () => {
    clearInterval(timer);
    if (calm || row.touched || !onScreen || document.hidden || signal.aborted) return;
    timer = setInterval(() => ul.scrollTo({ left: stops[(at() + 1) % stops.length], behavior: "smooth" }), STEP);
  };
  if (ul.contains(document.activeElement)) row.touched = true;
  const touch = () => { row.touched = true; run(); };
  for (const type of ["pointerdown", "wheel", "focusin"]) ul.addEventListener(type, touch, { signal, passive: true });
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
    sizes.disconnect();
    seen.disconnect();
    whole.disconnect();
  });
}