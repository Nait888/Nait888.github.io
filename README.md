# Nait888.github.io

Nait888 的个人主页，手写的静态站点（HTML / CSS / JavaScript），通过 GitHub Actions 自动部署到 GitHub Pages。

线上地址：<https://nait888.github.io/>

## 页面结构

- **Hero**：状态胶囊、渐变大标题、轮播关键词、ID 卡片与浮动徽章
- **跑马灯**：技术关键词无缝滚动
- **项目**：Bento 网格，精选卡片内嵌 web-cicd-demo 线上页面实时预览
- **关于**：个人介绍 + 方向时间线
- **技术栈**：三组工具卡片 + 一句工程信条
- **联系**：大号 CTA 面板

特性：深浅色主题切换（记住选择）、滚动进度条、滚动渐入、卡片鼠标聚光与 3D 倾斜、响应式布局、零外部依赖、无构建步骤。

## 本地预览

直接双击打开 `index.html` 即可，或起一个静态服务器：

```bash
npx serve .
```

## 部署流程

`.github/workflows/deploy.yml`：

1. **validate** —— `html-validate` 校验 HTML，并检查页面引用的静态资源是否存在；Pull Request 只跑这一步
2. **deploy** —— 收集静态文件为 Pages 制品，发布到 GitHub Pages

推送到 `main` 或手动触发 `workflow_dispatch` 即自动上线。

## 如何改成你自己的

| 想改什么 | 改哪里 |
| --- | --- |
| 名字 / 简介 / 文案 | `index.html` 中的 Hero、关于、联系区块 |
| 项目卡片 | `index.html` 的 `<section id="projects">` |
| 技术栈标签 | `index.html` 的 `<section id="stack">` |
| GitHub 链接 | 替换所有 `https://github.com/Nait888` |
| 主题色 | `styles.css` 顶部的 `--accent` / `--accent-2` 变量 |

私有仓库的项目在主页上标注为“私有”，不放外链，避免访客点开 404。

## 结构

```text
.
├── .github/workflows/deploy.yml
├── .htmlvalidate.json
├── .nojekyll
├── index.html
├── styles.css
└── app.js
```
