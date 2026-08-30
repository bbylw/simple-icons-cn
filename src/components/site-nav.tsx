import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { List, Moon, Sun, X } from "@phosphor-icons/react";

import { BrandIcon } from "./brand-icon";
import { REPO, NAV_ITEMS } from "../lib/site-data";
import { useTheme } from "../lib/theme";

/** 参与滚动高亮的区块，顶部区域（hero + 统计带）不点亮任何导航项 */
const SECTION_IDS = ["top", "cdn", "install", "extensions", "libraries", "contribute"];

export function SiteNav() {
  const { theme, toggle } = useTheme();
  const [open, setOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string | null>(null);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  // 滚动时高亮视口中部对应的导航项
  useEffect(() => {
    const sections = SECTION_IDS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => el !== null,
    );
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id === "top" ? null : entry.target.id);
          }
        }
      },
      // 只看视口 40%–60% 这条带，避免相邻区块同时命中
      { rootMargin: "-40% 0px -40% 0px" },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-[color-mix(in_srgb,var(--paper)_86%,transparent)] backdrop-blur-md">
      <div className="shell flex h-16 items-center justify-between gap-6">
        <a href="#top" className="flex shrink-0 items-center gap-2.5">
          <BrandIcon slug="simpleicons" size={24} brand />
          <span className="text-[15px] font-semibold tracking-tight">
            Simple Icons
            <span className="ml-1.5 font-normal text-muted">中文指南</span>
          </span>
        </a>

        <nav className="hidden items-center gap-7 lg:flex" aria-label="主导航">
          {NAV_ITEMS.map((item) => {
            const active = !item.external && item.href === `#${activeSection}`;
            return (
              <a
                key={item.href}
                href={item.href}
                target={item.external ? "_blank" : undefined}
                rel={item.external ? "noreferrer" : undefined}
                aria-current={active ? "true" : undefined}
                className={`text-sm transition-colors ${
                  active ? "text-ink" : "text-muted hover:text-ink"
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-1">
          <a
            href={REPO}
            target="_blank"
            rel="noreferrer"
            className="hidden items-center gap-2 rounded-card px-3 py-2 text-sm text-muted transition-colors hover:bg-sunken hover:text-ink sm:flex"
          >
            <BrandIcon slug="github" size={18} />
            GitHub
          </a>

          <button
            type="button"
            onClick={toggle}
            aria-label={theme === "dark" ? "切换到浅色模式" : "切换到深色模式"}
            className="flex h-9 w-9 items-center justify-center rounded-card text-muted transition-colors hover:bg-sunken hover:text-ink"
          >
            {/* 双图标旋转交叉淡入，切换主题时有明确的动效反馈 */}
            <span className="relative block h-[18px] w-[18px]">
              <Sun
                size={18}
                className={`absolute inset-0 transition-all duration-300 motion-reduce:transition-none ${
                  theme === "dark"
                    ? "rotate-90 scale-0 opacity-0"
                    : "rotate-0 scale-100 opacity-100"
                }`}
              />
              <Moon
                size={18}
                className={`absolute inset-0 transition-all duration-300 motion-reduce:transition-none ${
                  theme === "dark"
                    ? "rotate-0 scale-100 opacity-100"
                    : "-rotate-90 scale-0 opacity-0"
                }`}
              />
            </span>
          </button>

          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "收起导航菜单" : "展开导航菜单"}
            className="flex h-9 w-9 items-center justify-center rounded-card text-muted transition-colors hover:bg-sunken hover:text-ink lg:hidden"
          >
            {open ? <X size={20} /> : <List size={20} />}
          </button>
        </div>
      </div>

      <AnimatePresence initial={false}>
        {open ? (
          <motion.nav
            id="mobile-nav"
            aria-label="移动端导航"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden border-t border-line lg:hidden"
          >
            <div className="shell grid gap-1 py-3">
              {NAV_ITEMS.map((item) => {
                const active = !item.external && item.href === `#${activeSection}`;
                return (
                  <a
                    key={item.href}
                    href={item.href}
                    target={item.external ? "_blank" : undefined}
                    rel={item.external ? "noreferrer" : undefined}
                    onClick={() => setOpen(false)}
                    className={`rounded-card px-3 py-2.5 text-sm transition-colors ${
                      active ? "bg-sunken text-ink" : "text-muted hover:bg-sunken hover:text-ink"
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}
              <a
                href={REPO}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 rounded-card px-3 py-2.5 text-sm text-muted transition-colors hover:bg-sunken hover:text-ink sm:hidden"
              >
                <BrandIcon slug="github" size={18} />
                GitHub 仓库
              </a>
            </div>
          </motion.nav>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
