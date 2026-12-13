# poe2duelistbuilds.wiki

面向 `poe2 duelist builds` 的英文内容站，覆盖 Path of Exile 2 决斗者（Duelist）的构筑、升级、升华与技能。纯静态生成，页面不向浏览器发送任何 JavaScript。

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

要求 Node 22 以上。`npm run build` 会在断链、标题数量不对、缺少 SEO 标签、重复 id、JSON-LD 无法解析或文字粘连时直接失败。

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
  pages/
    index.astro     首页
    *.md            8 篇内页正文
    og/[slug].png.ts  构建时为每页生成 OG 图
scripts/verify.mjs  构建后的产物校验
```

## 修改内容

- **改正文**：直接编辑 `src/pages/*.md`。目录从正文 H2 自动生成，不用手动维护。
- **行内技能名**：用行内代码标记，如 `` `Perforate` ``，会渲染成金色。
- **提示框**：`<aside class="callout callout--tip">`，标签行与正文之间空一行，结尾单独一行 `</aside>`。可用后缀：`--tip`、`--warn`、`--blood`、`--ready`。
- **表格**：普通 Markdown 表格即可。文字多的表格在手机上会自动变成逐条卡片。
- **改标题/描述/主词**：编辑 `src/data/pages.ts`。
- **新增页面**：在 `pages.ts` 注册一条，新建同名 `.md`，按需在 `faqs.ts` 加 FAQ。

## 内容时效

所有数值按 1.0 正式版上线时的数据撰写，主要来源为游戏内宝石文本、1.0 补丁说明与 poe2db。改动或复核内容后，同步更新 `src/data/site.ts` 里的 `updated` 和 `updatedLabel`，页面与结构化数据都会跟着变。

## 部署

构建命令 `npm run build`，输出目录 `dist/`。任何静态托管均可，域名指向 `poe2duelistbuilds.wiki`（写死在 `src/data/site.ts`，用于 canonical 与 sitemap）。
