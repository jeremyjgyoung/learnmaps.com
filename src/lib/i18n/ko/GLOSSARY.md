# Korean (ko) glossary for Learn Maps

Plain standard Korean (표준어), as in a school atlas (사회과 부도) or a good learning site. Every translator of Korean follows this file exactly. `data.json` has the spelling of every country, capital, river, figure and game: copy it from there.

## a. Form of address and tone

- Whole sentences are in **합니다체** (-습니다 / -ㅂ니다), everywhere: messages, `about`, `blurb`, descriptions. Never 해요체, never 반말, never -다 at the end of a description.
- An instruction is **-하세요 / -으세요** ("지도에서 나라를 고르세요."). Never 하십시오, 해라, 합시다. "다시 답해 보세요." is the one form with -해 보세요.
- A question is **-인가요? / -나요?** ("이곳은 어디인가요?", "무엇을 배우고 싶나요?"). Never -일까요?, -입니까?.
- A button, a link, a tab or a label is a noun or a form in -기, with no full stop: "정답 보기", "다시 하기", "저장", "시작".
- Leave out "you" and "your". Never 당신, 여러분, 귀하. If the reader must be named, **내** or **나** in a label: "내 점수", "내 답", "(나)". "Your friend" = 친구.
- "We" on the Privacy and Terms pages = **운영자**, or leave it out. "The site…" as the doer: 이 사이트, or no subject ("설정은 그대로 저장됩니다.").
- Leave out 그것, 이것, 그 where the sentence is clear without them. For a place that "it" stands for: 이곳, 그곳, or nothing. "They" = nothing, or the noun again. Do not write 그녀.
- Prefer an active verb. Do not write -되어지다, -에 의해, -에 있어서, -을 가지고 있습니다 ("It has 3 neighbours" = 이웃한 곳이 3곳 있습니다).
- No exclamation marks and no emoji.

## b. Punctuation, digits, numbers and units

- Half-width `.` `,` `?` `:` `( )`. One space after a full stop. A colon has no space before it and one after it: "수도: 리마".
- A bracket is written against the word before it, with no space: "수크레(정부는 라파스에 있음)", "세계 보건 기구(WHO)".
- **‘ ’** for the name of a game or a button in a sentence and for a word that is explained. **“ ”** for words said and for text that the visitor typed. Never 「」 or straight quotes.
- **·** with no spaces joins two nouns of one label: "나라·지역", "주·준주". The separator " · " of the English keeps its spaces. " — " in page titles, ‹ › → ↑ × and "3/5" stay as they are.
- 띄어쓰기 by 한글 맞춤법. Particles are written against the word before them, Latin letters and brackets too: "Learn Maps는", "FAO가".
- Digits: 0–9, always through `num()` in a message.
- **Large numbers**: 만, 억, 조 with no comma in a number that has one, as the site itself writes them: "5170만 명", "80.9억 명", "128만 km²". 390,000 = 39만, 188,000 = 18만 8000, 12,500 = 1만 2500, 10.5 million = 1050만, 1.4 billion = 14억, 3 trillion = 3조. Below 10,000 with a comma: 1,340km, "2,500명". Never round. In text never 천 or 백만 ("a thousand years" = 1,000년, "thousands of years" = 수천 년, "hundreds of" = 수백, "millions of" = 수백만).
- **about = 약**. "more than X" = X이 넘는 / X을 넘습니다. "X or more", "X and over", "at least" = X 이상. "under X", "less than X" = X 미만. "a maximum of X" = 최대 X. "almost", "nearly" = 거의.
- **Counter or unit after a digit: no space**: 3명, 12개, 54곳, 197개국, 1960년, 25세, 1,250km, 4,421m, 365km², 25.3°C, 30%, 700mm, 4.6톤. **After 만, 억, 조: one space**: 2300만 명, 128만 km², 210만 톤, 3억 달러. The suffixes " 명" (인구), " km²", " 톤" (a harvest) and " 페소" in the tables begin with a space for this reason. All the others have none.
- °C stays °C. Density = **명/km²**. "years" of an age or of life expectancy = **세**; of school or of a length of time = 년. The sign $ stays before the number ("$17,100") in a figure; in a sentence 달러, 유로, 엔, 페소, 헤알.
- Fractions: half = 절반, two thirds = 3분의 2, a quarter = 4분의 1. "14 times bigger" = 14배 큽니다; "twice" = 두 배. A share = 비율.
- Years: 1917년 with no comma. "in about 874" = 874년경. "from 1940 to 1991" = 1940년부터 1991년까지. "since 1960" = 1960년부터; "after 1960" = 1960년 이후; "until 1947" = 1947년까지; "in the 1930s" = 1930년대에. A label = 2010~2025년. The 18th century = 18세기. The range mark is **~**, with no spaces.
- Dates: 2026년 7월 1일. Time: "2분 5초", "45초"; a clock stays "4:05". "in 0:52" after a score = "0:52 만에" in a sentence with 맞혔습니다; after a score that is a noun: "점수는 3/5, 시간은 0:52입니다".
- **Latitude and longitude**: label "북위 60°", "남위 30°", "남위 10.7° 서경 53.2°" (동경, 서경). The equator = 적도. "north of the equator" = 적도에서 북쪽으로.
- **Position in an order**: a rank is **N위** ("197개국 중 26위", "공동 1위"). A place in a row is **N번째** with a digit where the number is a value of a message or stands in a label. **In the running text of a description it is a word up to ten**: 두 번째, 세 번째, 네 번째 … 열 번째; above ten 11번째. "the highest" = 가장 높음, "the 3rd highest" = 3번째로 높음, "the lowest" = 가장 낮음, "the 3rd lowest" = 3번째로 낮음, "joint" = 공동: 공동으로 가장 높음, 공동으로 가장 낮음, 공동 3번째로 높음. In a sentence: …높습니다 / …낮습니다. "N of M" puts M first: "197곳 중 3번째로 높음".
- Counters: countries **개국** ("54개국"); countries small in number inside a description may be "나라 3곳" or "세 나라"; places **곳**; territories 지역 N곳; states and other units **N개 주**, "47개 도도부현"; questions **문제** ("10문제"); days 일 ("5일"), "5 days in a row" = 5일 연속; people 명; players 명; games, figures, clues, hints, pieces, routes, sets, outlines 개; pairs 쌍; flags 개; letters of a name 글자; characters 자; lives 목숨 N개; tries and times 번; islands 개; languages 개 언어.
- **A count of one or two that is fixed in the text is a word**: 나라 한 곳, 윤곽 하나만, 통계 하나, 두 나라, 수도 두 곳, 섬 두 개, 두 명. From three, digits: 4개, 3가지. A number that is a value of a message, a measured or rounded number ("약 2명") and the tagline of a land ("2개 자치시") keep digits.
- `list()` joins with commas only: "페루, 칠레, 브라질". Never 및, and never 와/과 by hand between values. The particle after the list follows the last item, by `join`.
- The two menus of the comparison: "Left to right" = 가로축, "Bottom to top" = 세로축.
- `plural()` needs only `other`. Do not use it where a plain template is enough.

