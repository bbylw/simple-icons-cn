import { useEffect, useMemo, useState } from "react";
import { MagnifyingGlass } from "@phosphor-icons/react";

import { CodeBlock } from "./code-block";
import { buildCdnUrl, fieldError } from "../lib/cdn";
import { ICONS } from "../lib/icons.generated";
import { readableBrandColor } from "../lib/color";
import { useTheme } from "../lib/theme";

const PRESET_SLUGS = ["github", "figma", "react", "nodedotjs", "simpleicons"];

type Status = "loading" | "ready" | "error" | "timeout";

const isHex = (value: string) => /^#([0-9a-fA-F]{6})$/.test(value.trim());

export function CdnPlayground() {
  const [slug, setSlug] = useState("github");
  const [color, setColor] = useState("");
  const [darkColor, setDarkColor] = useState("");
  const [autoViewBox, setAutoViewBox] = useState(false);
  const [status, setStatus] = useState<Status>("loading");
  const { theme } = useTheme();

  const slugMessage = fieldError("slug", slug);
  const colorMessage = fieldError("color", color);
  const darkColorMessage = fieldError("color", darkColor);

  const hasInputError = Boolean(slugMessage || colorMessage || darkColorMessage);

  const normalizedSlug = slug.trim();
  // 预设与常见 slug 直接用内置数据渲染，不依赖外部网络；
  // 内置数据没有的 slug 才回退到 CDN 图片
  const localIcon = !slugMessage ? ICONS[normalizedSlug] : undefined;

  // 与真实 CDN 行为一致：文档处于深色模式时使用深色参数
  const colorValue = (theme === "dark" && darkColor.trim()) || color.trim();

  const url = useMemo(
    () => buildCdnUrl({ slug, color, darkColor, autoViewBox }),
    [slug, color, darkColor, autoViewBox],
  );

  // CDN 回退路径加 6 秒超时：网络不可达时给出明确提示，而不是永远转骨架
  useEffect(() => {
    if (localIcon || hasInputError) return;
    setStatus("loading");
    const timer = window.setTimeout(() => {
      setStatus((current) => (current === "loading" ? "timeout" : current));
    }, 6000);
    return () => window.clearTimeout(timer);
  }, [url, localIcon, hasInputError]);

  const snippet = `<img height="32" width="32" src="${url}" />`;

  return (
    <div className="overflow-hidden rounded-card border border-line bg-surface">
      <div className="grid lg:grid-cols-[300px_minmax(0,1fr)]">
        <div className="playground-canvas flex min-w-0 flex-col items-center justify-center gap-4 border-b border-line bg-surface px-6 py-10 lg:border-b-0 lg:border-r">
          <div className="relative flex h-22 w-22 items-center justify-center">
            {hasInputError ? (
              <div className="flex h-full w-full items-center justify-center rounded-card border border-dashed border-line px-2 text-center text-xs text-muted">
                等待输入正确
              </div>
            ) : localIcon ? (
              <svg
                key={`${normalizedSlug}-${colorValue}-${theme}`}
                width={88}
                height={88}
                viewBox={localIcon.viewBox}
                role="img"
                aria-label={`${localIcon.title} 图标预览`}
              >
                <path
                  d={localIcon.path}
                  fill={(() => {
                    const raw = colorValue || `#${localIcon.hex}`;
                    // 深色主题下，对过暗的 hex 做提亮（关键词颜色保留原值）
                    if (theme === "dark" && /^#[0-9a-fA-F]{6}$/.test(raw)) {
                      return readableBrandColor(raw, "dark");
                    }
                    return raw;
                  })()}
                />
              </svg>
            ) : (
              <>
                {status === "loading" ? (
                  <div className="absolute inset-0 animate-pulse rounded-card bg-surface" />
                ) : null}
                {/* 不能用 display:none 或 loading=lazy：不可见的懒加载图片永远不会发起请求 */}
                <img
                  key={url}
                  src={url}
                  alt={`${normalizedSlug || "Simple Icons"} 图标预览`}
                  width={88}
                  height={88}
                  onLoad={() => setStatus("ready")}
                  onError={() => setStatus("error")}
                  className={`h-22 w-22 transition-opacity duration-300 ${
                    status === "ready" ? "opacity-100" : "opacity-0"
                  }`}
                />
                {status === "error" || status === "timeout" ? (
                  <div className="absolute inset-0 flex flex-col items-center justify-center gap-1 rounded-card border border-dashed border-line bg-surface px-2 text-center">
                    <MagnifyingGlass size={18} className="text-muted" />
                    <span className="text-xs text-muted">
                      {status === "error" ? "没有这个图标" : "CDN 连接超时"}
                    </span>
                  </div>
                ) : null}
              </>
            )}
          </div>

          <div className="text-center">
            <p className="font-mono text-xs">{normalizedSlug || "未选择图标"}</p>
            <p className="mt-1.5 text-xs leading-relaxed text-muted">
              预览由内置图标数据渲染
              <br />
              生成的链接指向官方 CDN
            </p>
          </div>
        </div>

        <div className="grid min-w-0 content-start gap-5 p-5 sm:p-6">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="field-label" htmlFor="cdn-slug">
                图标 slug
              </label>
              <input
                id="cdn-slug"
                className="field-input"
                value={slug}
                onChange={(event) => setSlug(event.target.value)}
                placeholder="github"
                autoComplete="off"
                spellCheck={false}
                aria-invalid={Boolean(slugMessage)}
              />
              {slugMessage ? (
                <p className="mt-1.5 text-xs text-accent">{slugMessage}</p>
              ) : (
                <p className="field-hint">小写品牌名，完整列表见官方 slugs.md</p>
              )}
            </div>

            <div>
              <label className="field-label" htmlFor="cdn-color">
                浅色模式颜色
              </label>
              <div className="flex gap-2">
                <input
                  id="cdn-color"
                  className="field-input"
                  value={color}
                  onChange={(event) => setColor(event.target.value)}
                  placeholder="留空用品牌色"
                  autoComplete="off"
                  spellCheck={false}
                  aria-invalid={Boolean(colorMessage)}
                />
                <input
                  type="color"
                  aria-label="选择浅色模式颜色"
                  value={isHex(color) ? color.trim() : "#111111"}
                  onChange={(event) => setColor(event.target.value)}
                  className="h-10.5 w-11 shrink-0 cursor-pointer rounded-card border border-line bg-surface p-1"
                />
              </div>
              {colorMessage ? (
                <p className="mt-1.5 text-xs text-accent">{colorMessage}</p>
              ) : (
                <p className="field-hint">十六进制或 CSS 颜色关键字</p>
              )}
            </div>

            <div>
              <label className="field-label" htmlFor="cdn-dark-color">
                深色模式颜色
              </label>
              <div className="flex gap-2">
                <input
                  id="cdn-dark-color"
                  className="field-input"
                  value={darkColor}
                  onChange={(event) => setDarkColor(event.target.value)}
                  placeholder="跟随系统深色模式"
                  autoComplete="off"
                  spellCheck={false}
                  aria-invalid={Boolean(darkColorMessage)}
                />
                <input
                  type="color"
                  aria-label="选择深色模式颜色"
                  value={isHex(darkColor) ? darkColor.trim() : "#111111"}
                  onChange={(event) => setDarkColor(event.target.value)}
                  className="h-10.5 w-11 shrink-0 cursor-pointer rounded-card border border-line bg-surface p-1"
                />
              </div>
              {darkColorMessage ? (
                <p className="mt-1.5 text-xs text-accent">{darkColorMessage}</p>
              ) : (
                <p className="field-hint">填写后，系统处于深色模式时生效</p>
              )}
            </div>

            <div className="flex flex-col justify-end gap-3">
              <label className="flex items-center gap-2.5 text-sm">
                <input
                  type="checkbox"
                  checked={autoViewBox}
                  onChange={(event) => setAutoViewBox(event.target.checked)}
                  className="h-4 w-4 rounded border-line"
                  style={{ accentColor: "var(--accent)" }}
                />
                使用自动 viewBox
              </label>
              <p className="field-hint">
                非正方形图标也会按高度对齐，适合并排展示多个品牌。
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs text-muted">试试</span>
            {PRESET_SLUGS.map((preset) => (
              <button
                key={preset}
                type="button"
                aria-pressed={slug === preset}
                onClick={() => setSlug(preset)}
                className="chip chip-sm"
              >
                {preset}
              </button>
            ))}
          </div>

          <CodeBlock code={snippet} lang="html" caption="生成的代码" />
        </div>
      </div>
    </div>
  );
}
