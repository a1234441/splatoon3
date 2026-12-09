# Splatoon 3 戦術知識ベース

勝つための行動選択を体系化する研究。XP5000を目標とするが保証しない。

## 使用ブキ（現行）
エクスプロッシャー無印のみ（v37から一旦集中）。スクネオの自操作研究は休止、既存資料は履歴保持。キャンピングシェルターは敵/味方対策のみ。[詳細と履歴の扱い](knowledge/weapon-scope.md)。

## EX無印・意思決定の批判的照合 v41（現行補遺）
- **[新意思決定 v41](knowledge/ex-decision-v41.md)**・[研究報告](research/ex-decision-audit-v41.md)・[20資料](research/ex-vod-sources-v41.json)・[時刻付き自己解説3局面](research/ex-vod-text-events-v41.json)・[20構成反例](research/ex-decision-counterexamples-v41.json)・[映像観察仕様](research/ex-vod-protocol-v41.json)・[進捗](research/ex-completion-v41.json)
- ダイナモン本人インタビュー、EX関連ライブ、SPIXコーチング、他ブキの自己解説・既存理論を区別。事前準備＋大局/射撃の二層ループ＋緊急割込み＋失敗時分岐へ更新。ライブ本編未取得、E3=0。実機0/1200。理論と実際の映像一致率は未確認。

## EX無印・全体意思決定と統合 v40（暫定教科書）
- **[試合中の意思決定・短縮版](knowledge/ex-decision-v40.md)** ／ **[実戦攻略教科書 v40](knowledge/ex-handbook-v40.md)**
- [上位者解説・VOD取得監査](research/ex-vod-review-v40.md)・[資料台帳](research/ex-vod-evidence-v40.json)・[735 ID・25原理・36競合の意思決定索引](research/ex-decision-index-v40.json)・[進捗](research/ex-completion-v40.json)

目的→邪魔→位置→手段→更新の5問。雨は打開・抑えの領域制御。上位者自己申告の公開説明とVOD章情報を照合したが本編取得失敗、E3=0。実機0/1200。暫定統合版であり最終実証は未完。

## EX専用・検証前5項目 v39（研究補遺）
- [検証前研究報告](research/ex-prevalidation-v39.md)・[100地形の7局面・6条件](knowledge/maps/ex-prevalidation-v39.json)
- [エリア](knowledge/maps/ex-zones-v39.md)・[ヤグラ](knowledge/maps/ex-tower-v39.md)・[ホコ](knowledge/maps/ex-rainmaker-v39.md)・[アサリ](knowledge/maps/ex-clam-v39.md)
- [偏差計算](research/ex-aim-v39.json)・[再現コード](tools/ex_prevalidation_v39.js)・[進捗](research/ex-completion-v39.json)

雨は打開・抑えの領域制御。ギア研究除外。①②③⑤⑥の検証前設計を作成。実機・上位帯映像・最終統合はユーザー指定で後工程。E3=0、実機0/1200。安全・射線・現行地形・最適性の実証ではない。

## EX専用残8項目の統合 v38（暫定教科書・履歴）
- **[EX専用実戦教科書 v38](knowledge/ex-handbook-v38.md)**
- [研究報告](research/ex-remaining-v38.md)・[全100地形](knowledge/maps/ex-stage-index-v38.json)・[実機1200 ID](research/field-validation-ex-v38.json)・[114根拠不足の区分](research/ex-evidence-disposition-v38.json)・[進捗](research/ex-completion-v38.json)
- [雨・メイン計算](research/ex-weapon-models-v38.json)・[再現コード](tools/ex_remaining_v38.js)

ギア構成最適化はユーザー指定により対象外。8項目の設計・資料統合を実施。実機0/1200、映像E3=0。現行の地形・射線・投擲・勝率を検証済みとはしない。

## EX専用・野良Xマッチの役割変更 v37（履歴）
- [研究報告・24局面](research/ex-solo-queue-v37.md)・[援護条件](research/ex-ally-damage-v37.json)・[局面カード](research/ex-role-cases-v37.json)・[再現コード](tools/ex_solo_queue_v37.js)
- **[EX専用実戦教科書 v37](knowledge/ex-handbook-v37.md)**（旧版）

EXの単独撃破と味方命中時を1620条件で比較。味方依存と独立利益、人数差、4ルールの役割変更を整理。実機・映像検証ではない。

## 部分観測・索敵・奇襲対策 v36（履歴）
- [研究報告](research/partial-observation-v36.md)・[幾何集計](research/partial-observation-geometry-v36.json)・[センサー条件](research/sensor-decision-v36.json)・[再現コード](tools/partial_observation_v36.js)

20カード、未知敵1〜3人の242912仮定条件。退避経路全体で敵の拡大攻撃円を比較。センサー予算・情報時間1080条件。実機・映像検証ではない。

