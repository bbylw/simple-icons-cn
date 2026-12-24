<p align="center">
<img src="https://cdn.simpleicons.org/simpleicons/000/fff" alt="Simple Icons" width=70>
<h3 align="center">Simple Icons</h3>
<p align="center">
Over 3400 个流行品牌的 SVG 图标。在 <a href="https://simpleicons.org">SimpleIcons.org</a> 一页浏览全部图标。欢迎在 GitHub 上贡献、纠错或提交图标请求。</p>
</p>

<p align="center">
<a href="https://simpleicons.org"><img src="https://img.shields.io/badge/dynamic/json?color=informational&label=icons&prefix=%20&logo=simpleicons&query=%24.length&url=https%3A%2F%2Fraw.githubusercontent.com%2Fsimple-icons%2Fsimple-icons%2Fdevelop%2Fdata%2Fsimple-icons.json" alt="Number of icons currently in the library"/></a>
<a href="https://www.npmjs.com/package/simple-icons"><img src="https://img.shields.io/npm/v/simple-icons.svg?logo=npm" alt="NPM version"/></a>
<a href="https://packagist.org/packages/simple-icons/simple-icons"><img src="https://img.shields.io/packagist/v/simple-icons/simple-icons?logo=packagist&logoColor=white" alt="Packagist version"/></a>
<br/>
<a href="https://github.com/simple-icons/simple-icons/actions?query=workflow%3AVerify+branch%3Adevelop"><img src="https://img.shields.io/github/actions/workflow/status/simple-icons/simple-icons/verify.yml?branch=develop&logo=github&label=tests" alt="Build status"/></a>
<a href="https://discord.gg/vUXFa7t5xJ"><img src="https://img.shields.io/discord/1142044630909726760?logo=discord&logoColor=white&label=discord" alt="Number of users active in our Discord server"/></a>
<a href="https://opencollective.com/simple-icons"><img src="https://img.shields.io/opencollective/all/simple-icons?logo=opencollective&logoColor=fff" alt="Backers and sponsors on Open Collective"/></a>
</p>

## 用法

