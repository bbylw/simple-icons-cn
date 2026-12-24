export const REPO = "https://github.com/simple-icons/simple-icons";
export const REPO_COMPARE = "https://github.com/simple-icons/simple-icons/compare";
export const OFFICIAL_SITE = "https://simpleicons.org";
export const DISCLAIMER =
  "https://github.com/simple-icons/simple-icons/blob/develop/DISCLAIMER.md";
export const CONTRIBUTING =
  "https://github.com/simple-icons/simple-icons/blob/develop/CONTRIBUTING.md";
export const SLUGS_DOC =
  "https://github.com/simple-icons/simple-icons/blob/master/slugs.md";
export const STANDARD_HOME = "https://standard.simpleicons.org/";

export type NavItem = { label: string; href: string; external?: boolean };

export const NAV_ITEMS: NavItem[] = [
  { label: "CDN 用法", href: "#cdn" },
  { label: "安装接入", href: "#install" },
  { label: "格式规范", href: "#standard" },
  { label: "工具扩展", href: "#extensions" },
  { label: "语言生态", href: "#libraries" },
  { label: "参与贡献", href: "#contribute" },
  { label: "官网", href: OFFICIAL_SITE, external: true },
];

export const HERO = {
  headline: "3400 多个品牌图标，一条链接就能用",
  /** 标题中用强调色突出的短语 */
  accentPhrase: "一条链接",
  subtext:
    "Simple Icons 收录全球流行品牌的官方 SVG 图标，免费开源，可按品牌色或自定义颜色渲染。",
  primaryCta: { label: "查看 CDN 用法", href: "#cdn" },
  secondaryCta: { label: "在 GitHub 打开", href: REPO },
};

/** 首屏图标墙上出现的品牌 slug，颜色取自各自的品牌色 */
export const MOSAIC_SLUGS = [
  "github",
  "figma",
  "react",
  "nodedotjs",
  "typescript",
  "python",
  "rust",
  "go",
  "docker",
  "kubernetes",
  "swift",
  "kotlin",
  "flutter",
  "android",
  "apple",
  "googlechrome",
  "firefox",
  "dropbox",
  "notion",
  "linear",
  "vercel",
  "tailwindcss",
  "postgresql",
  "redis",
  "mongodb",
  "graphql",
  "vite",
  "blender",
  "unity",
  "spotify",
  "netflix",
  "discord",
  "npm",
  "git",
];

export const STATS = [
  { value: "3400+", label: "品牌 SVG 图标", note: "每周随新版本增加" },
  { value: "24", label: "单图标画布尺寸", note: "24 × 24 网格，统一视觉重量" },
  { value: "19", label: "官方收录的语言库", note: "覆盖前端、服务端与文档工具" },
];

export const DISCLAIMER_TEXT =
  "使用这些图标前，请先阅读官方的法律声明。品牌图标的商标权归各自品牌所有，Simple Icons 仅提供图形本身。";

export type CodeSample = { label: string; lang: "html" | "js" | "shell" | "php"; code: string };

export const CDN_SAMPLES: CodeSample[] = [
  {
    label: "jsDelivr / unpkg",
    lang: "html",
    code: `<img height="32" width="32" src="https://cdn.jsdelivr.net/npm/simple-icons@v16/icons/simpleicons.svg" />
<img height="32" width="32" src="https://unpkg.com/simple-icons@v16/icons/simpleicons.svg" />`,
  },
  {
    label: "自定义颜色",
    lang: "html",
    code: `<img height="32" width="32" src="https://cdn.simpleicons.org/simpleicons" />
<img height="32" width="32" src="https://cdn.simpleicons.org/simpleicons/hotpink" />
<img height="32" width="32" src="https://cdn.simpleicons.org/simpleicons/hotpink/pink" />`,
  },
  {
    label: "自动 viewBox",
    lang: "html",
    code: `<img height="20" src="https://cdn.simpleicons.org/github?viewbox=auto" />
<img height="20" src="https://cdn.simpleicons.org/simpleicons?viewbox=auto" />
<img height="20" src="https://cdn.simpleicons.org/awesomelists?viewbox=auto" />`,
  },
];

