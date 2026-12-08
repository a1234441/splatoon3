# 4ルール仕様・戦術の根拠監査 v1
2026-12-09。公式、国内攻略検証、海外Wiki、指定noteを再確認。引用せず要点を独自に記述。攻略条件は共通理論から導いた仮説であり、資料の記述そのものや上位勢の実測結果ではない。

|ID|資料|取得範囲・利用|
|---|---|---|
|R01|[任天堂：オンラインプレイ](https://www.nintendo.com/jp/topics/article/11936118-ea99-4bb7-b960-1cba7ef311a5)|本文。4ルールの目的|
|R02|[任天堂：ガチキング](https://www.nintendo.com/jp/bankara-king/index.html)|検索抜粋。基本ルール・アサリ得点|
|R03|[エリア仕様](https://wikiwiki.jp/splatoon3mix/ガチエリア)|検索抜粋。二エリア、ペナルティ、延長。本文取得不完全|
|R04|[エリア指南](https://wikiwiki.jp/splatoon3mix/バンカラマッチ指南/ガチエリア指南)|本文。固定目標と確保後の戦力配分|
|R05|[ヤグラ仕様](https://wikiwiki.jp/splatoon3mix/ガチヤグラ)|本文。関門・確保・乗車・延長|
|R06|[ヤグラ指南](https://wikiwiki.jp/splatoon3mix/バンカラマッチ指南/ガチヤグラ指南)|本文。通常乗車と関門・範囲攻撃|
|R07|[ホコ仕様](https://wikiwiki.jp/splatoon3mix/ガチホコバトル)|本文一部。延長、位置、SP、関門|
|R08|[ホコ指南](https://wikiwiki.jp/splatoon3mix/バンカラマッチ指南/ガチホコバトル指南)|本文一部。初動割りと爆発|
|R09|[アサリ仕様](https://wikiwiki.jp/splatoon3mix/ガチアサリ)|本文。投入量、開門時間、反撃、延長|
|R10|[アサリ指南](https://wikiwiki.jp/splatoon3mix/バンカラマッチ指南/ガチアサリ指南)|本文一部。資源と協力|
|R11|[Inkipedia Overtime](https://splatoonwiki.org/wiki/Overtime)|本文。延長比較、異記述あり|
|R12|[Inkipedia Splat Zones](https://splatoonwiki.org/wiki/Splat_Zones)|本文。進行速度、ペナルティ、延長|
|R13|[Inkipedia Rainmaker](https://splatoonwiki.org/wiki/Rainmaker)|本文一部。延長と保持|
|R14|[Inkipedia Clam Blitz](https://splatoonwiki.org/wiki/Clam_Blitz)|本文一部。延長・自動SP、8個生成|
|R15|[えるっち指定note](https://note.com/erutti/n/n3f54a5350ee7)|本文。重要地点・前線、キルの価値。キル絶対視・マップ完全対称の一般化は不採用|
|R16|[エクスロ](https://wikiwiki.jp/splatoon3mix/ブキ/エクスプロッシャー)|検索抜粋。キット・曲射・着弾|
|R17|[スクネオ](https://wikiwiki.jp/splatoon3mix/ブキ/スクリュースロッシャーネオ)|検索抜粋。キット・センサー|
|R18|[スロッシャー属](https://wikiwiki.jp/splatoon3mix/ブキ/スロッシャー属)|検索抜粋。性能差。数値採用なし|
|R19|[ルール関与解説動画](https://www.youtube.com/watch?v=aSI-2Y1RIyI)|E1検索概要のみ。映像・字幕未取得|

## 仕様の不一致・保留
- エリア：日本語Wikiのペナルティ丸めの説明とInkipediaの式（初回補正、丸め）が異なる。表示値pを使用し、発生時の厳密式を採用しない。0.6秒/単位はInkipedia掲載値であり実測未実施。中立化と全確保を区別。
- ヤグラ：通常区間の複数乗車で速度増加なし、関門は短縮。確保と実際の乗車、停止、中立を区別。相乗りの直前確保側に注意。
- ホコ：日本語Wikiは直前のホコ喪失・関門突破から15秒以内という条件を記載。Inkipediaは通常時間終了/関門突破後の再取得10秒という表記があり、起算点・例外を含む整合性未検証。正確な残り猶予を固定せず、HUD・実ゲーム検証へ。保持タイマーと試合時間を分離。
- アサリ：モード別Inkipediaと日本語Wikiは無得点特殊延長3分、総合Overtimeページには5分という異記述がある。モード別の3分を有力候補とし確定値での指示は保留。日本語Wikiでは終了直前の開門演出・過去パッチの延長不具合を記載。優勢側の追加投入、閉門、ガチアサリ消失などを条件として扱う。
- ブキ：パッチ数値、ダメージ、硬直、射程、SPとの相互作用は未実測。使用2ブキのキットは暫定範囲維持。
- 動画は1件の概要を取得しただけ。E3新規0。XP5000の実証ではない。
