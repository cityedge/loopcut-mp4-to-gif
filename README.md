# Loopcut v1.1.0

MP4の好きな区間を切り出して、アニメーションGIFに変換するブラウザアプリです。動画の読み込みからGIFの保存まで、すべて端末内で処理します。画面右上で日本語と英語を切り替えられます。

## 使い方

1. ダウンロードした `index.html` をブラウザで開きます。インストールやビルドは不要です。
2. ブラウザで再生できるMP4を選ぶか、プレビューにドロップします。
3. 開始・終了時間、出力サイズ、フレームレート、最大色数を設定し、**GIFを作成** を押します。
4. できあがったGIFをプレビューし、ファイルサイズを確認して **GIFを保存** を押します。

## 書き出し設定

初期範囲は先頭から最大30秒で、30秒以下の動画は全体を選択します。出力サイズの初期値は横幅620px（note用）、ループ前のウェイトは24フレーム（12fpsでは2秒）です。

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

## 配布ファイル

- **Loopcut-v1.1.0-Standalone.zip**：利用者向け。`index.html` と説明・ライセンス・変更履歴を同梱します。展開してHTMLを開くだけで使えます。
- **Loopcut-v1.1.0-GitHub.zip**：リポジトリ向け。上記に加えて、編集用ソース、ビルドスクリプト、回帰テストと合成MP4素材を同梱します。展開した中身をリポジトリのルートに配置します。ビルド済みの `index.html` も入っているため、利用時のビルドは不要です。

更新内容は [CHANGELOG.md](CHANGELOG.md) を参照してください。

## ソースからのビルド・テスト

GitHub用パッケージは次の構成です。`index.html` は生成物なので、変更は分割ソースに加えてから再ビルドします。

| ファイル | 役割 |
| --- | --- |
| `index.html` | すぐ使える単体アプリ。GitHub Pagesの入口。 |
| `shell.html` | HTML、CSS、ダークテーマ。 |
| `app.js` | 日英の文言、動画の読み込み、設定、プレビュー、書き出し。 |
| `gif-player.js` | 生成したGIFの再生・停止・先頭／末尾移動。 |
| `native-quantizer.js` | 内製のパレット生成と色割り当て。 |
| `color-key.js` / `worker.js` | 透過色の判定、ワーカー内の減色・GIF圧縮。 |
| `vendor/` | GIF書き込みに使う固定版ソースとライセンス。 |
| `build.py` | ソースを結合し、HTMLと2種類のZIPを生成。 |
| `qa/` | ブラウザ回帰テスト、減色の単体テスト、合成MP4素材。 |

ビルドにはPython 3.10以降の標準ライブラリだけを使用します。依存パッケージのインストールやネット接続は不要です。リポジトリのルートで実行します。

```sh
python build.py
```

Windowsで `python` が使えない場合は `py -3.10 build.py`、macOS/Linuxでは `python3 build.py` として実行できます。仮想環境を使う場合は、そのPythonを指定してください。ルートの `index.html` と `dist/index.html` が更新され、`dist/` に配布ZIPが生成されます。ソースの変更とルートの `index.html` を一緒にコミットしてください。`dist/` とローカル検証出力は `.gitignore` で除外します。

ブラウザの回帰テストは、ビルド後にローカルサーバーを起動します。

```sh
python -m http.server 8000 --bind 127.0.0.1
```

[http://127.0.0.1:8000/qa/](http://127.0.0.1:8000/qa/) をEdgeまたはChromeで開きます。H.264の再生と `ImageDecoder` に対応したブラウザが必要です。`ALL TESTS PASSED` が完了の目印です。変換・透過・待ち時間・サイズ・4K・奇数寸法・キャンセルなどを検証します。動画はテスト用の合成素材です。

Node.jsがあれば、追加パッケージなしで減色処理を検証できます。

```sh
node qa/native-quantizer.cjs
```

`NATIVE QUANTIZER TESTS PASSED` が成功の目印です。検証用画像は `tests/tmp/` に生成されます。

## 画質プレビュー

減色は内製・高精度に統一しました。「画質プレビュー」を押すと、選択区間の先頭・中央付近・末尾の最大3コマだけを処理し、0.5秒ごとにループ表示します。出力サイズ・最大色数・透過設定を反映します。1〜2コマしかない短い区間ではそのコマ数になります。

画質プレビューの表示中はボタンがピンクのON状態になります。もう一度押すとOFFになり、元動画へ戻ります。生成中も再クリックで中止できます。同じ設定で再びONにすると作成済みのプレビューを再利用します。「元動画」「画質」「GIF」のタブでも表示を切り替えられ、ボタンのON/OFFも連動します。画質プレビューは色や透過の確認用です。全体の動き、ループ前の待ち時間、正確な容量は「GIFを作成」で確認してください。プレビューから完成GIFとして保存することはありません。動画や設定を変更すると以前の結果とプレビューをクリアし、OFF状態で元動画へ戻ります。

「動画を変更」の左にある先頭・再生／一時停止・末尾ボタンで、表示中の元動画・画質プレビュー・完成GIFを操作できます。先頭／末尾へ移動すると一時停止します。末尾から再生すると先頭に戻ります。GIFと画質プレビューは作成直後に自動再生し、タブを切り替えると非表示の再生を停止します。完成GIFは書き出したフレームの表示時間とループ設定に従います。画面で一時停止しても保存するGIFは変わりません。

パレット生成と色割り当ては内製し、GIF圧縮にはgifencの書き込み部分を使用します。旧方式・肌色優先は削除しました。ディザリングとフレーム間の色安定化は未実装です。

## English

Color reduction now always uses native precision. Choose **Preview quality** to process only the first, middle and last output frames (up to three), looping every 0.5 seconds with the selected size, colors and transparency. The button stays pink while ON; click again to turn it OFF and return to Source, or cancel a preview still being generated. Turning it ON again reuses the preview when settings are unchanged. Switching between Source, Quality and GIF also updates the button state. This preview does not represent motion, loop pause or final file size; use **Create GIF** to check those. Changing settings or the video clears previous results and previews, turns the button OFF and returns to Source.

The Start, Play/Pause and End buttons beside Change video control the active view. Start/End seeks pause playback; playing from the end restarts from the beginning. Generated GIFs and quality previews start automatically. Switching views pauses hidden playback. Pausing the on-screen player does not change the saved GIF.

Open the downloaded `index.html` in your browser, choose **EN**, and drop in an MP4. Select the clip range and export settings, then choose **Create GIF**. **Original size** keeps the video's exact width and height, including odd dimensions. Preview the result and check its file size before saving. Video processing runs locally, including when the HTML file is opened offline.

**Packages and development:** the Standalone ZIP contains the ready-to-use HTML and documentation. The GitHub ZIP also includes editable sources, vendored dependencies and synthetic test fixtures. Run `python build.py` with Python 3.10+ (standard library only, no network required) to update both the root `index.html` and `dist/index.html` and create both ZIPs. Commit the sources and the root HTML together. After building, run `python -m http.server 8000 --bind 127.0.0.1`, then open `/qa/` in Edge or Chrome with H.264 and `ImageDecoder` support. Optional Node.js checks: `node qa/native-quantizer.cjs`. See [CHANGELOG.md](CHANGELOG.md) for release changes.

## ライセンス / License

Loopcutの独自コードとドキュメントはMITライセンス（© 2026 cityedge）で公開します。同梱コンポーネントの著作権表示、ライセンス、使用版のソースへのリンクは第三者ライセンス表記にまとめています。[MIT License](LICENSE) · [Third-party notices](THIRD_PARTY_NOTICES.md)
