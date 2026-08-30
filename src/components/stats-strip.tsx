import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "motion/react";

import { STATS } from "../lib/site-data";
import { Reveal } from "./reveal";

/** "3400+" 之类数字前缀在进入视口时做计数动画，非数字部分原样保留 */
function CountUp({ value }: { value: string }) {
  const match = /^(\d+)(.*)$/.exec(value);
  const target = match ? Number(match[1]) : null;
  const suffix = match?.[2] ?? "";
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reduceMotion = useReducedMotion();
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (target === null || !inView) return;
    if (reduceMotion) {
      setCurrent(target);
      return;
    }
    const duration = 900;
    const start = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - (1 - progress) ** 3;
      setCurrent(Math.round(target * eased));
      if (progress < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, target, reduceMotion]);

  if (target === null) {
    return <span ref={ref}>{value}</span>;
  }
  return <span ref={ref}>{current >= target ? value : `${current}${suffix}`}</span>;
}

export function StatsStrip() {
  return (
    <section className="border-y border-line">
      <Reveal className="shell grid gap-8 py-10 sm:grid-cols-3 sm:gap-6 sm:py-12">
        {STATS.map((stat, index) => (
          <div key={stat.label} className={index > 0 ? "sm:pl-6 sm:border-l sm:border-line" : undefined}>
            <p className="font-mono text-3xl font-semibold tracking-tight sm:text-4xl">
              <CountUp value={stat.value} />
            </p>
            <p className="mt-2 text-[15px] font-medium">{stat.label}</p>
            <p className="mt-1 text-sm text-muted">{stat.note}</p>
          </div>
        ))}
      </Reveal>
    </section>
  );
}