## c. Fixed terms (one translation each)

| English                                                                     | Korean                                                  | Note                                                                                                                                                                                |
| --------------------------------------------------------------------------- | ------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| choose                                                                      | 고르다                                                  | never 선택하다, 클릭하다. "You chose X." = X을/를 골랐습니다. "Clear the selection" = 고른 곳 지우기                                                                                |
| choice, option                                                              | 선택                                                    | the noun only: "선택은 그대로 저장됩니다"                                                                                                                                           |
| highlighted                                                                 | 강조 표시된                                             | "The map highlights X" = 지도에 X이/가 강조 표시됩니다                                                                                                                              |
| figure (the kind: population, area)                                         | 통계                                                    | "Choose a figure" = 통계 고르기, "All figures" = 모든 통계, "Two figures" = 두 가지 통계                                                                                            |
| figure (the number of one place)                                            | 수치                                                    | "the higher figure" = 더 큰 수치; "The figures are for 2024." = 2024년 수치입니다.                                                                                                  |
| place (a country or a territory)                                            | 나라·지역                                               | with a count **N곳**; in a sentence that has just named it: 곳. "Which place is this?" = 이곳은 어디인가요?                                                                         |
| country / territory                                                         | 나라 / 지역                                             | "With territories" = 지역 포함; "Countries only" = 나라만. 국가 only in a status and in set terms (국가 원수)                                                                       |
| region (a group of countries; the labels "Region", "Zone", "Part of Italy") | 권역                                                    | "The states of each region" = 권역별 주. In running text about one country: 지방                                                                                                    |
| continent                                                                   | 대륙                                                    | a value: "대륙: 아프리카"                                                                                                                                                           |
| world / Everywhere                                                          | 세계 / 세계 전체                                        |                                                                                                                                                                                     |
| capital                                                                     | 수도                                                    | of a country or territory. For states: section e and `seat()` in d                                                                                                                  |
| neighbour                                                                   | 이웃 나라·지역; of a state 이웃한 주 (이웃한 + `one`)   | a label that both share: 이웃한 곳. Never 인접국, 주변국                                                                                                                            |
| X is a neighbour of Y                                                       | X은/는 Y과/와 이웃해 있습니다.                          |                                                                                                                                                                                     |
| border / land border                                                        | 국경 / 육지 국경                                        | of a state: 경계. "Shares a border with 5" = 국경을 맞댄 곳: 5곳                                                                                                                    |
| coast                                                                       | 해안                                                    | "on the coast" = 해안에                                                                                                                                                             |
| landlocked, "has no coast"                                                  | 바다와 접하지 않습니다                                  | the noun, if one is needed: 내륙국. "no coast on the open sea" = 큰 바다와 접하지 않습니다. "The sea is on all sides of it." = 사방이 바다입니다.                                   |
| Correct.                                                                    | 정답입니다.                                             |                                                                                                                                                                                     |
| Not correct. / X is not correct.                                            | 정답이 아닙니다. / X은/는 정답이 아닙니다.              | never 틀렸습니다, 땡, 실패. A noun for a list: 오답                                                                                                                                 |
| Close. (a near miss)                                                        | 아깝습니다.                                             |                                                                                                                                                                                     |
| on the first try                                                            | 첫 시도에                                               | label: 첫 시도 정답, with the score "첫 시도 정답 3/5" (on every game page and in the shared result); in a sentence and for a screen reader "5문제 중 3문제를 첫 시도에 맞혔습니다" |
| Try again. (a question)                                                     | 다시 답해 보세요.                                       | after a failure of the site: 다시 시도하세요. Button: 다시 시도                                                                                                                     |
| guess (noun) / guess (verb)                                                 | 답 / 맞히다                                             | "guesses left" = 기회 N번 남음; "Last guess" = 마지막 기회. "Your guesses" = 내 답                                                                                                  |
| answer (the correct one)                                                    | 정답                                                    | "Show the answer" = 정답 보기; "You asked for the answer." = 정답을 보았습니다.                                                                                                     |
| your answer                                                                 | 내 답                                                   |                                                                                                                                                                                     |
| question                                                                    | 문제                                                    | "Question 3 of 10" = 문제 3/10                                                                                                                                                      |
| hint / clue (Mystery place)                                                 | 힌트 / 단서                                             |                                                                                                                                                                                     |
| round                                                                       | 라운드                                                  | "Round complete" = 라운드 완료; "Perfect round" = 모두 정답; "Round stopped" = 라운드 중단                                                                                          |
| complete, completed, done (a small label)                                   | 완료                                                    | a place already named: 이미 맞힌 곳                                                                                                                                                 |
| score / accuracy / time                                                     | 점수 / 정답률 / 시간                                    |                                                                                                                                                                                     |
| win / tie                                                                   | 이김 / 비김                                             | "You win." = 이겼습니다. "They win this one." = 이번에는 친구가 이겼습니다. "A tie." = 비겼습니다.                                                                                  |
| streak                                                                      | 연속 기록                                               | "Streak: 5 days" = 연속 기록: 5일                                                                                                                                                   |
| level; easy / medium / hard / all levels                                    | 난이도; 쉬움 / 보통 / 어려움 / 전체 난이도              | the button "All" = 전체                                                                                                                                                             |
| mode                                                                        | 모드                                                    | "This game has 3 modes" = 이 게임에는 3가지 모드가 있습니다.                                                                                                                        |
| settings                                                                    | 설정                                                    | "Change the round" = 라운드 설정; "Change the game" = 게임 설정 바꾸기                                                                                                              |
| Start                                                                       | 시작                                                    | "Start: 10 questions" = 시작: 10문제. "Start a quiz about X" = X 퀴즈 시작                                                                                                          |
| Quit                                                                        | 그만하기                                                |                                                                                                                                                                                     |
| continue                                                                    | 이어서 하기                                             | "Continue: X" = 이어서 하기: X. In a window: 계속                                                                                                                                   |
| Back / Next / Finish                                                        | 이전 / 다음 / 마치기                                    |                                                                                                                                                                                     |
| again                                                                       | 다시                                                    | "Play again" = 다시 하기                                                                                                                                                            |
| Review (the part of the site)                                               | 복습                                                    | "is asked again in Review" = 복습에서 다시 나옵니다. "to look at again" = 다시 볼                                                                                                   |
| today's game                                                                | 오늘의 게임                                             | "day 28" = 28회. "Tomorrow's game" = 내일의 게임                                                                                                                                    |
| challenge (a link from a friend)                                            | 도전                                                    | "Challenge a friend" = 친구에게 도전 보내기; "challenge link" = 도전 링크                                                                                                           |
| leaderboard / a board                                                       | 순위표                                                  |                                                                                                                                                                                     |
| leaderboard round                                                           | 순위전                                                  |                                                                                                                                                                                     |
| rank / player                                                               | 순위 (N위) / 플레이어                                   |                                                                                                                                                                                     |
| lesson / quiz / game                                                        | 레슨 / 퀴즈 / 게임                                      | "play a game" = 게임을 하다                                                                                                                                                         |
| the site                                                                    | 이 사이트                                               | "The site prepares X." = X을/를 준비하고 있습니다.                                                                                                                                  |
| account / Your profile                                                      | 계정 / 내 프로필                                        |                                                                                                                                                                                     |
| sign in / sign out                                                          | 로그인 / 로그아웃                                       | "Continue with Google" = Google로 계속하기                                                                                                                                          |
| animal / picture / photo                                                    | 동물 / 프로필 이미지 / 사진                             | picture in "Drawn as small pictures" = 그림                                                                                                                                         |
| locked / unlock / Animal unlocked                                           | 잠김 / 잠금 해제 / 새 동물 잠금 해제                    |                                                                                                                                                                                     |
| learnt (an account message)                                                 | 익히다                                                  | "You learnt 50 places." = 50곳을 익혔습니다.                                                                                                                                        |
| map / World map / blank map / Plain map                                     | 지도 / 세계 지도 / 백지도 / 통계 없는 지도              |                                                                                                                                                                                     |
| Atlas / Learn / Play                                                        | 지도책 / 배우기 / 플레이                                | the three menu words. "Learn Africa" = 아프리카 배우기; in a sentence 배웁니다                                                                                                      |
| seen (a place in a lesson)                                                  | 학습                                                    | "12 of 54 seen" = 54곳 중 12곳 학습. Key of the map: 시작 전 / 학습 중 / 아는 곳                                                                                                    |
| outline / shape / size                                                      | 윤곽 / 모양 / 크기                                      | "True size" = 실제 크기                                                                                                                                                             |
| "the outline that pulses"                                                   | 깜박이는 윤곽                                           |                                                                                                                                                                                     |
| flag                                                                        | 국기                                                    | also for a territory; of a state: 깃발                                                                                                                                              |
| pin                                                                         | 핀                                                      | "Put a pin on X" = X에 핀 꽂기                                                                                                                                                      |
| position                                                                    | 위치                                                    | where a piece belongs = 제자리. In a row: N번째 (section b)                                                                                                                         |
| type (on a keyboard)                                                        | 입력하다                                                | "press Tab / Enter" = Tab 키 / Enter 키를 누르다; arrow keys = 화살표 키                                                                                                            |
| name (verb)                                                                 | 이름을 맞히다                                           | "Name the country" = 나라 이름 맞히기; "8 of 10 named" = 10곳 중 8곳 맞힘                                                                                                           |
| find                                                                        | 찾다                                                    | "Find on the map" = 지도에서 찾기; the search box "Find" = 찾기                                                                                                                     |
| drag / release                                                              | 끌다 / 놓다                                             | "Drag each country to its position" = 각 나라를 제자리로 끌어다 놓으세요                                                                                                            |
| order / sort / first (in "Most people first")                               | 순서 / 정렬 / 순                                        | "in order" = 순서대로                                                                                                                                                               |
| time limit / lives / No limit                                               | 시간제한 / 목숨 / 제한 없음                             |                                                                                                                                                                                     |
| source / licence / Sources and licences                                     | 출처 / 라이선스 / 출처와 라이선스                       |                                                                                                                                                                                     |
| No data / X has no figure.                                                  | 자료 없음 / X은/는 수치가 없습니다.                     |                                                                                                                                                                                     |
| data                                                                        | 자료                                                    | personal and technical data on the Privacy page: 데이터, 정보 as the law writes it                                                                                                  |
| share (a link) / copy the link                                              | 공유 / 링크 복사                                        | "The link is copied." = 링크를 복사했습니다.                                                                                                                                        |
| share (a part of a total)                                                   | 비율                                                    | "30% of the total" = 전체의 30%. "Share of Africa" = 아프리카에서 차지하는 비율                                                                                                     |
| status / Its own name                                                       | 지위 / 스스로 쓰는 이름                                 |                                                                                                                                                                                     |
| feature (river, lake, sea…)                                                 | 지형                                                    | with a count N곳                                                                                                                                                                    |
| river / lake / mountain range / desert / sea / ocean                        | 강 / 호수 / 산맥 / 사막 / 바다 / 대양                   | "Seas, gulfs and bays" = 바다·만                                                                                                                                                    |
| Rivers and mountains / Land and water                                       | 강과 산 / 땅과 물                                       |                                                                                                                                                                                     |
| population / How crowded / area                                             | 인구 / 인구 밀도 / 면적                                 |                                                                                                                                                                                     |
| Highest point / Biggest city, Largest city                                  | 최고 지점 / 최대 도시                                   |                                                                                                                                                                                     |
| projection / Mercator / globe / Equal Earth                                 | 도법 / 메르카토르 도법 / 지구본 / 이퀄 어스 도법        | Natural Earth (projection) = 내추럴 어스 도법                                                                                                                                       |
| pair / route / set / piece / board (jigsaw)                                 | 쌍 / 경로 / 세트 / 조각 / 판                            |                                                                                                                                                                                     |
| mouse / touch screen / browser / device / page                              | 마우스 / 터치스크린 / 브라우저 / 기기 / 페이지          |                                                                                                                                                                                     |
| Load the page again.                                                        | 페이지를 새로 고치세요.                                 | "X did not load" = X을/를 불러오지 못했습니다. "Wait for X" = X을/를 불러오고 있습니다.                                                                                             |
| save / delete / progress                                                    | 저장하다 / 삭제하다 / 학습 기록                         |                                                                                                                                                                                     |
| Privacy / Terms                                                             | 개인정보 보호 / 이용약관                                |                                                                                                                                                                                     |
| Language / Main menu                                                        | 언어 / 메인 메뉴                                        |                                                                                                                                                                                     |
| Today / This week / All time                                                | 오늘 / 이번 주 / 전체 기간                              |                                                                                                                                                                                     |
| for example / such as                                                       | 예를 들어 / 같은, 등                                    |                                                                                                                                                                                     |
| census / estimate / average / median                                        | 인구 조사 / 추정치 / 평균 / 중앙값                      | "Median age" = 중위 연령                                                                                                                                                            |
| survey (of people) / survey (of a height)                                   | 설문 조사 / 측량                                        |                                                                                                                                                                                     |
| output                                                                      | 생산액                                                  | "Output per person" = 1인당 생산액. Never GDP                                                                                                                                       |
| in detail, in more detail                                                   | 자세히                                                  |                                                                                                                                                                                     |
| the UN / the EU / the World Health Organization                             | 유엔 / 유럽 연합 / 세계 보건 기구(WHO)                  | as a source, a publisher's name stays in Latin letters (World Bank, FAO, Eurostat)                                                                                                  |
| head of state / president / prime minister / parliament                     | 국가 원수 / 대통령 / 총리 / 의회                        | 국회 only in the figure 여성 국회 의원                                                                                                                                              |
| king / monarchy / kingdom / sultan / grand duke / prince (as a ruler)       | 국왕 / 군주제 / 왕국 / 술탄 / 대공 / 군주               | "A king is the head of state." = 국왕이 국가 원수입니다.                                                                                                                            |
| independence / became independent from X                                    | 독립 / X에서 독립했습니다                               | "declared independence" = 독립을 선언했습니다                                                                                                                                       |
| ruled (a foreign power) / governs / took control of                         | 지배했습니다 / 다스립니다 / 차지했습니다                | "controls" = 지배합니다. "occupied" = 점령했습니다. "invaded" = 침공했습니다. Never stronger or weaker than the English                                                             |
| colony / empire / slavery / enslaved people, slaves                         | 식민지 / 제국 / 노예제 / 노예                           | "freed slaves" = 해방 노예                                                                                                                                                          |
| civil war / coup / peace treaty / genocide                                  | 내전 / 쿠데타 / 평화 조약 / 집단 학살                   | the American Civil War = 남북 전쟁                                                                                                                                                  |
| World Heritage Site                                                         | 세계 유산                                               | with a count N곳                                                                                                                                                                    |
| Indigenous people                                                           | 원주민                                                  |                                                                                                                                                                                     |
| rainforest / savanna / steppe / tundra / wetland / marsh, swamp             | 열대 우림 / 사바나 / 스텝 / 툰드라 / 습지 / 늪          |                                                                                                                                                                                     |
| forest                                                                      | 숲                                                      | in every text and in the figure                                                                                                                                                     |
| coral reef / atoll / lagoon / mangrove                                      | 산호초 / 환초 / 석호 / 맹그로브 숲                      |                                                                                                                                                                                     |
| glacier / fjord / ice sheet / sea ice                                       | 빙하 / 피오르 / 빙상 / 바다 얼음                        |                                                                                                                                                                                     |
| limestone / cave / canyon / waterfall / crater / hot spring                 | 석회암 / 동굴 / 협곡 / 폭포 / 분화구 / 온천             |                                                                                                                                                                                     |
| volcano / earthquake / hurricane / typhoon / cyclone / monsoon              | 화산 / 지진 / 허리케인 / 태풍 / 사이클론 / 몬순         |                                                                                                                                                                                     |
| plain / plateau / valley / basin / delta / hill / dune                      | 평야 / 고원 / 골짜기 / 분지 / 삼각주 / 언덕 / 모래 언덕 |                                                                                                                                                                                     |
| mainland / off the coast of X                                               | 본토 / X 앞바다                                         |                                                                                                                                                                                     |
| crops: maize, soya beans, sugar cane, grapes, potatoes, cocoa, palm oil     | 옥수수, 콩, 사탕수수, 포도, 감자, 카카오, 팜유          |                                                                                                                                                                                     |
| oil / natural gas / coal / copper / gold / diamonds                         | 석유 / 천연가스 / 석탄 / 구리 / 금 / 다이아몬드         |                                                                                                                                                                                     |
| tourism / export / port / dam / canal / railway                             | 관광 / 수출 / 항구 / 댐 / 운하 / 철도                   |                                                                                                                                                                                     |
| life expectancy                                                             | 기대 수명                                               |                                                                                                                                                                                     |
| household / homes                                                           | 가구 / 가구                                             | "Homes with internet" = 인터넷이 있는 가구; "Value of a home" = 주택 가격; "Home owners" = 자가 보유 가구                                                                           |
| unemployment                                                                | 실업률                                                  |                                                                                                                                                                                     |
| people with a degree                                                        | 대학 졸업자                                             |                                                                                                                                                                                     |
| first language                                                              | 모어                                                    | "Official language" = 공용어                                                                                                                                                        |
| can be read or written: "Cannot read or write"                              | 글을 읽고 쓰지 못하는 사람                              | never 문맹                                                                                                                                                                          |
| immigrants / born in another country                                        | 이민자 / 다른 나라에서 태어난 사람                      |                                                                                                                                                                                     |
| Second World War / First World War / Cold War                               | 제2차 세계 대전 / 제1차 세계 대전 / 냉전                |                                                                                                                                                                                     |