## 敵行動誘導・攻撃対象 v35（履歴）
- [研究報告](research/enemy-induction-v35.md)・[経路条件](research/induction-route-v35.json)・[ダメージ条件](research/induction-damage-v35.json)・[再現コード](tools/enemy_induction_v35.js)

ホコ複数関門候補34側の1836仮定条件で最早到着の遅延を比較。直接ダメージ810条件。閉鎖・速度・経路・飛行時間は仮定であり実機検証ではない。

## 複数長射程・ヘイト変換 v34（履歴）
- [研究報告](research/multi-threat-attention-v34.md)・[複数敵位置集計](research/multi-threat-v34.json)・[ヘイト条件格子](research/attention-window-v34.json)・[再現コード](tools/multi_threat_attention_v34.js)

v33の20カードに異なる仮想敵2地点を組み合わせ19,440条件（77,760地点評価枠）。全4点中心弾道成立の代替に最小余裕改善2,556、単独改善だが最小余裕悪化1,512。ヘイト変換は合成1944条件、候補120。仮想位置・射程・時間であり、実機・映像検証に加算しない。

## 敵位置・射撃離脱・ギア・SPの条件比較 v33（履歴）
- [v33研究報告](research/action-position-progress-v33.md)
- [射撃離脱時間・ギア・SP台帳](research/action-window-gear-v33.json)・[敵位置別候補](research/position-choice-v33.json)・[再現コード](tools/action_window_gear_v33.js)

20曲射候補・60離脱候補で5400発数別時間条件、敵位置954シナリオ・3816候補評価、ギア272配分・3264予算比較、SP80条件。現行ブキの公開性能表に基づく仮定計算であり、実測ではない。元の1200検証・E3は0のまま。敵位置・立位・衝突・時間の仮定を明記。

## 地形・目的地点の公開データ分析 v31–v32（履歴）
- [v32 地形・関門時間の分析結果](research/landmark-progress-v32.md)・[関門時間・ホコ候補台帳](research/objective-timing-v32.json)
- [エリア高さ感度 前半](research/zone-height-screen-v32-a.json)・[中間](research/zone-height-screen-v32-b.json)・[後半](research/zone-height-screen-v32-c.json)
- [v31計算報告](research/landmark-progress-v31.md)・[100地形・1200旧ID索引](research/landmark-index-v31.json)
- [アサリ](research/landmark-analysis-v31-clam.json)・[ヤグラ](research/landmark-analysis-v31-tower.json)・[ホコ](research/landmark-analysis-v31-rainmaker.json)・[エリア](research/landmark-analysis-v31-zones.json)

v31は1190参照点・2940距離組・324投影組・16112弾道条件。v32はエリア25地形1620高さ仮定、距離下界改善311/324組。ヤグラ23地形の旧時間と関門値を照合し一致18、相違5、資料なし2。102関門の条件付き時間モデル。ホコ50側の距離候補比較。旧P/L/R登録は未確認、実効射線0/400・移動0/600・目的地点0/200・E3=0を維持。実測とは区別する。

## 統合実戦教科書 v30（旧2ブキ版・履歴）
- [実戦用攻略教科書 v30](knowledge/field-handbook-v30.md)
- [735原文・65クラスタ・25判断原理の統合台帳](research/operational-integration-v30.json)
- [36競合・誤用防止の条件](research/decision-conflicts-v30.json)
- [統合報告・根拠不足の採否・範囲](research/integration-review-v30.md)

v21〜v29の修正を本体に反映。根拠不足114件の採否を個別記録（仮説86、条件への修正22、対象外6）。旧休止25＋追加自操作除外10、残700件は対象・限定参照（うち21限定、7既存ビーコン対策）。歴史上の外部照合710/710を維持。65クラスタ→25原理は編集上の統合であり全意味同値性の証明ではない。実戦効果未実証、E3=0、射線0/400・移動0/600・目的地点0/200。

## 全710規則の個別外部照合完了 v29（履歴）
- [全735 IDの統合根拠索引](research/rule-evidence-consolidated-v29.json)
- [v28 A/B群118件](research/rule-evidence-audit-v28.json)・[v29 C群79件](research/rule-evidence-audit-v29.json)
- [全体結果・修正事項・残工程](research/evidence-review-v28-v29.md)

今回197件、累計個別照合実施710/710、未照合0、自操作休止25。全体の内訳は部分整合537、機構のみ59、直接根拠不足114。原文735 ID・照合710 IDの重複0、v21–v29の原文フィールド不一致0、同差分の出典ID未定義0。これは外部資料照合の完了であり戦術の実証完了ではない。旧キャンプ自操作の混在は別途再分類。E3=0、実効射線0/400・移動0/600・目的地点0/200。教科書本体v18を維持、補遺の統合・全意味同値検証は別工程。

