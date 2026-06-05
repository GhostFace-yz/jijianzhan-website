# 极简栈技术工作室官网 — 系统架构全景文档

> **版本**: v1.0  
> **状态**: 草案  
> **创建日期**: 2026-06-04  
> **撰写**: Blueprint · 架构师  
> **关联**: [PRD v1.0](../prd/v1.0-企业官网.md) / [DESIGN.md](../../DESIGN.md)

---

## 1. 架构总览

极简栈官网是一个**静态生成（SSG）为主、内容展示为核心**的企业官网。架构遵循「极致轻量、性能优先、配置驱动」的原则，不引入任何运行时服务端依赖，以降低运维复杂度并最大化首屏性能。

```mermaid
graph TB
    subgraph "部署层"
        CDN[CDN / 静态托管<br/>Vercel / Cloudflare Pages / Nginx]
    end

    subgraph "应用层（构建时生成）"
        NEXT[Next.js 16<br/>App Router + SSG]
        REACT[React 19<br/>Server Components]
        TAILWIND[Tailwind CSS 4<br/>Utility-first Styling]
        MOTION[Framer Motion<br/>Scroll Reveal & Transitions]
    end

    subgraph "数据层（构建时注入）"
        CONFIG[JSON 配置文件<br/>cases.json / site.json]
        ASSETS[静态资源<br/>图片 / 字体 / 视频]
    end

    subgraph "集成层（运行时）"
        FORM_API[表单提交 API<br/>Resend / 自建 Edge Function]
    end

    CDN --> NEXT
    NEXT --> REACT
    REACT --> TAILWIND
    REACT --> MOTION
    CONFIG --> NEXT
    ASSETS --> NEXT
    REACT -.->|POST 请求| FORM_API
```

### 核心架构决策

| 决策 | 选择 | 理由 |
|------|------|------|
| 渲染模式 | 静态导出（SSG） | 内容以展示为主，无用户态；SSG 性能最优，可部署至任意 CDN |
| 前端框架 | Next.js 16 + React 19 | App Router 原生支持 SSG、Image 优化、文件路由；React 19 并发特性提升交互响应 |
| 样式方案 | Tailwind CSS 4 | 与 DESIGN.md 的 utility-first 思路一致；JIT 编译体积最小；暗色模式切换简单 |
| 动画引擎 | Framer Motion | React 声明式动画，与组件生命周期天然集成；滚动触发（whileInView）满足 reveal 动效需求 |
| 案例数据源 | JSON 配置文件 | 无需 CMS 后端，新增案例只需改 JSON + 放图片；类型安全由 TypeScript 保证 |
| 表单处理 | 独立 API Route / Edge Function | 前端静态部署，表单提交走独立服务端点，解耦部署 |
| 字体方案 | Inter（替代 abcNormal） | 开源、多字重、与 abcNormal 几何风格接近；Google Fonts CDN 或自托管 |

---

## 2. 系统分层

### 2.1 前端呈现层

负责所有用户可见的 UI 渲染与交互。

- **框架**: Next.js 16 App Router（`output: 'export'`）
- **渲染策略**: 全站 Server Components 静态生成，零客户端 JavaScript 冗余
- **页面结构**: 单页应用（SPA 体验）或多页（MPA）均可，推荐 **单页滚动 + 锚点导航**
  - 原因：暗色电影感设计需要流畅的滚动体验，单页更易于控制全局动效节奏
- **组件分层**:
  - `app/sections/` — 页面区块（Hero、Services、Cases、About、Contact、Footer）
  - `app/components/` — 可复用组件（Nav、Button、CaseCard、SectionLabel、Placeholder）
  - `app/hooks/` — 自定义 Hooks（useScrollProgress、useReducedMotion）
  - `app/lib/` — 工具函数（cn 合并、数据格式化）
  - `app/types/` — 全局 TypeScript 类型定义

### 2.2 数据配置层

所有可变内容通过结构化配置管理，**无需改代码即可增删案例**。

```
├── data/
│   ├── cases.json          # 案例列表（支持 M 到 N 个案例）
│   ├── services.json       # 服务板块配置
│   ├── team.json           # 团队成员（占位友好）
│   └── site.json           # 站点元信息（SEO、联系信息、Slogan）
```

