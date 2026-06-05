# 极简栈技术工作室 — 设计资产目录

本目录包含官网项目的全部设计资产，供 Flux（前端）和后续设计迭代使用。

## 目录结构

```
design/
├── assets/           # 图片素材、mockup、情绪板（待补充）
├── prototypes/       # HTML 静态原型（方向验证）
│   └── index.html    # 首页完整单页原型
├── specs/            # 组件规范文档
│   ├── button.md     # 按钮组件规范
│   ├── card.md       # 卡片组件规范
│   ├── navigation.md # 导航组件规范
│   └── form.md       # 表单组件规范
└── tokens/           # Design Token
    ├── colors.json   # 色彩系统
    ├── typography.json # 字体系统
    └── spacing.json  # 间距系统
```

## 状态

- **当前阶段**: 设计探索 → 方向验证
- **原型状态**: `index.html` 已完成，待 html.to.design 导入 Figma
- **Token 状态**: 已提取并同步至 shadcn/ui CSS 变量命名
- **组件规范**: 核心组件（Button/Card/Nav/Form）已完成

## 使用说明

1. **Flux 开发时**: 优先读取本目录 `tokens/` 和 `specs/`，其次参考项目根目录 `DESIGN.md`
2. **设计迭代时**: 通过 Figma MCP 读取最新 Token，更新对应 JSON 文件后同步 `DESIGN.md`
3. **原型导入**: 使用浏览器打开 `prototypes/index.html`，通过 html.to.design 插件导入 Figma
