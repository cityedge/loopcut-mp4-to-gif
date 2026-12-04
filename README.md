# Loopcut v1.0.0

MP4の好きな区間を切り出して、アニメーションGIFに変換するブラウザアプリです。動画の読み込みからGIFの保存まで、すべて端末内で処理します。画面右上で日本語と英語を切り替えられます。

## 使い方

1. ダウンロードした `index.html` をブラウザで開きます。インストールやビルドは不要です。
2. ブラウザで再生できるMP4を選ぶか、プレビューにドロップします。
3. 開始・終了時間、出力サイズ、フレームレート、最大色数を設定し、**GIFを作成** を押します。
4. できあがったGIFをプレビューし、ファイルサイズを確認して **GIFを保存** を押します。

## 書き出し設定

| 設定 | 動作 |
| --- | --- |
| 元サイズと同じ | 元動画の幅と高さをそのまま使います。4K UHDは3840×2160px、奇数寸法の1279×719pxもそのまま書き出せます。 |
| 横幅620px（note用） | 縦長の動画も横幅620pxで出力します。横幅が620px未満の素材は拡大します。 |
| 長辺の上限 | 240、320、480、640、800、960、1280pxから選べます。 |
| 寸法の丸め | 横幅620pxと長辺の上限を選んだ場合は、元の縦横比から幅・高さを求め、それぞれ最も近い偶数に丸めます。16:9で横幅620pxなら620×348pxです。元映像全体をその寸法に収めます。 |
| ループとウェイト | 繰り返す直前に最後のコマを保持する時間を、追加フレーム数で指定できます。12fpsで12フレームなら1秒の追加です。 |
| 透過色 | スポイトで元動画から色を選ぶか、色を直接指定します。色の許容差を調整し、透過結果をプレビューできます。 |
| ファイルサイズ | 保存前に完成したGIFの実サイズを表示します。1MB＝1,000,000バイトとして小数第3位以下を切り捨て、正確なバイト数も併記します。 |

## GitHub Pagesで使う

`index.html` をリポジトリのルートに置き、**Settings → Pages** で **Deploy from a branch** を選びます。公開するブランチと **/(root)** を指定して保存すると、PagesのURLからアプリを開けます。[GitHub公式ガイド](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

## English

Open the downloaded `index.html` in your browser, choose **EN**, and drop in an MP4. Select the clip range and export settings, then choose **Create GIF**. **Original size** keeps the video's exact width and height, including odd dimensions. Preview the result and check its file size before saving. Video processing runs locally, including when the HTML file is opened offline.

## ライセンス / License

Loopcutの独自コードとドキュメントはMITライセンス（© 2026 cityedge）で公開します。同梱コンポーネントの著作権表示、ライセンス、使用版のソースへのリンクは第三者ライセンス表記にまとめています。[MIT License](LICENSE) · [Third-party notices](THIRD_PARTY_NOTICES.md)
