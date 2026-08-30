import { Reveal } from "./reveal";
import { CONTRIBUTE, CONTRIBUTE_LINKS } from "../lib/site-data";

export function ContributeSection() {
  return (
    <section
      id="contribute"
      className="scroll-mt-20 border-t border-line bg-sunken py-16 lg:py-24"
    >
      <div className="shell grid gap-10 lg:grid-cols-12 lg:gap-12">
        <Reveal className="lg:col-span-5">
          <h2 className="text-[1.75rem] font-semibold leading-tight tracking-tight sm:text-[2.25rem]">
            {CONTRIBUTE.headline}
          </h2>
          <p className="mt-4 max-w-[46ch] text-base leading-relaxed text-muted">
            {CONTRIBUTE.body}
          </p>
          <a
            href={CONTRIBUTE.cta.href}
            target="_blank"
            rel="noreferrer"
            className="btn-primary mt-8"
          >
            {CONTRIBUTE.cta.label}
          </a>
        </Reveal>

        <Reveal delay={0.08} className="lg:col-span-7">
          <ul className="grid gap-1">
            {CONTRIBUTE_LINKS.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                  className="block rounded-card px-3 py-4 transition-colors hover:bg-surface"
                >
                  <span className="block text-[15px] font-medium">{link.label}</span>
                  <span className="mt-1 block text-sm leading-relaxed text-muted">
                    {link.desc}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