### The 15 games and the groups

| id              | Name                | id             | Name          |
| --------------- | ------------------- | -------------- | ------------- |
| quiz            | 퀴즈                | jigsaw         | 지도 퍼즐     |
| shapes          | 나라 모양           | further-north  | 더 북쪽은?    |
| higher-or-lower | 더 큰 쪽은?         | capitals       | 수도          |
| which-figure    | 무엇을 나타낸 지도? | flags          | 국기          |
| hot-and-cold    | 가까이 더 가까이    | land-and-water | 땅과 물       |
| border-route    | 국경 잇기           | mystery-place  | 수수께끼 장소 |
| size-sort       | 크기 순서           | name-them-all  | 모두 맞히기   |
| resized         | 변형 지도           |                |               |

Groups of figures: people = 인구, land = 토지, economy = 경제, living = 삶의 질, air = 대기와 바다, grows = 농작물과 수산물. Groups of games: 나라의 위치 · 모양과 국기 · 수도 · 통계 · 한 나라 자세히. A game of a land: "미국의 주", "미국의 주도", "미국의 주 모양", "미국 퍼즐".

### Labels of the figures

- **`most` and `least` always end in 순** and are complete: "인구가 많은 순", "인구가 적은 순", "기온이 높은 순". So a message that adds "first" adds nothing: `first: (end) => end`; `${most}입니다.` in a sentence. A share: "농지 비율이 높은 순 / 낮은 순".
- `question` always ends in 어디인가요?: "인구가 더 많은 곳은 어디인가요?".
- A figure of a land that is the same as one of the world takes the same words: 인구, 인구 밀도, 도시 인구, 중위 연령, 기대 수명, 면적, 기온, 강수량, 1인당 생산액, 학교에 다닌 햇수. The rest: Growth since 2010 = 2010년 이후 인구 증가율, Growth in 10 years = 10년간 인구 증가율, Change in 10 years = 10년간 인구 변화율, Aged 65 and over = 65세 이상 인구, Aged under 15 = 15세 미만 인구, Land area = 육지 면적, Water = 수면, Size of the economy = 경제 규모, Household income = 가구 소득, Income per person = 1인당 소득, Poverty = 빈곤, Births = 출생, People in a household = 가구원 수, Sunshine = 일조 시간, Indigenous people = 원주민, Speakers of an Indigenous language = 원주민 언어 사용자, French as first language = 프랑스어가 모어인 사람, No health service = 의료 서비스가 없는 사람, Homes connected to a sewer = 하수도가 연결된 가구, Islands = 섬, Highest point = 최고 지점.
- `unit` of a share: "%(인구 중 비율)", "%(토지 중 비율)", "%(가구 중 비율)". Of a value for a year: "톤(1년)", "유로(1년)", "유로(1인당, 1년)".
- The suffix of a population is " 명" (English has none), so a written population already has its counter: "1720만 명". Do not add 명 after such a value (`mystery.sizeBoth`: `인구는 ${people}, 면적은 ${area}입니다.`).

