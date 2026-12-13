<div align="center">

  <img src="public/favicon.svg" alt="LandingPageWeb 图标" width="96" />

  <h1>LandingPageWeb</h1>

  <p>产品落地页集合站：一个站点收录多个产品，每个产品一个独立落地页。</p>

  <p>
    <a href="https://handsometaoa.github.io/landing-pages/"><img src="https://img.shields.io/badge/demo-landing--pages-2f6ff5" alt="在线预览" /></a>
    <img src="https://img.shields.io/badge/Astro-5-BC52EE?logo=astro&logoColor=white" alt="Astro 5" />
    <img src="https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white" alt="Tailwind CSS 4" />
    <img src="https://img.shields.io/badge/deploy-GitHub_Pages-222?logo=github&logoColor=white" alt="GitHub Pages" />
  </p>

  <p>
    <a href="https://handsometaoa.github.io/landing-pages/">在线预览</a> ·
    <a href="#当前收录">当前收录</a> ·
    <a href="#本地开发">本地开发</a> ·
    <a href="#新增一个产品">新增产品</a> ·
    <a href="#新增一篇随笔">新增随笔</a> ·
    <a href="#视觉系统">视觉系统</a> ·
    <a href="#部署">部署</a>
  </p>

</div>

首页是产品列表，每个产品一个独立落地页（`/p/<slug>/`）；随笔在 `/essays/`，每篇一个独立页面。技术栈：Astro 5 + Tailwind CSS 4 + MDX 内容集合；构建产物为纯静态页面，没有前端框架运行时，只有主题切换与滚动显现等少量轻量脚本。

线上地址：<https://handsometaoa.github.io/landing-pages/>

## 当前收录

