import { useEffect, type RefObject } from "react";
import { advance, clamp, newBody, release, speed, T, wake, type Body, type Field, type Sample } from "../physics";
import { calm } from "./motion";

/** A race draws real seconds; `ends` are the finish times, slowest first. */
type Race = { t: number; touch: boolean; ends: number[]; bars: HTMLElement[]; secs: HTMLElement[] };
type Card = Body & { el: HTMLElement; li: HTMLElement; race?: Race };

function draw(card: Card) {
  const { t, ends, bars, secs } = card.race!;
  ends.forEach((end, j) => {
    const s = calm ? end : Math.min(t, end), text = s.toFixed(1);
    bars[j].style.transform = `scaleX(${s / end})`;
    if (secs[j].textContent !== text) secs[j].textContent = text;
  });
}

/** Proof cards that can be thrown around `.hero`, and the speed race inside them. Positions never touch React state. */
export function useCards(list: RefObject<HTMLUListElement | null>) {
  useEffect(() => {
    const ul = list.current!;
    const hero = ul.closest<HTMLElement>(".hero")!;
    const off = new AbortController();
    const cards = [...ul.children].map((li, i): Card => {
      const el = li.firstElementChild as HTMLElement;
      const bars = [...el.querySelectorAll<HTMLElement>(".race b")];
      return {
        ...newBody(i), el, li: li as HTMLElement,
        race: bars.length ? { t: -1, touch: false, ends: bars.map((b) => Number(b.dataset.s)), bars, secs: [...el.querySelectorAll<HTMLElement>(".race .s span")] } : undefined,
      };
    });
    const field: Field = { w: 0, h: 0, drift: 1, bodies: cards, ghosts: new Set() };
    let top = 1;

    const measure = () => {
      field.w = hero.clientWidth; field.h = hero.clientHeight;
      field.drift = matchMedia("(max-width: 900px)").matches ? 0.3 : 1;
      for (const c of cards) {
        // Offsets ignore transforms, so the entrance, the scroll-out and flying cards never skew them.
        let x = 0, y = 0;
        for (let n: HTMLElement | null = c.li; n && n !== hero; n = n.offsetParent as HTMLElement | null) { x += n.offsetLeft; y += n.offsetTop; }
        // A card in flight keeps its place on screen when its home moves.
        if (c.mode !== "home") { c.x += c.hx - x; c.tx += c.hx - x; c.y += c.hy - y; c.ty += c.hy - y; }
        c.hx = x; c.hy = y; c.w = c.li.offsetWidth; c.h = c.li.offsetHeight;
      }
    };

    const start = (c: Card, touch: boolean) => {
      if (!c.race) return;
      Object.assign(c.race, { t: 0, touch });
      c.el.classList.add("racing");
      draw(c);
    };
    const stop = (c: Card) => {
      if (!c.race) return;
      c.race.t = -1;
      c.el.classList.remove("racing");
    };

    for (const c of cards) {
      const { el } = c;
      const on = <K extends keyof HTMLElementEventMap>(type: K, fn: (e: HTMLElementEventMap[K]) => void) =>
        el.addEventListener(type, fn, { signal: off.signal });
      let grab: { id: number; sx: number; sy: number; x: number; y: number; far: number; caught: boolean; touch: boolean; log: Sample[] } | null = null;
      let thrown = false;

      // Relative to the list, which moves with the page and with the hero's scroll-out transform.
      const at = (e: PointerEvent): Sample => {
        const r = ul.getBoundingClientRect();
        return { t: e.timeStamp, x: e.clientX - r.left, y: e.clientY - r.top };
      };
      const drop = () => { grab = null; el.classList.remove("held"); };
      const cancel = () => {
        if (!grab) return;
        drop();
        c.vx = c.vy = 0; c.mode = "return";
      };

      on("pointerenter", (e) => { if (e.pointerType === "mouse" && !grab) start(c, false); });
      on("pointerleave", (e) => { if ((calm || e.pointerType === "mouse") && !el.matches(":focus-visible")) stop(c); });
      on("focus", () => { if (el.matches(":focus-visible") && !grab) start(c, false); });
      on("blur", () => { if (!c.race?.touch && !el.matches(":hover")) stop(c); });

      on("pointerdown", (e) => {
        if (!e.isPrimary || e.button) return;
        const touch = e.pointerType !== "mouse";
        if (touch) start(c, true);
        thrown = false;
        if (calm) return;
        // Catching a moving card is a catch, not a request to open the project.
        const caught = speed(c) > 60;
        wake(c, "held");
        c.vx = c.vy = 0; c.tx = c.x; c.ty = c.y;
        c.li.style.zIndex = String(++top);
        const p = at(e);
        grab = { id: e.pointerId, sx: p.x, sy: p.y, x: c.hx + c.x - p.x, y: c.hy + c.y - p.y, far: 0, caught, touch, log: [p] };
        el.setPointerCapture(e.pointerId);
        el.classList.add("held");
      });
      on("pointermove", (e) => {
        if (!grab || e.pointerId !== grab.id) return;
        const p = at(e), { log } = grab;
        grab.far = Math.max(grab.far, Math.hypot(p.x - grab.sx, p.y - grab.sy));
        c.tx = clamp(grab.x + p.x, 0, field.w - c.w) - c.hx;
        c.ty = clamp(grab.y + p.y, 0, field.h - c.h) - c.hy;
        // Two samples always stay, so slow devices with sparse move events can still throw.
        log.push(p);
        while (log.length > 2 && p.t - log[0].t > T.sampleMs) log.shift();
      });
      on("pointerup", (e) => {
        if (!grab || e.pointerId !== grab.id) return;
        const { far, caught, log } = grab;
        drop();
        thrown = caught || far >= T.clickPx;
        if (far >= T.clickPx) release(c, log, e.timeStamp);
        else { c.vx = c.vy = 0; c.mode = caught ? "free" : "return"; }
      });
      on("pointercancel", (e) => { if (e.pointerId === grab?.id) cancel(); });
      on("lostpointercapture", (e) => { if (e.pointerId === grab?.id) cancel(); });
      // A long press would otherwise open the link menu and end the drag.
      on("contextmenu", (e) => { if (grab?.touch) e.preventDefault(); else cancel(); });
      // The link does the scrolling; detail 0 is the keyboard.
      on("click", (e) => { if (e.detail && thrown) e.preventDefault(); });
    }

    let frame = 0, last = 0;
    const tick = (now: number) => {
      const real = last ? (now - last) / 1000 : 0;
      last = now;
      if (real) advance(field, now / 1000, Math.min(real, 0.05));
      for (const c of cards) {
        c.el.style.transform = `translate3d(${(c.x + c.dx).toFixed(2)}px, ${(c.y + c.dy).toFixed(2)}px, 0) rotate(${c.rot.toFixed(2)}deg)`;
        if (!c.race || c.race.t < 0) continue;
        c.race.t += real; // unclamped: the race is wall-clock time
        draw(c);
        if (c.race.touch && c.race.t > c.race.ends[0] + T.touchLinger) stop(c);
      }
      frame = requestAnimationFrame(tick);
    };
    const sizes = new ResizeObserver(measure);
    // The browser already pauses frames in a hidden tab.
    const seen = new IntersectionObserver((entries) => {
      cancelAnimationFrame(frame);
      last = 0;
      if (entries.at(-1)!.isIntersecting) frame = requestAnimationFrame(tick);
    });
    if (!calm) {
      measure();
      [hero, ul, ...cards.map((c) => c.li)].forEach((el) => sizes.observe(el));
      seen.observe(hero);
    }

    return () => {
      off.abort();
      sizes.disconnect();
      seen.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [list]);
}
