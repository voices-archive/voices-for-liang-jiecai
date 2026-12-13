# Voices for Jacky Liang / 为梁杰财发声

记录为梁杰财（Jie Cai "Jacky" Liang）公开发声的名人、政治人物、组织与企业。中英双语，默认中文。

- 技术：[Astro](https://astro.build) 静态站点，部署到 GitHub Pages
- 数据：`data/entities/<id>/index.yaml`，每个实体一个文件夹
- 选项表：`data/taxonomy.yaml`（身份、族裔、平台等，中英文标签）
- 规则：`src/content.config.ts`，每次构建都会检查数据，不符合就报错、不发布

## 本地运行

```bash
npm install
npm run dev      # 本地预览 http://localhost:4321
npm run build    # 检查数据并生成网站到 dist/
```

## 新增一条记录

1. 在 `data/entities/` 下新建文件夹，文件夹名就是网址里的 id（小写英文加连字符，例如 `michelle-yeoh`，确定后不要再改）。
2. 在文件夹里新建 `index.yaml`，参考下面的模板。
3. 截图放在同一个文件夹里，用 `./文件名` 引用。PNG、JPG 都可以，构建时会自动压缩成 WebP。
4. 运行 `npm run build`。有错误会指出是哪个文件、哪个字段。

```yaml
name: { en: Michelle Yeoh, zh: 杨紫琼 }    # en 必填，zh 可选
category: [film-tv]                        # 身份，可多选，见 taxonomy.yaml → categories
ethnicity: [chinese]                       # 个人必填、机构不填，可多选；拿不准填 [unspecified]
role: { zh: 奥斯卡影后, en: Academy Award-winning actress }  # 可选，见下方规则
statements:                                # 每次发声一条，可以有多条
  - date: 2026-12-08                       # 帖子上显示的日期（发帖人当地时间）
    platform: instagram                    # 见 platforms
    url: https://www.instagram.com/p/...   # 原帖
    archive_url: https://web.archive.org/... # 存档（建议）
    # archive_pending: true                 # 暂时拿不到存档时用（X 帖子默认这样），页面显示“存档中”
    screenshot: ./2026-12-08.png           # 截图（建议）
    quote: "原文，一字不改"
    quote_lang: en                         # 原文语言：zh / en / ko / ja / other
    excerpt: true                          # 只摘了部分原文时加上，页面显示“节选”；全文则省略
    translations: { zh: "中文译文" }        # 可选；不能和原文同语言
    action: { zh: 捐款 25,000 美元, en: "Donated $25,000" }
    donation_usd: 25000
    sources:                               # 报道来源
      - { name: Fox News, url: https://... }
    verification:
      status: pending                      # verified / pending / disputed
      date: 2026-12-13                     # 核实日期（可选）
      note: 备注
```

## 录入规则

- **YAML 的逗号陷阱**：在 `{ zh: ..., en: ... }` 这种写法里，逗号是分隔符。文字里有逗号（包括 `25,000`）时，必须用双引号把整段包起来：`en: "Donated $25,000"`。漏了引号，构建会报 `Unrecognized key`。

- **引用全文还是节选**：短帖可以全文引用；长帖、长篇声明只摘最能代表立场的 1–3 句，省略处用“…”，并加 `excerpt: true`。摘录只能删减，不能改写或把不相连的句子拼在一起。完整内容靠原帖、存档和截图保存，不要整段搬进网站。
- **原文是证据**：`quote` 必须是原帖原文，不翻译、不改写。译文放在 `translations`，页面上会标为“译文（非官方）”。
- **每次发声都要有出处**：`url`、`archive_url`、`sources` 至少有一个。
- **族裔**：只填本人公开认同或可靠报道明确说明的身份，不凭名字或长相判断。组织、企业、政府机构不填。
- **role（具体身份）**：写身份标签说不出来的信息，例如“纽约州州长”“BTS 队长”“奥斯卡影后”，不要重复身份标签（身份是“影视”就别再写“演员”）。没有更具体的内容就不填。
- **截图**：只保留发声者本人的内容，裁掉评论区和其他普通网友的头像、名字。
- **日期**：统一用帖子上显示的日期，也就是发帖人当地时间，不换算时区。
- **核实**：对照原帖确认无误后，把 `status` 改为 `verified`，可以填写核实日期 `date`。
- 说明文字（`role`、`action`）缺少某种语言时，页面会显示另一种语言，构建时会列出缺翻译的条目作为提醒。

## 部署到 GitHub Pages

网站地址：<https://voices-archive.github.io/voices-for-liang-jiecai/>

- 推送到 `main` 分支后，`.github/workflows/deploy.yml` 会自动构建并发布。
- 第一次使用前，在仓库的 Settings → Pages 里把 Source 设为 **GitHub Actions**。
- 地址配置在 `astro.config.mjs` 顶部的 `SITE` 和 `BASE`；以后绑定自定义域名时，把 `BASE` 改回 `'/'`。

## 其他

- `/data.json`：全部数据的 JSON 导出，供引用或以后做图表。
