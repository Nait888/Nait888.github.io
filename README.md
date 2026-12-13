# Nait888.github.io

Nait888 的个人博客：制造业软件、MES 与自动化。手写静态站点（HTML / CSS / JavaScript），通过 GitHub Actions 自动部署到 GitHub Pages。

线上地址：<https://nait888.github.io/>

## 页面结构

- **首页**：简介、精选文章、按日期排列的文章列表、侧边栏（关于 / 在做 / 标签 / 项目）
- **文章**：`posts/` 下的独立页面，带阅读进度条、代码复制按钮、上一篇 / 下一篇
- **关于**：`about.html`
- **404**：`404.html`，GitHub Pages 会自动使用
- **订阅**：`feed.xml`（RSS 2.0）

特性：纸感排版、衬线标题、默认浅色 + 可切换深色（记住选择）、响应式、无外部字体与脚本、无构建步骤。

> 修改 `styles.css` 或 `app.js` 后，记得把页面里引用处的 `?v=blog1` 版本号改一下，避免访客拿到旧缓存。

## 本地预览

直接双击打开 `index.html` 即可，或起一个静态服务器：

```bash
npx serve .
```

## 部署流程

`.github/workflows/deploy.yml`：

1. **validate** —— `html-validate` 校验 HTML，并检查页面、文章与静态资源是否存在；Pull Request 只跑这一步
2. **deploy** —— 收集静态文件为 Pages 制品，发布到 GitHub Pages

推送到 `main` 或手动触发 `workflow_dispatch` 即自动上线。

## 写一篇新文章

1. 在 `posts/` 下复制一篇现有文章，改标题、日期、正文和上一篇 / 下一篇链接
2. 在 `index.html` 的文章列表里加一条，更新「共 N 篇」
3. 如需 RSS，在 `feed.xml` 里加一个 `<item>`
4. 推送到 `main`，工作流会自动校验并发布

## 如何改成你自己的

| 想改什么 | 改哪里 |
| --- | --- |
| 标题 / 简介 | `index.html`、`about.html` |
| 文章列表 | `index.html` 的 `<ol class="post-list">` |
| 侧边栏 | `index.html` 的 `<aside class="sidebar">` |
| 配色 / 字体 | `styles.css` 顶部的变量 |
| RSS | `feed.xml` |
| GitHub 链接 | 替换所有 `https://github.com/Nait888` |

## 结构

```text
.
├── .github/workflows/deploy.yml
├── .htmlvalidate.json
├── .nojekyll
├── 404.html
├── about.html
├── app.js
├── feed.xml
├── index.html
├── styles.css
└── posts/
    ├── copilot-canvases.html
    ├── device-debug-notes.html
    ├── mes-data-flow.html
    └── static-site-github-actions.html
```