## 4ルール・対象ブキ固有戦術 v27（履歴）
- [72規則の個別照合台帳](research/rule-evidence-audit-v27.json)
- [ルール・ブキ固有戦術の修正と残件](research/evidence-review-v27.md)

新規72件（部分整合55、機構のみ11、直接根拠不足6）、累計個別照合実施513/710、未照合197（A16/B102/C79、D/E/Fは未照合0）、自操作休止25。エリア中立化・ヤグラ支配・ホコ関門・アサリ開門と延長を区別。E3=0、射線0/400・経路0/600・目的地点0/200。教科書本体v18を維持。支持確定数ではない。

## 防衛範囲・打開・再合流・SP v26（履歴）
- [63規則の個別照合台帳](research/rule-evidence-audit-v26.json)
- [戦術修正・SP同期・根拠不足](research/evidence-review-v26.md)

新規63件（部分整合54、機構のみ1、直接根拠不足8）、累計個別照合実施441/710、未照合269、自操作休止25。SP同期と編成依存の温存、手前処理、退避と占有、複数入口対応を区別。E3=0、射線0/400・経路0/600・目的地点0/200。教科書本体v18を維持。支持確定数ではない。

## 初動・均衡・抑えの個別照合 v25（履歴）
- [76規則の個別照合台帳](research/rule-evidence-audit-v25.json)
- [戦術修正・根拠不足](research/evidence-review-v25.md)

新規76件（部分整合59、直接根拠不足17）、累計個別照合実施378/710、未照合332、自操作休止25。塗り返しと敵SP蓄積、エリアの自動進行、KO期限と遠隔作用、緊急塗りを区別。E3=0、射線0/400・経路0/600・目的地点0/200。教科書本体v18を維持。支持確定数ではない。

## 潜伏・適応・塗り・インク・初動 v24（履歴）
- [77規則の個別照合台帳](research/rule-evidence-audit-v24.json)
- [戦術修正・インク回復・根拠不足](research/evidence-review-v24.md)

新規77件（部分整合44、機構のみ10、直接根拠不足23）、累計個別照合実施302/710、未照合408、自操作休止25。旧キャンプ自操作混在3件を現行EX/SC戦術から除外候補と明記、分母は維持。E3=0、射線0/400・経路0/600・目的地点0/200。教科書本体v18を維持。支持確定数ではない。

## 視点・局所戦力・攻撃対象・着弾予測 v23（履歴）
- [60規則の個別照合台帳](research/rule-evidence-audit-v23.json)
- [戦術修正・根拠不足の記録](research/evidence-review-v23.md)

新規60件（部分整合45、機構のみ5、直接根拠不足10）、累計個別照合実施225/710、未照合485、自操作休止25。根拠不足10件は照合実施済みだが支持未確認。E3=0、射線0/400・経路0/600・目的地点0/200。v18教科書を維持。

## 索敵・相対射程・援護・ヘイトの個別監査 v22（履歴）
- [71規則の個別根拠台帳](research/rule-evidence-audit-v22.json)
- [局所意味監査・実戦判断・映像探索](research/evidence-review-v22.md)

新規71件（部分整合57、機構のみ14）、累計個別外部照合165/710、残545、自操作休止25。局所意味監査10組。XP3036エクス対ラピエリの本人説明を検索本文で確認（実績自己申告・映像未取得）。E3=0、実効射線0/400・経路0/600・目的地点0/200。v18教科書を維持、v21・v22補遺を優先。累計は戦術の妥当性確定数ではない。

## 勝敗期限・復帰の個別監査と競技事例 v21（履歴）
- [54規則の個別根拠台帳](research/rule-evidence-audit-v21.json)
- [意味重複・資料矛盾・競技事例・映像取得監査](research/evidence-review-v21.md)

v20の40 IDに新規54 IDの部分照合を追加、累計94/710・残616・自操作休止25。9組の局所意味監査、競技記事5事例、映像・実績候補6資料。E3=0（映像本編未取得）、実効射線0/400・移動0/600・目的地点0/200。実戦教科書本体はv18。v21の個別台帳はv20索引への追加差分であり原文IDを変更しない。

## 外部根拠の全ID索引・上位者対談 v20（履歴）
- [本文照合と実戦判断の差分](research/evidence-review-v20.md)
- [735規則・65クラスタの根拠索引](research/rule-evidence-index-v20.json)

全735 IDの候補索引、公開7本文・30個別部分照合（v19と合算40 ID）、個別残670、自操作休止25。E3=0、実測0のまま。

## 外部根拠・検証優先順位 v19
- [根拠照合・20曲射候補の再選別・検証手順](research/field-evidence-triage-v19.md)
- [全100地形・1200検証IDの作業束](research/field-triage-v19.json)

公開本文10限定照合、曲射20方向の既存モデルの再選別、全1200 IDの地形別束ね。実効射線0/400・移動0/600・目的地点0/200、映像E3=0。実戦用教科書本体はv18。

