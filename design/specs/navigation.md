# Navigation 组件规范

## 概述
导航栏遵循 Runway 的极简原则 —— 透明覆盖在 Hero 内容上，滚动后过渡为深色背景。设计目标是「不抢夺视觉内容的注意力」。

## Props

| Prop | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| `variant` | `'transparent' \| 'solid'` | `'transparent'` | 导航变体 |
| `items` | `NavItem[]` | — | 导航项数组 |
| `logo` | `ReactNode` | — | Logo 内容 |
| `className` | `string` | — | 额外类名 |

## 结构规范

### Desktop Navigation
- **高度**: `h-20` (80px)
- **背景**: transparent → 滚动后 `#000000/90` + `backdrop-blur-md`
- **Logo**: 左侧，20px，weight 500，白色，tracking-tight
- **链接**: 右侧水平排列，16px，weight 400，`#767d88` → hover `white`
- **链接间距**: 32px
- **边框**: 无（滚动后可选 `border-bottom: 1px solid #27272a`）

### Mobile Navigation
- **高度**: `h-16` (64px)
- **汉堡菜单**: 右侧，Lucide `Menu` 图标，24px
- **展开菜单**: 全宽下拉，`#000000/95` 背景，`backdrop-blur-sm`
- **菜单项**: 垂直排列，16px，weight 400，`#767d88` → hover `white`
- **菜单项间距**: 16px

## 导航项

| 标签 | 锚点 | 顺序 |
|------|------|------|
| 首页 | `#hero` | 1 |
| 服务 | `#services` | 2 |
| 案例 | `#cases` | 3 |
| 关于 | `#about` | 4 |
| 联系 | `#contact` | 5 |

## 状态

| 状态 | 视觉表现 |
|------|----------|
| default (top) | 完全透明背景 |
| scrolled | `bg-black/90 backdrop-blur-md border-b border-dark` |
| hover link | 文字色 `#767d88` → `white`，transition 0.2s |
| active link | 文字色 `white` |
| mobile open | 菜单展开，汉堡图标变为 `X`（Lucide `X`） |

## 圆角
- 导航栏本身无圆角
- 移动端菜单项无圆角

## shadcn/ui 对应
- 无直接对应，需自定义实现

## GSAP 动画配置
- **滚动背景过渡**: `gsap.to({ backgroundColor: 'rgba(0,0,0,0.9)', duration: 0.3, ease: 'power2.out' })` — 滚动超过 100px 触发
- **Backdrop blur**: 同步过渡 `backdrop-filter: blur(12px)`
- **Logo/链接加载 reveal**: `gsap.from({ y: -10, opacity: 0, duration: 0.4, ease: 'power2.out', stagger: 0.05 })`

## 响应式

| 断点 | 行为 |
|------|------|
| < 768px | 显示汉堡菜单，隐藏桌面链接 |
| ≥ 768px | 显示桌面链接，隐藏汉堡菜单 |

## 与 Three.js Canvas 层叠关系
- 导航栏 `z-index: 50`
- 若 Hero 包含 3D Canvas，导航栏需保持可点击（`pointer-events: auto`）
- 建议 Canvas 区域不覆盖导航栏高度（top padding: 80px）