export type InstallTab = {
  id: string;
  label: string;
  summary: string;
  steps: string[];
  sample: CodeSample;
  footNote: string;
};

export const INSTALL_TABS: InstallTab[] = [
  {
    id: "npm",
    label: "npm",
    summary: "图标数据随包发布，所有图标从一个入口导入。建议配合支持 tree shaking 的打包工具使用。",
    steps: [
      "安装包：npm install simple-icons",
      "按 slug 导入单个图标，命名规则为 si 加上大写的 slug",
      "使用支持 tree shaking 的打包工具移除未引用的图标代码",
    ],
    sample: {
      label: "node",
      lang: "js",
      code: `// 按 slug 导入，例如 simpleicons 对应 siSimpleicons
import { siSimpleicons } from "simple-icons";
// CommonJS 写法
const { siSimpleicons } = require("simple-icons");

console.log(siSimpleicons);
// {
//   title: "Simple Icons",
//   slug: "simpleicons",
//   hex: "111111",
//   source: "https://simpleicons.org/",
//   svg: "<svg role=\\"img\\" viewBox=\\"0 0 24 24\\" ...>...</svg>",
//   path: "M12 12v-1.5c-2.484 ...",
//   guidelines: "https://simpleicons.org/styleguide",
//   license: { type: "...", url: "https://example.com/" }
// }

// 需要遍历全部图标时
import * as icons from "simple-icons";

// 类型定义随包发布
import type { SimpleIcon } from "simple-icons";`,
    },
    footNote:
      "guidelines 与 license 字段可能为空：尚未收录品牌使用规范或许可信息的图标会返回 undefined。",
  },
  {
    id: "php",
    label: "Composer",
    summary: "PHP 侧通过 Packagist 分发，安装后直接读取包内的 SVG 文件。",
    steps: [
      "安装包：composer require simple-icons/simple-icons",
      "用 slug 拼出图标文件路径",
      "读取文件内容并输出到模板",
    ],
    sample: {
      label: "php",
      lang: "php",
      code: `<?php
// 按 slug 读取单个图标
echo file_get_contents('path/to/package/icons/simpleicons.svg');

// 输出
// <svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">...</svg>
?>`,
    },
    footNote: "包内 icons 目录以 slug 命名，与官网及 npm 包的命名保持一致。",
  },
  {
    id: "font",
    label: "字体",
    summary: "需要以字体方式使用时，可以改用社区维护的字体分发版本。",
    steps: [
      "字体分发由 simple-icons-font 项目独立维护",
      "适合在不支持内联 SVG 的场景里按字符引用图标",
      "版本号与图标库主版本保持同步节奏",
    ],
    sample: {
      label: "html",
      lang: "html",
      code: `<!-- 字体分发仓库 -->
<!-- https://github.com/simple-icons/simple-icons-font -->

<i class="simple-icons simple-icons--github"></i>`,
    },
    footNote: "字体方案由独立仓库维护，图标新增与更新节奏可能略晚于主仓库。",
  },
  {
    id: "download",
    label: "直接下载",
    summary: "不接入任何构建工具时，可以直接从官网下载单个 SVG 文件。",
    steps: [
      "打开 simpleicons.org 并找到需要的品牌",
      "点击该图标的下载按钮，下载会自动开始",
      "把 SVG 放进项目的静态资源目录即可引用",
    ],
    sample: {
      label: "html",
      lang: "html",
      code: `<img height="32" width="32" src="/icons/github.svg" alt="GitHub" />`,
    },
    footNote: "官网同时提供搜索与颜色预览，适合临时取用少量图标。",
  },
];

export type StandardBlock = {
  headline: string;
  body: string;
  links: { label: string; href: string }[];
  sample: CodeSample;
  footNote: string;
};

