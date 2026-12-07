# ∴やる O案「一本の線から」｜コンテンツ反映版

統合リポジトリを取得し、designs/O の [index.html](index.html) をブラウザで開いてください。全12ページのHTMLを収録しています。外部の作品サイトを開くときに限り、インターネット接続が必要です。

O案の原型は [original/O.html](original/O.html) に保存しています。コンテンツ反映版の掲載内容は、公式サイト YueniYaru-TUS/HomePage のローカル作業ツリーにある公開用ファイルを基準としました。

## ページと出典

| ページ | 参照元 | 反映内容 |
| --- | --- | --- |
| [HOME](index.html) | index.html、_content/site.json、_content/achievements.json | 公式の団体紹介、理念、活動の3軸、代表実績。O案の見出しやSVG、ページ内のEXPLORE・TOPを継承 |
| [About](about.html) | about.html | 理念、設立の背景、目指す場所、集まる人、学ぶ・試す・伝えるの循環、団体概要 |
| [Activity](activity.html) | activity.html | Learning・Meet Up・Tryの説明と取り組み例。検討段階の活動と活動記録・開催予定の準備状況を区別 |
| [Works](works.html) | achievements.html、_content/achievements.json、assets/achievements/ | 公開情報をもとにした4件の作品・分析詳細、講座修了6件、その他の経験4件、主要4指標、分析図表2点。団体の活動記録は準備中として掲載 |
| [News](news.html) | news.html、_content/news/ のカテゴリ | デザイン確認用の記事2件と、画像あり・なしの詳細ページ。カテゴリ絞り込みと未登録表示 |
| [Contact](contact.html) | connect/index.html、index.html | 学生向けと企業・社会人・団体向けの案内。相談種別によって変わる入力欄と入力確認、編集への戻り。送信機能なし |

## 実績詳細

- [学習塾向け業務管理システム](work-tutoring.html)
- [組織向けスケジュール管理システム](work-scheduling.html)
- [AI・データ分析を活用した経営改善提案](work-analytics.html)
- [全国Webコンテスト受賞作品「海水淡水化完遂計画」](work-webcontest.html)

公開成果物画像8点を元ファイルのまま保存しました。実績詳細では画像を選ぶと元サイズで表示できます。分析ページには公開データに基づく図表と数値を載せ、シミュレーションの前提を併記しています。証明書画像、内部資料、JSONの内部注記は収録範囲外です。

## NewsとContactの確認方法

- Newsの[画像付き記事](news-sample-event.html)と[画像なし記事](news-sample-report.html)はデザイン確認用です。ローカルにあったテスト投稿は掲載していません。「ブログ・note」を選ぶとカテゴリ内の空表示、[記事未登録のプレビュー](news.html?preview=empty)では一覧全体の空表示を確認できます。
- Contactでは学生・参加希望、社会人・企業・団体、その他の3種別を切り替えられます。見本の情報で入力し、「入力内容を確認する」から確認画面へ進めます。実際の連絡窓口は準備中です。入力内容の送信先とCMSは接続していません。

## 検証

- Windows版Microsoft Edgeで全12ページを1440 × 900、768 × 1024、390 × 844、320 × 640、844 × 390で開き、横はみ出し、画像の読み込みと比率、リンク、スクロールでの曲線の進行と接続点を確認しました。PC幅とスマートフォン幅の画面も目視しています。
- HOMEとモバイルメニューからの遷移、Newsのカテゴリ・詳細・空表示、Contactの3種別・入力チェック・確認・戻る操作、動きを減らす設定での全線表示を確認しました。
- 検証中のJavaScriptエラー、ページ内からのHTTPリクエストともに0件でした。受賞作品への外部リンクは別に到達を確認しました。
- スマートフォン実機、Safari、Firefox、スクリーンリーダーは未検証です。公式サイトと制作前のO案には手を加えず、公開・デプロイは行っていません。