## d. Sentences with a name in them

`import { join } from './particles.ts'` in every message file that needs it. `join(value, pair)` gives the value WITH its particle. **Never write 은(는), 이(가), 을(를), and never write one of these by hand after a value**, also after `one`, `many`, a number, a figure or `list()`.

- Pairs: 은/는, 이/가, 을/를, 과/와, 으로/로, 이라고/라고. The pair 이에요/예요 is there but is not used: it is 해요체.
- These never change; write them straight after the value: 의, 에, 에서, 에게, 도, 만, 까지, 부터, 보다, 입니다, 인가요.
- 이다 after a value: `${name}입니다`, `${name}인가요?`. "is not X" = `${join(name, '이/가')} 아닙니다`.
- In the tables and the descriptions (JSON) there is no `join`: write the right particle by hand. A bracket is not read: "수크레(정부는 라파스에 있음)는". Latin letters are read by name: World Bank가, FAO가, INEGI는, IBGE가, Eurostat가, Learn Maps는: the same as `join` gives.

| English                                                         | Korean                                                                                                   |
| --------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| Find X.                                                         | `${join(x, '을/를')} 찾으세요`; heading "Where is X?" = `${join(x, '은/는')} 어디에 있나요?`             |
| That is X. (after a correct answer)                             | 정답입니다. X입니다.                                                                                     |
| Not correct. That is X.                                         | 정답이 아닙니다. 그곳은 X입니다.                                                                         |
| X is not correct. Try again.                                    | X은/는 정답이 아닙니다. 다시 답해 보세요.                                                                |
| Not correct. The answer is not X.                               | 정답이 아닙니다. 정답은 X이/가 아닙니다.                                                                 |
| Close. That is X. T is its neighbour.                           | 아깝습니다. 그곳은 X입니다. T은/는 바로 이웃한 곳입니다.                                                 |
| X is a neighbour of the answer.                                 | X은/는 정답과 이웃해 있습니다.                                                                           |
| X is 1,200 km from the answer. The answer is to the north-east. | X은/는 정답에서 1,200km 떨어져 있습니다. 정답은 북동쪽에 있습니다.                                       |
| What is the capital of X?                                       | X의 수도는 어디인가요?                                                                                   |
| Correct. C is the capital of X.                                 | 정답입니다. C은/는 X의 수도입니다.                                                                       |
| Capital: C.                                                     | 수도: C.                                                                                                 |
| C is the capital of which country?                              | C은/는 어느 나라의 수도인가요?                                                                           |
| The answer is X.                                                | 정답은 X입니다.                                                                                          |
| Which country is highlighted? / Which state is this?            | 강조 표시된 나라는 어디인가요? / 이곳은 어느 주인가요?                                                   |
| Whose flag is this? / Which is the flag of X? / Flag of X       | 어느 나라의 국기인가요? (with territories: 어느 곳의 국기인가요?) / X의 국기는 어느 것인가요? / X의 국기 |
| Where does X go?                                                | X의 제자리는 어디인가요?                                                                                 |
| N of M                                                          | N/M ("3/10") on the page; spoken: M문제 중 N문제, M곳 중 N곳                                             |
| 12 of 54 seen                                                   | 54곳 중 12곳 학습                                                                                        |
| 3rd of 54 in Africa                                             | 아프리카 54개국 중 3위                                                                                   |
| About X / More about X                                          | X 소개 / X 더 알아보기                                                                                   |
| Share X / Learn X / Go back to X                                | X 공유 / X 배우기 / X(으)로 돌아가기: `${join(x, '으로/로')} 돌아가기`                                   |
| All 50 states / Every state / No other state                    | 50개 주 전체 / 모든 주 / 이웃한 주 없음                                                                  |
| Choose a state. / Type the name of a state                      | `${join(one, '을/를')} 고르세요.` / `${one} 이름 입력`                                                   |

