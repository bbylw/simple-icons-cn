import { BrandIcon } from "./brand-icon";
import { Reveal } from "./reveal";
import { EXTENSIONS, REPO_COMPARE } from "../lib/site-data";

export function ExtensionsSection() {
  return (
    <section id="extensions" className="shell scroll-mt-20 py-16 lg:py-24">
      <Reveal>
        <h2 className="text-[1.75rem] font-semibold leading-tight tracking-tight sm:text-[2.25rem]">
          装进你常用的工具
        </h2>
        <p className="mt-4 max-w-[62ch] text-base leading-relaxed text-muted">
          社区把整套图标接进了设计、建模与效率工具，安装后可以直接在这些工具里搜索品牌名插入图标。
        </p>
      </Reveal>

      <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {EXTENSIONS.map((item, index) => (
          <li key={item.slug}>
            <Reveal delay={index * 0.04} className="h-full">
              <div className="group relative flex h-full flex-col rounded-card border border-line bg-surface p-5 transition-[transform,border-color] duration-200 hover:-translate-y-0.5 hover:border-accent">
                <BrandIcon slug={item.slug} size={28} brand />
                <h3 className="mt-4 text-[15px] font-medium">
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noreferrer"
                    className="after:absolute after:inset-0 after:content-['']"
                  >
                    {item.name}
                  </a>
                </h3>
                <p className="mt-1.5 text-sm text-muted">
                  由{" "}
                  <a
                    href={item.authorUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="relative z-10 underline decoration-line underline-offset-2 transition-colors hover:text-accent"
                  >
                    {item.author}
                  </a>{" "}
                  维护
                </p>
                <span className="mt-auto inline-flex items-center pt-5 text-xs text-muted transition-colors group-hover:text-accent">
                  打开链接
                </span>
              </div>
            </Reveal>
          </li>
        ))}
      </ul>

      <Reveal delay={0.1}>
        <p className="mt-8 text-sm text-muted">
          你也在维护某个扩展？
          <a
            href={REPO_COMPARE}
            target="_blank"
            rel="noreferrer"
            className="ml-1 font-medium text-accent underline underline-offset-4"
          >
            提交 PR 把它加进清单
          </a>
        </p>
      </Reveal>
    </section>
  );
}