**类型安全**: JSON 文件由 `app/types/` 中的 TypeScript Interface 描述，构建时校验。

### 2.3 资源层

- **图片**: 存放于 `public/images/`
  - 案例截图: `public/images/cases/`
  - 团队头像: `public/images/team/`
  - 占位图: `public/images/placeholders/`
- **字体**: Inter 通过 `next/font/google` 自托管（优化加载性能，避免 FOIT）
- **视频（可选）**: Hero 背景视频放 `public/videos/`，需压缩至 ≤ 5MB，提供 poster 图 fallback

### 2.4 集成层

仅表单提交需要运行时服务端点，其余全部静态化。

- **方案 A（推荐）**: Next.js API Route（若部署在 Vercel）
  - `app/api/contact/route.ts`
  - 调用 Resend SDK 发送邮件到工作室邮箱
- **方案 B（自有服务器）**: 独立 Node.js / Edge Function
  - 前端 `fetch()` 提交到 `https://api.openclaw.jijianfw.cn/contact`
- **防刷机制**: reCAPTCHA v3（前端）+ 频率限制（服务端）

---

## 3. 模块边界

```mermaid
graph LR
    subgraph "app"
        PAGE[page.tsx<br/>根页面组装]
        SEC[sections/<br/>页面区块]
        COMP[components/<br/>可复用组件]
        HOOK[hooks/<br/>交互逻辑]
        LIB[lib/<br/>工具函数]
        TYPE[types/<br/>类型定义]
        API[api/contact/<br/>表单端点]
    end

    subgraph "data"
        JSON[cases.json<br/>services.json<br/>team.json<br/>site.json]
    end

    subgraph "public"
        IMG[images/]<br/>fonts/<br/>videos/
    end

    PAGE --> SEC
    SEC --> COMP
    SEC --> HOOK
    COMP --> LIB
    COMP --> TYPE
    SEC --> JSON
    PAGE --> JSON
    COMP --> IMG
    API -.->|邮件服务| EXTERNAL[Resend / SMTP]
```

### 依赖规则

1. **sections → components**: 页面区块可引用通用组件，但组件不可反向依赖 sections
2. **components → lib/types**: 组件依赖工具与类型，lib 不可依赖 UI 层
3. **sections → data**: 区块直接 import JSON 配置（SSG 时注入为静态内容）
4. **api → 无上层依赖**: API Route 独立运行，不可 import UI 组件
5. **禁止跨层调用**: hooks 不可直接调用 API Route；组件不可直接访问 `fs`

---

## 4. 数据流设计

### 4.1 构建时数据流（主路径）

```
JSON 配置 + 静态资源
    ↓
Next.js build (SSG)
    ↓
Server Components 读取 JSON → 渲染 HTML
    ↓
静态 HTML + CSS + JS 输出到 out/
    ↓
部署到 CDN
```

### 4.2 运行时数据流（仅表单提交）

```
用户填写表单 → React Hook Form 验证
    ↓
reCAPTCHA v3 获取 token
    ↓
POST /api/contact (或外部 API)
    ↓
服务端验证 → 调用 Resend API
    ↓
返回成功/失败状态 → UI 反馈
```

---

## 5. WebSocket 与实时推送

**本项目不涉及 WebSocket 或实时推送**。官网为纯内容展示，无实时数据需求。表单提交为一次性 HTTP 请求。

---

## 6. 3D 场景与业务 UI 集成边界

**本项目不涉及 3D 可视化或 WebGL**。PRD 明确将 3D/WebGL 列为 Non-Goal。

若未来 v2.0 引入 Three.js 场景，需在 `src/3d/` 目录隔离，并通过 `src/3d/INTERFACE.md` 定义与 Flux 的容器接口。

---

## 7. 性能策略

### 7.1 首屏加载优化

| 策略 | 实现方式 |
|------|----------|
| 图片优化 | Next.js Image + WebP/AVIF 格式 + 懒加载（priority 仅 Hero 图） |
| 字体优化 | `next/font/google` 自托管 + `font-display: swap` |
| 代码分割 | Next.js 自动按路由分割；Framer Motion 按需 import |
| CSS 优化 | Tailwind CSS 4 仅打包使用到的 utilities |
| 预加载 | Hero 关键资源使用 `<link rel="preload">` |

