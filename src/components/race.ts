import { calm } from "./motion";

const LINGER = 1.5; // s a brief race stays after the slow bar ends

/** The two bars inside a card, drawn in real seconds. Undefined for cards without a race. */
export function makeRace(el: HTMLElement) {
  const bars = [...el.querySelectorAll<HTMLElement>(".race b")];
  if (!bars.length) return;
  const ends = bars.map((b) => Number(b.dataset.s)); // slowest first
  const secs = [...el.querySelectorAll<HTMLElement>(".race .s span")];
  let frame = 0;

  const race = {
    /** Ends by itself instead of waiting for the pointer or focus to leave. */
    brief: false,
    played: false,
    start(brief: boolean) {
      cancelAnimationFrame(frame);
      Object.assign(race, { brief, played: true });
      el.classList.add("racing");
      const t0 = performance.now();
      const draw = (now: number) => {
        const t = calm ? Infinity : Math.max(0, now - t0) / 1000;
        ends.forEach((end, j) => {
          const s = Math.min(t, end), text = s.toFixed(1);
          bars[j].style.transform = `scaleX(${s / ends[0]})`;
          if (secs[j].textContent !== text) secs[j].textContent = text;
        });
        if (t < ends[0] + (brief ? LINGER : 0)) frame = requestAnimationFrame(draw);
        else if (brief && !calm) race.stop();
      };
      draw(t0);
    },
    stop() {
      cancelAnimationFrame(frame);
      el.classList.remove("racing");
    },
  };
  return race;
}