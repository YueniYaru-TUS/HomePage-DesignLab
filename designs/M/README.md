# ∴やる M案 — 交わる、動き出す。

[HOMEを開く](index.html)

このディレクトリにある **index.html** をブラウザで開いてください。各ページと assets/ を同じフォルダに置いたまま使います。サーバー、ビルド、ネット接続は不要です。各導線のリンク先と実績の説明は、M案の6ページ内にあります。

## コンテンツの出典

[HomePageリポジトリ](https://github.com/YueniYaru-TUS/HomePage) の本文、掲載データ、画像を参照しています。2026年12月6日に確認した [参照デザイン案](https://yueniyaru.com/) および [GitHubの main（cfe03ef）](https://github.com/YueniYaru-TUS/HomePage/tree/cfe03efb2e707b95cc86620238b0a99039963cdb) は、団体情報と掲載状況の照合に使った参照先です。

| ページ | 取り込んだ内容 |
| --- | --- |
| About | about.html と design-lab-v2/c/index.html を参照。団体概要、立ち上げの背景、知識や試行錯誤を共有する理念、名称の「∴」の意味。 |
| Activity | activity.html を参照。Learning・Meet Up・Tryと、輪読会、交流会、ピッチづくりの具体例。検討中と明示。 |
| Works | _content/achievements.json を参照。所属メンバーの開発・分析・受賞作品4件、専門講座の修了6件、コンペ・実務などの経験を掲載。経営改善提案の数値は想定企業での試算として表示。 |
| News | _content/news の6件は design-lab-v2/news-test-slugs.json のテスト投稿に該当。M案は未掲載の状態を表示。 |
| Contact | connect/index.html を参照。学生向けと社会人・企業・団体向けに、想定する相談内容と受付準備中の案内を掲載。 |

### 同梱した画像

| 掲載先 | リポジトリ内の素材 |
| --- | --- |
| Works・学習塾向け業務管理 | assets/achievements の tutoring-schedule.webp、tutoring-approval.webp。画面上の氏名は原稿記載のとおりサンプルデータ。 |
| Works・組織向け日程調整 | assets/achievements の scheduling-heatmap.webp、scheduling-availability.webp。 |
| Works・全国Webコンテスト受賞作品 | assets/achievements の webcontest-desktop.webp、webcontest-mobile.webp。 |


## ページ構成

| ページ | 内容 |
| --- | --- |
| [HOME](index.html) | M案のトップ。ヘッダーと各セクションから独立ページを開けます。 |
| [About](about.html) | 理念の組版と、関心・経験・得意分野の重なりを表す3円の図解。 |
| [Activity](activity.html) | 「学ぶ」「つながる」「試す」を、見開き、交差する3円、軌跡の異なる構図で紹介。 |
| [Works](works.html) | 「メンバーの制作」と「団体の実績」のアーカイブ。各欄に掲載状況を表示。 |
| [News](news.html) | 掲載日とお知らせを並べる一覧。登録がない間は未掲載の状態を表示。 |
| [Contact](contact.html) | 企業・社会人・団体向けと学生向けの案内。それぞれに窓口の設定状況を表示。 |

共通の表示とメニュー操作は assets/common.css と assets/common.js、独立ページの表示と図版のモーションは assets/details.css と assets/details.js にあります。

## HOMEの変更箇所

正本には「デザインテーマ提案」の保存時に出力された [M.html](original/M.html) を使用しました。照合に使った SHA-256 は FF2DEA72878D7962FB881FABEE03DA5DFCB4920F2AD20FBA5FFEA000CC96DDE2 です。作業前後で同じ値を確認しました。

- ヘッダーの5項目を独立ページへのリンクに変更。ロゴには HOME の現在地を示す属性を追加しました。スクロール位置でヘッダー項目を切り替える挙動は、ページごとの現在地表示に置き換えました。
- About の欄外、Activity の末尾、Works の説明欄、News の右端、Contact の末尾に詳細リンクを配置しました。Activity の欄外の「01 — 03」と News 欄の装飾記号はリンクに置き換えました。
- Hero のスクロール先は HOME の理念欄です。Back to top は各ページ内の先頭へ戻ります。キーボード操作時にフォーカスも移動します。
- モバイルメニューを6ページで共通化し、開閉状態の読み上げと Escape での閉じ操作を追加しました。JavaScript が無効な場合はナビゲーションを常時表示します。
- 参照案の内容をもとに、Activity の英語表記、Works の紹介文、Contact の受付案内を更新しました。
- HOME の配色、書体、原型のスタイルブロック、SVG、Hero の登場とスクロール連動、About の図版の移動、下層の登場演出を保持しました。画面の高さが610px以下で幅が621px以上の場合は、理念欄の本文と詳細リンクまでスクロールできるよう、About の貼り付きを解除します。

## 本文と掲載状況

- 3円の意味づけと独立ページの組版・コピーは、M案としての編集・デザイン案です。Activityの区分名と掲載した活動例は参照案に基づきます。
- HOMEのポスターは原型どおりデザイン確認用の仮素材です。Worksの制作画面は所属メンバー個人またはチームの実績欄に配置しています。Activityには検討中の活動例とM案の図版を掲載しています。
- 団体実績とNewsは未掲載とし、Contactは受付準備中と表示しています。M案に送信フォームや仮の連絡先は設置していません。

## 確認した範囲

- Windows版 Chromeで6ページのHTMLをローカルファイルとして開き、1440×900、390×844、320×640、844×390、768×1024で表示と操作を確認しました。1440×900と390×844は全ページの初期画面を目視でも確認しました。
- 6ページの71リンクとCSS・JavaScriptの4ファイルへの相対参照、ヘッダーでの回遊、HOMEの5つの詳細リンクと理念へのスクロール、Activity・Works・Contactのページ内導線、全ページの先頭へ戻る操作を確認しました。横はみ出し、JavaScriptの実行時エラー、M案の表示時の自動外部通信は検出されませんでした。
- Worksの画像6点について、画像の表示、寸法と代替テキスト、ZIP展開後の読み込みを確認しました。
- reduced-motion を有効にした状態で、全ページのアニメーションとスムーズスクロールが抑制されることを確認しました。JavaScriptを無効にした390px幅でも全ページのメニューリンクを表示できました。
- ZIPを展開した別フォルダから Windows版 Edge で6ページを開き、1280×900と390×844でのナビゲーションを確認しました。
- ブラウザの表示幅を変えた検証です。スマートフォン実機、Safari、スクリーンリーダーでの確認は行っていません。

