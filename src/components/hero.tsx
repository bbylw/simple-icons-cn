import { motion, useReducedMotion } from "motion/react";

import { BrandIcon } from "./brand-icon";
import { Stagger } from "./reveal";
import { HERO, MOSAIC_SLUGS } from "../lib/site-data";
import { ICONS } from "../lib/icons.generated";

function IconWall() {
  const slugs = MOSAIC_SLUGS.slice(0, 30);
  const reduceMotion = useReducedMotion();

  return (
    <div className="grid grid-cols-6 gap-px overflow-hidden rounded-card border border-line bg-line">
      {slugs.map((slug, index) => (
        <motion.div
          key={slug}
          title={ICONS[slug]?.title}
          initial={reduceMotion ? false : { opacity: 0, scale: 0.55 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{
            duration: 0.45,
            delay: 0.18 + index * 0.028,
            ease: [0.16, 1, 0.3, 1],
          }}
          className="group flex aspect-square items-center justify-center bg-surface transition-colors hover:bg-sunken"
        >
          <BrandIcon
            slug={slug}
            size={22}
            brand
            className="transition-transform duration-200 ease-out group-hover:scale-125"
          />
        </motion.div>
      ))}
    </div>
  );
}

/** 标题里的重点短语用强调色突出 */
function Headline() {
  const { headline, accentPhrase } = HERO;
  if (!accentPhrase || !headline.includes(accentPhrase)) {
    return <>{headline}</>;
  }
  const [before, after] = headline.split(accentPhrase);
  return (
    <>
      {before}
      <span className="text-accent">{accentPhrase}</span>
      {after}
    </>
  );
}

export function Hero() {
  return (
    <section id="top">
      <div className="shell grid items-center gap-12 pb-14 pt-10 lg:grid-cols-12 lg:gap-10 lg:pb-24 lg:pt-24">
        <div className="lg:col-span-7">
          <Stagger>
            <h1 className="text-[2.25rem] font-semibold leading-[1.14] tracking-tight sm:text-[2.75rem] lg:text-[3.5rem]">
              <Headline />
            </h1>
            <p className="mt-6 max-w-[46ch] text-base leading-relaxed text-muted sm:text-lg">
              {HERO.subtext}
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <a href={HERO.primaryCta.href} className="btn-primary">
                {HERO.primaryCta.label}
              </a>
              <a
                href={HERO.secondaryCta.href}
                target="_blank"
                rel="noreferrer"
                className="btn-ghost"
              >
                {HERO.secondaryCta.label}
              </a>
            </div>
          </Stagger>
        </div>

        <div className="lg:col-span-5">
          <IconWall />
        </div>
      </div>
    </section>
  );
}