## 実戦用教科書・意味統合 v18（履歴、v30を優先）
- [旧実戦用教科書：5問で一手を決める](knowledge/field-handbook-v18.md)
- [65クラスタ→10判断体系の索引](research/semantic-cluster-index-v18.json)
- [735規則の原文・個別注記対応 A75](research/semantic-rule-index-v18-a.json) / [B150](research/semantic-rule-index-v18-b.json) / [C220](research/semantic-rule-index-v18-c.json) / [D76](research/semantic-rule-index-v18-d.json) / [E92](research/semantic-rule-index-v18-e.json) / [F122](research/semantic-rule-index-v18-f.json)
- [24判断競合・観測条件・解決・例外](research/decision-conflicts-v18.json)

原文735/735を正規化内容照合、重複ID0・欠落0・不一致0。資料IDと戦術IDを区別、M01–16の中断欄なしを保持、v10上書き63件を保存。65クラスタを意味上の機能により10体系へルーティングし、5問・4ルール×3状態・2ブキの実戦用候補をまとめた。24競合は43原文IDに接続、全意味等価・全外部出典・実戦勝率の証明ではない。元射線0/400、歩行実測0/600、目的地点0/200、映像E3=0は未完。

## 勝敗への変換・個別監査 v17（保持）
- [実戦判断・ヘイト・相対射程・終盤](knowledge/field-decision-v17.md)
- [行動比較コード](tools/action_compare_v17.js) / [23人工条件テスト](research/action-compare-tests-v17.json)
- [優先判断・復帰・SPの75個別監査](research/priority-individual-audit-v17.json)

4ルールの延長条件を公式・検証資料から確認し、直接作用と味方利用の時間、行動不能後の既発射効果、共通シナリオ・期限での複数行動比較を整備。従来A群75原文を個別照合し観測・判断・反例を記録、他660件はv2個別注記保持。735件すべてに個別注記があるが、全意味同値性・全外部根拠・実戦効果の確認ではない。元実効射線0/400、歩行実測0/600、目的地点0/200、映像E3=0。近似計算の追加だけで実測に代えない。

## 弾道根拠・共通照準 v16（保持）
- [研究成果・限界](research/projectile-physics-progress-v16.md)
- [修正弾道コード](tools/projectile_physics_v16.js) / [64数学検査](research/projectile-physics-tests-v16.json)
- [11,232再計算 前半](research/revised-arc-screen-v16-a.json) / [後半](research/revised-arc-screen-v16-b.json)
- [改訂20候補・60退避端点](knowledge/maps/revised-arc-cards-v16.json)
- [共通照準コード](tools/shared_aim_v16.js) / [25,284角度サンプル](research/shared-aim-v16.json)

EX地上初速1.4105を公開資料から優先仮定へ変更（旧2.0と資料間矛盾を保持）。EX旧候補6を降格、新10方向、SC10方向維持。共通高さ84組、共通角の仮誤差.25/.5/1で6/10/24組。実機軌道・命中・照準の確定ではない。Sendou assets全ツリーで指定メッシュ拡張子0件。全地形衝突メッシュ未取得。元射線0/400・経路0/600・目的地点0/200・映像E3=0。

## 遮蔽物・曲射統合 v15（保持・候補順位はv16優先）
- [研究結果・制約](research/partial-arc-progress-v15.md)
- [弾道交差コード](tools/partial_arc_screen_v15.js) / [6合成テスト](research/partial-arc-tests-v15.json)
- [936条件前半](research/partial-arc-screen-v15-a.json) / [後半](research/partial-arc-screen-v15-b.json)
- [高さ144条件](research/arc-sensitivity-v15.json) / [物理解釈576条件](research/arc-physics-sensitivity-v15.json)
- [世界座標付き16候補カード・48退避端点](knowledge/maps/arc-candidate-cards-v15.json)

登録bunkerに交差する直線から部分遮蔽物を回避する弾道288条件、任意45F/45度フィルタ32。16方向の高さ・物理感度を追加検査。SC4方向が4仮定×9高さ全て通過（ナンプラー・海女美）。EX6方向は別初速仮定で通らず物理同定が必要。実機での攻撃・安全・歩行は保証しない。旧アンカー同一性未確認、元射線0/400、経路0/600、目的地点0/200、映像E3=0。

## ゲーム座標・部分遮蔽物検証 v14（保持）
- [新しい公開座標資料・計算・限界](research/sendou-world-progress-v14.md) / [100地形・22別状態・200カードID索引](research/sendou-index-v14.json)
- [アサリ371点（前半）](research/sendou-clam-v14-a.json) / [後半](research/sendou-clam-v14-b.json)
- [ヤグラ50経路（前半）](research/sendou-tower-v14-a.json) / [後半](research/sendou-tower-v14-b.json)
- [ホコ84関門（前半）](research/sendou-rainmaker-v14-a.json) / [後半](research/sendou-rainmaker-v14-b.json)
- [エリアと遮蔽物（前半）](research/sendou-zones-v14-a.json) / [後半](research/sendou-zones-v14-b.json)
- [可動状態12](research/sendou-states-v14-a.json) / [10](research/sendou-states-v14-b.json)
- [部分遮蔽物検査コード](tools/partial_bunker_screen_v14.js) / [18テスト](research/partial-bunker-tests-v14.json) / [実座標ベース仮想線分前半](research/partial-bunker-screen-v14-a.json)・[後半](research/partial-bunker-screen-v14-b.json)

