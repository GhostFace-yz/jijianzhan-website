# Card 组件规范

## 概述
卡片是极简栈官网案例展示和团队介绍的核心容器。遵循 Runway 的「图片即卡片」哲学，视觉内容主导，界面容器尽量隐形。

## Props

| Prop | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| `variant` | `'case' \| 'team' \| 'service'` | `'case'` | 卡片变体 |
| `image` | `string` | — | 图片 URL（支持占位状态） |
| `title` | `string` | — | 卡片标题 |
| `description` | `string` | — | 描述文本 |
| `tags` | `string[]` | `[]` | 标签数组 |
| `year` | `string` | — | 年份/时间标签 |
| `aspectRatio` | `'16/9' \| '4/3' \| '1/1'` | `'4/3'` | 图片宽高比 |
| `className` | `string` | — | 额外类名 |

## 变体规范

### Case Card（案例卡片）
- **容器背景**: `transparent`
- **图片区域**: 圆角 8px，overflow hidden，底部渐变遮罩（`linear-gradient(transparent 60%, rgba(0,0,0,0.6))`）
- **标题**: 20px，weight 400，白色
- **描述**: 14px，weight 400，`#767d88`
- **标签**: 11px，uppercase，weight 450，`#767d88`
- **图片缺失占位**: 抽象几何 SVG 图案 + 文字「案例截图即将上线」

### Team Card（团队卡片）
- **容器背景**: `#1a1a1a`，边框 `1px solid #27272a`，圆角 8px
- **头像区域**: 80px 圆形，缺失时显示单色轮廓占位
- **姓名/角色**: 16px，weight 500，白色
- **介绍**: 13px，`#767d88`
- **布局**: 垂直居中排列

### Service Card（服务卡片）
- **容器背景**: `#1a1a1a`，边框 `1px solid #27272a`，圆角 8px
- **图标区域**: 48px 圆角方形，`#27272a` 背景
- **标题**: 24px，weight 400，白色
- **描述**: 14px，`#767d88`，line-height 1.5
- **技术栈标签**: 小 pill 标签，`#27272a` 背景，`#a7a7a7` 文字

## 状态

| 状态 | 视觉表现 |
|------|----------|
| default | 如上变体规范 |
| hover | 边框色变为 `#3f3f3f`，图片 scale 1.02（CSS transform） |
| active/pressed | opacity 0.95 |
| loading | 显示骨架屏占位（shimmer effect） |

## 圆角
- 图片: `border-radius: 8px`
- 卡片容器: `border-radius: 8px`
- 标签: `border-radius: 4px`

## 阴影
- **零阴影** — Runway 设计系统中不使用任何 box-shadow

## shadcn/ui 对应
- 基础 `Card` 组件需深度定制以移除默认阴影和背景

## GSAP 动画配置
- **Hover 图片缩放**: `gsap.to({ scale: 1.02, duration: 0.3, ease: 'power2.out' })`
- **Scroll reveal**: `gsap.from({ y: 30, opacity: 0, duration: 0.5, ease: 'power2.out', stagger: 0.1 })`
- **触发时机**: 卡片进入视口 20% 时触发

## 占位状态规范

| 缺失素材 | 占位方案 |
|----------|----------|
| 案例截图 | 抽象几何 SVG（深色网格 + 圆形）+ 文字「案例截图即将上线」 |
| 团队头像 | 单色轮廓圆形，内嵌 User Lucide 图标 |
| 服务图标 | Lucide 图标，`#767d88` 颜色 |
