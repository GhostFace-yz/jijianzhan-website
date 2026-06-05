# Form 组件规范

## 概述
联系表单是询单转化的核心入口。设计保持暗色电影感，表单字段融入深色背景，输入框使用极细边框提供微妙的边界感。

## Props

| Prop | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| `fields` | `FormField[]` | — | 表单字段配置 |
| `onSubmit` | `(data: FormData) => void` | — | 提交回调 |
| `submitLabel` | `string` | `'提交'` | 提交按钮文字 |
| `loading` | `boolean` | `false` | 提交中状态 |
| `success` | `boolean` | `false` | 提交成功状态 |
| `error` | `string \| null` | `null` | 错误信息 |

## 字段规范

### 文本输入 (Input)
- **背景**: `#000000`
- **边框**: `1px solid #27272a`，focus: `1px solid #3f3f3f`
- **文字**: 16px，weight 400，白色
- **Placeholder**: `#52525b`
- **内边距**: `px-4 py-3`
- **圆角**: `4px`

### 文本域 (Textarea)
- 同 Input 规范
- **最小高度**: `120px`
- **resize**: `none`

### 下拉选择 (Select)
- **背景**: `#000000`
- **边框**: `1px solid #27272a`
- **文字**: 16px，白色
- **下拉箭头**: Lucide `ChevronDown`，`#767d88`
- **圆角**: `4px`

### 标签 (Label)
- **字号**: 12px
- **字重**: 500
- **文字转换**: uppercase
- **字间距**: 0.35px
- **颜色**: `#767d88`
- **下边距**: `8px`

## 表单布局

```
姓名          联系方式
[输入框]      [输入框]

项目类型
[下拉选择]

需求描述
[文本域]

[提交按钮]
```

- 两列布局（姓名 + 联系方式）在 `≥ 640px`
- 单列布局在 `< 640px`
- 字段间距: `24px`

## 状态

| 状态 | 视觉表现 |
|------|----------|
| default | 如上规范 |
| focus | 边框变为 `#3f3f3f`，无 outline |
| filled | 文字白色，标签保持 `#767d88` |
| error | 边框变为 `#ff4444`，下方显示错误文字 13px `#ff4444` |
| disabled | opacity 0.4，背景 `#27272a` |
| loading | 提交按钮显示 spinner，表单不可编辑 |
| success | 表单区域替换为成功提示（白色对勾图标 + 文字） |

## 提交按钮
- 变体: Primary（见 button.md）
- 宽度: 100%
- 文字: 16px，weight 600
- 加载时: spinner 替代文字

## shadcn/ui 对应
- `Input` — 需覆盖默认背景、边框、文字色
- `Textarea` — 同上
- `Select` — 需自定义下拉样式
- `Label` — 同上

## GSAP 动画配置
- **字段 focus**: `gsap.to({ borderColor: '#3f3f3f', duration: 0.2 })`
- **表单加载 reveal**: `gsap.from({ y: 20, opacity: 0, duration: 0.4, ease: 'power2.out', stagger: 0.08 })`
- **成功状态**: `gsap.from({ scale: 0.95, opacity: 0, duration: 0.3, ease: 'back.out(1.7)' })`

## 验证规则

| 字段 | 规则 | 错误提示 |
|------|------|----------|
| 姓名 | 必填，2-20 字符 | 请输入姓名 |
| 联系方式 | 必填，手机号或微信 | 请输入有效的联系方式 |
| 项目类型 | 必填 | 请选择项目类型 |
| 需求描述 | 必填，10-500 字符 | 请描述你的需求（至少 10 字） |

## 占位状态
- 联系邮箱: `hello@jijianzhan.tech`
- 微信二维码: 显示占位区域，文字「二维码待补充」
- 电话: 显示「待补充」
