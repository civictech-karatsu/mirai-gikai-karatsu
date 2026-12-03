---
description: "karatsu/develop の最新を Vercel 本番（web）へデプロイする"
---

## 前提

唐津版は `karatsu/develop` をそのまま本番として運用している。`main` ブランチは無く、デプロイ PR も作らない。

- `web/vercel.json` で Git 連携の自動デプロイを無効にしている（`deploymentEnabled: false`）
- `.github/workflows/deploy_web.yml`（DB マイグレーション → web/admin デプロイ）は、本番環境の準備が整うまで手動実行専用で、まだ使っていない
- そのため Vercel CLI から手動で、**web だけ**を本番デプロイする。admin と DB マイグレーションはこの手順の対象外
  - Vercel スコープ: `shibata5`
  - プロジェクト: `mirai-gikai-karatsu-web`（Root Directory は `web`）
  - 公開 URL: https://civictech-karatsu.org/mirai-gikai

### コマンドの実行場所

- コマンドはすべて**メインのリポジトリのディレクトリ**（`mirai-gikai-karatsu/`）から実行する。worktree のパスはそこからの相対パスで書いている
- Bash の呼び出しごとにシェルの状態（変数や `cd`）は引き継がれない。そのため各コードブロックは単体で動くように書いてあり、デプロイ用 worktree のパスも毎回そのまま書く

## タスク

### 1. 事前確認

```bash
git fetch origin karatsu/develop

# 直近の本番デプロイ（Age 列で前回からの経過日数を確認する）
vercel ls mirai-gikai-karatsu-web --scope shibata5 | head -6

# デプロイ対象のコミット
git log origin/karatsu/develop --oneline -10
```

前回の本番デプロイ以降に `supabase/migrations/` の変更が入っていないか確認する（`<N>` は前回デプロイからの経過日数に 1 日足した値）。

```bash
git log origin/karatsu/develop --since="<N> days ago" --oneline -- supabase/migrations
```

**マイグレーションの変更があれば、デプロイせずにユーザーへ報告して止める。** 本番 DB のスキーマが追いつかないまま新しいコードが動くと、実行時にエラーになるため。

マイグレーションの変更がなければ、デプロイ対象のコミット（`origin/karatsu/develop` の先頭）と主な変更内容をユーザーに報告して次へ進む。

### 2. デプロイ用 worktree の作成とガイドラインチェック

作業中のブランチや未コミットの変更を本番に出さないよう、`origin/karatsu/develop` をまっさらな worktree に取り出してからデプロイする。

worktree の名前は `deploy-<MMDDHHMM>`（実行時の日時。例: `deploy-12031530`）とし、以降の手順でも同じパスをそのまま書く。前回の `deploy-*` が残っていても**消さずに**ユーザーへ報告する（中断した作業が残っている可能性があるため）。

```bash
git worktree list | grep mirai-gikai-karatsu-worktree/deploy-
git worktree add --detach ../mirai-gikai-karatsu-worktree/deploy-<MMDDHHMM> origin/karatsu/develop
```

fork ガイドラインのチェックを実行する。**NG が 1 件でもあれば手順3へ進まず、手順5の後片付けをしてユーザーへ報告する。**

```bash
cd ../mirai-gikai-karatsu-worktree/deploy-<MMDDHHMM> && bash .claude/skills/fork-guidelines/scripts/check.sh
```

### 3. 本番デプロイ

Vercel プロジェクトにリンクしてからデプロイする。リンクで `.vercel` が作られ `.gitignore` が書き換わるが、worktree ごと捨てるので問題ない。

```bash
cd ../mirai-gikai-karatsu-worktree/deploy-<MMDDHHMM> \
  && vercel link --yes --project mirai-gikai-karatsu-web --scope shibata5 \
  && vercel deploy --prod --yes --scope shibata5
```

デプロイの完了後、最新のデプロイが `Ready` / `Production` になっていることを確認する。

```bash
vercel ls mirai-gikai-karatsu-web --scope shibata5 | head -6
```

### 4. 公開ページでの確認

今回の変更が反映されたページを取得し、変更した文言などが含まれているかを件数で確認する（0 件なら反映されていない）。

```bash
curl -s https://civictech-karatsu.org/mirai-gikai/<確認したいパス> | grep -c "<変更した文言>"
```

### 5. 後片付けと完了報告

```bash
git worktree remove --force ../mirai-gikai-karatsu-worktree/deploy-<MMDDHHMM>
git worktree prune
```

ここで `--force` を使うのは、`vercel link` が書き換えた `.gitignore` を捨てるため。自分で作った worktree だけを対象にする。

デプロイしたコミット、Vercel のデプロイ URL、公開ページでの確認結果をユーザーに報告する。
