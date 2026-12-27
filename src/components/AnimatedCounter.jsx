/** @format */

import { useEffect, useRef, useState } from "react";

export function AnimatedCounter({
  start = 0,
  end = 100,
  duration = 1750,
  delay = 0,
  suffix = "",
  prefix = "",
  formatCommas = false,
  active = true,
  className = "",
}) {
  const [current, setCurrent] = useState(start);
  const rafRef = useRef(null);
  const timerRef = useRef(null);

  useEffect(() => {
    if (!active) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (prefersReduced) {
      setCurrent(end);
      return;
    }

    const run = () => {
      const t0 = performance.now();
      const delta = end - start;

      const step = (now) => {
        const p = Math.min((now - t0) / duration, 1);
        // Accelerating quartic curve: slow launch -> fast mid-sweep -> soft settle
        const eased =
          p < 0.5 ? 8 * p * p * p * p : 1 - Math.pow(-2 * p + 2, 4) / 2;

        setCurrent(Math.round(start + delta * eased));

        if (p < 1) {
          rafRef.current = requestAnimationFrame(step);
        }
      };

      rafRef.current = requestAnimationFrame(step);
    };

    if (delay > 0) {
      timerRef.current = setTimeout(run, delay);
    } else {
      run();
    }

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [start, end, duration, delay, active]);

  const display =
    formatCommas ? current.toLocaleString("en-US") : String(current);

  return (
    <span className={`tabular-nums inline-block ${className}`}>
      {prefix}
      {display}
      {suffix}
    </span>
  );
}
