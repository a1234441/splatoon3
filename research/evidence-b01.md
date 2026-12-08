# 資料台帳・取得監査 batch 01 (2026-12-08)

E0=設計仮説、E1=タイトル・説明のみ、E2=公開本文・字幕部分・第三者解説、E3=実際の映像の時刻付き分析、E4=複数試合の反例検証。E2は正しい戦術である保証ではない。著作権上、全文転載はしない。

|ID|資料|状態|知識・限界|
|---|---|---|---|
|S101|[リオラ 場面別](https://glasp.co/youtube/lU85GkhN09s)|E2 部分字幕＋第三者要約|孤立時は安全離脱か奇襲、SP蓄積と即時援護の比較。要約部分を本人発言と混同しない|
|S102|[Hexen メロン分析](https://glasp.co/youtube/mixSqtlm01U)|E1 導入字幕のみ|上位ソロQ分析の候補。具体局面は未取得|
|S103|[メロンXP5000抑えの二次解説](https://gamers-info.net/pattern-of-win-melon/)|E2|エリアから離れて敵を遅延しSP消費を誘う。全ブキで敵陣へ行くべきとは導けない|
|S104|[索敵](https://w.atwiki.jp/splatoon3strategy/pages/50.html)|E2|確認対象を限定し、侵入時には近い潜伏敵を優先。自色＝安全は絶対ではない|
|S105|[任天堂 立ち回り](https://www.nintendo.com/jp/ichikara/av5ja/04.html)|E2|不利時の手前塗り・合流、反撃の準備|
|S106|[任天堂 ブキ選び](https://www.nintendo.com/jp/ichikara/av5ja/index.html)|E2|キャンプのパージによる前進・おとり利用|
|S107|[ジャンプ判断](https://zundamoch.com/articles/article58.html)|E2|安全な着地と退避ジャンプの価値。ステジャンなし絶対不可は過剰一般化として保留|
|S108|[ジャンプの仕様と用途](https://game8.jp/splatoon3/480126)|E2|着地危険・味方位置確認|
|S109|[エクスロ XP3036 マップ索敵](https://www.nicozon.net/watch/sm47112543)|E1 詳細な投稿者説明|着弾直後のマップ確認で次弾を更新。04:06から実戦3クリップ、未視聴。XPは自己申告|
|S110|[エクスロ XP2874 アサリ](https://www.nicozon.net/watch/sm47087414)|E1 詳細目次|孤立敵、得点資源、攻撃継続。03:25から実戦、未視聴。XP自己申告|
|S111|[キャンプXP3400](https://www.youtube.com/watch?v=Nq_WBbyath4)|E1|そるく、説明欄XP3414・ソレーラ実績の自己申告。無印の実績として流用しない|
|S112|[スクネオ解説](https://www.youtube.com/watch?v=Pz53IWLYo_M)|E1|説明欄のみ、XP未確認|
|S113|[SPIX 打開3ステップ](https://www.youtube.com/watch?v=b6GJgIRt3d0)|E1|01:23、02:59、09:45、字幕・映像未取得|
|S114|[SPIX 抑えコーチング](https://www.youtube.com/watch?v=FC1LOtJ7sdY)|E1|00:32 試合分析、05:08 助言、内容未取得|
|S115|[XP5100バケツ分析](https://www.youtube.com/watch?v=nOWykJJolE0)|E1|アロメ、タイトル上のXP。プレイヤーと実績未照合|
|S116|[Stronghold資料集](https://www.splatoonstronghold.com/resources)|E2 索引|DUDEの対面選択、ホコ、人数判断、Fusion位置取り、Pikaビーコン等の探索先。動画未視聴|
|S117|[Sendou Xランキング](https://sendou.ink/xsearch)|E2 索引|地域・シーズン・ルール・順位の照合用。トップ10名の確定は未実施|
|S118|[歴代ランキング](https://gamepedia.jp/splatoon3/archives/20677)|E2 索引|過去の1位・ブキトップ照合用|
|S119|[えるっち教科書](https://note.com/erutti/n/n3f54a5350ee7)|E2|前線・ヘイト・打開。2022年資料、現行の性能には流用しない|
|S120|[zyf フローチャート和訳](https://note.com/hara_di/n/n43a829642f0a)|E2|状態判断と行動選択の関係|
|S121|[状況別行動](https://w.atwiki.jp/splatoon3strategy/pages/18.html)|E2|行動語彙・条件の分類の参照|
|S122|[ジャンプ判断動画](https://www.youtube.com/watch?v=_XfO4ucM-eQ)|E1|復帰判断の追加調査候補|
|S123|[ニッピ 対面](https://glasp.co/youtube/mOGw3PvzEns)|E2 部分字幕と要約|照準と移動の分担の候補。全編未確認|
|S124|[エクスロ攻略](https://game8.jp/splatoon3/480119)|E2|長射程支援と撤退の考慮|
|S125|[キャンプ仕様Wiki](https://wikiwiki.jp/splatoon3mix/ブキ/キャンピングシェルター)|E2|対ブキ相性と傘の仕様の参照。数値・バージョン要確認|

## 今回の取得試行
- TinyFish fetch YouTube: S112–114 は説明・目次のみ（前ターン）。今回 timedtext ja 自動字幕をS113、S114で取得試行し空内容。
- Web Glasp: S101部分字幕・要約、S102導入のみ。S112–114とメロン元動画のURL直接取得不可。TinyFish Glasp 2件はタイムアウト。
- TinyFish Nicozon: S109、S110の説明と目次を取得。動画フレームは未取得。
- コンテナ requests: YouTube watch、timedtext、Glasp、PyPIすべてDNS失敗。yt-dlp と youtube-transcript-api は未導入。yt-dlp取得そのものは実行できていない。
- ブラウザによるYouTube公開文字起こしUIの操作は未試行。外部有料サービス・ログイン・制限回避は行わない。今後は公開字幕の取得、本人が公開した文字解説、許可された動画の分析を区別する。
- 映像解析E3=0件。完全な字幕取得=0件。資料25件は今回再確認・追加候補の台帳であり、全て新発見ではない。

## 直接支持と仮説を分離
S109の説明はV3-WEAP-001の行動候補を直接示すが、危険時中断条件は設計仮説。S103はV3-LOCK-002/005の発想を支持するが、どの入口に立つかは未検証。S104はV3-OBSの探索優先度の背景、S107/S108はV3-RETの安全評価の背景。どれも全条件を実証したとはしない。


## 追加試行：TinyFish ブラウザで公開文字起こしを開く

対象 S113 https://www.youtube.com/watch?v=b6GJgIRt3d0
ブラウザ自動操作の実行結果（2026-12-08、run d7035a63-6ed4-47e8-842d-2b12967800de）: ログインなしで説明を展開し、公開文字起こしパネルを開けたとの報告。字幕の原文や画面は本担当に返されていない。取得経路としては有望。

ただし結果のタイトル「6 Tips to Improve Your Splatoon 3 Skills」と長さ14:48は、事前取得した対象の日本語タイトル「XP5000が教える打開の3ステップ」および章時刻と一致しない。ステップ2開始も事前目次02:59に対し報告03:07。したがって同一動画確認が不十分であり、E2昇格を保留する。

ブラウザ報告の暫定的な内容（本人への確定帰属禁止）:
- 01:23付近：空いている強ポジションを先に取る。
- 03:07付近：強ポジションから牽制・キル機会・SPを同時に得る。射程によって保持か前進かを変える。
- 09:45付近：SPによる打開、SPに合わせた前進、十分な人数有利なら温存の選択肢。
地名の自動認識が不明瞭なのでマップ名や固有地点は登録しない。

次回はブラウザの最終URL・画面タイトル・字幕パネルの動画ID・複数時刻の字幕を照合し、誤取得を排除する。現状の確実な全字幕取得0、映像分析0という分類は変更しない。TinyFish残高が低いとの通知あり。大量の動画を有料ブラウザで処理する前に費用・取得成功率を評価する。
