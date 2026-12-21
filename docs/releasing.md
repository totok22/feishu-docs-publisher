# 开发与发布

## 本地命令

```bash
npm install
npm test        # 类型检查 + 全部测试
npm run build   # 生产构建（输出被 gitignore 的 main.js）
npm run check   # 依次运行 npm test 和 npm run build
```

## 发版步骤

版本历史记录在 [CHANGELOG.md](../CHANGELOG.md)，每个 GitHub Release 的正文取自 [`release-notes/`](../release-notes/) 下的同版本文件。

1. 在 `CHANGELOG.md` 添加新版本条目，并新建 `release-notes/<版本>.md`，首行必须是 `# <版本>`。
2. 运行 `npm version <版本> --no-git-tag-version`（自动更新 `package.json`、`package-lock.json`、`manifest.json` 和 `versions.json`）。
3. 运行 `npm run check` 和 `npm run release:check`。
4. 提交并推送代码，再推送不带 `v` 前缀的同名标签（例如 `0.4.5`）。
5. `.github/workflows/release.yml` 会校验标签和发布说明，跑测试与构建，为三个插件文件生成构建证明，并创建草稿 Release。核对无误后手动发布。

也可以在 GitHub Actions 里对已有 tag 手动触发发布工作流，校验规则相同。
