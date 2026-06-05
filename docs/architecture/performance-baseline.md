# 极简栈官网 — 性能基线文档

> **版本**: v1.0  
> **状态**: 已批准  
> **创建日期**: 2026-06-04  
> **撰写**: Blueprint · 架构师  
> **关联**: [PRD v1.0](../prd/v1.0-企业官网.md) / [system-overview.md](system-overview.md)

---

## 1. 核心性能指标

以下指标为 **所有角色必须遵守的红线**，未达标不得进入 Shield 验收阶段。

| 指标 | 目标值 | 测量工具 | 测量条件 |
|------|--------|----------|----------|
| **首屏加载时间 (FCP)** | ≤ 1.5s | Lighthouse | 3G Fast 模拟 |
| **可交互时间 (TTI)** | ≤ 2.0s | Lighthouse | 3G Fast 模拟 |
| **Largest Contentful Paint (LCP)** | ≤ 2.0s | Lighthouse | 3G Fast 模拟 |
| **Cumulative Layout Shift (CLS)** | ≤ 0.05 | Lighthouse | 桌面 + 移动端 |
| **Lighthouse Performance Score** | ≥ 90 | Lighthouse CI | 生产构建 |
| **Lighthouse Accessibility Score** | ≥ 90 | Lighthouse CI | 生产构建 |
| **总包体积 (gzipped)** | ≤ 200KB | `webpack-bundle-analyzer` | 生产构建 |
| **首屏 JavaScript** | ≤ 80KB (gz) | Chrome DevTools Network | 3G Fast |
| **首屏 CSS** | ≤ 30KB (gz) | Chrome DevTools Network | 3G Fast |
| **图片体积（单张）** | ≤ 500KB | 构建时检查 | 原始文件 |
| **Hero 背景视频** | ≤ 5MB | 构建时检查 | 原始文件 |
| **字体加载** | 无 FOIT | `font-display: swap` | 所有页面 |
| **滚动帧率** | 60 FPS | Chrome DevTools Performance | 桌面端 |
| **低端设备滚动帧率** | ≥ 30 FPS | Chrome DevTools Performance | 移动端 |

---

## 2. 按角色职责分解

### 2.1 Prism · UI 设计师

| 责任 | 规范 |
|------|------|
| 图片交付格式 | WebP 为主，AVIF 为优；提供 1x/2x 双倍图 |
| 图片压缩 | 质量 ≥ 85%，单张 ≤ 500KB |
| 视频交付 | H.264 MP4 + WebM 双格式；≤ 5MB；必须提供 poster 帧 |
| 占位图设计 | 矢量或 CSS 实现，禁止大图占位 |
| 动画复杂度 | 优先 CSS 动画；复杂动效需提供 reduced-motion 降级方案 |
| 可访问性 | 所有图片配 alt；颜色对比度 ≥ WCAG AA |

### 2.2 Flux · 前端工程师

| 责任 | 规范 |
|------|------|
| 框架配置 | `output: 'export'` + `images.unoptimized: true`（静态导出时） |
| 图片渲染 | 使用原生 `img` + `loading="lazy"` + `srcset`；Hero 图用 `fetchpriority="high"` |
| 字体加载 | `next/font/google` 自托管 + `font-display: swap` |
| 代码分割 | 利用 Next.js 自动路由分割；动态 import 非首屏组件 |
| CSS 体积 | Tailwind CSS 4 `content` 配置精确匹配源文件，禁止通配 |
| 动画性能 | Framer Motion 仅使用 `transform` / `opacity`；避免 `width/height/top/left` 动画 |
| reduced-motion | 全局检测 `prefers-reduced-motion`，条件禁用动画 |
| 包体积监控 | 配置 `webpack-bundle-analyzer`，提交前检查 |

### 2.3 Core · 后端工程师（表单 API）

| 责任 | 规范 |
|------|------|
| API 响应时间 | P95 ≤ 200ms |
| 表单验证 | 服务端二次校验，不可仅依赖前端 |
| 防刷机制 | reCAPTCHA v3 校验 + IP 频率限制（10 次/分钟） |
| 错误处理 | 返回结构化错误信息，不暴露内部堆栈 |
| 日志 | 记录提交时间、IP、结果，不记录敏感内容 |

### 2.4 Vertex · 3D 工程师

**本项目不涉及 3D 场景。若未来 v2.0 引入 Three.js，需补充以下基线：**
- WebGL Context 复用策略
- 低端设备降级为静态图片
- 内存泄漏检测（geometry/material/texture 释放）

### 2.5 Shield · 测试工程师

| 责任 | 规范 |
|------|------|
| 性能回归 | 每次 PR 运行 Lighthouse CI，Performance < 90 阻断合并 |
| 实机测试 | iOS Safari + Android Chrome + 桌面 Chrome/Firefox/Safari |
| 网络模拟 | 3G Fast / 4G / WiFi 三档测试 |
| 可访问性 | axe-core 自动化扫描 + 手动键盘导航测试 |
| 动画测试 | 验证 `prefers-reduced-motion` 生效 |

---

## 3. 测量与监控

### 3.1 开发阶段

```bash
# 本地构建 + 分析
npm run build
npx serve out
# 另开终端
npx lighthouse http://localhost:3000 --preset=desktop --output=json
```

### 3.2 CI 阶段

```yaml
# .github/workflows/lighthouse.yml 示例
- name: Lighthouse CI
  run: |
    npm install -g @lhci/cli
    lhci autorun --config=lighthouserc.json
```

**`lighthouserc.json` 阈值**:
```json
{
  "ci": {
    "assert": {
      "assertions": {
        "categories:performance": ["error", { "minScore": 0.9 }],
        "categories:accessibility": ["error", { "minScore": 0.9 }],
        "first-contentful-paint": ["error", { "maxNumericValue": 1500 }],
        "largest-contentful-paint": ["error", { "maxNumericValue": 2000 }],
        "cumulative-layout-shift": ["error", { "maxNumericValue": 0.05 }]
      }
    }
  }
}
```

### 3.3 生产监控（MVP 后考虑）

- **Web Vitals**: 接入 `next/web-vitals` 上报到分析平台
- **Real User Monitoring (RUM)**: 可选 Vercel Analytics / Cloudflare Web Analytics

---

## 4. 性能优化检查清单

### 构建前自查（Flux 必填）

- [ ] `out/` 目录构建成功，无 404 资源
- [ ] 所有图片为 WebP/AVIF 格式
- [ ] 字体使用 `next/font` 自托管
- [ ] Tailwind CSS 未打包未使用的 utilities
- [ ] Framer Motion 动画仅使用 transform/opacity
- [ ] `prefers-reduced-motion` 全局检测已接入
- [ ] 表单提交有 loading / success / error 状态
- [ ] Lighthouse Performance ≥ 90
- [ ] Lighthouse Accessibility ≥ 90

---

## 5. 变更红线

以下指标修改**必须**获得人类负责人书面确认（GitHub Issue 记录）：

1. 首屏加载时间目标放宽（当前 ≤ 2s）
2. Lighthouse Performance Score 阈值降低（当前 ≥ 90）
3. 总包体积上限提升（当前 ≤ 200KB gz）
4. 引入导致包体积增加 > 50KB（gz）的新依赖

---

## 变更日志

| 日期 | 版本 | 变更内容 | 变更人 |
|------|------|----------|--------|
| 2026-06-04 | v1.0 | 初始性能基线制定 | Blueprint |
