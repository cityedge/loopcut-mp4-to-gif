# Loopcut v1.0.0 — Third-party notices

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

## PnnQuant.js 由来の減色処理

Copyright (C) 2004-2019 Mark Tyler and Dmitry Groshev  
Copyright (c) 2018-2021 Miller Cy Chan

gifencの `src/pnnquant2.js` はPnnQuant.jsに由来します。この部分のソースは Mozilla Public License 2.0（MPL-2.0）で提供されます。使用版のソースは次のリンクから取得できます。[使用版のpnnquant2.js](https://github.com/mattdesl/gifenc/blob/27db5b982dba701ca440b55ea36fad3999040973/src/pnnquant2.js) · [PnnQuant.js](https://github.com/mcychan/PnnQuant.js) · [MPL 2.0 全文](https://www.mozilla.org/en-US/MPL/2.0/)

## GIF

Graphics Interchange Format © CompuServe Incorporated. GIF is a service mark of CompuServe Incorporated.