Sendou.inkの公開データ基本100/100＋22別状態を取得、アサリ座標25/25・371点、ヤグラ50経路1,004経路点・142関門、ホコ84関門、エリア30画面ポリゴン。地形名照合100/100、旧ヤグラ関門図面22一致・3差。アサリ座標点間2,112組×3仮定高さの部分bunker交差検査（78組で1以上の交差、56組で全3高さ交差）。実機射線・歩行・世界地形の衝突メッシュとは異なる。元の実効射線0/400・経路0/600・目的地点0/200・映像E3=0。旧アンカーの座標同一性未確認。新公開座標の数値を旧目視推定より優先候補とする。

## 地形・攻防時間統合 v13（保持）
- [進捗と適用条件](research/objective-tactics-progress-v13.md)
- [全100地形・117状態の目的地点データ](research/objective-geometry-v13.json) / [200攻略カードへの統合](knowledge/maps/objective-tactics-v13.json)
- [ヤグラ25地形の関門照合](research/tower-count-audit-v13.json)
- [交戦時間モデル](tools/engagement_window_v13.js) / [24条件テスト・90仮定射撃列](research/engagement-window-v13.json)

全地形の投影値を既存カードにIDで接続。ヤグラ25地形の資料比較は16一致・7差・2未収録。平面中心の距離に基づく分担仮説、相対射程と接近・離脱条件の計算を追加。実地形座標登録・射線・経路は未確認。実効射線0/400、経路実測0/600、目的地点0/200、映像E3=0。通常アサリ座標1/25。暫定設計であり実戦最適性を保証しない。

## 縮尺図面分析 v12（保持）
- [100/100投影データ進捗・限界](research/blueprint-progress-v12.md) / [全100 ID索引](research/blueprint-index-v12.json)
- [ヤグラ25・28図面・107関門区間](research/blueprint-tower-v12.json)
- [アサリ25・30図面・150距離](research/blueprint-clams-v12.json)
- [ゴンズイエリア補完・間接縮尺・アサリ10資源点](research/blueprint-gonzui-zones-v12.json)

全4ルール各25地形、投影距離登録100/100（直接目盛り98、間接推定2）、状態等117レコード。現行版・立位・射線・移動時間の確認ではない。実効射線0/400、経路実測0/600、目的地点0/200、映像観察E3=0。

## 縮尺図面分析 v11（履歴）
- [49/100地形の進捗・攻略上の意味・残51](research/blueprint-progress-v11.md)
- [ホコ19追加・23状態PDF・101区間](research/blueprint-rainmaker-v11.json) / [前回6地形・24区間](research/blueprint-distances-v10.json)
- [エリア24地形・29状態PDF・区画外接範囲と距離](research/blueprint-zones-v11.json)

ホコ25/25、エリア24/25、ヤグラ・アサリ各0/25。縮尺付き図面の投影距離の概算であり、現行地形・立位・射線・移動の確定ではない。ゴンズイエリアの誤リンクを除外。実効射線0/400、経路実測0/600、目的地点0/200、映像観察E3=0。

## 実戦判断教科書・横断監査 v10（保持）
- [実戦判断教科書 v10（暫定統合版）](knowledge/field-handbook-v10.md)
- [9研究項目の完了・未完台帳](research/completion-status-v10.md)
- [全200攻略カードの図面参照統合](knowledge/maps/anchored-cards-v10.json) / [実効射線400・経路600・目的地点200の未検証台帳](research/field-validation-queue-v10.json)
- [縮尺付き6地形・24水平距離](research/blueprint-distances-v10.json)
- [735規則・100地形・200カードの構造監査](research/structural-audit-v10.json) / [63規則の個別再監査](research/flagged-rule-audit-v10.md)
- [敵3応答の行動判定コード](tools/decision_branch_v10.js) / [64仮定条件検査](research/decision-branch-tests-v10.json)

735原文ID突合、重複ID0、63規則の観測・適用範囲修正、100地形・200カードの参照統合、ホコ6図面の24区間水平距離概算、2ブキ×4ルール×8ケースの論理検査64/64。実効射線0/400、経路実測0/600、目的地点検証0/200、映像観察E3=0。縮尺図残94・現行地形照合・全規則の出典と意味同値性・映像・3D衝突情報は未完。暫定教科書であり実戦最適性・XPを保証しない。

