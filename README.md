# 主页改版（2026-12-06）

主页按 [Xiaoxuan Ma 的主页](https://shirleymaxx.github.io/) 的版式重建，使用本站已有个人资料。现有 Academic Pages 页面、博客、Slides、CV 和附件继续保留。

- 编辑个人资料、Research、News 和主页栏目：`_data/homepage.json`。
- 主页模板：`_layouts/academic-home.html`；样式：`assets/css/academic-home.css`；交互：`assets/js/academic-home.js`。
- `preprints`、`publications`、`services`、`teaching` 为空时隐藏对应栏目和导航；之后填入资料即可显示。旧模板中的示例论文不会自动进入新主页。
- Research 下的 Blogs 和 Slides 由 `research.Blogs`、`research.Slides` 数组配置，各条目使用 `name` 和 `url`；CV 等原页面和导航配置继续保留。
- `_blogs` 文章及博客归档使用独立的白底版式，顶部姓名链接返回主页。模板为 `_layouts/academic-blog.html`，正文样式为 `assets/css/academic-blog.css`，支持公式、代码高亮和自适应图片。
- 原站完整备份：`backups/2026-12-06-before-homepage-redesign/original-site.tar.gz`，附 SHA-256 清单；备份目录已从 Jekyll 发布中排除。恢复时先解压到独立目录，核对后再复制需要的文件。
- 继续使用原来的 `bundle exec jekyll serve` 本地预览及 GitHub Pages 发布流程。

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

# Academic Pages
**Academic Pages is a GitHub Pages template for personal and professional portfolio-oriented websites.**

![Academic Pages template example](images/themes/homepage-light.png "Academic Pages template example")

# Getting Started

1. Register a GitHub account if you don't have one and confirm your e-mail (required!)
1. Click the "Use this template" button in the top right.
1. On the "New repository" page, enter your public repository name as "[your GitHub username].github.io", which will also be your website's URL.
1. Edit site-wide configuration in `_config.yml` and double check that the `url` is the one that you just selected in the previous step and that `repository` reflects the correct path for your repository.
1. Add your site content, upload any files (like PDFs, .zip files, etc.) to the `files/` directory. They will appear at https://[your GitHub username].github.io/files/example.pdf.
1. Check status by going to the repository settings, in the "GitHub pages" section
1. (Optional) Use the Jupyter notebooks or python scripts in the `markdown_generator` folder to generate markdown files for publications and talks from a TSV file.

See more info at https://academicpages.github.io/

### Additional Tutorials

Additional tutorials for working with the Academic Pages template can be found at the following sites:
- https://jayrobwilliams.com/posts/2020/06/academic-website/

## Running locally

When you are initially working on your website, it is very useful to be able to preview the changes locally before pushing them to GitHub. To work locally you will need to:

1. Clone the repository and made updates as detailed above.

### Using a different IDE
1. Make sure you have ruby-dev, bundler, and nodejs installed
    
    On most Linux distribution and [Windows Subsystem Linux](https://learn.microsoft.com/en-us/windows/wsl/about) the command is:
    ```bash
    sudo apt install ruby-dev ruby-bundler nodejs
    ```
    If you see error `Unable to locate package ruby-bundler`, `Unable to locate package nodejs `, run the following:
    ```bash
    sudo apt update && sudo apt upgrade -y
    ```
    then try run `sudo apt install ruby-dev ruby-bundler nodejs` again.

    On MacOS the commands are:
    ```bash
    brew install ruby
    brew install node
    gem install bundler
    ```
1. Run `bundle install` to install ruby dependencies. If you get errors, delete Gemfile.lock and try again.

    If you see file permission error like `Fetching bundler-2.6.3.gem ERROR:  While executing gem (Gem::FilePermissionError) You don't have write permissions for the /var/lib/gems/3.2.0 directory.` or `Bundler::PermissionError: There was an error while trying to write to /usr/local/bin.`
    Install Gems Locally (Recommended):
    ```bash
    bundle config set --local path 'vendor/bundle'
    ```
    then try run `bundle install` again. If succeeded, you should see a folder called `vendor` and `.bundle`.

1. Run `jekyll serve -l -H localhost` to generate the HTML and serve it from `localhost:4000` the local server will automatically rebuild and refresh the pages on change to Markdown (*.md) and HTML files, while changes to the core template and configuration (i.e., `_config.yml`) will require stopping and restarting Jekyll.
    You may also try `bundle exec jekyll serve -l -H localhost` to ensure jekyll to use specific dependencies on your own local machine.

If you are running on Linux it may be necessary to install some additional dependencies prior to being able to run locally: `sudo apt install build-essential gcc make`

## Using Docker

Working from a different OS, or just want to avoid installing dependencies? You can use the provided `Dockerfile` to build a container that will run the site for you if you have [Docker](https://www.docker.com/) installed.

You can build and execute the container by running the following command in the repository:

```bash
chmod -R 777 .
docker compose up
```

You should now be able to access the website from `localhost:4000`.

### Using the DevContainer in VS Code

If you are using [Visual Studio Code](https://code.visualstudio.com/) you can use the [Dev Container](https://code.visualstudio.com/docs/devcontainers/containers) that comes with this Repository. Normally VS Code detects that a development container configuration is available and asks you if you want to use the container. If this doesn't happen you can manually start the container by **F1->DevContainer: Reopen in Container**. This restarts your VS Code in the container and automatically hosts your academic page locally on http://localhost:4000. All changes will be updated live to that page after a few seconds.

# Maintenance

Bug reports and feature requests to the template should be [submitted via GitHub](https://github.com/academicpages/academicpages.github.io/issues/new/choose). For questions concerning how to style the template, please feel free to start a [new discussion on GitHub](https://github.com/academicpages/academicpages.github.io/discussions).

This repository was forked (then detached) by [Stuart Geiger](https://github.com/staeiou) from the [Minimal Mistakes Jekyll Theme](https://mmistakes.github.io/minimal-mistakes/), which is © 2016 Michael Rose and released under the MIT License (see LICENSE.md). It is currently being maintained by [Robert Zupko](https://github.com/rjzupkoii) and additional maintainers would be welcomed.

## Bugfixes and enhancements

If you have bugfixes and enhancements that you would like to submit as a pull request, you will need to [fork](https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/working-with-forks/fork-a-repo) this repository as opposed to using it as a template. This will also allow you to [synchronize your copy](https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/working-with-forks/syncing-a-fork) of template to your fork as well.

Unfortunately, one logistical issue with a template theme like Academic Pages that makes it a little tricky to get bug fixes and updates to the core theme. If you use this template and customize it, you will probably get merge conflicts if you attempt to synchronize, although [rebasing](https://git-scm.com/docs/git-rebase) the changes from this template will work along with manually [cherry picking](https://git-scm.com/docs/git-cherry-pick) the relevant commits. If you are not comfortable with the Git command line, you can save your various `.yml` configuration files and Markdown files, delete the repository, and fork it again. 

---
<div align="center">
    
![pages-build-deployment](https://github.com/academicpages/academicpages.github.io/actions/workflows/pages/pages-build-deployment/badge.svg)
[![GitHub contributors](https://img.shields.io/github/contributors/academicpages/academicpages.github.io.svg)](https://github.com/academicpages/academicpages.github.io/graphs/contributors)
[![GitHub release](https://img.shields.io/github/v/release/academicpages/academicpages.github.io)](https://github.com/academicpages/academicpages.github.io/releases/latest)
[![GitHub license](https://img.shields.io/github/license/academicpages/academicpages.github.io?color=blue)](https://github.com/academicpages/academicpages.github.io/blob/master/LICENSE)

[![GitHub stars](https://img.shields.io/github/stars/academicpages/academicpages.github.io)](https://github.com/academicpages/academicpages.github.io)
[![GitHub forks](https://img.shields.io/github/forks/academicpages/academicpages.github.io)](https://github.com/academicpages/academicpages.github.io/fork)
</div>