The eight directions: 북쪽, 북동쪽, 동쪽, 남동쪽, 남쪽, 남서쪽, 서쪽, 북서쪽. "in the north of X" = X 북부 (북부, 북동부, 동부, 남동부, 남부, 남서부, 서부, 북서부, 중부).

The seat of a state is not a 수도. Where a message gets the name of a place, or the noun `one`, that can be of a land, copy this helper. It is right for every name in the tables, and gives 수도 for every country:

```ts
/** What a seat of government is called, by the name of its place or by a land's noun. */
const seat = (place: string) => {
	const name = place.replace(/\([^)]*\)$/, '');
	if (name === '홋카이도') return '도청 소재지';
	if (name === '도도부현') return '도도부현청 소재지';
	if (/현$/.test(name)) return '현청 소재지';
	if (/^성·|성$/.test(name)) return '성도';
	if (/^(자치)?주·|주$/.test(name)) return '주도';
	if (/(자치구|연방구|직할지)$/.test(name)) return '행정 중심지';
	return '수도';
};
```

So "What is the capital of X?" is `${place}의 ${join(seat(place), '은/는')} 어디인가요?`.

## e. The 10 lands

`the` is the same as `name`. `one` and `many` are the same word: Korean needs no plural (never 주들). A count is `${num(count)}개 ${many}`.

