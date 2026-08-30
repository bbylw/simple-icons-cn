import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";

import { BrandIcon } from "./brand-icon";
import { Reveal } from "./reveal";
import { LIBRARIES, LIBRARY_GROUPS, LIBRARIES_NOTE, REPO_COMPARE } from "../lib/site-data";
import type { LibraryGroup } from "../lib/site-data";

export function LibrariesSection() {
  const [group, setGroup] = useState<LibraryGroup | "all">("all");
  const reduceMotion = useReducedMotion();

  const visible = group === "all" ? LIBRARIES : LIBRARIES.filter((item) => item.group === group);

  return (
    <section
      id="libraries"
      className="shell scroll-mt-20 border-t border-line py-16 lg:py-24"
    >
      <Reveal>
        <h2 className="text-[1.75rem] font-semibold leading-tight tracking-tight sm:text-[2.25rem]">
          各语言与框架的封装
        </h2>
        <p className="mt-4 max-w-[62ch] text-base leading-relaxed text-muted">
          下面这些库把图标数据包装成了对应生态的组件或接口，用法与各自平台的习惯保持一致。
        </p>
      </Reveal>

      <Reveal delay={0.06} className="mt-8">
        <div role="group" aria-label="按平台筛选" className="flex flex-wrap gap-2">
          {LIBRARY_GROUPS.map((item) => (
            <button
              key={item.id}
              type="button"
              aria-pressed={item.id === group}
              onClick={() => setGroup(item.id)}
              className="chip"
            >
              {item.label}
            </button>
          ))}
        </div>
      </Reveal>

      <motion.ul
        key={group}
        initial={reduceMotion ? false : { opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        className="mt-6 grid gap-x-8 gap-y-1 sm:grid-cols-2 lg:grid-cols-3"
      >
        {visible.map((item) => (
          <li key={item.slug}>
            <a
              href={item.url}
              target="_blank"
              rel="noreferrer"
              className="group flex items-center gap-3 rounded-card px-3 py-3 transition-colors hover:bg-sunken"
            >
              <BrandIcon slug={item.slug} size={20} brand />
              <span className="min-w-0 truncate text-sm font-medium">{item.name}</span>
              <span className="ml-auto truncate font-mono text-xs text-muted">
                {item.author}
              </span>
            </a>
          </li>
        ))}
      </motion.ul>

      <Reveal delay={0.08}>
        <p className="mt-8 text-sm text-muted">
          {LIBRARIES_NOTE}
          <a
            href={REPO_COMPARE}
            target="_blank"
            rel="noreferrer"
            className="ml-1 font-medium text-accent underline underline-offset-4"
          >
            提交 PR
          </a>
        </p>
      </Reveal>
    </section>
  );
}