## 弾道・時間窓の検証 v9（保持する計算モデル）
- [内部パラメータと弾道・射撃判断・公開解説の照合](research/projectile-tactics-v9.md)
- [弾道計算コード](tools/projectile_model_v9.js) / [計算78条件・21検査](research/projectile-model-results-v9.json)

公開1200パラメータ原本をEX/SCで確認し、1130との差分を照合。静止射手の近似弾道をフレームごとの二次式で求めるモデルを作成、60距離高低差条件・18仮想遮蔽物条件を計算し21検査通過。高弾道では初弾の結果確認と最速連射が両立しない場合を特定。XP自己申告の公開動画説明5件を確認（映像本体未取得）。計算は実機計測ではない。地形候補100/100、実効射線0/400、移動実測0/600、E3新規0。

## 地形参照具体化 v8（現行地形候補）
- [残37地形・74ブキ別攻略候補](knowledge/maps/anchored-tactics-v8.md)
- [全100地形の参照進捗](research/anchor-progress-v8.md)

外部番号付き図面94/100、正しい別俯瞰図への独自参照6/100、参照付き候補合計100/100・200/200ブキ別。今回は31外部番号＋6独自参照を追加。M07-H・M24-Cのルール不一致図面を除外、M12全4は外部番号なしの別資料。独自番号の座標は目視概算であり世界座標ではない。実効射線0/400・経路0/600・E3新規0、現行版照合は未完。次は状態別の実効射線・退路と実戦映像を優先。

## 番号付き地形具体化 v7（履歴）
- [追加23地形・46ブキ別判断](knowledge/maps/anchored-tactics-v7.md)
- [追加29地形・58ブキ別判断](knowledge/maps/anchored-tactics-v7-b02.md)
- [全100地形の番号付き図面進捗](research/anchor-progress-v7.md)

累計63/100地形・126ブキ別候補（今回52地形・104ブキ別追加）。実画像に存在する番号と地形の関係を独立照合。版違いを記録（ナンプラーヤグラの関門、クサヤホコの72/73表示など）。Ver.9.3.0のスポーンジャンプ時のアーマー修正により旧時間線を安全範囲として採用しない。画像上の番号は実機の射線・通行可否を保証しない。残37、実効射線0/400・経路0/600・E3新規0。M07-Hの画像はルール不一致疑いで除外。

## 立ち回り・地形具体化 v6（履歴）
- [実際の番号付き図面11地形・2ブキ22条件付き判断](knowledge/maps/anchored-tactics-v6.md)
- [一手ごとの立ち回り・ダメージ・距離・視点](knowledge/weapons/micro-tactics-v6.md)
- [本文・画像の根拠確認](research/tactics-evidence-v6.md)
- [オフライン条件検査](tools/check_action_v6.js) / [仮定値テスト18/18](research/action-check-tests-v6.json)

実画像を今回新たに11枚閲覧（既存100地形の独立資料、7枚は版付き・4枚は版不明）。出典の番号による位置参照と2ブキの行動を具体化。ゴンズイ・マテガイのヤグラ進行表示、距離単位・4ステージの高低差例、EXの直撃/爆風・SCの渦/直撃の違いを照合。マンタ・デカラインでエリアを直接見ず確保できるというプレイヤー報告を採用（S+自己報告、位置未確定）。試し撃ちライン単位に速度を換算した短射程接近モデル、残HP別の次弾選択、射撃/着弾/回復の視点更新を追加。18テストは手入力の仮定値による論理条件検査であり、実戦/射線計測ではない。
従来の100地形・200攻略草案は保持。全400実効射線・600経路の実測は引き続き0、番号とv5座標の対応・現行版全地形・実戦映像・3Dデータは未検証。E3新規0。敵ブキは相対射程3分類、キャンプ自操作なし。

## 優先1–5：性能・射程差・位置依存・マップ別草案（現行）
- [2ブキ性能台帳（Ver.12.0.1基準）](knowledge/weapons/performance-v1.md)
- [射程差3分類と敵の位置・味方編成による立ち回り](knowledge/weapons/range-position-v1.md)
- [エリア25×2](knowledge/maps/zones-range-v2.md) / [ヤグラ25×2](knowledge/maps/tower-range-v2.md) / [ホコ25×2](knowledge/maps/rainmaker-range-v2.md) / [アサリ25×2](knowledge/maps/clams-range-v2.md)
- [全100画像取得先台帳](research/map-image-manifest-v3.json)
- [最新画像・地点監査進捗（全100地形）](research/map-progress-v5.md)
- [全100地形の位置・射線・経路データv5](knowledge/maps/all-layout-position-v5.json)
- [位置・時間による立ち回りv5](knowledge/maps/position-policy-v5.md)
- [全200種類の条件付き攻略カード](knowledge/maps/tactical-cards-v5.json)
- [マヒマヒ全4ルール水位前後を含む第5回画像監査](research/map-position-audit-v3-b05.md)
- [旧実画像監査11地形](research/map-image-audit-v2.md)

