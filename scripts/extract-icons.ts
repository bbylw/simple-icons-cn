/**
 * 从 simple-icons 数据包中挑出本站用到的图标，生成 src/lib/icons.generated.ts。
 * 这样运行期不必打包全部 3400 个图标，也没有外部图片请求。
 * 用法：pnpm icons（Node 26 原生运行 TypeScript，无需额外加载器）
 */
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

import { MOSAIC_SLUGS, EXTENSIONS, LIBRARIES } from "../src/lib/site-data.ts";

type RawIcon = { title: string; slug: string; hex: string };

const here = dirname(fileURLToPath(import.meta.url));
const pkg = join(here, "..", "node_modules", "simple-icons");

const data: RawIcon[] = JSON.parse(readFileSync(join(pkg, "data", "simple-icons.json"), "utf8"));

/** 界面自身要用的图标，不出现在任何清单里 */
const EXTRA_SLUGS = ["simpleicons", "github", "npm", "jsdelivr", "unpkg"];

const wanted = new Set<string>([
  ...MOSAIC_SLUGS,
  ...EXTENSIONS.map((e) => e.slug),
  ...LIBRARIES.map((l) => l.slug),
  ...EXTRA_SLUGS,
]);

type Picked = { title: string; hex: string; viewBox: string; path: string };
const picked = new Map<string, Picked>();

for (const meta of data) {
  if (!wanted.has(meta.slug)) continue;
  const file = join(pkg, "icons", `${meta.slug}.svg`);
  if (!existsSync(file)) continue;
  const svg = readFileSync(file, "utf8");
  const viewBox = /viewBox="([^"]+)"/.exec(svg)?.[1] ?? "0 0 24 24";
  // 少数图标由多条路径组成，按顺序合并，描边规则与官方保持一致
  const paths = [...svg.matchAll(/<path[^>]*\sd="([^"]+)"/g)].map((m) => m[1]);
  if (paths.length === 0) continue;
  picked.set(meta.slug, {
    title: meta.title,
    hex: meta.hex,
    viewBox,
    path: paths.join(" "),
  });
}

const missing = [...wanted].filter((slug) => !picked.has(slug));
if (missing.length > 0) {
  console.error("这些 slug 在 simple-icons 中不存在：", missing.join(", "));
  process.exit(1);
}

const escape = (value: string) => value.replace(/\\/g, "\\\\").replace(/'/g, "\\'");

const entries = [...picked.entries()]
  .sort((a, b) => a[0].localeCompare(b[0]))
  .map(([slug, icon]) => {
    return `  ${slug}: { title: '${escape(icon.title)}', hex: '${icon.hex}', viewBox: '${icon.viewBox}', path: '${escape(icon.path)}' },`;
  })
  .join("\n");

const count = picked.size;
const bytes = [...picked.values()].reduce((sum, icon) => sum + icon.path.length, 0);

const out = `// 由 scripts/extract-icons.ts 自动生成，请勿手动编辑。
// 数据来源：simple-icons npm 包（CC0），共 ${count} 个图标，路径数据约 ${(bytes / 1024).toFixed(1)} KB。

export type IconData = {
  title: string;
  hex: string;
  viewBox: string;
  path: string;
};

export const ICONS: Record<string, IconData> = {
${entries}
};
`;

const target = join(here, "..", "src", "lib", "icons.generated.ts");
writeFileSync(target, out, "utf8");

console.log(`已写入 ${target}`);
console.log(`图标 ${count} 个，路径数据 ${(bytes / 1024).toFixed(1)} KB`);
