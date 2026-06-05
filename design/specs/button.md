# Button 组件规范

## 概述
极简栈官网的按钮系统遵循 Runway 的极度克制原则 —— 无重填充、无阴影、极简边框。按钮应融入编辑流，而非抢夺视觉焦点。

## Props

| Prop | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| `variant` | `'primary' \| 'secondary' \| 'ghost'` | `'primary'` | 按钮变体 |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | 按钮尺寸 |
| `disabled` | `boolean` | `false` | 是否禁用 |
| `loading` | `boolean` | `false` | 是否加载中 |
| `children` | `ReactNode` | — | 按钮内容 |
| `className` | `string` | — | 额外类名 |

## 变体规范

### Primary
- **背景**: `transparent` → hover: `white`
- **文字**: `white` → hover: `black`
- **边框**: `1px solid rgba(255,255,255,0.2)` → hover: `1px solid white`
- **用途**: 主要行动号召（CTA）

### Secondary
- **背景**: `transparent`
- **文字**: `white` → hover: `#767d88`
- **边框**: `none`
- **用途**: 次要操作、文字链接式按钮

### Ghost
- **背景**: `transparent` → hover: `#1a1a1a`
- **文字**: `#767d88` → hover: `white`
- **边框**: `none`
- **用途**: 导航栏链接、低调操作

## 尺寸规范

| 尺寸 | 内边距 | 字号 | 字重 |
|------|--------|------|------|
| sm | `px-4 py-2` | 12px | 500 |
| md | `px-8 py-3` | 14px | 600 |
| lg | `px-10 py-4` | 16px | 600 |

## 状态

| 状态 | 视觉表现 |
|------|----------|
| default | 如上变体规范 |
| hover | 背景/文字色反转，边框变化 |
| active/pressed | opacity 0.9 |
| disabled | opacity 0.4, cursor: not-allowed, 无 hover 效果 |
| loading | 显示 spinner，文字隐藏，禁止点击 |

## 圆角
- 所有按钮: `border-radius: 4px`（Sharp）
- 禁止使用 pill 形状（≥999px）

## shadcn/ui 对应
- `Button` 组件（需覆盖默认样式以匹配本规范）

## GSAP 动画配置
> 注：动画仅在规范文档中描述，不在原型中实现。

- **Hover**: `gsap.to({ duration: 0.2, ease: 'power2.out' })` — 背景色/文字色平滑过渡
- **页面加载 reveal**: `gsap.from({ y: 10, opacity: 0, duration: 0.4, ease: 'power2.out', delay: 0.6 })` — CTA 按钮组在 Hero 标题后出现

## 与 Three.js Canvas 层叠关系
- 按钮始终位于最高 z-index 层（z-50）
- 若页面包含 3D Canvas，按钮需设置 `pointer-events: auto` 确保可点击
- 避免在按钮区域叠加半透明 3D 元素，防止视觉干扰
