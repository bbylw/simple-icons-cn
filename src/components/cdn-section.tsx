import { Warning } from "@phosphor-icons/react";

import { CodeBlock } from "./code-block";
import { CdnPlayground } from "./cdn-playground";
import { Reveal } from "./reveal";
import { CDN_SAMPLES, DISCLAIMER, DISCLAIMER_TEXT } from "../lib/site-data";

export function CdnSection() {
  return (
    <section id="cdn" className="shell scroll-mt-20 py-16 lg:py-24">
      <Reveal>
        <h2 className="text-[1.75rem] font-semibold leading-tight tracking-tight sm:text-[2.25rem]">
          用 CDN 直接引用
        </h2>
        <p className="mt-4 max-w-[62ch] text-base leading-relaxed text-muted">
          图标同时由 jsDelivr、unpkg 和官方 CDN 分发。官方 CDN 支持在 URL 里直接指定颜色，浅色与深色模式可以各设一个值。
          版本号建议锁定主版本，用 latest 能一直拿到更新，但图标一旦被移除就会返回 404。
        </p>

        <div className="mt-8 flex flex-col gap-3 rounded-card bg-accent-soft p-4 sm:flex-row sm:items-start sm:gap-4">
          <Warning size={20} weight="fill" className="mt-0.5 shrink-0 text-accent" />
          <p className="text-sm leading-relaxed">
            {DISCLAIMER_TEXT}
            <a
              href={DISCLAIMER}
              target="_blank"
              rel="noreferrer"
              className="ml-1 whitespace-nowrap font-medium text-accent underline underline-offset-4"
            >
              阅读官方声明
            </a>
          </p>
        </div>
      </Reveal>

      <Reveal delay={0.08} className="mt-10">
        <CdnPlayground />
      </Reveal>

      <div className="mt-6 grid gap-4 lg:grid-cols-2">
        {CDN_SAMPLES.map((sample, index) => (
          <Reveal
            key={sample.label}
            delay={index * 0.06}
            className={index === 0 ? "min-w-0 lg:col-span-2" : "min-w-0"}
          >
            <CodeBlock code={sample.code} lang={sample.lang} caption={sample.label} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}