| 产品 | 简介 | 平台 |
| --- | --- | --- |
| [极简历](https://handsometaoa.github.io/landing-pages/p/minimal-resume/) | 本地优先的多简历工作台 | Web |
| [极简待办](https://handsometaoa.github.io/landing-pages/p/minimal-todo/) | 贴在屏幕边缘的待办条 | Windows / macOS |
| [极简待办TODO](https://handsometaoa.github.io/landing-pages/p/minimal-todo-utool/) | 住进 uTools 的极简待办插件 | uTools |
| [AquaMark](https://handsometaoa.github.io/landing-pages/p/aquamark/) | 域名动态网页水印 | Chrome / Edge |
| [HeaderKeeper](https://handsometaoa.github.io/landing-pages/p/headerkeeper/) | 泳道 Header 注入助手 | Chrome / Edge |
| [PDF 打印排版工作台](https://handsometaoa.github.io/landing-pages/p/pdf-print-studio/) | 浏览器本地 PDF 排版打印工具 | Web |
| [Skills Manager](https://handsometaoa.github.io/landing-pages/p/skills-manager/) | 多工具 Skill 集中管理台 | Windows / macOS |
| [TokenMonitor](https://handsometaoa.github.io/landing-pages/p/tokenmonitor/) | 悬浮球盯余量，本地网关管路由 | Windows / macOS |

> 顺序、版本、平台与上线状态以 `src/content/products/*.mdx` 为准；只有 `status: live` 的产品会出现在站点上。

## 技术栈与结构

- Astro 5 静态构建，`@astrojs/sitemap` 生成 sitemap，`@astrojs/mdx` 渲染产品内容。
- Tailwind CSS 4 通过 `@tailwindcss/vite` 接入，设计 token 集中在 `src/styles/global.css` 的 `@theme`。
- 字体与图标全部自托管（Fontsource + Phosphor），不依赖外部 CDN。

```text
src/
├── assets/products/<slug>/    # 页面内素材，构建期由 Astro 优化为 webp
├── components/
│   ├── sections/              # hero / showcase / features / details / faq / download
│   ├── ProductCard.astro      # 首页大卡片与紧凑列表
│   └── SiteNav.astro          # 站点导航与主题切换
├── content/
│   ├── products/*.mdx         # 每个产品一份内容文件
│   └── essays/*.mdx           # 每篇随笔一份内容文件
├── layouts/BaseLayout.astro   # head、SEO、主题与滚动显现
├── lib/                       # 站点配置、产品/随笔查询与图片注册
├── pages/
│   ├── index.astro            # 首页产品列表
│   ├── p/[slug].astro         # 产品页路由
│   └── essays/
│       ├── index.astro        # 随笔列表页
│       └── [...slug].astro    # 随笔详情页路由
public/
└── products/<slug>/           # og:image 等原样发布的资源
```

## 本地开发

```bash
npm install        # 安装依赖（Node.js 20+）
npm run dev        # 本地开发 http://localhost:4321
npm run build      # 构建到 dist/
npm run preview    # 预览构建产物
```

## 新增一个产品（目标：30 分钟内完成）

1. **准备素材**，放进两个目录：
   - `src/assets/products/<slug>/`：页面内使用的图（会经 Astro 自动压缩为 webp）。至少需要产品图标和一张展示截图。
   - `public/products/<slug>/`：og:image 用图（不经压缩管线，建议 512px 以内）。
2. **新建内容文件** `src/content/products/<slug>.mdx`，参照 `minimal-todo.mdx` 填写 frontmatter：
   - 基本信息：`name` / `tagline` / `description` / `version` / `platform` / `links`（download、repo）
   - `status`：只有 `live` 会参与构建与展示；`draft` / `archived` 不上线
   - `order`：首页排序，小的在前
   - `featured`：`true` 进首页「主要项目」大卡片；否则进「更多项目」紧凑列表
   - `cover`：大卡片右侧封面图（建议横版截图）；缺省时回落到 hero 区块的 `image`
   - `icon` / `ogImage` / `navCtaLabel`：可选，分别控制站点图标、分享图与顶部 CTA 文案
   - `sections`：有序区块列表，`type` 决定用哪个组件渲染
3. `npm run dev` 查看效果，首页卡片自动出现，落地页路由 `/p/<slug>/` 自动生成；提交前跑一次 `npm run build` 校验 schema 与素材。

**验收标准：新增产品不改动任何路由和组件代码，只新增内容文件与素材。**

## 新增一篇随笔

1. 在 `src/content/essays/` 下新建 `<slug>.mdx`，文件名即 URL：`hello.mdx` → `/essays/hello/`。
2. 填写 frontmatter：
   - `title` / `description`：标题与列表页摘要（`description` 也用于 SEO）
   - `date`：发布日期，列表按它倒序并按年份分组
   - `tags`：可选标签；`updated`：可选更新时间
   - `draft`：设为 `true` 时不上线
3. 正文直接用 Markdown / MDX 写，列表页与详情页自动生成，不需要改路由或组件。

**验收标准：新增随笔只新增内容文件，不改动代码。**

## 区块类型（sections）

| type | 用途 | 组件 |
| --- | --- | --- |
| `hero` | 首屏：标题、简介、双 CTA、产品截图 | `src/components/sections/Hero.astro` |
| `showcase` | 全宽大图展示 | `Showcase.astro` |
| `features` | Bento 宫格功能点（icon 用 Phosphor 图标名） | `Features.astro` |
| `details` | 三列规格分组 | `Details.astro` |
| `faq` | 折叠问答 | `Faq.astro` |
| `download` | 底部转化区：CTA + 注意事项 | `DownloadCta.astro` |

字段的完整约束见 `src/content.config.ts`（Zod schema，填错字段会在构建时报错并提示）；素材图缺失也会在构建时直接报错，避免线上静默裂图。

### 新增一种区块类型

1. 在 `src/content.config.ts` 的 `sections` discriminatedUnion 里加一个成员；
2. 在 `src/components/sections/` 下新建同名组件；
3. 在 `src/pages/p/[slug].astro` 的渲染链里注册该类型。

## 站点配置

- 站点名、口号、描述、GitHub 链接：`src/lib/site.ts`
- 站点域名与 base 路径：`astro.config.mjs` 的 `site` 与 `base`（当前为 `https://handsometaoa.github.io` + `/landing-pages`，影响 canonical / sitemap / og:url）
- sitemap 地址：`public/robots.txt`

## 部署

- 推送到 `main` 自动触发 `.github/workflows/deploy.yml`：`withastro/action` 完成安装、构建并发布到 GitHub Pages，无需本地构建后上传。
- 站内绝对路径统一通过 `src/lib/site.ts` 的 `withBase()` 生成，换域名或换 base 时不需要逐个改组件。
- 绑定自定义域名时：把 `site` 改成真实域名、删除 `base`，同步更新 `public/robots.txt`；`BASE_URL` 会自动读取构建时的 base。

## 视觉系统

- 字体：Manrope Variable（UI）、Noto Sans SC Variable（产品页中文标题与正文）、Noto Serif SC Variable（首页中文标题）、JetBrains Mono Variable（眉题/数字），均通过 Fontsource 自托管，在 `src/layouts/BaseLayout.astro` 引入。
- 色板与字号：`src/styles/global.css` 的 `@theme` 里定义基础色，以及 `hero / hero-sheen / showcase-* / veil` 这类会随主题翻转的区块色。
- 排版工具类：`.display`（首页衬线大标题）、`.display-app`（产品页无衬线大标题）、`.eyebrow`（等宽小眉题）、`.btn-primary` / `.btn-ghost`（胶囊按钮）。
- 首页大卡片封面使用 `object-cover` + 右侧渐隐遮罩，并叠加产品色：适合横版、主体偏右的截图。
- 产品页首屏会自动读取 `src/assets/products/<slug>/` 下的全部截图（排除 icon），按 `hero` 截图优先组成最多三张的拼贴舞台；把新截图放进目录即可自动参与，不需要改 MDX。
- 产品页区块：首屏舞台 → `showcase` 反相全宽预览段 → 三列功能卡 → 细节/问答 → 全宽下载收尾。

## 深浅色模式

- 默认跟随系统 `prefers-color-scheme`；顶部导航的太阳/月亮按钮可手动切换，选择保存在 `localStorage` 的 `landing-pages:theme` 键。
- 主题在 `BaseLayout` 的 inline script 里于首次绘制前写入 `html[data-theme]`，避免闪白；CSS 通过 `[data-theme='light']` 覆盖 `@theme` 变量。
- 新增颜色优先使用语义 token，不要写死 hex；需要随主题翻转的区块用 `hero / showcase-* / veil` 等 token。
- `showcase` 在深色模式是浅色段，在浅色模式反相为深色段，始终保持黑白段落节奏。

## 约定与已知取舍

- 默认跟随系统深浅色，并支持手动切换；`theme.surface: light` 字段仍保留为「产品级明暗主题」的扩展位，暂未接入。
- 每个产品的 `theme.accent` 会下发为 `--product-accent`：用于首页卡片底色、产品页首屏光晕与字标、功能图标与高亮格子；全局主按钮的 `--color-accent` 会随深浅色模式切换（深色浅蓝、浅色饱和蓝）。
- 产品页首屏拼贴默认用目录下前 3 张图（hero 优先、icon 排除）；截图过密或风格不统一时，可删减素材文件来控制拼贴。
- 中文人名、品牌与文案直接写在 MDX 里；产品页模板暂不渲染 MDX 正文，随笔正文会按 `.essay-body` 的排版样式正常渲染。
- 图标只用 Phosphor（`@phosphor-icons/web`），名称查 https://phosphoricons.com 。