敵ブキは自分より長い・同程度・短いの3分類を基本とし、敵の現在地・候補強ポジ・射線・接近時間を組み合わせる。敵ブキの全種類の詳細分類は不要。使用2ブキの公開性能・変更履歴を確認して台帳化、実測でのみ確定できる硬直・弾道・着弾を明示。全100地形に敵長射程の複数位置候補、短射程の接近候補、2ブキ別作用位置を付加（200攻略草案）。画像取得先100/100、実画像閲覧100/100（全4ルール各25）、画像座標候補100/100。マヒマヒ4ルール×水位2状態の画像を別登録。200攻略カードに初動・L1/L2・長射程不在・同程度・短射程・攻撃・抑え・打開・復帰・中断を追加（既存地形記述と共通理論からの条件付き生成）。全100地形の相互攻撃400組・移動経路600組を登録、全て可否UNKNOWN。世界座標・射出範囲・攻撃辺・移動/着弾時間の完全照合0/100、詳細攻略の検証0/200。次は画像と現行実地形・高さ・射線・時間の照合。全画像閲覧は代替取得で完了したが実機データと実戦映像が必要。

## 全マップ×4ルール v1（文章地形・戦術候補）
- [100地形ID台帳・スポーンと可動状態](knowledge/maps/registry-v1.md)
- [エリア25](knowledge/maps/zones-v1.md) / [ヤグラ25](knowledge/maps/tower-v1.md) / [ホコ25](knowledge/maps/rainmaker-v1.md) / [アサリ25](knowledge/maps/clams-v1.md)
- [マップ資料台帳](research/map-evidence-v1.md)

25ステージ×4ルールの100独立地形IDを登録、ルール固有の文章情報100件と条件付き位置・攻防候補を作成。地形画像の閲覧は100件（完全照合は未完）、スポーン座標・射出範囲・射線・移動時間の実測、2ブキの着弾検証と実戦検証は未完。デカラインエリアの射出範囲差は文章情報を取得。可動ギミックは状態別に管理。全季節のXマッチ採用状況の確定ではない。

## 4ルールの具体化 v1
- [ルール横断・実行体系](knowledge/rules/README.md)
- [ガチエリア](knowledge/rules/zones-v1.md) / [ガチヤグラ](knowledge/rules/tower-v1.md) / [ガチホコ](knowledge/rules/rainmaker-v1.md) / [ガチアサリ](knowledge/rules/clams-v1.md)
- [ルール仕様・出典監査](research/rule-evidence-v1.md)

4ルールの条件付き設計版を作成。各12局面、合計48実行カード。旧P19の52規則を参照し、2ブキに適用。マップ座標・性能数値・映像・実戦勝率は未検証。延長・ペナルティの資料間差を明示し、確定できない値は保留。

## 共通理論 v3（最優先・現行設計版）
- [共通戦術教科書 v3](knowledge/unified-handbook-v3.md) — 勝利条件、情報、空間、資源、復帰、集団戦、交戦、行動選択、適応、SP、各段階、ルール・2ブキ入力
- [実行カードと16局面・18反例チェック](knowledge/decision-policy-v3.md) — 試合中の短い判断ループ、応答分岐、競合条件
- [65クラスタ→17モジュールの統合対応表](knowledge/cluster-crosswalk-v3.md) — 全735規則の参照を保持

735件の一次原文監査済み、65クラスタ全件を17判断モジュールへ統合。旧クラスタの例外と原文を保持。共通設計版の再構築は完了。意味同値性の完全判定・出典の全件照合・映像・勝率・個別ルール/マップ/武器性能の検証は未完。16局面と18反例は静的な設計例であり実戦結果ではない。

## 共通理論 v2（履歴・監査資料）
- [共通戦術教科書 v2](knowledge/unified-handbook-v2.md) — 目的・制約・応答、20原理、全段階、行動選択、個別攻略への入力仕様
- [12局面の実行用分岐カード](knowledge/decision-cases-v2.md)
- [全19SPの共通戦術表](knowledge/special-tactics-v1.md)
- [全735件の監査完了台帳・65統合クラスタ](research/audit-ledger-v2.md)
- [塗り・資源・初動・均衡突破の76規則監査](research/opening-resource-audit-v2.md)
- [抑え・打開の92規則監査](research/hold-break-audit-v2.md)
- [ルール・ブキの122規則監査](research/rule-weapon-audit-v2.md)
- [集団戦・対面・攻撃選択・駆け引きの実行補遺](knowledge/team-combat-v2.md)
- [P10–P14の220規則個別原文監査・14統合原理](research/team-combat-audit-v2.md)
- [情報・視点・地形・進退の実行補遺](knowledge/spatial-information-v2.md)
- [P02–P05の150規則個別原文監査・18統合原理](research/spatial-audit-v2.md)
- [優先75規則の原文監査・11統合クラスタ](research/priority-audit-v2.md)
- [追加資料](research/evidence-common-v2.md)