| Land    | name and the | one = many     | Tagline                   | `atlas.unit.capital(land)` |
| ------- | ------------ | -------------- | ------------------------- | -------------------------- |
| usa     | 미국         | 주             | 50개 주와 주도            | 주도                       |
| mexico  | 멕시코       | 주·시          | 31개 주와 멕시코시티      | 주도                       |
| canada  | 캐나다       | 주·준주        | 10개 주와 3개 준주        | 주도                       |
| brazil  | 브라질       | 주·연방구      | 26개 주와 연방구          | 주도                       |
| germany | 독일         | 주             | 16개 주                   | 주도                       |
| italy   | 이탈리아     | 주             | 20개 주                   | 주도                       |
| spain   | 스페인       | 자치주·자치시  | 17개 자치주와 2개 자치시  | 주도                       |
| japan   | 일본         | 도도부현       | 47개 도도부현             | 도도부현청 소재지          |
| india   | 인도         | 주·연방 직할지 | 28개 주와 8개 연방 직할지 | 행정 중심지                |
| china   | 중국         | 성·자치구      | 성과 자치구, 홍콩, 마카오 | 행정 중심지                |

(India and China have two sorts of seat each, and this label sees only the land: 행정 중심지 is right for both. A sentence with the name uses `seat()`. `unitSeat(land)` in `atlas.ts` holds this column; the card, the lesson and the button of the quiz take the word from it: 주도·최대 도시, (주도이기도 함), 주도 퀴즈 시작. The capitals game says 수도 맞히기 and 수도에 핀 꽂기 for countries, and takes `seat(one)` for a land. Only Review, which mixes both, says 수도·주도.)

