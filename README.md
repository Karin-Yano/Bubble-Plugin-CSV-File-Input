This is a repository based on the [Bubble](https://bubble.io) plugin **CSV File Input**. This lets you use Github's functionality in terms of version control, forks and pull requests. Note that the plugin code is stored on Bubble's servers, and you need to synchronize your repository in the Bubble Plugin Editor.

This plugin can be used in [Bubble applications](https://bubble.io).

---

## プラグインの機能概要

CSVファイルをアップロードし、JSON・ファイル名・文字コード・Base64 などを取得できる要素を追加するプラグインです。1000件超のCSVデータのインポートを想定しています。要素は `<input type="file">` を利用しています。

---

## Exposed states（取得できるデータ）

| 状態名 | 型 | 説明 |
|--------|-----|------|
| **filename** | text | 選択したファイル名 |
| **data** | text (list) | CSVをパースした結果。行ごとのオブジェクトを `JSON.stringify` した文字列の配列 |
| **char** | text | ファイルの文字コード（Encoding.js で検出。2バイト文字を含まない場合は UTF-8 でも ASCII になる） |
| **headers** | text (list) | CSVの1行目（ヘッダー）のカラム名のリスト |
| **row_data** | text | カラム名をキーにした「列ごとの値の配列」を JSON にしたもの |
| **base64** | text | アップロードしたCSVファイルの Base64 データ（Data URL） |
| **mapped_data** | text (list) | ヘッダーをマッピングした場合のみ。`data` と同じ形式だが、キーが `map_header` で指定した名前に書き換わったもの |
| **mapped_base64** | text | ヘッダーをマッピングした場合のみ。`base64` と同様だが、1行目のヘッダーがマッピング後の名前に書き換わったCSVの Base64 |

※ **mapped_data** と **mapped_base64** は、プロパティ **map_header** に有効なマップが指定されているときだけ更新されます。`map_header` が空の場合はこれら二つの処理は行いません。

---

## ヘッダーマッピング機能（日本語ヘッダーを英語などに変換）

日本語ヘッダーのCSVをアップロードしたときに、JSONやファイルオブジェクトとして受け取る際にヘッダー名を英語などに書き換えたい場合に使用します。

### プロパティ

- **map_header**（オプション）  
  - ヘッダー名の対応を指定するプロパティです。  
  - **JSON 文字列**で指定し、プラグイン側で JSON としてパースしてマップとして扱います。  
  - 例: `{"名前":"name","年齢":"age","住所":"address"}`  
  - キーが元のCSVのヘッダー名、値が書き換え後のヘッダー名です。  
  - 空のときはマッピングを行わず、`mapped_data` と `mapped_base64` の処理は行いません。

### マッピング時の挙動

- **mapped_data**: `data` と同じ形式（行ごとのオブジェクトを `JSON.stringify` した文字列の配列）で、各オブジェクトのキーが `map_header` で指定した名前に書き換わります。マップにないヘッダーはそのまま残します。
- **mapped_base64**: 元のCSVの1行目だけをマッピング後のヘッダーに差し替え、それ以外の行はそのままにした「新しいCSV」を Base64 にしたものです。ファイルオブジェクトとして扱う想定のデータです。

---

## 技術メモ

- **Papa Parse**: CSVのパース（`header: true` で1行目をヘッダーとして使用）
- **FileReader**: `readAsArrayBuffer` で文字コード検出、`readAsDataURL` で base64 取得
- **Encoding.js**: [encoding.js](https://github.com/polygonplanet/encoding.js/blob/master/README_ja.md) で文字コードを検出

---

## 使い方（Bubbleエディタ側）

1. FileInputCSV 要素をページに配置する  
2. FileInputCSV の **data**（または **mapped_data**）で CSV を JSON に変換したデータを取得する  
3. ToolBox プラグインの Server Script などで JSON から値を取り出し、データの登録/更新ワークフローを組む  

ヘッダーを英語などに統一したい場合は、**map_header** に `{"元のヘッダー":"新しいヘッダー"}` の形式の JSON 文字列を指定し、**mapped_data** または **mapped_base64** を利用してください。