### 7.2 运行时性能

| 指标 | 目标 | 保障手段 |
|------|------|----------|
| 首屏加载 | ≤ 2s | SSG + CDN + 图片优化 |
| Lighthouse Performance | ≥ 90 | 上述策略综合 |
| 交互响应 | 60 FPS | Framer Motion 使用 transform/opacity；避免 layout thrashing |
| 可访问性 | ≥ 90 | prefers-reduced-motion 支持；语义化 HTML |

---

## 8. 安全架构

### 8.1 威胁模型

| 威胁 | 风险等级 | 缓解措施 |
|------|----------|----------|
| 表单垃圾提交 | 中 | reCAPTCHA v3 + 后端频率限制 + 邮箱格式校验 |
| 敏感信息泄露 | 低 | 不收集身份证/银行卡；API Key 仅存服务端 |
| XSS | 低 | React 自动转义；不 dangerouslySetInnerHTML |
| 依赖漏洞 | 低 | 定期 `npm audit`；锁定版本 |

### 8.2 数据流安全审查

- **无用户认证/会话**: 无需管理 Cookie/Token
- **无数据库**: 不存储用户数据，仅发送邮件
- **邮件服务密钥**: 仅存于服务端环境变量，不暴露前端

---

## 9. 部署架构

### 9.1 推荐部署方案

**方案 A: Vercel（推荐，免费起步）**
- 与 Next.js 同源，零配置部署
- 自动 HTTPS、全球 CDN、Edge Network
- API Route 可直接运行（若未使用 `output: 'export'`）
- 若用纯静态导出，可配合 Vercel 静态托管

**方案 B: 自有服务器（用户后续准备）**
- 构建产物 `out/` 目录放 Nginx / Caddy 托管
- 表单 API 独立部署（Node.js / Deno / Go 微服务）
- 需自行配置 HTTPS、CDN、缓存策略

### 9.2 构建流程

```bash
# 开发
npm run dev          # Next.js 开发服务器

# 构建
npm run build        # next build → 生成 out/ 目录

# 部署
# out/ 目录内容推送至 CDN 或静态服务器
```

---

## 10. 扩展点

| 扩展需求 | 当前预留 | 未来路径 |
|----------|----------|----------|
| 案例增删 | JSON 配置驱动 | 可迁移至 Headless CMS（Strapi / Sanity） |
| 博客系统 | 不涉及 | 新增 `/blog` 路由 + MDX 渲染 |
| 多语言 | 不涉及 | `next-intl` + JSON 多语言配置 |
| 分析工具 | 不涉及 | 接入 Umami / Plausible（隐私友好） |
| 在线支付 | 不涉及 | 独立页面接入微信支付/支付宝 |

---

## 11. 文件目录规范（开发阶段）

```
jijianzhan-website/
├── app/
│   ├── sections/
│   │   ├── Hero.tsx
│   │   ├── Services.tsx
│   │   ├── Cases.tsx
│   │   ├── About.tsx
│   │   ├── Contact.tsx
│   │   └── Footer.tsx
│   ├── components/
│   │   ├── Navigation.tsx
│   │   ├── CaseCard.tsx
│   │   ├── SectionLabel.tsx
│   │   ├── PlaceholderImage.tsx
│   │   └── ContactForm.tsx
│   ├── hooks/
│   │   └── useReducedMotion.ts
│   ├── lib/
│   │   └── utils.ts
│   ├── types/
│   │   └── index.ts
│   ├── api/
│   │   └── contact/
│   │       └── route.ts
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── data/
│   ├── cases.json
│   ├── services.json
│   ├── team.json
│   └── site.json
├── public/
│   ├── images/
│   │   ├── cases/
│   │   ├── team/
│   │   └── placeholders/
│   └── videos/
├── docs/
│   ├── architecture/
│   │   ├── system-overview.md
│   │   └── performance-baseline.md
│   └── adr/
│       └── ADR-001-技术栈选型.md
├── next.config.ts
├── tailwind.config.ts
├── tsconfig.json
└── package.json
```

---

## 变更日志

| 日期 | 版本 | 变更内容 | 变更人 |
|------|------|----------|--------|
| 2026-06-04 | v1.0 | 初始架构文档创建 | Blueprint |