**The name of a unit always ends in its kind**, as Korean maps print it. `seat()` depends on this.

- USA, Germany, Italy: joined 주: 조지아주, 워싱턴주, 뉴욕주; 바이에른주, 베를린주, 함부르크주, 브레멘주; 토스카나주, 시칠리아주, 롬바르디아주.
- Mexico: 소노라주, 멕시코주 (State of Mexico); but 멕시코시티. Canada: 온타리오주; with a space 유콘 준주, 노스웨스트 준주, 누나부트 준주. Brazil: 상파울루주; the Federal District = 연방구.
- Spain: 카탈루냐주, 안달루시아주, 바스크주, 카스티야이레온주, 카나리아제도주, 발레아레스제도주; but 세우타, 멜리야.
- Japan: 아오모리현, 교토부, 오사카부, 도쿄도, 홋카이도.
- India: 라자스탄주; all 8 union territories "… 연방 직할지" with a space: 라다크 연방 직할지, 델리 연방 직할지, 잠무 카슈미르 연방 직할지.
- China: 쓰촨성, 광둥성; 베이징시, 톈진시, 상하이시, 충칭시; 네이멍구 자치구, 광시 좡족 자치구, 티베트 자치구 (never 시짱), 닝샤 후이족 자치구, 신장 위구르 자치구; but 홍콩, 마카오. Two provinces have the same name in Korean: **Shanxi (山西) = 산시성(산서), Shaanxi (陕西) = 산시성(섬서)**, always with the bracket.
- A city has no 시, except the four above as units: 애틀랜타, 삿포로, 청두. In a sentence about the city, 베이징 and 상하이.

Kinds, in a land's own file: "State" = 주, "Province" (Canada) = 주, (China) = 성, "Territory" = 준주, "Federal district" = 연방구, "The capital of Mexico" = 멕시코의 수도, "City-state" = 도시 주, "Autonomous region" (Italy) = 특별 자치주, (China) = 자치구, "Autonomous community" = 자치주, "Autonomous city" = 자치시, "Metropolis" = 도, "Union territory" = 연방 직할지, "Municipality" = 직할시, "Special administrative region" = 특별 행정구.
`regionLabel` = 권역 in every land. Regions: USA 북동부, 중서부, 남부, 서부; Japan 홋카이도, 도호쿠, 간토, 주부, 간사이, 주고쿠, 시코쿠, 규슈·오키나와; China 화베이, 둥베이, 화둥, 중난, 시난, 시베이; the others by the compass words (북부, 중부…). `joinedLabel`: became a state = 주가 된 해; joined Confederation = 연방에 가입한 해; joined the federation = 연방에 가입한 해; gained self-government = 자치를 시작한 해.

## f. Names of places