共通設計体系 v2 を作成。全735件の原文ID再確認済み。6監査ファイルで全735件を一次原文監査・65クラスタに条件付き統合し、ID集合一致・重複0・残件0を再取得で確認。Aの75件はクラスタ単位の条件確認、B–Fの660件はID別注記。P20のキャンプ専用25件は自操作休止。全件の独立知識性・出典・映像・勝率検証は未完。横断的な教科書はv3へ移行済み。過去の46規則クラスタ・16局所監査と重複するため加算しない。

## 統合版 v1（履歴）
- [統合戦術教科書 v1：20原理と一手の判断](knowledge/unified-handbook-v1.md)
- [試合中の行動判断カード v1](knowledge/action-cards-v1.md)
- [全735規則の体系別索引](knowledge/rule-crosswalk-v1.md)
- [代表12統合クラスタ](knowledge/merge-clusters-v1.md)
- [再調査・動画取得監査 batch08](research/evidence-b08.md)
- [動画取得・分析仕様](research/video-acquisition-v1.md) / [観察CSV](research/video-observation-template.csv) / [ローカル映像抽出](tools/extract_local_frames.py)

## 過去の知識・根拠
- [研究仕様と継続手順](research/protocol.md)
- [既存教科書v2（335登録規則）](archive/handbook-v2.md)
- [追加戦術知識v3 batch01（100候補）](knowledge/common-v3-b01.md)
- [資料台帳・動画取得監査](research/evidence-b01.md)

- [資料台帳 batch02・指定noteと海外資料](research/evidence-b02.md)
- [資料連動型追加候補 batch02（48件）](knowledge/common-v3-b02.md)
- [共通戦術理論の再整理](knowledge/theory-synthesis-b02.md)
- [資料収集方針（改訂）](research/source-strategy.md)

- [資料台帳 batch03・情報戦と経路](research/evidence-b03.md)
- [追加戦術知識 batch03（60候補）](knowledge/common-v3-b03.md)
- [理論深化・部分観測と時間比較](knowledge/theory-synthesis-b03.md)
- [模擬局面 batch03（8例）](research/cases-b03.md)

- [資料台帳 batch04・集団戦](research/evidence-b04.md)
- [追加戦術候補 batch04（48件）](knowledge/common-v3-b04.md)
- [動的支援ネットワーク・抑えの多層構造](knowledge/theory-synthesis-b04.md)
- [時間条件モデル内テスト（12例）](research/model-tests-b04.md)

- [資料台帳 batch05・野良と対面](research/evidence-b05.md)
- [追加戦術候補 batch05（48件）](knowledge/common-v3-b05.md)
- [野良Xマッチの選択理論](knowledge/theory-synthesis-b05.md)
- [行動競合の模擬局面（12例）](research/cases-b05.md)

- [資料台帳 batch06・地形と攻撃](research/evidence-b06.md)
- [追加戦術候補 batch06（48件）](knowledge/common-v3-b06.md)
- [位置・視点・照準・経路の同時選択](knowledge/theory-synthesis-b06.md)
- [地形・射撃の模擬局面（12件）](research/cases-b06.md)
- [既存規則8件の局所監査・修正（原文より優先）](research/audit-b06.md)

- [資料台帳 batch07・塗りと編成](research/evidence-b07.md)
- [追加戦術候補 batch07（48件）](knowledge/common-v3-b07.md)
- [塗りによる到達可能性・資源・交戦の理論](knowledge/theory-synthesis-b07.md)
- [単純化モデルのテスト（12件）](research/model-tests-b07.md)
- [塗り・人数戦の模擬局面（12件）](research/cases-b07.md)
- [既存規則8件の局所監査・修正（原文より優先）](research/audit-b07.md)

## 現在地
v2 335登録行 + v3 100候補 + batch02 48候補 + batch03 60候補 + batch04 48候補 + batch05 48候補 + batch06 48候補 + batch07 48候補 = 735登録行。全件が独立知識であるとは限らない。一次原文監査は全件完了。65クラスタを17モジュールに統合したv3を現行版とする。意味同値性の完全判定・根拠照合・映像検証は未完。batch06およびbatch07で既存各8件の局所監査を実施し、修正表を別管理。新規候補はE0、映像時刻付きのE3は0件。
batch08で全735件の主分類と20原理・代表12クラスタを作成。意味同一性の完全判定は未完。クラスタ間の主対応統合と判断手順v3は作成済み。件数拡張より統合・根拠・反例・具体的適用を優先。次担当はprotocolとevidenceを読み、未検証の候補を同じIDで更新する。追加資料は出典、取得レベル、対象ブキ、実績の根拠を記録する。
