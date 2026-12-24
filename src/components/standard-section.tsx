import { CodeBlock } from "./code-block";
import { Reveal } from "./reveal";
import { STANDARD } from "../lib/site-data";

export function StandardSection() {
  return (
    <section id="standard" className="shell scroll-mt-20 py-16 lg:py-24">
      <Reveal>
        <h2 className="text-[1.75rem] font-semibold leading-tight tracking-tight sm:text-[2.25rem]">
          {STANDARD.headline}
        </h2>
        <p className="mt-4 max-w-[62ch] text-base leading-relaxed text-muted">
          {STANDARD.body}
        </p>
      </Reveal>

      <div className="mt-8 grid gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-10">
        <Reveal className="grid content-start gap-3">
          {STANDARD.links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-between gap-3 rounded-card border border-line bg-surface px-4 py-3 text-sm font-medium transition-colors hover:border-accent hover:text-accent"
            >
              {link.label}
            </a>
          ))}
          <p className="mt-2 text-xs leading-relaxed text-muted">{STANDARD.footNote}</p>
        </Reveal>

        <Reveal delay={0.06} className="min-w-0">
          <CodeBlock
            code={STANDARD.sample.code}
            lang={STANDARD.sample.lang}
            caption={STANDARD.sample.label}
          />
        </Reveal>
      </div>
    </section>
  );
}
