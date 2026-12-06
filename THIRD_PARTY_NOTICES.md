# Loopcut v1.1.0 — Third-party notices

LoopcutのGIFエンコーダーは、オフラインでも使えるように `index.html` に同梱されています。以下のリンクから、このリリースが使用したソースとライセンスを確認できます。

## gifenc 1.0.3

Copyright (c) 2017 Matt DesLauriers. MIT License.

このリリースのソースはコミット `27db5b982dba701ca440b55ea36fad3999040973` のものです。単体HTMLで使うため、ビルド時にモジュールの読み込みと書き出しの記法を変換し、Web Workerにまとめています。[使用版のソース](https://github.com/mattdesl/gifenc/tree/27db5b982dba701ca440b55ea36fad3999040973/src) · [gifencのライセンス](https://github.com/mattdesl/gifenc/blob/27db5b982dba701ca440b55ea36fad3999040973/LICENSE.md)

gifencがクレジットしているMITプロジェクトの表示も以下に記載しています。LZW圧縮ルーチンの著者・謝辞はHTML内にも保持しています。[gifencのクレジット](https://github.com/mattdesl/gifenc/blob/27db5b982dba701ca440b55ea36fad3999040973/README.md#credits)

- gif.js — Copyright (c) 2013-2018 Johan Nordberg. [License](https://github.com/jnordberg/gif.js/blob/master/LICENSE)
- gif-codec — Copyright (c) 2018 Giovanni Cappellotto. [License](https://github.com/potomak/gif-codec/blob/master/LICENSE)

### MIT permission and warranty notice

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND,
EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF
MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT.
IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM,
DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR
OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE
OR OTHER DEALINGS IN THE SOFTWARE.

## Loopcutの減色処理

減色はLoopcutの内製処理を使用します。gifencからはGIF書き込みに必要な `index.js`、`stream.js`、`constants.js`、`lzwEncode.js` のみを同梱し、`index.js` の減色関連のimport/exportを削除しています。外部の減色処理は同梱しません。

色差計算にはBjörn OttossonによるOklabの公開式を使用しています。[Oklabの説明と公開式](https://bottosson.github.io/posts/oklab/)

## GIF

Graphics Interchange Format © CompuServe Incorporated. GIF is a service mark of CompuServe Incorporated.
