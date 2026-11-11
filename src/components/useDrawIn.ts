import { useEffect, useState, type RefObject } from "react";

const reduced = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Lines lay themselves down on entering the viewport and reset once fully off screen, so they draw again on return. */
export function useDrawIn(ref: RefObject<Element | null>) {
  const [state, setState] = useState(() => (reduced() ? "static" : "armed"));

  useEffect(() => {
    if (reduced()) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.intersectionRatio >= 0.35) setState("drawn");
        else if (!e.isIntersecting) setState("armed");
      },
      { threshold: [0, 0.35] },
    );
    io.observe(ref.current!);
    return () => io.disconnect();
  }, [ref]);

  return `draw-${state}`;
}
