# 飞书文档发布器 (Feishu Docs Publisher)

[English](./README.md) | 简体中文

通过本机 `lark-cli`，把 Obsidian 里的 Markdown 笔记、目录和 PDF 发布到飞书 / Lark 云文档。同步是单向的：本地 Obsidian 编辑，飞书 / Lark 里阅读和评论。

需要 Obsidian 1.13.0 或更高版本（仅桌面端）、飞书或 Lark 账号、Node.js 与 npm。`lark-cli` 由插件代为安装。详见[网络与账号披露](#网络与账号披露)。

[安装与配置](#安装与配置) · [速查表](#速查表) · [自动同步](#自动同步) · [常用设置](#常用设置) · [常见问题](#常见问题) · [完整说明](./docs/usage.md)

## 功能概览

- 发布单篇笔记、整个目录（保留层级并改写内部链接）和 PDF。
- 按块增量更新已绑定文档，保留飞书 / Lark 的编辑历史。
- 上传本地图片（PNG、JPG、GIF、WebP、BMP、SVG 自动转 PNG）、视频（MP4、M4V、MOV、WebM）和 PDF 页码/区域截图。
- 支持 `.feishuignore` 规则、可视化勾选忽略页面，以及未引用图片自动汇总笔记。
- 可选功能：Wiki 目录原生子页面列表、覆盖同步去重、本地删除后提示清理远端、跳过 frontmatter 只同步正文、原生 Callout 折叠、科研标签配色。
- 设置页内直接安装/升级 `lark-cli`、创建应用、登录授权和配置代理。
- 绑定默认保存在插件数据中（不写 frontmatter，可手动开启），提供「已发布文件」管理窗口。
- 界面支持中文和 English。

## 安装与配置

### 1. 安装

之前用过已归档的「Feishu Lark CLI Sync」插件，请先看[迁移说明](./docs/usage.md#从-feishu-lark-cli-sync-迁移)。

- **社区插件**（上架后）：**设置 → 社区插件** → 关闭安全模式 →「浏览」→ 搜索 `Feishu Docs Publisher` → 安装并启用。
- **Release 安装**：从 [GitHub Releases](https://github.com/totok22/feishu-docs-publisher/releases) 下载 `main.js`、`manifest.json`、`styles.css` 放到 `<库>/.obsidian/plugins/feishu-docs-publisher/`，重载插件并启用。Git hook 脚本已嵌在 `main.js` 里。
- **源码构建**：

```bash
git clone https://github.com/totok22/feishu-docs-publisher.git
cd feishu-docs-publisher
npm install && npm run build
./install.sh "/path/to/your/vault"
```

### 2. 连接账号

打开 **设置 → Feishu Docs Publisher → CLI 与授权**：

1. 没有 npm 就点「下载 Node.js」，装好后点「重新检测」。
2. 点「安装 lark-cli」（升级也是这个按钮，版本须高于 `1.0.53`）。
3. 首次使用：在「CLI 应用配置」选飞书或 Lark，点「创建应用」，按浏览器提示走完流程。
4. 点「登录 / 重新授权」确认权限。

macOS / Linux 上还会检查 `npx` 同目录以及 `$NVM_DIR` / `~/.nvm`。探测不到时可在「lark-cli 路径」填绝对路径。需要代理时调整「网络代理」（默认继承系统环境变量，不保存用户名密码）。

### 3. 发布第一篇笔记

1. 可选：在 **设置 → 常规 → 默认上传位置** 填 Wiki URL、Wiki 节点 token 或文件夹 token，留空则发到个人文档库。
2. 右键笔记 → **Lark: 同步到飞书**（命令面板里也有）。
3. 新文档会在浏览器打开。默认设置下，已绑定笔记保存约 15 秒后会自动同步。

## 速查表

| 我想… | 怎么做 |
| --- | --- |
| 发布或更新笔记 / 目录 / PDF | 右键 → `Lark: 同步到飞书` |
| 让远端和本地一致并删掉同名重复文档 | `Lark: 覆盖同步到飞书` |
| 绑定到已有远端文档或目录 | `Lark: 设置飞书链接` |
| 打开对应飞书页面 | `Lark: 打开飞书链接` |
| 查看、复制或移除已保存链接 | 左侧栏纸飞机图标 →「已发布文件」 |
| 让文件夹同步跳过部分文件 | 右键文件夹 → `Lark: 选择忽略的文件` |

覆盖规则、图片/SVG/视频、PDF 截图、`.feishuignore`、frontmatter 边界和已删除 Wiki 目录恢复等细节见 [docs/usage.md](./docs/usage.md)。原生 Callout 和科研配色见 [docs/native-export.md](./docs/native-export.md)。

## 自动同步

自动同步只处理已经绑定的 Markdown 笔记及其引用的图片、视频；PDF 需手动同步或目录同步。

| 方式 | 触发时机 | 说明 |
| --- | --- | --- |
| `关闭` | 仅手动 | |
| `保存后同步`（默认） | 保存后约 15 秒 | Obsidian 需在运行。 |
| `Git pre-push hook` | `git push` 之前 | 库须为 Git 仓库，在 **设置 → Git Hook** 安装；失败会阻断 push。 |

## 常用设置

这里只列最常改的几项，完整表格见 [docs/usage.md](./docs/usage.md#设置一览)。

| 设置项 | 作用 | 默认值 |
| --- | --- | --- |
| `语言` | 界面语言（中文 / English） | 中文 |
| `默认上传位置` | Wiki URL、Wiki 节点 token 或文件夹 token | 留空（个人文档库） |
| `同步策略` | `自动`（增量优先，必要时覆盖）、`安全增量同步`（不覆盖，直接报错）、`全量覆盖同步` | 自动 |
| `自动同步方式` | `关闭`、`保存后同步`、`Git pre-push hook` | 保存后同步 |
| `只同步正文，跳过笔记属性` | 上传时不把 frontmatter 转成引用块 | 关闭 |
| `写入 frontmatter 绑定信息` | 额外把 `lark_doc_url` 写进笔记开头 | 关闭 |
| `原生 Callout 折叠` | 导出原生折叠父子块（已有文档首次转换会重建正文） | 关闭 |
| `删除本地已不存在的飞书文件` | 目录同步后提示删除本地已移除的远端文件 | 关闭 |

## 常见问题

| 现象 | 检查什么 |
| --- | --- |
| 新文档标题是 `Untitled` 或立刻报错 | 在 **设置 → CLI 与授权** 把 `lark-cli` 升到 `1.0.53` 以上。 |
| 找不到 `lark-cli` | 点「重新检测」，或在「lark-cli 路径」填绝对路径。 |
| 安装或同步连不上网 | 检查「网络代理」。 |
| 自动同步没反应 | 笔记需已绑定、方式不是`关闭`、保存模式下 Obsidian 正在运行、未被 `.feishuignore` 忽略。 |
| `git push` 被阻断 | 处理 `pre-push` 输出的报错，或切换「自动同步方式」。 |

## 网络与账号披露

- **第三方账号**：需要飞书或 Lark 账号。认证通过本机 [`lark-cli`](https://github.com/larksuite/cli) 完成，本插件不收集应用密钥。
- **网络访问**：安装/升级 `lark-cli` 会调用本机 `npm` 访问 npm Registry；同步、查链接和版本检查通过 `lark-cli` 向 `open.feishu.cn` 或 `open.larksuite.com` 发 HTTPS 请求（启用保存后同步或 Git `pre-push` 时也会触发）。无单独遥测上报。
- **凭据存储**：登录凭据只在 `lark-cli` 认证存储里，不会写入笔记、`data.json` 或日志。文档链接与绑定存在 `.obsidian/plugins/feishu-docs-publisher/data.json`（仅在开启对应设置时写进 frontmatter）。

## 迁移、开发与来源

- **从 `feishu-lark-cli-sync` 迁移**：桌面端首次启动时，若新目录下没有 `data.json`，会自动从旧插件目录复制 `data.json` 和 `lark-sync-state.json`。启用本插件后请禁用旧插件，并用 `pre-push` 的话打开一次 Obsidian 刷新 hook。手动复制命令见 [docs/usage.md](./docs/usage.md#从-feishu-lark-cli-sync-迁移)。
- **开发**：`npm install`、`npm test`（类型检查 + 测试）、`npm run build`（生成被 gitignore 的 `main.js`），或 `npm run check`（全跑）。发版步骤见 [docs/releasing.md](./docs/releasing.md)，变更历史见 [CHANGELOG.md](./CHANGELOG.md)。
- **来源**：基于 `wanghuan9/obsidian-feishu-lark-cli-sync`（作者 huan.wang，MIT）从 `0.1.26` 派生，插件 ID 改为 `feishu-docs-publisher`，由 [totok22](https://github.com/totok22) 维护。原生 Callout、PDF 裁剪和科研配色源自 [HeShiLie 的 fork](https://github.com/HeShiLie/feishu-docs-publisher)。与 [zktww/feishu-lark-sync](https://github.com/zktww/feishu-lark-sync) 无关。

## 许可

MIT。Copyright (c) 2026 huan.wang、totok22 和 HeShiLie。详见 [LICENSE](./LICENSE)。
