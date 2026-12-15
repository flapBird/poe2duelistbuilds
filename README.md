# poe2duelistbuilds.wiki

面向 `poe2 duelist builds` 的英文内容站，覆盖 Path of Exile 2 决斗者（Duelist）的构筑、升级、升华与技能。纯静态生成，没有打包的客户端 JS；只有两个内联脚本——按域名守卫的统计加载器和广告加载器（见下文）。

## 关键词布局

每页只打一个主词，全部从首页往下挂，不互相抢词。

| 页面 | 路径 | 主词 |
|---|---|---|
| 首页 | `/` | poe2 duelist builds（正文同时覆盖单数 `poe2 duelist build`、`duelist build`） |
| 升级 | `/duelist-leveling/` | duelist leveling poe2 |
| 升华 | `/duelist-ascendancy/` | duelist ascendancy poe2 |
| 流血构筑 | `/duelist-bleed-build/` | duelist poe2 bleed |
| Knight 构筑 | `/knight-build/` | poe2 duelist knight build |
| 技能 | `/duelist-skills/` | duelist skills poe2 |
| Cyclone | `/cyclone/` | cyclone poe2 |
| Master-at-Arms | `/master-at-arms/` | master at arms |
| 职业总览 | `/duelist-guide/` | duelist poe2 guide |

首页不碰 `poe2 builds` 这类全职业大词。

