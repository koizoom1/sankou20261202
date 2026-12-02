# sankou20261202

塩釜みなとフェスティバルの案内サイトです。公開用の HTML・CSS・画像・JavaScript は `docs/` にあります。

## GitHub Pages で公開する

`docs/` を含む変更を `main` にプッシュします。GitHub の **Settings → Pages** で **Deploy from a branch** を選び、ブランチを `main`、フォルダを `/docs` に設定して保存します。ビルドコマンドは不要です。

## お問い合わせの受付を有効にする

フォームは受付先が決まるまで無効です。利用を開始する場合は、`docs/js/contact.js` の `CONTACT_ENDPOINT` に管理者が用意した HTTPS の受付 URL を設定し、公開サイトのオリジンからの CORS を受付側で許可してください。

受付側は `name`、`email`、`message`、`consent` を JSON の POST で受け取り、実際に受け付けたときに HTTP 2xx を返してください。公開ファイルには API キーを含めず、個人情報の取り扱いの記載を実際の運用に合わせてください。