export const STANDARD: StandardBlock = {
  headline: "把自己的图标换成同一种格式",
  body:
    "Simple Icons Standard 是一套规范与工具链，把任意 SVG 转换成与本站一致的 24 × 24 单路径画布，这样自有图标和收录图标可以用同一个组件渲染。",
  links: [
    { label: "规范与说明", href: STANDARD_HOME },
    { label: "在线体验", href: "https://standard.simpleicons.org/playground/" },
    { label: "CLI 与构建接入", href: "https://standard.simpleicons.org/integration/" },
  ],
  sample: {
    label: "vite",
    lang: "js",
    code: `// 转换为单路径的 SVG 字符串
import svg from "./camera.svg?singlepath";

// 只取路径数据，等价于 siSimpleicons.path
import path from "./camera.svg?singlepath&path";

// 拆成按区域划分的路径数组，可分别改色或做动画
import areas from "./camera.svg?singlepath&areas";`,
  },
  footNote:
    "先按文档启用对应的构建集成，再给 SVG 导入加参数即可完成转换，原文件不会被改写。areas 会按阅读顺序自动排序，环形图标则按顺时针排列。",
};

export type Extension = {
  name: string;
  slug: string;
  url: string;
  author: string;
  authorUrl: string;
};

/** 第三方工具扩展，官方 README 中收录的清单 */
export const EXTENSIONS: Extension[] = [
  {
    name: "Await 小组件",
    slug: "await",
    url: "https://awaitwidget.com/simple-icons",
    author: "LitoMore",
    authorUrl: "https://github.com/LitoMore",
  },
  {
    name: "Blender 插件",
    slug: "blender",
    url: "https://github.com/mondeja/simple-icons-blender",
    author: "mondeja",
    authorUrl: "https://github.com/mondeja",
  },
  {
    name: "Boxy SVG 图标库",
    slug: "boxysvg",
    url: "https://boxy-svg.com/ideas/298/simple-icons-library-provider",
    author: "Jarek",
    authorUrl: "https://boxy-svg.com/profiles/0000000000/jarek",
  },
  {
    name: "Drawio 图标库",
    slug: "diagramsdotnet",
    url: "https://github.com/mondeja/simple-icons-drawio",
    author: "mondeja",
    authorUrl: "https://github.com/mondeja",
  },
  {
    name: "Figma 插件",
    slug: "figma",
    url: "https://www.figma.com/community/plugin/1149614463603005908",
    author: "LitoMore",
    authorUrl: "https://github.com/LitoMore",
  },
  {
    name: "Jekyll 插件",
    slug: "jekyll",
    url: "https://github.com/pirafrank/jekyll-simple-icons",
    author: "pirafrank",
    authorUrl: "https://github.com/pirafrank",
  },
  {
    name: "Kando 图标主题",
    slug: "kando",
    url: "https://kando.menu/icon-themes#built-in-icon-themes",
    author: "Schneegans",
    authorUrl: "https://github.com/Schneegans",
  },
  {
    name: "Miro 应用",
    slug: "miro",
    url: "https://miro.com/marketplace/brand-icons/",
    author: "LitoMore",
    authorUrl: "https://github.com/LitoMore",
  },
  {
    name: "Raycast 扩展",
    slug: "raycast",
    url: "https://www.raycast.com/litomore/simple-icons",
    author: "LitoMore",
    authorUrl: "https://github.com/LitoMore",
  },
  {
    name: "Stream Deck 图标包",
    slug: "elgato",
    url: "https://github.com/mackenly/simple-icons-stream-deck",
    author: "mackenly",
    authorUrl: "https://github.com/mackenly",
  },
  {
    name: "Typst 包",
    slug: "typst",
    url: "https://typst.app/universe/package/sicons",
    author: "cscnk52",
    authorUrl: "https://github.com/cscnk52",
  },
  {
    name: "Webflow 应用",
    slug: "webflow",
    url: "https://webflow.com/apps/detail/simple-icons",
    author: "diegoliv",
    authorUrl: "https://github.com/diegoliv",
  },
];

export type LibraryGroup = "frontend" | "backend" | "other";

