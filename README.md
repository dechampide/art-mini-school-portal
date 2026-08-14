# ART MINI School Portal

中学校美術の62テーマを、検索・領域分類・短い解説で探索できる教育コンテンツ型Webアプリです。React、Next.js、vinext、Cloudflare Workersで構成されています。

![ART MINIのポータル画面](public/og.png)

## 公開デモ

[ART MINI｜センくんと学ぶ中学校美術](https://art-mini-school-portal.dechamp.chatgpt.site/)

現在のデモはChatGPTログインが必要です。このGitHub版は、動画を配布せずに画面設計、教材データ、検索・分類、アクセシブルなカスタムプレイヤー実装を確認できるOSSプレビューです。

## 主な特徴

- 色彩、デッサン、デザイン、彫刻など6領域・62テーマ
- キーワード検索と領域フィルター
- 各テーマの要点、学習ポイント、振り返り文
- シーク、10秒移動、速度変更、ミュート、全画面表示に対応したプレイヤー
- 動画を持たない環境でも崩れないプレースホルダーモード
- HTML出力と公開物の自動テスト

## 動画を含めない理由

`public/videos/` と `public/thumbs/` は、容量、著作権、音声・素材の利用条件をソースコードと分離するため意図的に除外しています。リポジトリには動画・音声ファイル、制作キャッシュ、個人環境のパス、Sitesの実プロジェクトIDを含めません。

既定では6領域のイラストをプレースホルダーとして表示します。権利を持つメディアを接続する場合だけ、`.env.local` に配信元を設定してください。

```dotenv
NEXT_PUBLIC_ART_MINI_MEDIA_BASE_URL=https://cdn.example.com/art-mini
```

配信元には `/videos/01.mp4` から `/videos/62.mp4`、および `/thumbs/01.png` から `/thumbs/62.png` が存在する想定です。ローカルの `public/` 以下へ自分の素材を置く場合は値を `/` にします。

## ローカル実行

Node.js 22.13以降が必要です。

```bash
npm ci
npm run dev
```

確認コマンド:

```bash
npm test
npm run check:public
npm run audit:dependencies
```

`package.json` の `private: true` はnpmレジストリへの誤公開を防ぐ設定で、GitHub上のOSS公開とは別です。

## 自分の動画を同期する

FFmpegとffprobeを用意し、自分が利用権を持つマニフェストと動画フォルダーを明示してください。生成物はGitに追跡されません。

```bash
npm run sync:premium -- --manifest=/path/to/manifest.json --source-root=/path/to/videos
```

## Codexとの開発

本プロジェクトはOpenAI Codexと協働し、62テーマのデータ構造、レスポンシブUI、再生終了後のリプレイ、再生速度保持、レンダリングテスト、Sites配布まで反復的に構築しました。公開版では、作品としての体験を残しながら、配布権が複雑なメディアをコードから分離しています。

## ライセンス

- アプリケーションコード、テスト、スクリプト、設定例: [MIT License](LICENSE)
- 教材文、ブランド、マスコット、領域イラスト、OG画像: [CONTENT_LICENSE.md](CONTENT_LICENSE.md)
- 動画、動画サムネイル、音声: 非収録

詳細は [NOTICE.md](NOTICE.md) を確認してください。