- No `inSentence` field: Korean needs none.
- `also` in the table of countries: what people call the country every day (한국, 호주, 남아공). It is never shown; a typed answer may be any of them.
- Foreign names by the 외래어 표기법, from the local language and not from English: 뮌헨, 피렌체, 세비야, 상파울루, 히우그란지두술. Chinese and Japanese names by sound: 베이징, 쓰촨성, 광저우, 도쿄, 규슈, 교토. No long vowel marks and no 된소리 but where the rule asks for it (쓰, 쑤, 짱, and Vietnamese and Thai names).
- **Joined, after any name** (the rule of the National Institute of Korean Language since 2017): 가, 강, 고원, 곶, 궁, 만, 반도, 산, 산맥, 섬, 성, 어, 인, 족, 주, 평야, 해, 현, 호. So 나일강, 빅토리아호, 로키산맥, 후지산, 페르시아만, 크림반도, 카스피해, 보르네오섬, 데칸고원, 스페인어, 마야인.
- **With a space**: 사막, 제도, 군도, 열도, 해협, 운하, 분지, 삼각주, 협곡, 폭포, 해변, 국립 공원, 공화국, 자치구. So 사하라 사막, 솔로몬 제도, 영국 해협, 파나마 운하, 콩고 분지, 이구아수 폭포.
- A name that is one Chinese character keeps it and adds the Korean word: 황허강, 타이산산, 톈산산맥. Yangtze = 양쯔강.
- A mountain has 산: 에베레스트산, 킬리만자로산, 데날리산(매킨리산), 몽블랑산, 백두산; K2 stays K2.
- "Lake X" = X호; a lake with no such name: 호수. "Mount X" = X산. "Saint / St" = 세인트, French 생, Spanish and Italian 산, Portuguese 상. "New" = 뉴. "City" in a name = 시티 (멕시코시티).
- Compass words in names: 북아프리카, 서아프리카, 중앙아프리카, 동아프리카, 남부 아프리카 (the region); 중동 (never 서남아시아); 남아시아, 동아시아, 동남아시아, 중앙아시아; 북아메리카, 중앙아메리카, 남아메리카, 라틴 아메리카; 북유럽, 서유럽, 동유럽, 남유럽. The continent is never 미주 or 아메리카 alone. "American" as a people = 미국인.
- Countries that have more than one form in use: 튀르키예, 조지아, 태국, 스페인, 오스트레일리아 (not 호주), 네덜란드, 체코, 아랍 에미리트, 남아프리카 공화국, 콩고 민주 공화국, 콩고 공화국, 중앙아프리카 공화국, 도미니카 공화국 and 도미니카, 동티모르, 미국, 영국. "Britain" in a sentence about the state = 영국; the island = 그레이트브리튼섬. England 잉글랜드, Scotland 스코틀랜드, Wales 웨일스, Northern Ireland 북아일랜드.
- **Korea**: 대한민국 is the `name`; 한국 is right inside a description when it comes again. 북한. 한반도. 6·25 전쟁 where the English names the war. 백두산 (its lake 천지; on the Chinese side 바이윈봉). 황해. "The Korean border" of Jilin = 북한과의 국경. Koreans who live in Yanbian (옌볜) = 조선족. Tsushima = 쓰시마섬. Japanese rule, 1910–1945, islands and borders: exactly as strong as the English, no more and no less.
- **North and South Korea** together: 남과 북, or 남북한. The border zone: "남과 북을 가릅니다". Not 두 국가.
- **Sea of Japan** = 동해. Where the English gives both names: 동해(일본해).
- **Disputed places** take the name that school atlases print and exactly the status of the English: 대만, 포클랜드 제도 ("the Islas Malvinas" = 말비나스 제도), 크림반도, 골란고원, 서사하라, 코소보, 팔레스타인, 요르단강 서안 지구, 가자 지구, 예루살렘, 북키프로스, 소말릴란드, 카슈미르, 아루나찰프라데시주 ("South Tibet" = 남티베트), 남중국해, 페르시아만. "claims X" = X의 영유권을 주장합니다; "disputed" = 분쟁 지역, 분쟁이 있는; "Self-declared state" = 독립을 선언한 국가; "recognised" = 승인하다; "mainland China" = 중국 본토; "the People's Republic of China" = 중화 인민 공화국; "the Republic of China" = 중화민국.
- Own names: 사하라 아랍 민주 공화국, 소말릴란드 공화국, 팔레스타인국, 중화민국(대만), 북키프로스 튀르키예 공화국, 코소보 공화국.
- Languages in -어 and peoples in -인 or -족, joined: 우르두어, 광둥어, 네팔인, 줄루족. The Aztecs = 아스테카 (아스테카인, 아스테카 제국), never 아즈텍. Religions: 이슬람교, 기독교 (Christians 기독교인; Catholic 가톨릭), 불교, 힌두교, 유대교; Muslims 이슬람교도, Jews by religion 유대교인.
- The emperor of Japan = 천황, never 일왕. "wine" = 와인, never 포도주. Saguaro = 사와로 선인장. "the northeast of China" = 둥베이 지방 in a sentence.

## g. Pitfalls

- 맞히다 (to give the right answer) is not 맞추다 (to fit together), and 정답을 맞춤 is wrong. 번째 is written against a digit (3번째) and with a space after a word (세 번째). 햇수, 최댓값 with ㅅ. 개수 with no ㅅ. 윤곽, not 윤곽선.
- 나라 and 수도 cover a country only. Where `one` can be a state, never write 나라, 국기 or 국경 by hand: use the value, 깃발 and 경계.
- `one` and `many` can end in a consonant (도도부현) or a vowel (주, 자치구): always `join`. "a state" needs no 한 or 하나.
- "주" is also "week". "이번 주" is a week; near a state write 주도, 50개 주 or the name, so that the sense is clear.
- "지역" is a territory here. Do not use it for "area" or "region" in a message (권역, 곳). In a description it may have its usual sense.
- Two sentences of English that are joined by "and" may be one of Korean with -고 or -며, but no sentence of more than about 60 characters.
- Do not write -들 after a noun with a number, and rarely without one: 많은 섬, not 많은 섬들.
- "It" at the start of each sentence of a description: leave the subject out, and vary 이곳, 이 나라, 이 섬. The first sentence has the name with 은/는.
- "one of the largest X" = 가장 큰 X 중 하나입니다. "the largest X in the world" = 세계에서 가장 큰 X입니다. "most of the X" = X의 대부분, or 대부분 as an adverb. "No other X has…" = …X은 이곳뿐입니다.
- A description has all the facts and all the numbers of the English, and no more. Do not add what a Korean reader knows about Korea, Japan or China.