export type Library = {
  name: string;
  slug: string;
  url: string;
  author: string;
  authorUrl: string;
  group: LibraryGroup;
};

export const LIBRARY_GROUPS: { id: LibraryGroup | "all"; label: string }[] = [
  { id: "all", label: "全部" },
  { id: "frontend", label: "前端与文档" },
  { id: "backend", label: "服务端" },
  { id: "other", label: "其他平台" },
];

/** 第三方语言与框架库，官方 README 中收录的清单 */
export const LIBRARIES: Library[] = [
  {
    name: "Angular 包",
    slug: "angular",
    url: "https://github.com/gridatek/semantic-icons/tree/main/libs/simple-icons",
    author: "gridatek",
    authorUrl: "https://github.com/gridatek",
    group: "frontend",
  },
  {
    name: "Astro 包",
    slug: "astro",
    url: "https://github.com/dzeiocom/simple-icons-astro",
    author: "Aviortheking",
    authorUrl: "https://github.com/aviortheking",
    group: "frontend",
  },
  {
    name: "Elm 包",
    slug: "elm",
    url: "https://package.elm-lang.org/packages/agj/elm-simple-icons/latest/",
    author: "agj",
    authorUrl: "https://github.com/agj",
    group: "frontend",
  },
  {
    name: "Flutter 包",
    slug: "flutter",
    url: "https://github.com/jlnrrg/simple_icons",
    author: "jlnrrg",
    authorUrl: "https://github.com/jlnrrg",
    group: "other",
  },
  {
    name: "Framer 组件",
    slug: "framer",
    url: "https://github.com/LitoMore/simple-icons-framer",
    author: "LitoMore",
    authorUrl: "https://github.com/LitoMore",
    group: "frontend",
  },
  {
    name: "Hugo 模块",
    slug: "hugo",
    url: "https://github.com/foo-dogsquared/hugo-mod-simple-icons",
    author: "foo-dogsquared",
    authorUrl: "https://github.com/foo-dogsquared",
    group: "frontend",
  },
  {
    name: "React 包",
    slug: "react",
    url: "https://github.com/icons-pack/react-simple-icons",
    author: "wootsbot",
    authorUrl: "https://github.com/wootsbot",
    group: "frontend",
  },
  {
    name: "Svelte 包",
    slug: "svelte",
    url: "https://github.com/icons-pack/svelte-simple-icons",
    author: "wootsbot",
    authorUrl: "https://github.com/wootsbot",
    group: "frontend",
  },
  {
    name: "Vue 3 包",
    slug: "vuedotjs",
    url: "https://github.com/wyatt-herkamp/vue3-simple-icons",
    author: "wyatt-herkamp",
    authorUrl: "https://github.com/wyatt-herkamp",
    group: "frontend",
  },
  {
    name: "Blazor NuGet 包",
    slug: "blazor",
    url: "https://github.com/TimeWarpEngineering/timewarp-simple-icons",
    author: "TimeWarpEngineering",
    authorUrl: "https://github.com/TimeWarpEngineering",
    group: "backend",
  },
  {
    name: "Django 包",
    slug: "django",
    url: "https://github.com/M4p4/django-simple-icons",
    author: "M4p4",
    authorUrl: "https://github.com/M4p4",
    group: "backend",
  },
  {
    name: "Go 包",
    slug: "go",
    url: "https://pkg.go.dev/github.com/dimmerz92/go-icons",
    author: "dimmerz92",
    authorUrl: "https://github.com/dimmerz92",
    group: "backend",
  },
  {
    name: "Java 库",
    slug: "openjdk",
    url: "https://github.com/silentsoft/simpleicons4j",
    author: "silentsoft",
    authorUrl: "https://github.com/silentsoft",
    group: "backend",
  },
  {
    name: "Kirby 插件",
    slug: "kirby",
    url: "https://github.com/runxel/kirby3-simpleicons",
    author: "runxel",
    authorUrl: "https://github.com/runxel",
    group: "backend",
  },
  {
    name: "Laravel 包",
    slug: "laravel",
    url: "https://github.com/ublabs/blade-simple-icons",
    author: "adrian-ub",
    authorUrl: "https://github.com/adrian-ub",
    group: "backend",
  },
  {
    name: "Python wheel",
    slug: "python",
    url: "https://github.com/carstencodes/simplepycons",
    author: "carstencodes",
    authorUrl: "https://github.com/carstencodes",
    group: "backend",
  },
  {
    name: "Ruby gem",
    slug: "rubygems",
    url: "https://rubygems.org/gems/simple-icons-rails",
    author: "the-pew-inc",
    authorUrl: "https://github.com/the-pew-inc",
    group: "backend",
  },
  {
    name: "Rust crate",
    slug: "rust",
    url: "https://crates.io/crates/simpleicons-rs",
    author: "cscnk52",
    authorUrl: "https://github.com/cscnk52",
    group: "backend",
  },
  {
    name: "LaTeX 包",
    slug: "latex",
    url: "https://github.com/ineshbose/simple-icons-latex",
    author: "ineshbose",
    authorUrl: "https://github.com/ineshbose",
    group: "other",
  },
];

