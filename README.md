# Global Ticker Icons Explorer

聚合双开源仓库 [nvstly/icons](https://github.com/nvstly/icons)（深色透明 PNG）与 [wenjinliuu/global-stock-logos](https://github.com/wenjinliuu/global-stock-logos)（全球 20 市场矢量 SVG）构建的纯静态金融标的图标检索与预览站，无需任何构建工具，上传至 GitHub 并开启 **GitHub Pages** 即可直接作为网页版使用。

## 功能特性

- **全量覆盖 47,400+ 全球金融图标（PNG + SVG）**：
  - **港股 HKEX（2,713）**：完整港股市场矢量 SVG，含小米 `1810.HK`、腾讯 `0700.HK`、阿里巴巴 `9988.HK`、美团 `3690.HK`、比亚迪 `1211.HK`、中芯国际 `0981.HK`、泡泡玛特 `9992.HK`、中国移动 `0941.HK`、港交所 `0388.HK` 等。
  - **A股 SSE/SZSE（5,493）**：全量沪深 A 股与主流 ETF，如贵州茅台 `600519`、宁德时代 `300750`、招商银行 `600036`、中国平安 `601318`、沪深300 ETF `510300` 等。
  - **美股 US（19,800+）**：同时整合 `nvstly/icons` 暗黑主题透明 PNG 与 `global-stock-logos` 矢量 SVG，支持按来源筛选。
  - **台日韩 & 全球（16,400+）**：覆盖台股（2,361）、日股（3,872）、韩股（2,759）、英/德/法/澳/加/新/印/北欧等 17 个海外市场，提供子市场一键筛选。
  - **加密货币（2,780） / 交易所（26） / 外汇与贵金属（22） / 科技品牌（8）**。
- **简繁中英文智能秒搜**：内置繁简转换与港股前导零识别，搜 `腾讯` / `騰訊` / `0700` / `00700` / `700`、`小米` / `xiaomi` / `1810`、`比亚迪` / `1211`、`茅台` / `600519` 均可秒搜命中，快捷键 `/` 快速聚焦。
- **智能双 CDN & 容错**：自动为 `global-stock-logos` 使用 jsDelivr 加速、为 `nvstly/icons` 使用 GitHub Raw 直链，图片加载失败自动切换备用源。
- **专业暗黑金融风 + 亮色切换**：支持「深色 / 透明棋盘格 / 浅色」三种画布底色预览、原图尺寸缩放、一键复制 CDN/Raw/HTML/Markdown/CSS 及下载原图。
- **收藏与批量导出**：支持收藏任意标的，一键导出纯链接列表、JSON 映射表或 Markdown 表格。
- **零构建 · 秒开体验**：内置全量静态索引，不触发 GitHub API 匿名限流，支持本地双击 `index.html` 直接使用，也可在网页右上角点击「同步最新」实时拉取上游更新。

## 目录结构

```text
.
├── index.html               # 主页面（零构建入口）
├── .nojekyll                # 禁用 GitHub Pages 的 Jekyll 构建，加速部署
├── assets/
│   ├── styles.css           # 暗黑金融风与亮色主题样式
│   ├── aliases.js           # 热门标的中英文别名与推荐排序
│   └── app.js               # 双源聚合引擎、繁简检索、详情检查器与同步逻辑
├── custom_icons/            # 本地科技品牌扩展 SVG 图标
├── data/
│   ├── icons-index.js       # nvstly/icons 全量静态索引（6,480 图标）
│   ├── global-catalog.js    # global-stock-logos 全量静态索引（40,912 图标）
│   ├── ticker-names.js      # SEC 官方美股英文公司全称索引
│   └── custom-icons.js      # 本地扩展品牌图标索引
└── scripts/
    └── update-index.ps1     # Windows 一键更新 nvstly 本地索引脚本
```

## 部署到 GitHub Pages（极简步骤）

1. 将本项目全部文件推送到你的 GitHub 仓库 `main` 分支根目录。
2. 进入仓库 **Settings → Pages**。
3. **Build and deployment → Source** 选择 **Deploy from a branch**。
4. Branch 选择 `main`，目录选择 `/ (root)`，点击 **Save**。
5. 等待约 30 秒，即可通过 `https://<你的用户名>.github.io/<仓库名>/` 访问网页版。

## 致谢

图标资源归属以下开源项目及其贡献者：
- [nvstly/icons](https://github.com/nvstly/icons)
- [wenjinliuu/global-stock-logos](https://github.com/wenjinliuu/global-stock-logos)
- [Simple Icons](https://github.com/simple-icons/simple-icons)
