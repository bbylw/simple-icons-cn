<p align="center">
<img src="https://cdn.simpleicons.org/simpleicons/000/fff" alt="Simple Icons" width=70>
<h3 align="center">Simple Icons</h3>
<p align="center">
3400 多个流行品牌的 SVG 图标。在 <a href="https://simpleicons.org">SimpleIcons.org</a> 一页浏览全部图标。欢迎在 GitHub 上贡献、纠错或提交图标请求。</p>
</p>

<p align="center">
<a href="https://simpleicons.org"><img src="https://img.shields.io/badge/dynamic/json?color=informational&label=icons&prefix=%20&logo=simpleicons&query=%24.length&url=https%3A%2F%2Fraw.githubusercontent.com%2Fsimple-icons%2Fsimple-icons%2Fdevelop%2Fdata%2Fsimple-icons.json" alt="Number of icons currently in the library"/></a>
<a href="https://www.npmjs.com/package/simple-icons"><img src="https://img.shields.io/npm/v/simple-icons.svg?logo=npm" alt="NPM version"/></a>
<a href="https://packagist.org/packages/simple-icons/simple-icons"><img src="https://img.shields.io/packagist/v/simple-icons/simple-icons?logo=packagist&logoColor=white" alt="Build status"/></a>
<br/>
<a href="https://github.com/simple-icons/simple-icons/actions?query=workflow%3AVerify+branch%3Adevelop"><img src="https://img.shields.io/github/actions/workflow/status/simple-icons/simple-icons/verify.yml?branch=develop&logo=github&label=tests" alt="Build status"/></a>
<a href="https://discord.gg/vUXFa7t5xJ"><img src="https://img.shields.io/discord/1142044630909726760?logo=discord&logoColor=white&label=discord" alt="Number of users active in our Discord server"/></a>
<a href="https://opencollective.com/simple-icons"><img src="https://img.shields.io/opencollective/all/simple-icons?logo=opencollective&logoColor=fff" alt="Backers and sponsors on Open Collective"/></a>
</p>

## 用法