export const LIBRARIES_NOTE =
  "清单只保留至少跟进到上一个主版本的库。如果你的库未收录，提交 PR 后会被加入。";

export type ContributeLink = {
  label: string;
  desc: string;
  href: string;
};

export const CONTRIBUTE_LINKS: ContributeLink[] = [
  {
    label: "新手任务",
    desc: "标记为 good first issue 的开放问题，适合第一次提交。",
    href: "https://github.com/simple-icons/simple-icons/issues?q=is%3Aopen+label%3A%22good+first+issue%22+-linked%3Apr",
  },
  {
    label: "新增与更新图标",
    desc: "提交新的品牌图标，或更新已有图标的数据与路径。",
    href: "https://github.com/simple-icons/simple-icons/issues?q=is%3Aissue+is%3Aopen+label%3A%22new+icon%22%2C%22update+icon%2Fdata%22",
  },
  {
    label: "代码与打包",
    desc: "仓库脚本、类型定义与发布流程相关的问题。",
    href: "https://github.com/simple-icons/simple-icons/issues?q=is%3Aissue+is%3Aopen+label%3Adocs%2Cmeta%2Cpackage+-linked%3Apr",
  },
  {
    label: "文档",
    desc: "补全说明、修正示例、翻译与排版问题。",
    href: "https://github.com/simple-icons/simple-icons/issues?q=is%3Aopen+is%3Aissue+label%3Adocs+-linked%3Apr",
  },
];

export const CONTRIBUTE = {
  headline: "从改一个图标数据开始",
  body:
    "贡献方式写在仓库的 CONTRIBUTING.md 里，包含图标格式要求、slug 命名规则和提交流程。图标相关的改动需要同时给出来源链接。",
  cta: { label: "阅读贡献指南", href: CONTRIBUTING },
};

export const FOOTER = {
  tagline: "3400 多个品牌 SVG 图标，免费开源，每周更新。",
  columns: [
    {
      title: "开始使用",
      links: [
        { label: "CDN 直链", href: "#cdn" },
        { label: "npm 包", href: "#install" },
        { label: "Composer 包", href: "#install" },
        { label: "官方站点", href: OFFICIAL_SITE },
      ],
    },
    {
      title: "生态",
      links: [
        { label: "工具扩展", href: "#extensions" },
        { label: "语言与框架库", href: "#libraries" },
        { label: "Simple Icons Standard", href: STANDARD_HOME },
        { label: "图标 slug 列表", href: SLUGS_DOC },
      ],
    },
    {
      title: "社区",
      links: [
        { label: "GitHub 仓库", href: REPO },
        { label: "贡献指南", href: CONTRIBUTING },
        { label: "提交 PR", href: REPO_COMPARE },
      ],
    },
    {
      title: "法律",
      links: [{ label: "法律声明", href: DISCLAIMER }],
    },
  ],
  copyright: "本站为非官方的 Simple Icons 说明站点，图标商标权归各自品牌所有。",
};