## 开发

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # 类型检查 + 构建 + 产物校验（scripts/verify.mjs）
npm run preview    # 预览 dist/
```

要求 Node 22 以上。`npm run build` 会在以下情况直接失败：断链、标题数量不对、缺少 SEO 标签、重复 id、JSON-LD 无法解析、文字粘连、图片缺 `alt`、图片或 OG 图文件不存在，以及内页缺少徽章或图示。

## 部署（Cloudflare Pages）

纯静态输出，连 Git 仓库即可，不需要 Functions 或 Workers。Pages 项目设置：

| 项 | 值 |
|---|---|
| Framework preset | Astro |
| Build command | `npm run build` |
| Build output directory | `dist` |
| Root directory | `/`（仓库根目录） |
| Node 版本 | `.nvmrc` 已固定 22，Pages 会读取 |
| 环境变量 | 不需要 |

构建机跑 `astro check` → `astro build` → `scripts/verify.mjs`，OG 图在构建时用 sharp + opentype.js 生成（Cinzel 字体转轮廓，不依赖系统字体），产物里只有 HTML/CSS/SVG/PNG。注意 `@astrojs/check` 和 `typescript` 故意放在 `dependencies` 里：如果构建环境按 production 模式装依赖，devDependencies 会被跳过，而构建命令需要类型检查。

`public/_headers` 给 `/_astro/*` 设了 `immutable` 强缓存（文件名含内容哈希）。`public/robots.txt` 指向 `sitemap-index.xml`。自定义域名在 Pages 里添加 `poe2duelistbuilds.wiki` 并按提示配置 DNS；canonical、sitemap、OG 图里的域名都来自 `src/data/site.ts` 的 `url`。

## 目录

```
src/
  data/
    site.ts       站点常量：域名、补丁版本、更新日期
    pages.ts      8 篇内页的注册表：主词、Title、H1、描述、相关链接
    builds.ts     首页的构筑卡片数据
    faqs.ts       每篇内页的 FAQ（同时输出 FAQPage 结构化数据）
  layouts/
    BaseLayout.astro       <head>、页头页脚、结构化数据
    GuideMarkdown.astro    Markdown 内页外壳：自动目录、表格处理、阅读时长
  components/      页头、页脚、构筑卡片、姿态图、FAQ 等
  assets/emblems/  原创矢量徽章（每页一枚 + 3 枚首页构筑卡片用）
  lib/
    emblems.ts     按 slug 取徽章
    og.ts          社交分享图渲染（文字转轮廓，所以不依赖系统字体）
  pages/
    index.astro     首页
    *.md            8 篇内页正文
    og/[slug].png.ts  构建时为每页生成 OG 图（内嵌该页徽章）
  styles/global.css  主题、表格、提示框、图示样式
scripts/verify.mjs  构建后的产物校验
```

## 修改内容

- **改正文**：直接编辑 `src/pages/*.md`。目录从正文 H2 自动生成，不用手动维护。
- **行内技能名**：用行内代码标记，如 `` `Perforate` ``，会渲染成金色。
- **提示框**：`<aside class="callout callout--tip">`，标签行与正文之间空一行，结尾单独一行 `</aside>`。可用后缀：`--tip`、`--warn`、`--blood`、`--ready`。
- **表格**：普通 Markdown 表格即可。文字多的表格在手机上会自动变成逐条卡片。
- **图示**：用 `<figure class="diagram ...">` + `<ol>` 写原始 HTML，样式在 `global.css` 的 diagrams 段。三种形状：`flow`（带序号和箭头的步骤链，加 `flow--loop` 画出回到第一步的虚线、加 `flow--plain` 去掉序号箭头、加 `flow--cols-4` 让四步在平板上折成 2×2）、`stance-map`（Ready 分出 Blood / Sand）、`timeline`（左侧等级或幕次、右侧里程碑）。配色在 figure 上再加 `diagram--blood|ready|sand`。手机上 `flow` 自动转为竖排、箭头朝下。
- **徽章**：`src/assets/emblems/<slug>.svg`，内页用同名 slug 自动匹配并显示在标题区，首页卡片直接复用。新增页面时画一枚同名 SVG 即可，`alt` 写在 `pages.ts` 的 `emblemAlt`。徽章是 SVG，Astro 不做转换，由 `Emblem.astro` 输出普通 `<img>`（尺寸靠 CSS 控制，不重复生成多份文件）。
- **改标题/描述/主词**：编辑 `src/data/pages.ts`。
- **新增页面**：在 `pages.ts` 注册一条，新建同名 `.md`，按需在 `faqs.ts` 加 FAQ。

## 统计、广告与隐私

统计脚本在 `src/components/Analytics.astro`，由 `BaseLayout.astro` 放进 `<head>`：

- **Google Tag Manager** `GTM-MLKZB85W`（GA4 的配置在 GTM 容器里做）
- **pvuv** `https://www.pvuv.ai/f.js`，`data-site="3j4ogXps"`，`data-api="https://in.pvuv.ai"`

广告在 `src/components/AdBanner.astro`（bauval.org native banner），首页放在 hero 下方、攻略页放在标题下方，都在页面上半部分。

守卫是运行时判断，不是构建期：静态站本地和生产共用同一份 HTML，所以两个脚本都只在 `poe2duelistbuilds.wiki` 和 `www.poe2duelistbuilds.wiki` 上注入。`localhost`、`127.0.0.1`、`::1`、`*.local`、私有网段、`file:` 以及 Cloudflare 预览域名（`*.pages.dev`）都不会创建脚本、不会发出任何第三方请求，广告槽也会隐藏。因为白名单在脚本里，换域名时要同步改 `Analytics.astro` 和 `AdBanner.astro` 的 `productionHosts`。

想在本地看广告效果，给网址加 `?showad=1`（如 `http://localhost:4321/?showad=1`），广告加载器会绕过域名守卫；生产环境行为不变。

`scripts/verify.mjs` 会拦两件事：页面里出现写死的第三方 `<script src>`（绕过守卫），以及缺少 hostname 守卫。

隐私披露在 `/privacy/`（页脚有入口），说明了统计与广告各自收集什么、测试环境为什么不触发、以及怎么退出。改动统计或广告方案时同步更新该页和页脚日期。

## 内容时效

所有数值按 1.0 正式版上线时的数据撰写，主要来源为游戏内宝石文本（Mobalytics 宝石页原文）、1.0 补丁说明与 poe2db。改动或复核内容后，同步更新 `src/data/site.ts` 里的 `updated` 和 `updatedLabel`，页面与结构化数据都会跟着变。

## 部署

构建命令 `npm run build`，输出目录 `dist/`。任何静态托管均可，域名指向 `poe2duelistbuilds.wiki`（写死在 `src/data/site.ts`，用于 canonical 与 sitemap）。