> [!IMPORTANT]\
> 使用 Simple Icons 的图标前，请先阅读我们的[法律声明](https://github.com/simple-icons/simple-icons/blob/develop/DISCLAIMER.md)。

### 通用用法

可以直接从 [simpleicons.org](https://simpleicons.org) 下载 SVG 图标——点击所需图标旁的下载按钮，即可自动开始下载。

### CDN 用法

图标也可以通过 [jsDelivr](https://www.jsdelivr.com/package/npm/simple-icons) 或 [unpkg](https://app.unpkg.com/simple-icons) 等 CDN 获取。只需引用 `simple-icons` npm 包，并在 URL 中按如下方式指定版本：

```html
<img height="32" width="32" src="https://cdn.jsdelivr.net/npm/simple-icons@v16/icons/simpleicons.svg" />
<img height="32" width="32" src="https://unpkg.com/simple-icons@v16/icons/simpleicons.svg" />
```

其中 `[ICON SLUG]` 替换为所需图标的 [slug]，例如：

```html
<img height="32" width="32" src="https://cdn.jsdelivr.net/npm/simple-icons@v16/icons/simpleicons.svg" />
<img height="32" width="32" src="https://unpkg.com/simple-icons@v16/icons/simpleicons.svg" />
```

以上示例固定使用当前的大版本，这意味着在下一个大版本发布后不会再收到任何更新。你可以改用 `@latest` 以持续获取更新，但一旦图标被移除就会返回 `404` 错误。

#### 带颜色的 CDN

我们还提供支持自定义颜色的 CDN 服务。

```html
<img height="32" width="32" src="https://cdn.simpleicons.org/simpleicons" />
<img height="32" width="32" src="https://cdn.simpleicons.org/simpleicons/hotpink" />
<img height="32" width="32" src="https://cdn.simpleicons.org/simpleicons/hotpink/pink" />
```

其中 `[COLOR]` 为可选参数，可替换为 [十六进制颜色](https://developer.mozilla.org/zh-CN/docs/Web/CSS/hex-color) 或 [CSS 颜色关键字](https://www.w3.org/wiki/CSS/Properties/color/keywords)。未指定时默认使用 [simpleicons.org 网站](https://simpleicons.org)上显示的图标品牌色。`[DARK_MODE_COLOR]` 用于深色模式——指定该值后，将启用 [CSS prefers-color-scheme](https://developer.mozilla.org/zh-CN/docs/Web/CSS/@media/prefers-color-scheme) 查询。例如：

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

你可以使用 `viewbox=auto` 参数获取自适应尺寸的 viewbox。如果想让所有图标以一致的尺寸渲染，这会很有用：

```html
<img height="20" src="https://cdn.simpleicons.org/github?viewbox=auto" />
<img height="20" src="https://cdn.simpleicons.org/simpleicons?viewbox=auto" />
<img height="20" src="https://cdn.simpleicons.org/awesomelists?viewbox=auto" />
```

更多用法请参见 [simple-icons-cdn](https://github.com/LitoMore/simple-icons-cdn)。

### Node 用法 <img src="https://cdn.simpleicons.org/nodedotjs/000/fff" alt="Node" align=left width=24>

图标也可以通过我们的 npm 包使用。安装只需运行：

```shell
npm install simple-icons
```

所有图标都从一个文件导入，其中 `[ICON SLUG]` 替换为对应 [slug] 的大写形式。强烈建议使用支持 tree shaking 的打包工具（如 [webpack](https://webpack.js.org/)）来移除未使用的图标代码：

```javascript
// 按 slug 导入特定图标：
// import { siSimpleicons } from 'simple-icons'

// 例如：
// 使用 import/esm 以启用 tree shaking
import {siSimpleicons} from 'simple-icons';
// 或使用 require/cjs
const {siSimpleicons} = require('simple-icons');
```

调用后返回一个图标对象：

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

注意：如果该图标暂无使用指南，`guidelines` 字段将为 `undefined`。
注意：如果该图标暂无许可信息，`license` 字段将为 `undefined`。
*/
```

如需遍历所有图标，请使用：

```javascript
import * as icons from 'simple-icons';
```

#### TypeScript 用法 <img src="https://cdn.simpleicons.org/typescript/000/fff" alt="TypeScript" align=left width=19 height=19>

类型定义已随包一并提供。

```typescript
import type {SimpleIcon} from 'simple-icons';
```

### PHP 用法 <img src="https://cdn.simpleicons.org/php/000/fff" alt="Php" align=left width=24 height=24>

图标也可以通过[我们的 Packagist 包](https://packagist.org/packages/simple-icons/simple-icons)使用。安装只需运行：

```shell
composer require simple-icons/simple-icons
```

随后即可按如下方式使用，其中 `[ICON SLUG]` 替换为对应的 [slug]：

```php
<?php
// 按 slug 导入特定图标：
echo file_get_contents('path/to/package/icons/simpleicons.svg');

// 例如：
echo file_get_contents('path/to/package/icons/simpleicons.svg');

// <svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">...</svg>
?>
```

### 字体用法

字体发行版的使用方法请参见 [simple-icons-font](https://github.com/simple-icons/simple-icons-font)。

## 第三方扩展

以下是已知的第三方工具扩展。

| 扩展                                                                                                                                                                                           | 作者                                                     |
| :--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | :------------------------------------------------------- |
| <a href="https://awaitwidget.com/simple-icons"><img src="https://cdn.simpleicons.org/await/000/fff" alt="Await" align="left" width=24 height=24>Await widget</a>                               | [@LitoMore](https://github.com/LitoMore)                 |
| <a href="https://github.com/mondeja/simple-icons-blender"><img src="https://cdn.simpleicons.org/blender/000/fff" alt="Blender" align=left width=24 height=24>Blender 插件</a>                  | [@mondeja](https://github.com/mondeja)                   |
| <a href="https://boxy-svg.com/ideas/298/simple-icons-library-provider"><img src="https://cdn.simpleicons.org/boxysvg/000/fff" alt="Boxy SVG" align=left width=24 height=24>Boxy SVG 图标库</a> | [@Jarek](https://boxy-svg.com/profiles/0000000000/jarek) |
| <a href="https://github.com/mondeja/simple-icons-drawio"><img src="https://cdn.simpleicons.org/diagramsdotnet/000/fff" alt="Drawio" align=left width=24 height=24>Drawio 图标库</a>            | [@mondeja](https://github.com/mondeja)                   |
| <a href="https://www.figma.com/community/plugin/1149614463603005908"><img src="https://cdn.simpleicons.org/figma/000/fff" alt="Figma" align=left width=24 height=24>Figma 插件</a>             | [@LitoMore](https://github.com/LitoMore)                 |
| <a href="https://github.com/pirafrank/jekyll-simple-icons"><img src="https://cdn.simpleicons.org/jekyll/000/fff" alt="Jekyll" align=left width=24 height=24>Jekyll 插件</a>                    | [@pirafrank](https://github.com/pirafrank)               |
| <a href="https://kando.menu/icon-themes#built-in-icon-themes"><img src="https://cdn.simpleicons.org/kando/000/fff" alt="Kando" align=left width=24 height=24>Kando 图标主题</a>                | [@Schneegans](https://github.com/Schneegans)             |
| <a href="https://miro.com/marketplace/brand-icons/"><img src="https://cdn.simpleicons.org/miro/000/fff" alt="Miro" align=left width=24 height=24>Miro 应用</a>                                 | [@LitoMore](https://github.com/LitoMore)                 |
| <a href="https://www.raycast.com/litomore/simple-icons"><img src="https://cdn.simpleicons.org/raycast/000/fff" alt="Raycast" align=left width=24 height=24>Raycast 扩展</a>                    | [@LitoMore](https://github.com/LitoMore)                 |
| <a href="https://github.com/mackenly/simple-icons-stream-deck"><img src="https://cdn.simpleicons.org/elgato/000/fff" alt="Stream Deck" align=left width=24 height=24>Stream Deck 图标包</a>    | [@mackenly](https://github.com/mackenly)                 |
| <a href="https://typst.app/universe/package/sicons"><img src="https://cdn.simpleicons.org/typst/000/fff" alt="Typst" align=left width=24 height=24>Typst 包</a>                                | [@cscnk52](https://github.com/cscnk52)                   |
| <a href="https://webflow.com/apps/detail/simple-icons"><img src="https://cdn.simpleicons.org/webflow/000/fff" alt="Webflow" align=left width=24 height=24>Webflow 应用</a>                     | [@diegoliv](https://github.com/diegoliv)                 |

你在维护某个扩展？欢迎[提交 PR][open-pr] 将其加入上方列表。

## 第三方库

以下是可在你自己的项目中使用的已知第三方库。我们只保留至少与上一个主版本保持同步的条目。

| 库                                                                                                                                                                                                 | 作者                                                           |                                               许可证                                               |                                                                                                                                                                                  Simple Icons 版本                                                                                                                                                                                   |
| :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | :------------------------------------------------------------- | :------------------------------------------------------------------------------------------------: | :----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------: |
| <a href="https://github.com/gridatek/semantic-icons/tree/main/libs/simple-icons"><img src="https://cdn.simpleicons.org/angular/000/fff" alt="Angular" align=left width=24 height=24>Angular 包</a> | [@gridatek](https://github.com/gridatek)                       |          ![License](https://img.shields.io/github/license/gridatek/semantic-icons?label=)          |                                                                                ![Simple Icons version](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fraw.githubusercontent.com%2Fgridatek%2Fsemantic-icons%2Fmain%2Fpackage.json&query=%24..devDependencies%5B'simple-icons'%5D&label=)                                                                                |
| <a href="https://github.com/dzeiocom/simple-icons-astro"><img src="https://cdn.simpleicons.org/astro/000/fff" alt="Astro" align=left width=24 height=24>Astro 包</a>                               | [@Aviortheking](https://github.com/aviortheking)               |        ![License](https://img.shields.io/github/license/dzeiocom/simple-icons-astro?label=)        |                                                                                           ![Simple Icons version](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fraw.githubusercontent.com%2Fdzeiocom%2Fsimple-icons-astro%2Fmaster%2Fpackage.json&query=%24.version&label=)                                                                                            |
| <a href="https://github.com/TimeWarpEngineering/timewarp-simple-icons"><img src="https://cdn.simpleicons.org/blazor/000/fff" alt="Blazor" align=left width=24 height=24>Blazor Nuget 包</a>        | [@TimeWarpEngineering](https://github.com/TimeWarpEngineering) | ![License](https://img.shields.io/github/license/TimeWarpEngineering/timewarp-simple-icons?label=) |                                                 ![Simple Icons version](https://img.shields.io/badge/dynamic/xml?url=https%3A%2F%2Fraw.githubusercontent.com%2FTimeWarpEngineering%2Ftimewarp-simple-icons%2Fmain%2Fsource%2Ftimewarp-simple-icons%2Ftimewarp-simple-icons.csproj&query=%2FProject%2FPropertyGroup%2FVersion&label=)                                                 |
| <a href="https://package.elm-lang.org/packages/agj/elm-simple-icons/latest/"><img src="https://cdn.simpleicons.org/elm/000/fff" alt="Elm" align=left width=24 height=24>Elm 包</a>                 | [@agj](https://github.com/agj)                                 |           ![License](https://img.shields.io/github/license/agj/elm-simple-icons?label=)            |                                                                                       ![Simple Icons version](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fraw.githubusercontent.com%2Fagj%2Felm-simple-icons%2Freleases%2Fpackage.json&query=%24..%5B'simple-icons'%5D&label=)                                                                                       |
| <a href="https://github.com/jlnrrg/simple_icons"><img src="https://cdn.simpleicons.org/flutter/000/fff" alt="Flutter" align=left width=24 height=24>Flutter 包</a>                                 | [@jlnrrg](https://github.com/jlnrrg)                           |            ![License](https://img.shields.io/github/license/jlnrrg/simple_icons?label=)            |                                                                                       ![Simple Icons version](https://img.shields.io/badge/dynamic/yaml?url=https%3A%2F%2Fraw.githubusercontent.com%2Fjlnrrg%2Fsimple_icons%2Fmaster%2Fpubspec.yaml&query=%24.version&logoColor=white&label=)                                                                                        |
| <a href="https://github.com/LitoMore/simple-icons-framer"><img src="https://cdn.simpleicons.org/framer/000/fff" alt="Framer" align=left width=24 height=24>Framer 组件</a>                         | [@LitoMore](https://github.com/LitoMore)                       |       ![License](https://img.shields.io/github/license/LitoMore/simple-icons-framer?label=)        |                                                                                            ![Simple Icons version](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fraw.githubusercontent.com%2Fsimple-icons%2Fsimple-icons%2Fmaster%2Fpackage.json&query=%24.version&label=)                                                                                             |
| <a href="https://pkg.go.dev/github.com/dimmerz92/go-icons"><img src="https://cdn.simpleicons.org/go/000/fff" alt="Go (golang)" align=left width=24 height=24>Go 包</a>                             | [@dimmerz92](https://github.com/dimmerz92)                     |            ![License](https://img.shields.io/github/license/dimmerz92/go-icons?label=)             |                                                                                      ![Simple Icons version](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fraw.githubusercontent.com%2Fdimmerz92%2Fgo-icons%2Frefs%2Fheads%2Fmaster%2Fversions.json&query=%24.simpleIcons&label=)                                                                                      |
| <a href="https://github.com/foo-dogsquared/hugo-mod-simple-icons"><img src="https://cdn.simpleicons.org/hugo/000/fff" alt="Hugo" align=left width=24 height=24>Hugo 模块</a>                       | [@foo-dogsquared](https://github.com/foo-dogsquared)           |   ![License](https://img.shields.io/github/license/foo-dogsquared/hugo-mod-simple-icons?label=)    |                                                                                                                                       ![Simple Icons version](https://img.shields.io/github/v/tag/foo-dogsquared/hugo-mod-simple-icons?label=)                                                                                                                                       |
| <a href="https://github.com/silentsoft/simpleicons4j"><img src="https://cdn.simpleicons.org/openjdk/000/fff" alt="Java" align=left width=24 height=24>Java 库</a>                                  | [@silentsoft](https://github.com/silentsoft)                   |         ![License](https://img.shields.io/github/license/silentsoft/simpleicons4j?label=)          |                                                                                                ![Simple Icons version](https://img.shields.io/maven-metadata/v.svg?metadataUrl=https%3A%2F%2Frepo1.maven.org%2Fmaven2%2Forg%2Fsilentsoft%2Fsimpleicons4j%2Fmaven-metadata.xml&label=)                                                                                                |
| <a href="https://github.com/runxel/kirby3-simpleicons"><img src="https://cdn.simpleicons.org/kirby/000/fff" alt="Kirby" align=left width=24 height=24>Kirby 插件</a>                               | [@runxel](https://github.com/runxel)                           |         ![License](https://img.shields.io/github/license/runxel/kirby3-simpleicons?label=)         |                                                                             ![Simple Icons version](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fraw.githubusercontent.com%2Frunxel%2Fkirby3-simpleicons%2Fmaster%2Fcomposer.json&query=%24..%5B'simple-icons%2Fsimple-icons'%5D&label=)                                                                              |
| <a href="https://github.com/ineshbose/simple-icons-latex"><img src="https://cdn.simpleicons.org/latex/000/fff" alt="LaTeX" align=left width=24 height=24>LaTeX 包</a>                              | [@ineshbose](https://github.com/ineshbose)                     |       ![License](https://img.shields.io/github/license/ineshbose/simple-icons-latex?label=)        |                                                                                 ![Simple Icons version](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fraw.githubusercontent.com%2Fineshbose%2Fsimple-icons-latex%2Fdevelop%2Fpackage.json&query=%24..%5B'simple-icons-font'%5D&label=)                                                                                 |
| <a href="https://github.com/ublabs/blade-simple-icons"><img src="https://cdn.simpleicons.org/laravel/000/fff" alt="Laravel" align=left width=24 height=24>Laravel 包</a>                           | [@adrian-ub](https://github.com/adrian-ub)                     |         ![License](https://img.shields.io/github/license/ublabs/blade-simple-icons?label=)         |                                                                                            ![Simple Icons version](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fraw.githubusercontent.com%2Fsimple-icons%2Fsimple-icons%2Fmaster%2Fpackage.json&query=%24.version&label=)                                                                                             |
| <a href="https://github.com/carstencodes/simplepycons"><img src="https://cdn.simpleicons.org/python/000/fff" alt="Python" align=left width=24 height=24>Python wheel</a>                           | [@carstencodes](https://github.com/carstencodes)               |         ![License](https://img.shields.io/github/license/carstencodes/simplepycons?label=)         | ![Simple Icons version](https://img.shields.io/badge/dynamic/regex?url=https%3A%2F%2Fraw.githubusercontent.com%2Fcarstencodes%2Fsimplepycons%2Frefs%2Fheads%2Fmain%2F.gitmodules&search=%5C%5Bsubmodule%20%22vendor%5C%2Fsimple-icons%22%5C%5D%5B%5E%5C%5B%5D%2Bbranch%5Cs*%3D%5Cs*%28%3F%3Cversion%3E%5Cd%2B%5C.%5Cd%2B%5C.%5Cd%2B%3F%29&replace=%24%3Cversion%3E&flags=ims&label=) |
| <a href="https://github.com/icons-pack/react-simple-icons"><img src="https://cdn.simpleicons.org/react/000/fff" alt="React" align=left width=24 height=24>React 包</a>                             | [@wootsbot](https://github.com/wootsbot)                       |       ![License](https://img.shields.io/github/license/icons-pack/react-simple-icons?label=)       |                                                                                    ![Simple Icons version](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fraw.githubusercontent.com%2Ficons-pack%2Freact-simple-icons%2Fmain%2Fpackage.json&query=%24..%5B'simple-icons'%5D&label=)                                                                                     |
| <a href="https://rubygems.org/gems/simple-icons-rails"><img src="https://cdn.simpleicons.org/rubygems/000/fff" alt="Ruby" align=left width=24 height=24>Ruby gem</a>                               | [@thepew](https://github.com/the-pew-inc)                      |      ![License](https://img.shields.io/github/license/the-pew-inc/simple-icons-rails?label=)       |                                                                                            ![Simple Icons version](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fraw.githubusercontent.com%2Fsimple-icons%2Fsimple-icons%2Fmaster%2Fpackage.json&query=%24.version&label=)                                                                                             |
| <a href="https://crates.io/crates/simpleicons-rs"><img src="https://cdn.simpleicons.org/rust/000/fff" alt="Rust" align=left width=24 height=24>Rust crate</a>                                      | [@cscnk52](https://github.com/cscnk52)                         |          ![License](https://img.shields.io/github/license/cscnk52/simpleicons-rs?label=)           |                                                                                                                                              ![Simple Icons version](https://img.shields.io/crates/v/simpleicons-rs?color=blue&label=)                                                                                                                                               |
| <a href="https://github.com/icons-pack/svelte-simple-icons"><img src="https://cdn.simpleicons.org/svelte/000/fff" alt="Svelte" align=left width=24 height=24>Svelte 包</a>                         | [@wootsbot](https://github.com/wootsbot)                       |      ![License](https://img.shields.io/github/license/icons-pack/svelte-simple-icons?label=)       |                                                                                    ![Simple Icons version](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fraw.githubusercontent.com%2Ficons-pack%2Fsvelte-simple-icons%2Fmain%2Fpackage.json&query=%24..%5B'simple-icons'%5D&label=)                                                                                    |
| <a href="https://github.com/wyatt-herkamp/vue3-simple-icons"><img src="https://cdn.simpleicons.org/vuedotjs/000/fff" alt="Vue" align=left width=24 height=24>Vue 3 包</a>                          | [@wyatt-herkamp](https://github.com/wyatt-herkamp)             |      ![License](https://img.shields.io/github/license/wyatt-herkamp/vue3-simple-icons?label=)      |                                                                                    ![Simple Icons version](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fraw.githubusercontent.com%2Fwyatt-herkamp%2Fvue3-simple-icons%2Fmain%2Fsimple-icons.json&query=simpleIconsVersion&label=)                                                                                     |

你在维护某个库？欢迎[提交 PR][open-pr] 将其加入上方列表。

## 参与贡献

[![Good first issues](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fapi.github.com%2Fsearch%2Fissues%3Fq%3Drepo%3Asimple-icons%2Fsimple-icons%2520label%3A%2522good%2520first%2520issue%2522%2520is%3Aopen%2520-linked%3Apr&query=%24.total_count&suffix=%20open&logo=github&label=good%20first%20issues&color=228f6c&labelColor=228f6c&logoColor=white&style=flat-square)](https://github.com/simple-icons/simple-icons/issues?q=is%3Aopen+label%3A%22good+first+issue%22+-linked%3Apr) [![Icon issues](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fapi.github.com%2Fsearch%2Fissues%3Fq%3Drepo%3Asimple-icons%2Fsimple-icons%2520label%3A%2522update%2520icon%2Fdata%2522%2C%2522new%2520icon%2522%2520is%3Aopen%2520-linked%3Apr&query=%24.total_count&suffix=%20open&logo=svg&logoColor=333&label=icon%20issues&labelColor=FFB13B&color=FFB13B&style=flat-square)](https://github.com/simple-icons/simple-icons/issues?q=is%3Aissue+is%3Aopen+label%3A%22new+icon%22%2C%22update+icon%2Fdata%22) [![Code issues](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fapi.github.com%2Fsearch%2Fissues%3Fq%3Drepo%3Asimple-icons%2Fsimple-icons%2520is%3Aissue%2520is%3Aopen%2520label%3Ameta%2Cpackage%2520-linked%3Apr&query=%24.total_count&suffix=%20open&logo=typescript&logoColor=white&label=code%20issues&labelColor=3178C6&color=3178C6&style=flat-square)](https://github.com/simple-icons/simple-icons/issues?q=is%3Aissue+is%3Aopen+label%3Adocs%2Cmeta%2Cpackage+-linked%3Apr) [![Documentation issues](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fapi.github.com%2Fsearch%2Fissues%3Fq%3Drepo%3Asimple-icons%2Fsimple-icons%2520label%3Adocs%2520is%3Aopen%2520-linked%3Apr&query=%24.total_count&suffix=%20open&logo=markdown&label=docs%20issues&labelColor=343a40&color=343a40&logoColor=FFF&style=flat-square)](https://github.com/simple-icons/simple-icons/issues?q=is%3Aopen+is%3Aissue+label%3Adocs+-linked%3Apr)

有关如何参与贡献的说明，请参阅 [CONTRIBUTING.md](https://github.com/simple-icons/simple-icons/blob/develop/CONTRIBUTING.md)。

[slug]: https://github.com/simple-icons/simple-icons/blob/master/slugs.md
[open-pr]: https://github.com/simple-icons/simple-icons/compare

## 贡献者

<a href="https://github.com/simple-icons/simple-icons/graphs/contributors">
  <img
    src="https://opencollective.com/simple-icons/contributors.svg?width=890&button=false"
    alt="Contributors"
  />
</a>
