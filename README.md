# Feishu Docs Publisher

English | [简体中文](./README_ZH.md)

Publish Obsidian Markdown notes, folders, and PDFs to Feishu/Lark Docs through local `lark-cli`. Sync is one-way: edit in Obsidian, read and comment in Feishu/Lark.

Requires Obsidian 1.13.0+ (desktop only), a Feishu or Lark account, and Node.js with npm. The plugin installs `lark-cli` for you. See [Network and account disclosures](#network-and-account-disclosures).

[Setup](#setup) · [Quick reference](#quick-reference) · [Auto sync](#auto-sync) · [Settings](#settings) · [Troubleshooting](#troubleshooting) · [Full manual (中文)](./docs/usage.md)

## What it does

- Publishes single notes, folders (preserving hierarchy and rewriting internal links), and PDFs.
- Updates bound documents in place using block-level diffs, so Feishu/Lark keeps edit history.
- Uploads local images (PNG, JPG, GIF, WebP, BMP, SVG→PNG), videos (MP4, M4V, MOV, WebM), and PDF page/region embeds.
- Handles `.feishuignore` rules (plus a folder tree UI) and unreferenced image gallery notes.
- Optional native Wiki sub-page lists, duplicate cleanup on overwrite, remote deletion prompt for removed local files, body-only sync (skipping frontmatter), Callout folding, and research label colors.
- Installs and upgrades `lark-cli`, creates the CLI app, signs in, and configures proxies inside Obsidian settings.
- Tracks bindings in plugin data (writing `lark_doc_url` to frontmatter is off by default) and lists them in the **Published files** window.
- UI supports 中文 and English.

## Setup

### 1. Install

Coming from the archived `Feishu Lark CLI Sync` plugin? See [migration instructions (中文)](./docs/usage.md#从-feishu-lark-cli-sync-迁移) first.

- **Community plugins** (once listed): **Settings → Community plugins** → turn off Restricted mode → **Browse** → search `Feishu Docs Publisher` → **Install** and **Enable**.
- **Release**: download `main.js`, `manifest.json`, and `styles.css` from [GitHub Releases](https://github.com/totok22/feishu-docs-publisher/releases) into `<vault>/.obsidian/plugins/feishu-docs-publisher/`, reload plugins, and enable. Hook scripts are embedded in `main.js`.
- **Source**:

```bash
git clone https://github.com/totok22/feishu-docs-publisher.git
cd feishu-docs-publisher
npm install && npm run build
./install.sh "/path/to/your/vault"
```

### 2. Connect your account

Open **Settings → Feishu Docs Publisher → CLI & authorization**:

1. Missing npm? Click **Download Node.js**, install it, then **Check again**.
2. Click **Install lark-cli** (also used for upgrades; requires version > 1.0.53).
3. First time only: choose Feishu or Lark under **CLI app configuration**, click **Create app**, and finish in the browser.
4. Click **Sign in / reauthorize** and approve permissions.

On macOS/Linux the plugin also checks `npm` next to `npx` and NVM under `$NVM_DIR` or `~/.nvm`. If detection still fails, set **lark-cli path** manually. Behind a proxy, adjust **Network proxy** (defaults to system env vars; no credentials are stored).

### 3. First publish

1. Optional: set **Settings → General → Default target** to a Wiki URL, wiki node token, or folder token. Blank goes to your personal library.
2. Right-click a note → **Lark: Sync to Feishu/Lark** (or run it from the command palette).
3. The document opens in your browser. Later saves sync automatically after ~15 seconds by default.

## Quick reference

| Action | How |
| --- | --- |
| Publish or update a note / folder / PDF | Right-click → `Lark: Sync to Feishu/Lark` |
| Rewrite remote to match local and remove same-name duplicates | `Lark: Overwrite sync to Feishu/Lark` |
| Bind to an existing remote file or folder | `Lark: Set Feishu/Lark link` |
| Open the remote page | `Lark: Open Feishu/Lark link` |
| Browse, copy, or remove saved links | Left ribbon paper-plane icon → **Published files** |
| Skip specific files or folders | Right-click folder → `Lark: Choose files to ignore` |

Details on overwrite rules, media/SVG/video, PDF crops, `.feishuignore`, frontmatter handling, and deleted Wiki folder recovery are in [docs/usage.md](./docs/usage.md) (中文). Native Callouts and research colors are in [docs/native-export.md](./docs/native-export.md) (中文).

## Auto sync

Auto sync only updates already bound Markdown notes and their embedded images/videos. PDFs require manual or folder sync.

| Mode | Trigger | Notes |
| --- | --- | --- |
| `Off` | Manual only | |
| `Sync after save` (default) | ~15 s after saving a bound note | Obsidian must be running. |
| `Git pre-push hook` | Before `git push` | Vault must be a Git repo; install under **Settings → Git Hook**. Sync failure blocks the push. |

## Settings

Only the main toggles are listed here; see the [full settings table (中文)](./docs/usage.md#设置一览).

| Setting | Purpose | Default |
| --- | --- | --- |
| `Language` | UI language (`中文` / `English`) | `中文` |
| `Default target` | Wiki URL, wiki node token, or folder token | Blank (personal library) |
| `Sync strategy` | `Auto` (diff, fallback to overwrite), `Safe precise sync` (error instead of overwrite), or `Overwrite sync` | `Auto` |
| `Auto sync mode` | `Off`, `Sync after save`, or `Git pre-push hook` | `Sync after save` |
| `Sync body only, skip note properties` | Omit frontmatter quote from uploaded doc | Off |
| `Write binding to frontmatter` | Also save `lark_doc_url` in note frontmatter | Off |
| `Native Callout folding` | Native folded parent/child blocks (rebuilds existing docs on first conversion) | Off |
| `Delete remote files missing locally` | Prompt to delete previously published remote files removed locally | Off |

## Troubleshooting

| Problem | Check |
| --- | --- |
| New doc titled `Untitled` or immediate failure | Upgrade `lark-cli` (> 1.0.53) in **Settings → CLI & authorization**. |
| `lark-cli` not found | Click **Check again**, or set **lark-cli path** to its absolute path. |
| Cannot connect when installing or syncing | Check **Network proxy**. |
| Auto sync does nothing | Note must be bound first, mode not `Off`, Obsidian open (for save mode), not matched by `.feishuignore`. |
| `git push` blocked | Fix the error printed by `pre-push`, or switch **Auto sync mode**. |

## Network and account disclosures

- **Third-party account**: requires a Feishu or Lark account. Auth runs through local [`lark-cli`](https://github.com/larksuite/cli); this plugin does not collect app secrets.
- **Network access**: installing/upgrading `lark-cli` calls local `npm` against the npm Registry. Syncing, lookup, and version checks call `lark-cli`, which connects over HTTPS to `open.feishu.cn` or `open.larksuite.com` (including from save-triggered sync and Git `pre-push` when enabled). No telemetry.
- **Credentials**: tokens stay in `lark-cli`'s auth store, never in notes, `data.json`, or logs. Document URLs/bindings live in `.obsidian/plugins/feishu-docs-publisher/data.json` (and frontmatter only if enabled).

## Migration, development, and credits

- **Migrating from `feishu-lark-cli-sync`**: on first desktop startup the plugin copies `data.json` and `lark-sync-state.json` from the old plugin folder if the new `data.json` does not exist yet. Disable the old plugin and re-open Obsidian to refresh any `pre-push` hook. Manual copy steps are in [docs/usage.md](./docs/usage.md#从-feishu-lark-cli-sync-迁移) (中文).
- **Development**: `npm install`, `npm test` (typecheck + tests), `npm run build` (writes gitignored `main.js`), or `npm run check` (both). Release steps are in [docs/releasing.md](./docs/releasing.md) (中文); history is in [CHANGELOG.md](./CHANGELOG.md).
- **Credits**: forked from `wanghuan9/obsidian-feishu-lark-cli-sync` (huan.wang, MIT) starting from `0.1.26` under the new plugin ID `feishu-docs-publisher`, maintained by [totok22](https://github.com/totok22). Native Callouts, PDF crops, and research colors are adapted from [HeShiLie's fork](https://github.com/HeShiLie/feishu-docs-publisher). Unrelated to [zktww/feishu-lark-sync](https://github.com/zktww/feishu-lark-sync).

## License

MIT. Copyright (c) 2026 huan.wang, totok22, and HeShiLie. See [LICENSE](./LICENSE).
