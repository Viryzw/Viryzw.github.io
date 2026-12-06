# 主页改版（2026-12-06）

主页按 [Xiaoxuan Ma 的主页](https://shirleymaxx.github.io/) 的版式重建。主页和博客使用独立模板；Slides、CV、Projects 等已有页面继续使用保留的默认主题。

- 编辑个人资料、Research、News 和主页栏目：`_data/homepage.json`。
- 首页 CV 入口填写 `profile.cv`，格式为 `[CV](PDF链接)`；默认 `[CV](/assets/cv.pdf)`，将 PDF 放到 `assets/cv.pdf` 即可。
- 主页模板：`_layouts/academic-home.html`；样式：`assets/css/academic-home.css`；交互：`assets/js/academic-home.js`。
- `preprints`、`publications`、`services`、`teaching` 为空时隐藏对应栏目和导航；之后填入资料即可显示。旧模板中的示例论文不会自动进入新主页。
- Research 下的 Blogs 和 Slides 由 `research.Blogs`、`research.Slides` 数组配置，各条目使用 `name` 和 `url`；CV 等原页面和导航配置继续保留。
- `_blogs` 文章及博客归档使用独立的白底版式，顶部姓名链接返回主页。模板为 `_layouts/academic-blog.html`，正文样式为 `assets/css/academic-blog.css`，支持公式、代码高亮和自适应图片。
- 原站完整备份：`backups/2026-12-06-before-homepage-redesign/original-site.tar.gz`，附 SHA-256 清单；备份目录已从 Jekyll 发布中排除。恢复时先解压到独立目录，核对后再复制需要的文件。
- 继续使用原来的 `bundle exec jekyll serve` 本地预览及 GitHub Pages 发布流程。

Selected projects 在 `research` 下的 `Selected projects` 数组中按主题分组，使用主题 `name` 和仓库数组 `repos`；每个项目需要 `name`，`url` 可选，省略时不显示 Code。例如（地址仅为占位示例，请填写真实仓库链接）：

```json
"Selected projects": [
  {
    "name": "Unmanned systems",
    "repos": [
      { "name": "Repo 1", "url": "https://example.com/unmanned-1" },
      { "name": "Repo 2", "url": "https://example.com/unmanned-2" }
    ]
  },
  {
    "name": "OSkernel",
    "repos": [
      { "name": "OS repo", "url": "https://example.com/os-kernel" }
    ]
  }
]
```

Selected projects 与 Blogs、Slides 同级，使用相同的折叠箭头，Selected projects 默认展开，Blogs、Slides 默认收起。收起项目时暂停视频。所有主题都为空时隐藏整个 Selected projects 栏目。

展开后项目以三列卡片显示，平板两列、手机单列；分类显示在各卡片的标题下方。可选 `date` 字段显示在分类右侧，例如 `"date": "2025"` 显示为 `Unmanned systems ｜ 2025`；省略或留空时不显示日期和分隔符。可选 `description`、`authors` 字段用于补充项目说明和参与者。

视频与封面按固定路径自动识别，无需在 JSON 增加视频配置：

| 项目 | 视频路径 | 可选封面 |
| --- | --- | --- |
| Zhihang2025 | `assets/projects/zhihang2025/video.mp4` | 同目录 `poster.jpg` |
| Zhihai2025 | `assets/projects/zhihai2025/video.mp4` | 同目录 `poster.jpg` |
| Zhihang2024 | `assets/projects/zhihang2024/video.mp4` | 同目录 `poster.jpg` |
| NPUcore-BLOSSOM | `assets/projects/npucore-blossom/video.mp4` | 同目录 `poster.jpg` |
| Human-to-Robot Handovers | 照片项目，无视频 | `assets/projects/human-to-robot-handovers/poster.jpg` |

文件名区分大小写。添加后重新构建/发布，页面自动显示视频；推荐使用压缩后的 H.264 MP4。演示区统一为 Zhihang2025 的 16:10 比例，视频等比完整显示，不裁切或拉伸。已有视频的 `poster.jpg` 为首帧；没有静态封面时，浏览器会自动加载首帧，默认不播放。鼠标移入播放，移开暂停并保留最后一帧，再次移入续播。手机点击切换播放/暂停，键盘聚焦及空格/回车也可操作。视频滚出视野或切到其他标签页时暂停。缺少视频时显示封面，视频与封面都缺少时演示区留空。

添加 Blogs 和 Slides 条目（数组顺序就是页面顺序，空数组隐藏对应栏目）：

```json
"Blogs": [
  {
    "name": "Pi and IndoorUAV",
    "url": "_blogs/2026-02-05-Pi-and-IndoorUAV.md"
  }
],
"Slides": [
  {
    "name": "PI",
    "url": "_slides/PI-2026-02-05.pdf"
  }
]
```

博客放在 `_blogs`，幻灯片 PDF 放在 `_slides`；两个目录都已配置为 Jekyll 集合并启用输出。博客 `url` 可以填写 `_blogs/...md`、`/_blogs/...md` 或包含 `_blogs/` 的本机完整路径，模板会查找文章并使用其实际网页地址；建议使用项目相对路径。Slides 的 `_slides/...pdf` 会自动转换为公开的 `/slides/...pdf`。也可以直接填写站内网页地址或外部 HTTPS 地址。原来的 `_posts/...md` 和 `/files/slides/...pdf` 配置写法仍兼容已迁移的文件。

新博客须在文件开头添加 Jekyll front matter，例如：

```yaml
---
title: "文章标题"
date: 2026-02-05
permalink: /blog/your-post/
---
```

没有 front matter 的 Markdown 不会生成文章网页；文件不存在或未发布的博客在主页只显示条目名称。文章图片应使用 `/images/...` 这样的网页路径。新增条目或文章后，需重新构建/发布才会在网页中显示。修改集合配置后，本地 `jekyll serve` 需要重启。

论文数据示例（仅供编辑时参考，不会显示在页面上）：

```json
{
  "id": "unique-paper-id",
  "title": "Paper title",
  "authors": "**Zhengwei Yang**, Coauthor",
  "venue": "Conference",
  "year": 2026,
  "selected": true,
  "url": "https://example.com/project/",
  "image": "/images/paper-preview.jpg",
  "links": [{ "label": "paper", "url": "https://example.com/paper.pdf" }],
  "abstract": "Abstract text.",
  "bibtex": "@inproceedings{example, title={Paper title}, year={2026}}"
}
```

将条目加入 `preprints` 或 `publications` 数组即可；可选 `video` 字段用于 MP4 预览。`services` 和 `teaching` 使用 Markdown 字符串数组。Lato 字体随站点提供，许可证见 `assets/fonts/lato/OFL.txt`。


## 仓库结构与主题清理

- `_layouts/academic-home.html`、`assets/css/academic-home.css`、`assets/js/academic-home.js`：主页、折叠栏目和论文交互。
- `_layouts/academic-blog.html`、`assets/css/academic-blog.css`：博客文章及归档页。
- `_blogs/`、`_slides/`、`images/img-report*/`、`files/`、`prizes/`：文章、幻灯片和个人资料资源。
- `_layouts/default.html`、`single.html`、`archive.html`、`talk.html`、`compress.html` 及其 `_includes`、`_sass` 依赖：保留页面仍使用的主题基础。
- `assets/css/main.scss` 编译为旧页面所需的 `main.css`；保留默认浅色与深色主题。`assets/js/main.min.js`、`theme.js` 及 npm 构建源文件支撑旧页面的导航、主题切换和 Plotly。
- 未引用的旧模板、重复的 CSS/折叠脚本、未参与编译的 Sass、未使用的图标字体和主题预览图已删除。JSON CV 的独立旧模板和专用样式已删除，现有 `/cv/` 页面及 CV 数据、转换脚本保留。
- 本次删除文件的可恢复副本：`backups/2026-12-06-before-legacy-cleanup/removed-theme-files.tar.gz`，附 SHA-256 清单；备份目录不会发布到网站。

## 本地开发

```bash
bundle install
bundle exec jekyll serve --host 127.0.0.1
```

修改 `_config.yml` 后需要重启服务。发布前可运行与 GitHub Pages 兼容的检查：

```bash
bundle exec jekyll build --safe
```

仅修改旧页面的 JavaScript 源文件时才需要重建旧脚本包：

```bash
npm install
npm run build:js
```

主页脚本及 CSS 直接读取源文件，无需 npm 编译。

### Docker 与 Dev Container

保留现有 `Dockerfile`、`docker-compose.yaml` 和 `.devcontainer/`。可运行 `docker compose up`，或使用 VS Code 的 Dev Containers 功能启动原有环境。

## 来源与许可

保留页面基于 [Academic Pages](https://academicpages.github.io/) / [Minimal Mistakes](https://mmistakes.github.io/minimal-mistakes/)。许可见 `LICENSE`。Lato 字体许可见 `assets/fonts/lato/OFL.txt`。
