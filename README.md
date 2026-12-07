# Dance zone VIVACE — ホームページ別案（スタイルC「Studio（モールテックス × シルバー）」）

使い捨ての試作サイトです（Studio AKASHI）。既存の実用版・コンセプト版、および本番ドメイン `dancezonevivace.com` とは完全に独立しています。

- 公開URL（GitHub Pages）: https://plainfield-dev.github.io/dance-zone-vivace-studio/
- 世界観: 実物スタジオのモールテックス（グレーの微細セメント質感）× シルバー × 白。くすみローズ・深いボタニカル・シャンパンゴールドの差し色 × 丸ゴシック（Zen Maru Gothic）× 角丸。背景の質感はCSS（SVGノイズ＋グラデーション）のみで表現。
- 設計の水準: [studio-akashi-samples/food](https://github.com/plainfield-dev/studio-akashi-samples/tree/main/food) と同じ CSS 4層（tokens / base / components / pages）

## 構成

```text
index.html    ホーム（コンセプト・こんなふうになれる3ステップ・みんなの声・スタジオの心地よさ・コラージュギャラリー・先生紹介）
lesson.html   レッスンと料金・ご新規様割・スケジュール・月間カレンダー・ルーティーン・体験の流れ・よくあるご質問
events.html   イベント情報
access.html   アクセス・道順マップ・ご予約
css/          tokens.css → base.css → components.css → pages.css
js/main.js    ドロワー・スクロール演出・音符＆花びら・パララックス・カウントアップ
assets/svg/   自作SVG（葉と花・スプライト・道順マップ）
assets/images スタジオ実写素材
```

## 事実情報の出典

文面・料金・スケジュール・イベント・アクセスは既存サイト・公式情報・2026-12-07確認のGoogle口コミおよびGoogleマップ徒歩経路をもとに整理しています。

`noindex` を設定しています。

## 第2弾の更新
- 回る円形文字バッジ（DANCE・JOY・VIVACE）をヒーローに追加（中央は実写の花写真）
- LINEへのボタンは LINE 公式の緑 `#06C755` ＋白文字に統一
- オープニング演出を実用版と同じ流れ（暗幕→ロゴ→TEMPO 120 BPM→上へ開く／タップでスキップ）に変更
- Vマークはすべて実ロゴ原画（`assets/images/vivace_logo_original.png`）由来の画像に差し替え。`vivace-mark-*.png` / `vivace-logo-*.png` は原画のトリミング・縮小・白黒反転のみ

## Studio 版の変更点（スタイルC Mature からの差分）
- 背景を白基調からグレー（#eceef0 前後）のモールテックス質感へ（SVGノイズ＋淡いまだら＋銀の光沢グラデーション、CSSのみ）
- 差し色を控えめに：ピンク→くすみローズ #86394f／緑→深いボタニカル #365649／黄→シャンパンゴールド寄り。ヘッダー帯・進捗バー・リボンはシルバー＋シャンパン。花びらもくすませた色へ
- 補助文字 #55504d（本文 #484543）
