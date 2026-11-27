# RuiC-PoseAtlas · 开源人体姿势参考库

[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](./LICENSE)
[![Assets License: CC BY-SA 4.0](https://img.shields.io/badge/assets%20license-CC%20BY--SA%204.0-lightgrey.svg)](./LICENSE-CC-BY-SA-4.0)
[![Website](https://img.shields.io/badge/website-GitHub%20Pages-brightgreen.svg)](https://Wei635978021.github.io/RuiC-PoseAtlas/)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](#贡献)

RuiC-PoseAtlas 是一个**开源的人体姿势参考图库**，面向绘画、插画、设计、摄影与 AI 创作场景。
所有姿势素材按姿态分类存放，并通过一个零依赖的静态网站提供搜索、视角筛选与标签浏览能力。

## ✨ 特性

- **7 大姿态分类**：站姿、坐姿、蹲姿、跪姿、卧姿、动态、手部特写
- **多维筛选**：分类 + 视角（正面 / 侧面 / 背面 / 四分之三侧 / 俯视）+ 人数 + 关键词
- **标签体系**：每张姿势图可携带多个标签，支持名称与标签全文搜索
- **灯箱预览**：大图查看、键盘左右方向键切换、完整元数据展示
- **零构建、零依赖**：纯 HTML + CSS + 原生 JavaScript，直接托管在 GitHub Pages
- **数据驱动**：所有图片信息集中在 `data/manifest.json`，新增素材只需追加一条记录
- **响应式布局**：手机、平板、桌面均可正常浏览

## 🗂️ 目录结构

```text
RuiC-PoseAtlas/
├── index.html                  # 浏览网站入口
├── assets/
│   ├── css/style.css           # 网站样式
│   ├── js/app.js               # 筛选 / 搜索 / 灯箱逻辑
│   └── poses/                  # 姿势素材，按分类分目录
│       ├── standing/           # 站姿
│       ├── sitting/            # 坐姿
│       ├── squatting/          # 蹲姿
│       ├── kneeling/          # 跪姿
│       ├── lying/              # 卧姿
│       ├── dynamic/            # 动态（跑、跳等）
│       └── hands/              # 手部特写
├── data/
│   └── manifest.json           # 全部姿势的元数据清单
├── docs/
│   ├── contribution.md         # 贡献指南
│   └── metadata-schema.md      # manifest 字段说明
├── .github/workflows/
│   └── deploy-pages.yml        # GitHub Pages 自动部署
├── LICENSE                     # 网站代码：MIT
└── LICENSE-CC-BY-SA-4.0        # 姿势素材：CC BY-SA 4.0
```

## 🚀 在线浏览

部署完成后访问：<https://Wei635978021.github.io/RuiC-PoseAtlas/>

## 🏃 本地预览

网站需要通过 HTTP 访问（`fetch` 读取清单不支持 `file://` 协议），任选一种方式：

```bash
# Python 3
python3 -m http.server 8000

# 或 Node.js
npx serve .
```

然后浏览器打开 <http://localhost:8000>。

## ➕ 添加姿势素材

1. 将图片放入对应分类目录，命名规则：`分类前缀-三位序号.扩展名`，例如 `standing-003.jpg`
2. 在 `data/manifest.json` 的 `poses` 数组中追加一条元数据
3. 提交 Pull Request，具体字段与示例见 [docs/contribution.md](./docs/contribution.md) 与 [docs/metadata-schema.md](./docs/metadata-schema.md)

> 建议素材使用 JPG / WebP 格式，长边不超过 1600 px，单张控制在 500 KB 以内，保证页面加载速度。

## 📄 许可证

| 内容 | 许可证 |
| --- | --- |
| 网站代码（HTML / CSS / JS / 工作流） | [MIT](./LICENSE) |
| 姿势参考素材（`assets/poses/` 下的图片） | [CC BY-SA 4.0](./LICENSE-CC-BY-SA-4.0) |

提交素材即表示你确认拥有该素材的合法授权，并同意以 CC BY-SA 4.0 协议发布。
当前仓库内的初始图片为**占位示意图（Placeholder）**，仅供演示网站结构，不构成真实人体结构参考。

## 贡献

欢迎提交 Issue 与 Pull Request：补充姿势、修正标签、改进网站体验都可以。
请在贡献中保持内容合法合规，不包含侵权、色情或低俗素材。
