# 三幸学園写真部 Webサイト

## フォルダ構成

- `src/` - 編集用のHTML、CSS、JavaScript
- `docs/` - GitHub Pagesで公開するファイル

## GitHub Pagesで公開する

1. GitHubのリポジトリで **Settings → Pages** を開きます。
2. **Build and deployment** の **Source** を `Deploy from a branch` にします。
3. Branchを `main`、Folderを `/docs` に設定して保存します。

設定後、GitHub PagesのURLが表示されます。

## サイトを更新する

`src/` の内容を編集した後、同じ内容を `docs/` にコピーしてからコミット・プッシュしてください。GitHub Pagesは `docs/` を公開します。

```powershell
Copy-Item -Path .\src\* -Destination .\docs -Recurse -Force
```

申込フォームは現在フロントエンドの入力確認までです。実際に受付するには、フォームサービスまたはバックエンドの接続が必要です。
