# Changelog

## v1.1.0

- 減色を内製の高精度方式に統一。Oklab色差と24bit RGBの色割り当てを使用。
- 先頭・中央・末尾の最大3コマを0.5秒間隔で表示する画質プレビューを追加。
- 画質プレビューはON/OFF切り替えに対応。動画・設定変更時はOFFになり、元動画表示に戻る。
- 元動画・画質プレビュー・完成GIFに、先頭／再生・一時停止／末尾の操作を追加。
- タイトル・バージョン・説明を上部ヘッダーに集約。
- 初期範囲を最大30秒、初期出力サイズを横幅620px、ループ前のウェイトを24フレームに設定。
- GitHub向けに分割ソース・ビルドスクリプト・合成動画による回帰テストを同梱。利用者向けの単体HTML版も用意。

### English

- Use native precision color quantization with Oklab distances and 24-bit RGB mapping.
- Preview up to three sampled frames, switching every 0.5 seconds, before exporting.
- Toggle quality preview on/off; video or export-setting changes return to Source.
- Add start, play/pause and end controls for the source, quality preview and exported GIF.
- Consolidate the title, version and description into the header.
- Default to up to 30 seconds, 620 px output width and a 24-frame pause before looping.
- Include editable sources, a build script and synthetic regression fixtures in the GitHub package; provide a separate standalone package.