> [!IMPORTANT]\
> 使用 Simple Icons 的图标前，请先阅读[法律声明](https://github.com/simple-icons/simple-icons/blob/develop/DISCLAIMER.md)。

### 通用用法

可以直接从 [simpleicons.org](https://simpleicons.org) 下载 SVG 图标：点击所需图标上的下载按钮，下载会自动开始。

### CDN 用法

图标也可以由 [jsDelivr](https://www.jsdelivr.com/package/npm/simple-icons) 或 [unpkg](https://app.unpkg.com/simple-icons) 这类 CDN 提供。引用 `simple-icons` npm 包，并在 URL 中按下面的方式指定版本：

```html
<img height="32" width="32" src="https://cdn.jsdelivr.net/npm/simple-icons@v16/icons/[ICON SLUG].svg" />
<img height="32" width="32" src="https://unpkg.com/simple-icons@v16/icons/[ICON SLUG].svg" />
```

其中 `[ICON SLUG]` 替换为所需图标的 [slug]，例如：

```html
<img height="32" width="32" src="https://cdn.jsdelivr.net/npm/simple-icons@v16/icons/simpleicons.svg" />
<img height="32" width="32" src="https://unpkg.com/simple-icons@v16/icons/simpleicons.svg" />
```

这些示例固定使用最新的主版本，这意味着下一个主版本发布后不会再收到更新。可以改用 `@latest` 持续获取更新，但图标一旦被移除就会返回 `404` 错误。

#### 带颜色的 CDN

我们还提供支持自定义颜色的 CDN 服务。

```html
<img height="32" width="32" src="https://cdn.simpleicons.org/[ICON SLUG]" />
<img height="32" width="32" src="https://cdn.simpleicons.org/[ICON SLUG]/[COLOR]" />
<img height="32" width="32" src="https://cdn.simpleicons.org/[ICON SLUG]/[COLOR]/[DARK_MODE_COLOR]" />
```

其中 `[COLOR]` 为可选参数，可替换为所需图标的[十六进制颜色](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/hex-color)或 [CSS 颜色关键字](https://www.w3.org/wiki/CSS/Properties/color/keywords)。未指定时默认使用 [simpleicons.org 网站](https://simpleicons.org)上显示的图标 HEX 颜色。`[DARK_MODE_COLOR]` 用于深色模式：指定该值后会启用 [CSS prefers-color-scheme](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/prefers-color-scheme) 查询。例如：

```html
<img height="32" width="32" src="https://cdn.simpleicons.org/simpleicons" />
<img height="32" width="32" src="https://cdn.simpleicons.org/simpleicons/gray" />
<img height="32" width="32" src="https://cdn.simpleicons.org/simpleicons/hotpink" />
<img height="32" width="32" src="https://cdn.simpleicons.org/simpleicons/0cf" />
<img height="32" width="32" src="https://cdn.simpleicons.org/simpleicons/0cf9" />
<img height="32" width="32" src="https://cdn.simpleicons.org/simpleicons/00ccff" />
<img height="32" width="32" src="https://cdn.simpleicons.org/simpleicons/00ccff99" />
<img height="32" width="32" src="https://cdn.simpleicons.org/simpleicons/orange/pink" />
<img height="32" width="32" src="https://cdn.simpleicons.org/simpleicons/_/eee" />
<img height="32" width="32" src="https://cdn.simpleicons.org/simpleicons/eee/_" />
```

可以使用 `viewbox=auto` 参数得到自动调整的 viewBox。如果希望所有图标按统一尺寸渲染，这个参数会很有用：

```html
<img height="20" src="https://cdn.simpleicons.org/github?viewbox=auto" />
<img height="20" src="https://cdn.simpleicons.org/simpleicons?viewbox=auto" />
<img height="20" src="https://cdn.simpleicons.org/awesomelists?viewbox=auto" />
```

更多用法请参见 [simple-icons-cdn](https://github.com/LitoMore/simple-icons-cdn)。

### Node 用法 <img src="https://cdn.simpleicons.org/nodedotjs/000/fff" alt="Node" align=left width=24>

图标同样通过 npm 包提供。安装方式：

```shell
npm install simple-icons
```

所有图标都从同一个文件导入，其中 `[ICON SLUG]` 替换为对应 [slug] 的首字母大写形式。强烈建议使用支持 tree shaking 的打包工具（例如 [webpack](https://webpack.js.org/)）移除未引用的图标代码：

```javascript
// 按 slug 导入单个图标：
// import { si[ICON SLUG] } from 'simple-icons'

// 例如：
// 使用 import/esm 以获得 tree shaking
import {siSimpleicons} from 'simple-icons';
// 或使用 require/cjs
const {siSimpleicons} = require('simple-icons');
```

返回的是一个图标对象：

```javascript
console.log(siSimpleicons);

/*
{
    title: 'Simple Icons',
    slug: 'simpleicons',
    hex: '111111',
    source: 'https://simpleicons.org/',
    svg: '<svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">...</svg>',
    path: 'M12 12v-1.5c-2.484 ...',
    guidelines: 'https://simpleicons.org/styleguide',
    license: {
        type: '...',
        url: 'https://example.com/'
    }
}

注意：如果某个图标还没有品牌使用规范，`guidelines` 字段会是 `undefined`。
注意：如果某个图标还没有许可信息，`license` 字段会是 `undefined`。
*/
```

需要遍历全部图标时：

```javascript
import * as icons from 'simple-icons';
```

#### TypeScript 用法 <img src="https://cdn.simpleicons.org/typescript/000/fff" alt="TypeScript" align=left width=19>

类型定义随包一起发布。

```typescript
import type {SimpleIcon} from 'simple-icons';
```

### PHP 用法 <img src="https://cdn.simpleicons.org/php/000/fff" alt="Php" align=left width=24>

图标同样通过[我们的 Packagist 包](https://packagist.org/packages/simple-icons/simple-icons)提供。安装方式：

```shell
composer require simple-icons/simple-icons
```

安装后可以这样使用，其中 `[ICON SLUG]` 替换为对应的 [slug]：

```php
<?php
// 按 slug 导入单个图标：
echo file_get_contents('path/to/package/icons/[ICON SLUG].svg');

// 例如：
echo file_get_contents('path/to/package/icons/simpleicons.svg');

// <svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">...</svg>
?>
```

### 字体用法

字体发行版的使用方法请参见 [simple-icons-font](https://github.com/simple-icons/simple-icons-font)。

## Simple Icons Standard

[Simple Icons Standard](https://standard.simpleicons.org/) 是一套规范与工具链，用于把任意 SVG 转换成与 Simple Icons 一致的单路径、24 × 24 格式。这样自有图标和 Simple Icons 可以用同一个组件渲染。

可以在[在线体验页](https://standard.simpleicons.org/playground/)试用，也可以使用 [CLI](https://standard.simpleicons.org/integration/#cli)、[Node.js API](https://standard.simpleicons.org/integration/#node) 或 [Vite 插件](https://standard.simpleicons.org/integration/#vite)。

### Vite 插件 <img src="https://cdn.simpleicons.org/vite/000/fff" alt="Vite" align=left width=24>

完成 [Vite 插件配置](https://standard.simpleicons.org/integration/#vite)后，给 SVG 导入加上 `?singlepath` 参数即可完成转换，无需修改原文件。

```javascript
// 导入单路径的 SVG 字符串
import svg from './camera.svg?singlepath';

// 只导入路径数据，等同于 siSimpleicons.path
import path from './camera.svg?singlepath&path';

// 导入路径数组，每个区域一项
import areas from './camera.svg?singlepath&areas';
```

`areas` 选项可以单独给图标的某个部分改色或做动画。它[会自动给区域排序](https://standard.simpleicons.org/integration/#areas)：普通环形按顺时针排列，其他版式按阅读顺序排列。

## 第三方扩展

以下是已知的第三方工具扩展。

| 扩展 | 作者 |
| :-- | :-- |
| <a href="https://awaitwidget.com/simple-icons"><img src="https://cdn.simpleicons.org/await/000/fff" alt="Await" align="left" width=24>Await 小组件</a> | [@LitoMore](https://github.com/LitoMore) |
| <a href="https://github.com/mondeja/simple-icons-blender"><img src="https://cdn.simpleicons.org/blender/000/fff" alt="Blender" align=left width=24>Blender 插件</a> | [@mondeja](https://github.com/mondeja) |
| <a href="https://boxy-svg.com/ideas/298/simple-icons-library-provider"><img src="https://cdn.simpleicons.org/boxysvg/000/fff" alt="Boxy SVG" align=left width=24>Boxy SVG 图标库</a> | [@Jarek](https://boxy-svg.com/profiles/0000000000/jarek) |
| <a href="https://github.com/mondeja/simple-icons-drawio"><img src="https://cdn.simpleicons.org/diagramsdotnet/000/fff" alt="Drawio" align=left width=24>Drawio 图标库</a> | [@mondeja](https://github.com/mondeja) |
| <a href="https://www.figma.com/community/plugin/1149614463603005908"><img src="https://cdn.simpleicons.org/figma/000/fff" alt="Figma" align=left width=24>Figma 插件</a> | [@LitoMore](https://github.com/LitoMore) |
| <a href="https://github.com/pirafrank/jekyll-simple-icons"><img src="https://cdn.simpleicons.org/jekyll/000/fff" alt="Jekyll" align=left width=24>Jekyll 插件</a> | [@pirafrank](https://github.com/pirafrank) |
| <a href="https://kando.menu/icon-themes#built-in-icon-themes"><img src="https://cdn.simpleicons.org/kando/000/fff" alt="Kando" align=left width=24>Kando 图标主题</a> | [@Schneegans](https://github.com/Schneegans) |
| <a href="https://miro.com/marketplace/brand-icons/"><img src="https://cdn.simpleicons.org/miro/000/fff" alt="Miro" align=left width=24>Miro 应用</a> | [@LitoMore](https://github.com/LitoMore) |
| <a href="https://www.raycast.com/litomore/simple-icons"><img src="https://cdn.simpleicons.org/raycast/000/fff" alt="Raycast" align=left width=24>Raycast 扩展</a> | [@LitoMore](https://github.com/LitoMore) |
| <a href="https://github.com/mackenly/simple-icons-stream-deck"><img src="https://cdn.simpleicons.org/elgato/000/fff" alt="Stream Deck" align=left width=24>Stream Deck 图标包</a> | [@mackenly](https://github.com/mackenly) |
| <a href="https://typst.app/universe/package/sicons"><img src="https://cdn.simpleicons.org/typst/000/fff" alt="Typst" align=left width=24>Typst 包</a> | [@cscnk52](https://github.com/cscnk52) |
| <a href="https://webflow.com/apps/detail/simple-icons"><img src="https://cdn.simpleicons.org/webflow/000/fff" alt="Webflow" align=left width=24>Webflow 应用</a> | [@diegoliv](https://github.com/diegoliv) |

你在维护某个扩展？欢迎[提交 PR][open-pr] 把它加进上面的列表。

## 第三方库

以下是已知的第三方库，可在自己的项目中直接使用。清单只保留至少跟进到上一个主版本的条目。

| 库 | 作者 | 许可证 | Simple Icons 版本 |
| :-- | :-- | :-: | :-: |
| <a href="https://github.com/gridatek/semantic-icons/tree/main/libs/simple-icons"><img src="https://cdn.simpleicons.org/angular/000/fff" alt="Angular" align=left width=24>Angular 包</a> | [@gridatek](https://github.com/gridatek) | ![License](https://img.shields.io/github/license/gridatek/semantic-icons?label=) | ![Simple Icons version](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fraw.githubusercontent.com%2Fgridatek%2Fsemantic-icons%2Fmain%2Fpackage.json&query=%24..devDependencies%5B'simple-icons'%5D&label=) |
| <a href="https://github.com/dzeiocom/simple-icons-astro"><img src="https://cdn.simpleicons.org/astro/000/fff" alt="Astro" align=left width=24>Astro 包</a> | [@Aviortheking](https://github.com/aviortheking) | ![License](https://img.shields.io/github/license/dzeiocom/simple-icons-astro?label=) | ![Simple Icons version](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fraw.githubusercontent.com%2Fdzeiocom%2Fsimple-icons-astro%2Fmaster%2Fpackage.json&query=%24.version&label=) |
| <a href="https://github.com/TimeWarpEngineering/timewarp-simple-icons"><img src="https://cdn.simpleicons.org/blazor/000/fff" alt="Blazor" align=left width=24>Blazor NuGet 包</a> | [@TimeWarpEngineering](https://github.com/TimeWarpEngineering) | ![License](https://img.shields.io/github/license/TimeWarpEngineering/timewarp-simple-icons?label=) | ![Simple Icons version](https://img.shields.io/badge/dynamic/xml?url=https%3A%2F%2Fraw.githubusercontent.com%2FTimeWarpEngineering%2Ftimewarp-simple-icons%2Fmain%2Fsource%2Ftimewarp-simple-icons%2Ftimewarp-simple-icons.csproj&query=%2FProject%2FPropertyGroup%2FVersion&label=) |
| <a href="https://github.com/M4p4/django-simple-icons"><img src="https://cdn.simpleicons.org/django/000/fff" alt="Django" align=left width=24>Django 包</a> | [@M4p4](https://github.com/M4p4) | ![License](https://img.shields.io/github/license/M4p4/django-simple-icons?label=) | ![Simple Icons version](https://img.shields.io/pypi/v/django-simple-icons?color=blue&label=) |
| <a href="https://package.elm-lang.org/packages/agj/elm-simple-icons/latest/"><img src="https://cdn.simpleicons.org/elm/000/fff" alt="Elm" align=left width=24>Elm 包</a> | [@agj](https://github.com/agj) | ![License](https://img.shields.io/github/license/agj/elm-simple-icons?label=) | ![Simple Icons version](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fraw.githubusercontent.com%2Fagj%2Felm-simple-icons%2Freleases%2Fpackage.json&query=%24..%5B'simple-icons'%5D&label=) |
| <a href="https://github.com/jlnrrg/simple_icons"><img src="https://cdn.simpleicons.org/flutter/000/fff" alt="Flutter" align=left width=24>Flutter 包</a> | [@jlnrrg](https://github.com/jlnrrg) | ![License](https://img.shields.io/github/license/jlnrrg/simple_icons?label=) | ![Simple Icons version](https://img.shields.io/badge/dynamic/yaml?url=https%3A%2F%2Fraw.githubusercontent.com%2Fjlnrrg%2Fsimple_icons%2Fmaster%2Fpubspec.yaml&query=%24.version&logoColor=white&label=) |
| <a href="https://github.com/LitoMore/simple-icons-framer"><img src="https://cdn.simpleicons.org/framer/000/fff" alt="Framer" align=left width=24>Framer 组件</a> | [@LitoMore](https://github.com/LitoMore) | ![License](https://img.shields.io/github/license/LitoMore/simple-icons-framer?label=) | ![Simple Icons version](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fraw.githubusercontent.com%2Fsimple-icons%2Fsimple-icons%2Fmaster%2Fpackage.json&query=%24.version&label=) |
| <a href="https://pkg.go.dev/github.com/dimmerz92/go-icons"><img src="https://cdn.simpleicons.org/go/000/fff" alt="Go (golang)" align=left width=24>Go 包</a> | [@dimmerz92](https://github.com/dimmerz92) | ![License](https://img.shields.io/github/license/dimmerz92/go-icons?label=) | ![Simple Icons version](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fraw.githubusercontent.com%2Fdimmerz92%2Fgo-icons%2Frefs%2Fheads%2Fmaster%2Fversions.json&query=%24.simpleIcons&label=) |
| <a href="https://github.com/foo-dogsquared/hugo-mod-simple-icons"><img src="https://cdn.simpleicons.org/hugo/000/fff" alt="Hugo" align=left width=24>Hugo 模块</a> | [@foo-dogsquared](https://github.com/foo-dogsquared) | ![License](https://img.shields.io/github/license/foo-dogsquared/hugo-mod-simple-icons?label=) | ![Simple Icons version](https://img.shields.io/github/v/tag/foo-dogsquared/hugo-mod-simple-icons?label=) |
| <a href="https://github.com/silentsoft/simpleicons4j"><img src="https://cdn.simpleicons.org/openjdk/000/fff" alt="Java" align=left width=24>Java 库</a> | [@silentsoft](https://github.com/silentsoft) | ![License](https://img.shields.io/github/license/silentsoft/simpleicons4j?label=) | ![Simple Icons version](https://img.shields.io/maven-metadata/v.svg?metadataUrl=https%3A%2F%2Frepo1.maven.org%2Fmaven2%2Forg%2Fsilentsoft%2Fsimpleicons4j%2Fmaven-metadata.xml&label=) |
| <a href="https://github.com/runxel/kirby3-simpleicons"><img src="https://cdn.simpleicons.org/kirby/000/fff" alt="Kirby" align=left width=24>Kirby 插件</a> | [@runxel](https://github.com/runxel) | ![License](https://img.shields.io/github/license/runxel/kirby3-simpleicons?label=) | ![Simple Icons version](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fraw.githubusercontent.com%2Frunxel%2Fkirby3-simpleicons%2Fmaster%2Fcomposer.json&query=%24..%5B'simple-icons%2Fsimple-icons'%5D&label=) |
| <a href="https://github.com/ineshbose/simple-icons-latex"><img src="https://cdn.simpleicons.org/latex/000/fff" alt="LaTeX" align=left width=24>LaTeX 包</a> | [@ineshbose](https://github.com/ineshbose) | ![License](https://img.shields.io/github/license/ineshbose/simple-icons-latex?label=) | ![Simple Icons version](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fraw.githubusercontent.com%2Fineshbose%2Fsimple-icons-latex%2Fdevelop%2Fpackage.json&query=%24..%5B'simple-icons-font'%5D&label=) |
| <a href="https://github.com/ublabs/blade-simple-icons"><img src="https://cdn.simpleicons.org/laravel/000/fff" alt="Laravel" align=left width=24>Laravel 包</a> | [@adrian-ub](https://github.com/adrian-ub) | ![License](https://img.shields.io/github/license/ublabs/blade-simple-icons?label=) | ![Simple Icons version](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fraw.githubusercontent.com%2Fsimple-icons%2Fsimple-icons%2Fmaster%2Fpackage.json&query=%24.version&label=) |
| <a href="https://github.com/carstencodes/simplepycons"><img src="https://cdn.simpleicons.org/python/000/fff" alt="Python" align=left width=24>Python wheel</a> | [@carstencodes](https://github.com/carstencodes) | ![License](https://img.shields.io/github/license/carstencodes/simplepycons?label=) | ![Simple Icons version](https://img.shields.io/badge/dynamic/regex?url=https%3A%2F%2Fraw.githubusercontent.com%2Fcarstencodes%2Fsimplepycons%2Frefs%2Fheads%2Fmain%2F.gitmodules&search=%5C%5Bsubmodule%20%22vendor%5C%2Fsimple-icons%22%5C%5D%5B%5E%5C%5B%5D%2Bbranch%5Cs*%3D%5Cs*%28%3F%3Cversion%3E%5Cd%2B%5C.%5Cd%2B%5C.%5Cd%2B%3F%29&replace=%24%3Cversion%3E&flags=ims&label=) |
| <a href="https://github.com/icons-pack/react-simple-icons"><img src="https://cdn.simpleicons.org/react/000/fff" alt="React" align=left width=24>React 包</a> | [@wootsbot](https://github.com/wootsbot) | ![License](https://img.shields.io/github/license/icons-pack/react-simple-icons?label=) | ![Simple Icons version](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fraw.githubusercontent.com%2Ficons-pack%2Freact-simple-icons%2Fmain%2Fpackage.json&query=%24..%5B'simple-icons'%5D&label=) |
| <a href="https://rubygems.org/gems/simple-icons-rails"><img src="https://cdn.simpleicons.org/rubygems/000/fff" alt="Ruby" align=left width=24>Ruby gem</a> | [@thepew](https://github.com/the-pew-inc) | ![License](https://img.shields.io/github/license/the-pew-inc/simple-icons-rails?label=) | ![Simple Icons version](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fraw.githubusercontent.com%2Fsimple-icons%2Fsimple-icons%2Fmaster%2Fpackage.json&query=%24.version&label=) |
| <a href="https://crates.io/crates/simpleicons-rs"><img src="https://cdn.simpleicons.org/rust/000/fff" alt="Rust" align=left width=24>Rust crate</a> | [@cscnk52](https://github.com/cscnk52) | ![License](https://img.shields.io/github/license/cscnk52/simpleicons-rs?label=) | ![Simple Icons version](https://img.shields.io/crates/v/simpleicons-rs?color=blue&label=) |
| <a href="https://github.com/icons-pack/svelte-simple-icons"><img src="https://cdn.simpleicons.org/svelte/000/fff" alt="Svelte" align=left width=24>Svelte 包</a> | [@wootsbot](https://github.com/wootsbot) | ![License](https://img.shields.io/github/license/icons-pack/svelte-simple-icons?label=) | ![Simple Icons version](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fraw.githubusercontent.com%2Ficons-pack%2Fsvelte-simple-icons%2Fmain%2Fpackage.json&query=%24..%5B'simple-icons'%5D&label=) |
| <a href="https://github.com/wyatt-herkamp/vue3-simple-icons"><img src="https://cdn.simpleicons.org/vuedotjs/000/fff" alt="Vue" align=left width=24>Vue 3 包</a> | [@wyatt-herkamp](https://github.com/wyatt-herkamp) | ![License](https://img.shields.io/github/license/wyatt-herkamp/vue3-simple-icons?label=) | ![Simple Icons version](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fraw.githubusercontent.com%2Fwyatt-herkamp%2Fvue3-simple-icons%2Fmain%2Fsimple-icons.json&query=simpleIconsVersion&label=) |

你在维护某个库？欢迎[提交 PR][open-pr] 把它加进上面的列表。

## 参与贡献

[![Icon issues](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fapi.github.com%2Fsearch%2Fissues%3Fq%3Drepo%3Asimple-icons%2Fsimple-icons%2520label%3A%2522update%2520icon%2Fdata%2522%2C%2522new%2520icon%2522%2520is%3Aopen%2520-linked%3Apr&query=%24.total_count&suffix=%20open&logo=svg&logoColor=333&label=icon%20issues&labelColor=FFB13B&color=FFB13B&style=flat-square)](https://github.com/simple-icons/simple-icons/issues?q=is%3Aissue+is%3Aopen+label%3A%22new+icon%22%2C%22update+icon%2Fdata%22) [![Code issues](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fapi.github.com%2Fsearch%2Fissues%3Fq%3Drepo%3Asimple-icons%2Fsimple-icons%2520is%3Aissue%2520is%3Aopen%2520label%3Ameta%2Cpackage%2520-linked%3Apr&query=%24.total_count&suffix=%20open&logo=typescript&logoColor=white&label=code%20issues&labelColor=3178C6&color=3178C6&style=flat-square)](https://github.com/simple-icons/simple-icons/issues?q=is%3Aissue+is%3Aopen+label%3Adocs%2Cmeta%2Cpackage+-linked%3Apr) [![Documentation issues](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fapi.github.com%2Fsearch%2Fissues%3Fq%3Drepo%3Asimple-icons%2Fsimple-icons%2520label%3Adocs%2520is%3Aopen%2520-linked%3Apr&query=%24.total_count&suffix=%20open&logo=markdown&label=docs%20issues&labelColor=343a40&color=343a40&logoColor=FFF&style=flat-square)](https://github.com/simple-icons/simple-icons/issues?q=is%3Aopen+is%3Aissue+label%3Adocs+-linked%3Apr)

如何参与贡献的说明写在 [CONTRIBUTING.md](https://github.com/simple-icons/simple-icons/blob/develop/CONTRIBUTING.md) 中。

[slug]: https://github.com/simple-icons/simple-icons/blob/master/slugs.md
[open-pr]: https://github.com/simple-icons/simple-icons/compare

## 贡献者

<a href="https://github.com/simple-icons/simple-icons/graphs/contributors">
  <img
    src="https://opencollective.com/simple-icons/contributors.svg?width=890&button=false"
    alt="Contributors"
  />
</a>

## 关于本仓库

本仓库是 Simple Icons 的非官方说明站点，内容跟随上游 [simple-icons/simple-icons](https://github.com/simple-icons/simple-icons) 同步，站点部署在 [simple-icons.ndjp.net](https://simple-icons.ndjp.net)。

技术栈：React 19 + TypeScript + Vite + Tailwind CSS，动画使用 motion，包管理器为 pnpm，Node 版本为 26。

```shell
pnpm install     # 安装依赖
pnpm dev         # 本地开发
pnpm icons       # 重新生成 src/lib/icons.generated.ts
pnpm typecheck   # 类型检查
pnpm build       # 构建到 dist
```

图标路径数据由 `scripts/extract-icons.ts` 在构建前从 `simple-icons` npm 包中抽取，只保留站点用到的图标，运行期没有外部图片请求。推送到 `main` 后由 GitHub Actions 构建并发布到 GitHub Pages。
