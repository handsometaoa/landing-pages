# LandingPageWeb

产品落地页集合站：一个站点收录多个产品的落地页，首页是产品列表，每个产品一个独立落地页（`/p/<slug>/`）。

技术栈：Astro 5 + Tailwind CSS 4 + MDX 内容集合，构建产物为纯静态页面（默认零 JS，仅一小段滚动显现脚本）。

## 常用命令

```bash
npm install        # 安装依赖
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
   - `status`：`draft` 的产品不参与构建；上线改为 `live`
   - `order`：首页排序，小的在前
   - `featured`：`true` 进首页「主要项目」大卡片；否则进「更多项目」紧凑列表
   - `cover`：大卡片右侧封面图（建议横版截图）；缺省时回落到 hero 区块的 `image`
   - `sections`：有序区块列表，`type` 决定用哪个组件渲染
3. `npm run dev` 查看效果，首页卡片自动出现，落地页路由 `/p/<slug>/` 自动生成。

**验收标准：新增产品不改动任何路由和组件代码，只新增内容文件与素材。**

## 区块类型（sections）

| type | 用途 | 组件 |
| --- | --- | --- |
| `hero` | 首屏：标题、简介、双 CTA、产品截图 | `src/components/sections/Hero.astro` |
| `showcase` | 全宽大图展示 | `Showcase.astro` |
| `features` | Bento 宫格功能点（icon 用 Phosphor 图标名） | `Features.astro` |
| `details` | 三列规格分组 | `Details.astro` |
| `faq` | 折叠问答 | `Faq.astro` |
| `download` | 底部转化区：CTA + 注意事项 | `DownloadCta.astro` |

字段的完整约束见 `src/content.config.ts`（Zod schema，填错字段会在构建时报错并提示）。

### 新增一种区块类型

1. 在 `src/content.config.ts` 的 `sections` discriminatedUnion 里加一个成员；
2. 在 `src/components/sections/` 下新建同名组件；
3. 在 `src/pages/p/[slug].astro` 的渲染链里注册该类型。

## 站点配置

- 站点名、口号、描述、GitHub 链接：`src/lib/site.ts`
- 正式域名：`astro.config.mjs` 的 `site`（当前为 `https://handsometaoa.github.io`，影响 sitemap / canonical / og:url）与 `public/robots.txt`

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
- 中文人名、品牌与文案直接写在 MDX 里；长文可写在 MDX 正文（当前模板未渲染正文，需要时在页面尾部补一个渲染出口）。
- 图标只用 Phosphor（`@phosphor-icons/web`），名称查 https://phosphoricons.com 。
