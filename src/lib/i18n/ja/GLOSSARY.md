# Japanese (ja) glossary for Learn Maps

Standard modern Japanese, as in a school atlas (地図帳) or a good learning site. Every translator of Japanese follows this file exactly.

## a. Form of address and tone

- Whole sentences are in **です・ます**, everywhere: messages, `about`, `blurb`, descriptions. Never だ・である.
- An instruction is **〜してください** ("地図で国を選んでください。"). Never 〜しろ, 〜しよう, 〜しましょう.
- A button, a link or a tab is a short verb in the plain form or a noun, with no full stop: "答えを見る", "もう一度遊ぶ", "保存", "スタート".
- A heading that asks is a question with か and ？: "ハイライトされているのはどの国ですか？".
- Leave out the reader ("you", "your") where Japanese does: "おしいです。", "連続記録は5日です。" If the reader must be named, あなた ("あなたのスコア", "（あなた）"). "Your friend" = 友だち.
- "We" on the Privacy and Terms pages = 運営者, or leave it out. "The site …" as the doer: このサイト, or a passive ("選んだ内容は保存されます。").
- Leave out それ, これ, その where the sentence is clear without them. Do not translate "There is", "Thus", "Then" word for word: ので, そのため, 次に, or nothing.
- No exclamation marks. No furigana. Kanji of the 常用漢字 list. In hiragana: ください, できます, とき, こと, ため, など, まで, ほど, おしい, やさしい, ふつう, むずかしい, なぞ. Write 1つ, 2つ, 1人, 1回 with digits.

## b. Punctuation, digits, numbers and units

- **。** and **、**, full width. ？ ： （ ） are full width, with no space beside them: "首都：リマ", "（あなた）".
- Quote marks 「 」, and 『 』 inside them. The name of a game inside a sentence takes 「 」.
- No space between Japanese and Latin letters or digits: "Learn Mapsの地図", "197か国". No space after 。. Sentences follow one another directly.
- The separator " · " of the English, the dash " — " in page titles, ‹ › → ↑ × and "3/5" stay as they are, with their spaces.
- Digits: half width 0–9, always through `num()`.
- A number and its unit have no space: "1,250km", "4,421m", "80万km²", "25℃", "30%", "700mm", "210万トン". km, m, km², mm, % in half-width letters. °C = **℃**. "per km²" of people = **人/km²**. "years" of an age or of life expectancy = 歳; of school = 年. "$17,100" keeps the $ before the number; "dollars" in a sentence = ドル, "euros" = ユーロ.
- Large numbers in text: 万, 億, 兆, with no comma in a number that has one of them, as the site itself writes them ("5530万", "80.9億"). 390,000 = 39万, 188,000 = 18万8000, 10.5 million = 1050万, 1.4 billion = 14億, 3 trillion = 3兆. Below 10,000 with a comma: 1,340km. Never round. "about" = 約. "more than X" = Xを超える, or X以上 only where the English says "X or more". "under X" / "less than X" = X未満. "X and over" = X以上.
- Fractions: half = 半分, two thirds = 3分の2, a quarter = 4分の1. "14 times bigger" = 14倍の大きさ.
- Years: "1917年" with no comma; "in about 874" = 874年ごろ; "from 1940 to 1991" = 1940年から1991年まで; a label = "2010～2025年". A century = 18世紀. The range mark is **～**.
- Date: "2026年7月1日". Time: "2分5秒", "45秒"; a clock stays "4:05".
- Latitude and longitude: "北緯60°", "南緯30°", "南緯10.7° 西経53.2°" (東経, 西経). The equator is 赤道.
- Position in an order: a rank is **N位** ("197か国中26位", "同率1位"); a position in a row is **N番目**. "the 3rd highest" = 上から3番目, "the 3rd lowest" = 下から3番目, "the highest" = 最大, "the lowest" = 最小, "joint" = 同率 ("同率で上から3番目").
- Counters: countries **か国**; places **か所** ("54か所"); territories 地域 ("3地域"); states **Nの州** ("50の州", "47の都道府県"); questions **問**; days 日; people and players 人; games 種類; figures 種類; letters 文字; pieces ピース; lives ライフN; times, tries, guesses 回; pairs 組; flags 枚; other things つ up to 9, and 個 above.
- `plural()` needs only `other`. Do not use it where a plain template is enough.

