# hnmt-docs の AI 向け指示

AI（Claude Code、Codex、Copilot など）に作業を手伝わせるときの指示です。このリポジトリは公開しています。サーバーの内部情報、秘密の値、個人情報を書かないでください。

作業の前に [CONTRIBUTING.md](CONTRIBUTING.md) と [README.md](README.md) を読んでください。手元に `CLAUDE.local.md` があれば、それも読んでください（Codex は自動では読みません）。

## 決まり

- `main` へ直接 push しない。force push しない。検査を通すために緩めない。
- ブランチは最新の `origin/main` から `feature/…`（直しは `fix/…`、文書は `docs/…` など）で切る。`claude/`・`codex/` は使わない。
- 運営のために作るコミットの作者は humisan。コミットと PR に AI の署名行やフッターを入れない。
- コードの読み書きは Serena と context7 を必ず使う。使えないときは理由を報告する。
- 他の作業の変更があるフォルダではブランチを切り替えず、`git worktree` を使う。
- 依頼がはっきりしないときは、書かずに聞く。確かめていないことは「未確認」と書く。

## 公開

`main` へのマージはそのままサイトの公開になります。

- 記事や表示が変わる PR は、マージする前に運営へ確認します。
- サイトに出ないファイルだけの PR は、検査がすべて成功していればマージしてかまいません。

## 記事

- 記事は `src/content/docs/` に置きます。コマンドや権限は、実際の実装と照合してから書きます。
- 日本語は自然なやわらかい丁寧語にします。文末の書き方は、直すページの既存の記事に合わせます。

## 確認

```sh
npm ci
npm run check
npm run build
npm run validate
```
