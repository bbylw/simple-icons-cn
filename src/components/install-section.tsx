import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";

import { CodeBlock } from "./code-block";
import { Reveal } from "./reveal";
import { INSTALL_TABS } from "../lib/site-data";

export function InstallSection() {
  const [activeId, setActiveId] = useState(INSTALL_TABS[0].id);
  const reduceMotion = useReducedMotion();
  const tab = INSTALL_TABS.find((item) => item.id === activeId) ?? INSTALL_TABS[0];

  return (
    <section
      id="install"
      className="scroll-mt-20 border-y border-line bg-sunken py-16 lg:py-24"
    >
      <div className="shell">
        <Reveal>
          <h2 className="text-[1.75rem] font-semibold leading-tight tracking-tight sm:text-[2.25rem]">
            装进你的项目
          </h2>
          <p className="mt-4 max-w-[62ch] text-base leading-relaxed text-muted">
            除了 CDN，图标库还提供 npm 与 Packagist 分发，社区维护了字体版本。选择与你构建流程最接近的一种方式。
          </p>
        </Reveal>

        <Reveal delay={0.06} className="mt-8">
          <div role="group" aria-label="安装方式" className="flex flex-wrap gap-2">
            {INSTALL_TABS.map((item) => (
              <button
                key={item.id}
                type="button"
                aria-pressed={item.id === tab.id}
                onClick={() => setActiveId(item.id)}
                className="chip"
              >
                {item.label}
              </button>
            ))}
          </div>
        </Reveal>

        <motion.div
          key={tab.id}
          initial={reduceMotion ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="mt-8 grid gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-10"
        >
          <div>
            <p className="text-[15px] leading-relaxed text-muted">{tab.summary}</p>
            <ol className="mt-6 grid gap-4">
              {tab.steps.map((step, index) => (
                <li key={step} className="flex gap-3.5">
                  <span className="mt-[3px] font-mono text-xs text-accent">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="text-sm leading-relaxed">{step}</span>
                </li>
              ))}
            </ol>
          </div>

          <div className="grid min-w-0 content-start gap-3">
            <CodeBlock code={tab.sample.code} lang={tab.sample.lang} caption={tab.sample.label} />
            <p className="text-xs leading-relaxed text-muted">{tab.footNote}</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