## c. Fixed terms (one translation each)

| English                                                                       | Japanese                                                 | Note                                                                                                                                                        |
| ----------------------------------------------------------------------------- | -------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------- |
| choose                                                                        | 選ぶ                                                     | never 選択する; "You chose X." = Xを選びました。                                                                                                            |
| highlighted                                                                   | ハイライトされた                                         | "The map highlights X" = 地図でXがハイライトされます                                                                                                        |
| figure (the kind: population, area)                                           | 統計                                                     | "Choose a figure", "All figures", "Compare two figures", "games about figures" = 統計のゲーム                                                               |
| figure (the number of one place)                                              | 数値                                                     | "the higher figure" = 大きいほうの数値; "The figures are for 2024." = 数値は2024年のものです。                                                              |
| place (a country or a territory)                                              | 国・地域                                                 | with a count N**か所**. Never 場所, except in "Mystery place" and "where places are"                                                                        |
| country / territory                                                           | 国 / 地域                                                | "With territories" = 地域も含む; "Countries only" = 国のみ                                                                                                  |
| region (a group of countries or of units; the label "Region", "Zone", "Area") | 地方                                                     |                                                                                                                                                             |
| continent                                                                     | 大陸                                                     | a value: "大陸：アフリカ"                                                                                                                                   |
| world / Everywhere                                                            | 世界 / 世界全体                                          |                                                                                                                                                             |
| capital                                                                       | 首都                                                     | of a country or territory; the label too (`learn.common.capital`, `atlas.card.capital`, `quiz.shapes.hintCapital`). See the helper `seat()` in g for states |
| neighbour                                                                     | 隣の国・地域; of a state 隣の州 (隣の + `one`)           | label that both share: 隣り合う場所. Never 近所, 隣国                                                                                                       |
| X is a neighbour of Y                                                         | XはYと隣り合っています。                                 |                                                                                                                                                             |
| border / land border                                                          | 国境 / 陸の国境                                          | of a state: 境界                                                                                                                                            |
| coast / landlocked                                                            | 海岸 / 内陸                                              | "It has no coast" = 海に面していません                                                                                                                      |
| Correct.                                                                      | 正解です。                                               |                                                                                                                                                             |
| Not correct.                                                                  | 不正解です。                                             | never 間違い, ちがいます, はずれ                                                                                                                            |
| Close. (a near miss)                                                          | おしいです。                                             |                                                                                                                                                             |
| on the first try                                                              | 1回目で                                                  | "correct on the first try" = 1回目で正解                                                                                                                    |
| Try again. (a question)                                                       | もう一度答えてください。                                 | after a failure of the site: もう一度試してください。                                                                                                       |
| guess (noun) / guess (verb)                                                   | 回答 / 当てる                                            | "guesses left" = あとN回; "Last guess" = 最後の1回                                                                                                          |
| answer (the correct one)                                                      | 答え                                                     | "Show the answer" = 答えを見る; "You asked for the answer." = 答えを見ました。                                                                              |
| your answer                                                                   | あなたの回答                                             |                                                                                                                                                             |
| question                                                                      | 問題                                                     | "Question 3 of 10" = 問題3/10                                                                                                                               |
| hint / clue (Mystery place)                                                   | ヒント / 手がかり                                        |                                                                                                                                                             |
| round                                                                         | ラウンド                                                 | "Round complete" = ラウンド終了; "Perfect round" = 全問正解                                                                                                 |
| complete (a small label)                                                      | 終了                                                     | a place already named: 回答済み                                                                                                                             |
| score / accuracy / time                                                       | スコア / 正答率 / 時間                                   |                                                                                                                                                             |
| streak                                                                        | 連続記録                                                 | "Streak: 5 days" = 連続記録：5日                                                                                                                            |
| level; easy / medium / hard / all levels                                      | レベル; やさしい / ふつう / むずかしい / 全レベル        |                                                                                                                                                             |
| Start                                                                         | スタート                                                 | "Start: 10 questions" = スタート：10問                                                                                                                      |
| Quit                                                                          | やめる                                                   |                                                                                                                                                             |
| continue                                                                      | 続ける                                                   | "Continue: X" = 続ける：X                                                                                                                                   |
| again                                                                         | もう一度                                                 | "Play again" = もう一度遊ぶ                                                                                                                                 |
| Review (the part of the site)                                                 | 復習                                                     | "is asked again in Review" = 復習でもう一度出ます                                                                                                           |
| today's game                                                                  | 今日のゲーム                                             | "day 28" = 第28回                                                                                                                                           |
| challenge (a link from a friend)                                              | 挑戦                                                     | "Challenge a friend" = 友だちに挑戦を送る; "challenge link" = 挑戦のリンク                                                                                  |
| leaderboard / a board                                                         | ランキング                                               |                                                                                                                                                             |
| leaderboard round                                                             | ランキング戦                                             |                                                                                                                                                             |
| rank / player                                                                 | 順位 / プレイヤー                                        |                                                                                                                                                             |
| lesson / quiz / game                                                          | レッスン / クイズ / ゲーム                               | play = 遊ぶ                                                                                                                                                 |
| the site                                                                      | このサイト                                               |                                                                                                                                                             |
| account / Your profile                                                        | アカウント / プロフィール                                |                                                                                                                                                             |
| sign in / sign out                                                            | ログイン / ログアウト                                    | "Continue with Google" = Googleで続行                                                                                                                       |
| animal (a player's picture) / picture / photo                                 | 動物 / 画像 / 写真                                       |                                                                                                                                                             |
| locked / unlock / Animal unlocked                                             | ロック中 / ロックを解除する / 動物のロックを解除しました |                                                                                                                                                             |
| map / World map / blank map                                                   | 地図 / 世界地図 / 白地図                                 | "Plain map" = 統計なしの地図                                                                                                                                |
| Atlas / Learn / Play                                                          | 地図帳 / 学ぶ / 遊ぶ                                     | the three menu words                                                                                                                                        |
| outline / shape / size                                                        | 輪郭 / 形 / 大きさ                                       | "True size" = 本当の大きさ                                                                                                                                  |
| "the outline that pulses"                                                     | 点滅している輪郭                                         |                                                                                                                                                             |
| flag                                                                          | 国旗                                                     | also for a territory; of a state: 旗                                                                                                                        |
| pin                                                                           | ピン                                                     | put a pin = ピンを立てる                                                                                                                                    |
| position (on the map, on the board)                                           | 位置                                                     |                                                                                                                                                             |
| type (on a keyboard)                                                          | 入力する                                                 | "press Tab / Enter" = Tabキー / Enterキーを押す; arrow keys = 矢印キー                                                                                      |
| name (verb)                                                                   | 名前を答える                                             | "Name the country" = 国の名前を答える; "8 of 10 named" = 10か所中8か所回答                                                                                  |
| find                                                                          | 見つける                                                 | "Find on the map" = 地図で見つける; the search box "Find" = 探す                                                                                            |
| drag                                                                          | ドラッグする                                             |                                                                                                                                                             |
| order / in order                                                              | 順番 / 順に                                              | "Most people first" = 人口が多い順                                                                                                                          |
| time limit / lives / No limit                                                 | 制限時間 / ライフ / 制限なし                             |                                                                                                                                                             |
| source / licence / Sources and licences                                       | 出典 / ライセンス / 出典とライセンス                     |                                                                                                                                                             |
| No data                                                                       | データなし                                               | "X has no figure." = Xの数値はありません。                                                                                                                  |
| data                                                                          | データ                                                   | only where the English says "data"                                                                                                                          |
| share (a link) / copy the link                                                | 共有 / リンクをコピー                                    | "The link is copied." = リンクをコピーしました。                                                                                                            |
| share (a part of a total)                                                     | 割合                                                     | "of the total" = 全体の                                                                                                                                     |
| state / province / prefecture                                                 | 州 / 州 (China: 省) / 都道府県                           |                                                                                                                                                             |
| status / Its own name                                                         | 地位 / 自称                                              |                                                                                                                                                             |
| feature (river, lake, sea…)                                                   | 地形                                                     | "Any feature" = どの地形でも                                                                                                                                |
| river / lake / mountain range / desert / sea / ocean                          | 川 / 湖 / 山脈 / 砂漠 / 海 / 大洋                        | "Seas, gulfs and bays" = 海・湾                                                                                                                             |
| Rivers and mountains                                                          | 川と山                                                   |                                                                                                                                                             |
| population / How crowded / area                                               | 人口 / 人口密度 / 面積                                   |                                                                                                                                                             |
| Highest point / Biggest city                                                  | 最高地点 / 最大の都市                                    |                                                                                                                                                             |
| projection / Mercator / globe / Equal Earth                                   | 図法 / メルカトル図法 / 地球儀 / イコールアース図法      | Natural Earth (projection) = ナチュラルアース図法                                                                                                           |
| pair / route / set / piece / board                                            | 組 / ルート / セット / ピース / ボード                   |                                                                                                                                                             |
| mouse / touch screen / browser / device / page                                | マウス / タッチ画面 / ブラウザー / 端末 / ページ         |                                                                                                                                                             |
| Load the page again.                                                          | ページを再読み込みしてください。                         | "X did not load" = Xを読み込めませんでした。 "Wait for X" = Xを読み込んでいます。                                                                           |
| save / delete / progress                                                      | 保存する / 削除する / 進み具合                           |                                                                                                                                                             |
| Privacy / Terms                                                               | プライバシー / 利用規約                                  |                                                                                                                                                             |
| Language / Main menu                                                          | 言語 / メインメニュー                                    |                                                                                                                                                             |
| Today / This week / All time                                                  | 今日 / 今週 / 全期間                                     |                                                                                                                                                             |
| for example / such as                                                         | たとえば / 〜など                                        |                                                                                                                                                             |
| census / estimate (noun) / average / median                                   | 国勢調査 / 推計 / 平均 / 中央値                          |                                                                                                                                                             |
| output                                                                        | 生産額                                                   | "Output per person" = 1人あたりの生産額                                                                                                                     |
| "in detail", "in more detail"                                                 | くわしく                                                 |                                                                                                                                                             |

## d. The 15 games and the 6 groups of figures

| id              | Name             |
| --------------- | ---------------- |
| quiz            | クイズ           |
| shapes          | 国の形           |
| higher-or-lower | どちらが大きい？ |
| which-figure    | 何の地図？       |
| hot-and-cold    | 近い？遠い？     |
| border-route    | 国境ルート       |
| size-sort       | 大きさ順         |
| resized         | 変形地図         |
| jigsaw          | ジグソー         |
| further-north   | どちらが北？     |
| capitals        | 首都             |
| flags           | 国旗             |
| land-and-water  | 陸と水           |
| mystery-place   | なぞの場所       |
| name-them-all   | 全部答える       |

Groups of figures: people = **人口**, land = **土地**, economy = **経済**, living = **暮らし**, air = **大気と海**, grows = **作物と魚介類**.
The names, units, `most` and `least` of the figures are in data.json. A land's own figure that is the same as a world figure (人口, 人口密度, 都市に住む人, 年齢の中央値, 平均寿命, 面積, 気温, 降水量, 1人あたりの生産額) takes exactly the same words.
The `suffix` of a population is **人** (English has none), so a written population already has its counter: "1720万人". Do not add 人 after such a value (`mystery.sizeBoth`: `人口は${people}、面積は${area}です。`).
Groups of games: 国の位置 · 形と国旗 · 首都 · 統計 · 1つの国をくわしく.
A game of a land: "アメリカの州", "アメリカの州都", "アメリカの州の形", "アメリカのジグソー"; "都道府県", "都道府県の形", "日本のジグソー"; "中国の省", "中国の省都" (see data.json).

## e. The 10 lands

`the` is the same as `name`: Japanese has no article. `one` and `many` are the same word: Japanese has no plural.

| Land    | name and the   | one = many | Tagline                   |
| ------- | -------------- | ---------- | ------------------------- |
| usa     | アメリカ合衆国 | 州         | 50の州とその州都          |
| mexico  | メキシコ       | 州・市     | 31の州とメキシコシティ    |
| canada  | カナダ         | 州・準州   | 10の州と3つの準州         |
| brazil  | ブラジル       | 州・直轄区 | 26の州と連邦直轄区        |
| germany | ドイツ         | 州         | 16の州                    |
| italy   | イタリア       | 州         | 20の州                    |
| spain   | スペイン       | 州・市     | 17の自治州と2つの自治都市 |
| japan   | 日本           | 都道府県   | 47の都道府県              |
| india   | インド         | 州・直轄領 | 28の州と8つの連邦直轄領   |
| china   | 中国           | 省・自治区 | 省や自治区、香港、マカオ  |

In a land's own file: "Region", "Zone" and "Part of Italy" = 地方; "Province" (Canada) = 州, "Territory" (Canada) = 準州, "Federal district" = 連邦直轄区, "Union territory" = 連邦直轄領, "City-state" = 都市州, "Autonomous region" (Italy) = 特別自治州, "Autonomous community" = 自治州, "Autonomous city" = 自治都市, "Metropolis" (Tokyo) = 都, "Municipality" (China) = 直轄市, "Special administrative region" = 特別行政区. A unit of another land in a sentence takes its own word: この州, この都道府県.

**The name of a unit always ends in its kind**, as Japanese maps print it: ワシントン州, ユーコン準州, 青森県, 東京都, 四川省, 内モンゴル自治区, 北京市, ブラジリア連邦直轄区, ラダック連邦直轄領 (all 8 union territories end so, デリー連邦直轄領 too). Without it only: メキシコシティ, セウタ, メリリャ, 香港, マカオ. The helper `seat()` depends on this. The name of a capital or a city has no 市 (札幌, アトランタ).

## f. `inSentence`

Japanese does **not** use `inSentence`. There is no article and a name never changes. Do not add the field to any row.

## g. Sentences with a name they cannot change

A name never changes, and a particle after it is always right. A list of names (`list()`) is "A、B、C".

| English                                            | Japanese                                                      |
| -------------------------------------------------- | ------------------------------------------------------------- |
| Find X.                                            | Xを見つけてください / heading: Xはどこですか？                |
| Where is X?                                        | Xはどこですか？                                               |
| That is X. (after a correct answer)                | Xです。 → "正解です。Xです。"                                 |
| Not correct. That is X.                            | 不正解です。そこはXです。                                     |
| X is not correct. Try again.                       | Xは不正解です。もう一度答えてください。                       |
| Close. That is X. T is its neighbour.              | おしいです。そこはXです。Tはその隣です。                      |
| X is a neighbour of the answer.                    | Xは答えと隣り合っています。                                   |
| the capital of X / What is the capital of X?       | Xの首都 / Xの首都はどこですか？                               |
| Correct. C is the capital of X.                    | 正解です。CはXの首都です。                                    |
| Capital: C.                                        | 首都：C。                                                     |
| C is the capital of which country?                 | Cはどの国の首都ですか？                                       |
| The answer is X.                                   | 答えはXです。                                                 |
| Which state is highlighted? / Which state is this? | ハイライトされているのはどの州ですか？ / これはどの州ですか？ |
| N of M                                             | N/M ("3/10"); in a spoken sentence M問中N問, Mか所中Nか所     |
| N of M correct (on the first try)                  | M問中N問正解 / M問中N問、1回目で正解                          |
| 12 of 54 seen                                      | 54か所中12か所を学習                                          |
| in Africa / in the world                           | アフリカの / 世界の; "of 54 in Africa" = アフリカの54か国中   |
| About X / More about X                             | Xについて / Xをもっとくわしく                                 |
| Learn X (a continent)                              | Xを学ぶ                                                       |
| Flag of X / Whose flag is this?                    | Xの国旗 / この国旗はどこのものですか？                        |
| Share X                                            | Xを共有                                                       |
| Most people first                                  | `${most}順` → 人口が多い順                                    |
| Every state / No other state / All 50 states       | すべての州 / 隣の州はありません / 50の州すべて                |

The labels `most` and `least` of a figure end in an adjective or a verb in the plain form, so that 順 can follow: 人口が多い / 人口が少ない, 気温が高い, 面積が広い. Every message that adds "first" to one writes `${most}順`.

The seat of government of a state is not a 首都. Where a message gets the name of a place, or the noun `one`, that can be of a land, copy this helper:

```ts
/** What a seat of government is called, by the name of its place or by a land's noun. */
const seat = (place: string) =>
	/省/.test(place)
		? '省都'
		: /自治区|直轄区$|直轄領$/.test(place) && !/州・/.test(place)
			? '首府'
			: /都道府県/.test(place)
				? '都道府県庁所在地'
				: /[都道府県]$/.test(place)
					? `${place.slice(-1)}庁所在地`
					: /州/.test(place)
						? '州都'
						: '首都';
```

So "What is the capital of X?" is `${place}の${seat(place)}はどこですか？`. No name of a country has 省, 州, 自治区, 直轄 or a last 道, 府, 県.

## h. Names

- Countries: the short name that school atlases and the news use: イギリス, アメリカ合衆国, 韓国, 北朝鮮, 中国, オランダ, ジョージア, 南アフリカ共和国, 東ティモール, エスワティニ, 北マケドニア, チェコ, ミャンマー, コンゴ民主共和国, コンゴ共和国, バチカン市国, パレスチナ, 台湾, コソボ, 香港, マカオ. The whole list is in data.json: use those spellings everywhere. "American" as a people or a language stays アメリカの.
- Katakana: no ヴ: バ ビ ブ ベ ボ (ベネズエラ, ルイビル, ビュルテンベルク). A name of several words is one run where that is the usual form (ニューヨーク, サンフランシスコ, リオデジャネイロ); ・ stands between two names that are joined (ボスニア・ヘルツェゴビナ, カスティーリャ・ラマンチャ州, バーデン・ビュルテンベルク州). Never ＝ or = in a name.
- Names that are written in kanji take kanji: all of Japan, China, 台北, ソウル stays in katakana. Kanji are the Japanese forms (広東省, 黒竜江省, 遼寧省, 陝西省). Korean and other Asian cities: katakana (ピョンヤン, プサン).
- "Saint" / "St" = セント, Spanish and French "San/Saint" = サン. "City" in a name = シティ (メキシコシティ).
- Compass words: 北アフリカ, 西アフリカ, 中部アフリカ, 東アフリカ, 南部アフリカ (the region, not the country); 中東, 南アジア, 東アジア, 東南アジア; 北アメリカ, 中央アメリカ, 南アメリカ; 北ヨーロッパ, 西ヨーロッパ, 東ヨーロッパ. America the continent is never アメリカ alone.
- Rivers, lakes, ranges, deserts and seas always have their kind: ナイル川, ビクトリア湖, アンデス山脈, サハラ砂漠, 紅海. A mountain: 富士山, モンブラン, マッキンリー only as デナリ（マッキンリー山）; "Mount X" = X山. Peninsula = 半島, bay and gulf = 湾, strait and channel = 海峡.
- Sea of Japan = **日本海**, Persian Gulf = ペルシア湾, English Channel = イギリス海峡, Caucasus = カフカス, Yangtze = 長江, Yellow River = 黄河. Where the English gives two names, keep both: 日本海（東海）.
- Settled: Mount Paektu = 白頭山（ペクト山）, the Sundarbans = シュンドルボン, the Pantanal = パンタナール. Crops in katakana: リンゴ, ブドウ, トウモロコシ, サトウキビ, ジャガイモ.
- Settled words: head of state = 国家元首; "ruled" by a foreign power = 統治, "controlled" = 支配; "after 1960" = 1960年以降; "more than 1,000 years ago" = 1,000年より前; まわり, 描く, 沿う, 襲う, 持つ, 一年中; for a person or people 亡くなる, never 死ぬ.
- Disputed places: exactly the status of the English. "claimed by X" = Xが領有を主張; "recognised only by Turkey" = トルコだけが承認; "Self-declared state" = 独立を宣言した国; "Partially recognised state" = 一部の国が承認している国; "Disputed territory" = 係争地; "(status disputed)" = （地位に争いがある）. "Overseas Territory" = 海外領土. Own names: サハラ・アラブ民主共和国, ソマリランド共和国, パレスチナ国, 中華民国（台湾）, 北キプロス・トルコ共和国, コソボ共和国.
- Publishers as a source stay in Latin letters (FAO, World Bank, Eurostat, INEGI). The same body in a sentence about the world is in Japanese: 国連, EU (alone, never EU（ヨーロッパ連合）), 世界保健機関（WHO）, NATO. "UN" is always 国連.
