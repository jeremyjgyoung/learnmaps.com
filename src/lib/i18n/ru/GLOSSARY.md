# Russian (ru) glossary for Learn Maps

Standard modern Russian. Every translator of Russian follows this file exactly.

## a. Form of address and tone

- Address the reader as **вы**, with a small letter, and the plural imperative: выберите, найдите, назовите, введите. Never ты, never "Вы", no "пожалуйста".
- The past with вы has no gender: "Вы выбрали: Перу.", "Вы попросили показать ответ." Never "выбрал(а)", never "Пользователь".
- **A button, a link or a tab that does something is an infinitive**: Начать, Показать ответ, Сыграть ещё раз, Скопировать ссылку. **An instruction in a text or a heading is an imperative**: "Выберите страну на карте."
- Plain school Russian, short sentences, active verbs. No bureaucratic words (осуществлять, данный, является where "—" is enough).
- Always write **ё**: ещё, её, приём, Кишинёв, Озёра. (A typed answer matches with "е" too.)
- Learn Maps is masculine, like "сайт": "Learn Maps измеряет площадь". Prefer the present tense. Never decline it, never add quote marks.
- Latin letters only for the names in the brief (Learn Maps, Google, Natural Earth, Our World in Data, World Bank, FAO, Eurostat, INEGI, CC BY 4.0) and the keys Tab and Enter. The UN is always **ООН**.

## b. Punctuation, digits, numbers and units

- Quote marks: « » and, inside them, „ “. Dash between words: " — " with a space on each side. Range of numbers: "2010–2025" with no spaces.
- Headings, labels and buttons: only the first word has a capital letter, no full stop at the end. After a colon, a small letter.
- No comma before "и" in a simple list.
- Digits through `num()`: 1 234 567,8 (no-break space, decimal comma). A year has no space: 2011.
- Between a number and its unit there is a no-break space (U+00A0; in TypeScript write `\u00a0`): "40 км", "4 421 м", "0 °C". **The % sign has no space: "30%"**, also in the accuracy: write `${num(Math.round(share * 100))}%`, not the `percent` style, which adds a space.
- km = **км**, m = **м**, km² = **км²**, mm = **мм**, °C = **°C**, tonnes = **т** in a suffix and "тонн" as a unit, µg/m³ = **мкг/м³**, people per km² = **чел./км²** in a suffix and "человек на км²" as a unit. the code writes "$", "R$", "€" and "¥" after the number ("17 100 $"); in a sentence "3 доллара".
- In a table the `suffix` of a percentage must be exactly `%`: the code compares it.
- Years as a `suffix` = " года" (right for every fraction: "63,6 года"); where the figures of a land have no decimal digit (Brazil) " лет". As a `unit` always "лет".
- "per" = на or в: "на человека", "на женщину", "в год".
- Large numbers: the site writes "1,7 миллиона", "8,09 миллиарда", "25 триллионов" and "390 000". Do the same in the descriptions, in whole words, never млн or млрд. billion = миллиард, trillion = триллион. After a decimal fraction the noun is in the genitive singular: "1,7 миллиона", "57,5 километра".
- "about 84 million people" = "около 84 миллионов человек" (около + genitive). "more than" = "более", "less than" = "менее", "under 2.5%" = "менее 2,5%", "80 and over" = "80 и более", "62 to 68" = "от 62 до 68". "two thirds" = "две трети", "half" = "половина".
- Years: "в 2011 году", "с 1949 по 1990 год", "за 2023 год" (figures for a year), "16-й век", centuries in digits; "in the 1800s" for a century is "в 19-м веке", not "в 1800-х годах".
- Time: "0:52" on a clock; "1 мин 5 с" when it is read aloud; "за 0:52" = "in 0:52".
- Latitude and longitude: "60° с. ш.", "30° ю. ш."; compact: "10,7° ю. ш. 53,2° з. д." These end in a full stop, so do not put them at the end of a sentence ("41,9° с. ш. — Рим.", not "Рим — 41,9° с. ш..").
- Compass: север, северо-восток, восток, юго-восток, юг, юго-запад, запад, северо-запад. "to the north" = "к северу", "further north" = "севернее".
- Position in an order: "3-е", "26-е" with "место" after it or understood. See section g for ranks.

## c. Fixed terms (one translation each)

| English                                             | Russian                                                          | Note                                                                                                                                    |
| --------------------------------------------------- | ---------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------- |
| choose                                              | выбрать / выберите                                               | "You chose X." = "Вы выбрали: X."                                                                                                       |
| highlighted                                         | выделенный                                                       | "Какая страна выделена?"; "The map highlights" = "Карта выделяет"                                                                       |
| figure                                              | показатель                                                       | m; a number about a place, and its name; plural показатели; never цифра                                                                 |
| place (country or territory)                        | место                                                            | n; места, мест. In a sentence that also has a rank or a count for the whole map: "страны и территории" (236 стран и территорий)         |
| country ; territory                                 | страна ; территория                                              | f; страны, стран; f; "With territories" = "С территориями"                                                                              |
| continent ; capital                                 | континент ; столица                                              | m; never материк or часть света; f                                                                                                      |
| neighbour                                           | сосед                                                            | m, for every name; соседи, соседей                                                                                                      |
| correct / Correct.                                  | верный / Верно.                                                  | never правильно                                                                                                                         |
| not correct / Not correct.                          | неверный / Неверно.                                              |                                                                                                                                         |
| Close. (a near miss)                                | Близко.                                                          |                                                                                                                                         |
| on the first try                                    | с первой попытки                                                 |                                                                                                                                         |
| try (noun) / Try again.                             | попытка / Попробуйте ещё раз.                                    |                                                                                                                                         |
| guess (one turn)                                    | попытка                                                          | "3 guesses left" = "Осталось 3 попытки"                                                                                                 |
| guess (the name given)                              | ответ                                                            | "Your guess" = "Ваш ответ"                                                                                                              |
| guess (verb)                                        | угадать                                                          | "Guess the place" = "Угадайте место"                                                                                                    |
| hint and clue                                       | подсказка                                                        | f; the same word for both                                                                                                               |
| round                                               | раунд                                                            | m; "Round complete" = "Раунд окончен", "Perfect round" = "Идеальный раунд"                                                              |
| score                                               | результат                                                        | m; plural результаты                                                                                                                    |
| streak                                              | серия                                                            | f; "Ваша серия: 5 дней."                                                                                                                |
| level                                               | уровень                                                          | m; "all levels" = "все уровни"                                                                                                          |
| easy / medium / hard                                | легко / средне / сложно                                          | the same words on the buttons                                                                                                           |
| Start                                               | Начать                                                           | "Начать: 10 вопросов"                                                                                                                   |
| Quit                                                | Закончить                                                        | not Выйти, which is "sign out"                                                                                                          |
| continue ; again                                    | продолжить ; ещё раз                                             | "Продолжить: Африка"; "Play again" = "Сыграть ещё раз"; "asked again" = "спросит снова"                                                 |
| Review (part of the site)                           | Повторение                                                       | n; in a sentence: в разделе «Повторение»                                                                                                |
| today's game                                        | игра дня                                                         | "Today" = "Сегодня"                                                                                                                     |
| challenge                                           | вызов                                                            | m; "Challenge a friend" = "Бросить вызов другу"                                                                                         |
| leaderboard ; leaderboard round                     | таблица лидеров ; зачётный раунд                                 | f; one list on it ("board") = таблица; m; its result goes on the таблица лидеров                                                        |
| lesson ; quiz ; game                                | урок ; викторина ; игра                                          | m; f; f                                                                                                                                 |
| the site                                            | сайт                                                             | m                                                                                                                                       |
| account ; profile / Your profile                    | аккаунт ; профиль / Ваш профиль                                  | m; "Delete account" = "Удалить аккаунт"; m                                                                                              |
| sign in / sign out                                  | войти / выйти                                                    | "the sign-in" = вход                                                                                                                    |
| animal (a player's picture)                         | животное                                                         | n; picture = картинка (f), photo = фото (n)                                                                                             |
| locked / unlock                                     | закрыто / открыть                                                | "Animal unlocked" = "Новое животное открыто"                                                                                            |
| map                                                 | карта                                                            | f; "World map" = "Карта мира"                                                                                                           |
| Atlas / Learn / Play                                | Атлас / Уроки / Игры                                             | the three menu words; "Go back to Play" = "Назад к играм"; "Play · 15 games" = "Игры: 15"                                               |
| learn (verb)                                        | изучить                                                          | "Learn Africa" = "Изучить Африку"; "learnt" = "изучено"                                                                                 |
| outline                                             | контур                                                           | m                                                                                                                                       |
| shape (a thing in a game)                           | контур                                                           | the same as outline: "Начать: 10 контуров"                                                                                              |
| shape (a property)                                  | форма                                                            | f; "keeps shapes" = "сохраняет форму"                                                                                                   |
| size / area                                         | размер / площадь                                                 | m / f                                                                                                                                   |
| flag ; pin                                          | флаг ; метка                                                     | m; f; "Put a pin on" = "Поставьте метку на"                                                                                             |
| position (on the map)                               | положение                                                        | n; in Jigsaw "на своё место", "in position" = "на месте"                                                                                |
| name (verb) ; type (on a keyboard)                  | назвать / назовите ; ввести / введите                            | "8 of 10 named" = "названо: 8 из 10"                                                                                                    |
| find ; order                                        | найти / найдите ; порядок                                        | m; "in order" = "по порядку"                                                                                                            |
| time limit ; lives                                  | ограничение времени ; жизнь                                      | n; "With a time limit" = "На время"; f; 1 жизнь, 3 жизни, 5 жизней                                                                      |
| source ; licence ; No data                          | источник ; лицензия ; Нет данных                                 | m; f                                                                                                                                    |
| Sources and licences                                | Источники и лицензии                                             |                                                                                                                                         |
| share (a link) ; copy the link                      | поделиться ; скопировать ссылку                                  | "The link is copied." = "Ссылка скопирована."                                                                                           |
| share (part of a total)                             | доля                                                             | f; "of the total" = "от общего количества"                                                                                              |
| state / province (unit of a land)                   | see section e                                                    |                                                                                                                                         |
| region                                              | регион                                                           | m; the label "Region", "Zone", "Part of Italy" too; "Autonomous region" = "Автономная область" in Italy, "Автономный регион" in Finland |
| state (in a status)                                 | государство                                                      | "UN member state" = "Государство — член ООН"                                                                                            |
| question / answer ; Show the answer                 | вопрос / ответ ; Показать ответ                                  | "Вопрос 3 из 10"; for "Place 3 of 10" too, because "Место 3" reads as a rank                                                            |
| more / less ; higher / lower (a figure)             | больше / меньше ; выше / ниже                                    | "самый высокий / самый низкий показатель"                                                                                               |
| population                                          | население                                                        | n; people = люди, with a number "человек"                                                                                               |
| land / land border                                  | суша / сухопутная граница                                        | "No land borders" = "Нет сухопутных границ"                                                                                             |
| border / coast                                      | граница / побережье                                              | "landlocked" = "нет выхода к морю"                                                                                                      |
| world / The world                                   | мир / Весь мир                                                   | "in the world" = "в мире"; "Everywhere" = "Везде"                                                                                       |
| river / lake / mountain range                       | река / озеро / горы                                              | горы is plural: "Какие горы выделены?"                                                                                                  |
| desert / sea / ocean                                | пустыня / море / океан                                           |                                                                                                                                         |
| feature (river, lake, sea…)                         | объект                                                           | m; "10 объектов"                                                                                                                        |
| piece (Jigsaw) / board                              | деталь (f) / поле (n)                                            | "Jigsaw" = Пазл                                                                                                                         |
| route / pair / set                                  | маршрут / пара / набор                                           | m / f / m                                                                                                                               |
| player / friend ; projection / equator              | игрок / друг ; проекция / экватор                                |                                                                                                                                         |
| Privacy / Terms ; Language / Main menu              | Конфиденциальность / Условия ; Язык / Главное меню               |                                                                                                                                         |
| progress / save / delete ; page / browser / device  | прогресс / сохранить / удалить ; страница / браузер / устройство |                                                                                                                                         |
| Load the page again.                                | Загрузите страницу ещё раз.                                      | "Wait for the map." = "Подождите: карта загружается."                                                                                   |
| for example / such as ; calculate / estimate (noun) | например ; рассчитывать / оценка                                 |                                                                                                                                         |
| Change the game                                     | Изменить игру                                                    |                                                                                                                                         |
| drag / press                                        | перетащить / нажать                                              | "arrow keys" = "клавиши со стрелками"                                                                                                   |

## d. The 15 games and the groups

quiz = **Викторина** · shapes = **Контуры** · higher-or-lower = **Выше или ниже** · which-figure = **Что показывает карта?** · hot-and-cold = **Близко или далеко** · border-route = **Маршрут через границы** · size-sort = **По размеру** · resized = **Новый размер** · jigsaw = **Пазл** · further-north = **Что севернее?** · capitals = **Столицы** · flags = **Флаги** · land-and-water = **Суша и вода** · mystery-place = **Загадочное место** · name-them-all = **Назовите всё** (the same mode in «Суша и вода» is **Назвать всё**, an infinitive as the other two modes)

A game's name in a sentence stands in quote marks after the word игра: "в игре «Флаги»". No name changes its form.
Groups of figures: people = **Люди**, land = **Земля**, economy = **Экономика**, living = **Качество жизни**, air = **Воздух и море**, grows = **Урожай и рыба**.
Groups of games: Где что находится · Контуры и флаги · Столицы · Показатели · Одна страна подробно.

## e. The 10 lands

`the` is the same as `name`: Russian has no article. The cases are in the table `LAND` in section g.

| Land    | name and the | one                      | many                   | 2–4 (few)              | 5+ (many) and genitive plural |
| ------- | ------------ | ------------------------ | ---------------------- | ---------------------- | ----------------------------- |
| usa     | США          | штат                     | штаты                  | штата                  | штатов                        |
| mexico  | Мексика      | субъект федерации        | субъекты федерации     | субъекта федерации     | субъектов федерации           |
| canada  | Канада       | провинция или территория | провинции и территории | провинции и территории | провинций и территорий        |
| brazil  | Бразилия     | субъект федерации        | субъекты федерации     | субъекта федерации     | субъектов федерации           |
| germany | Германия     | земля                    | земли                  | земли                  | земель                        |
| italy   | Италия       | область                  | области                | области                | областей                      |
| spain   | Испания      | сообщество или город     | сообщества и города    | сообщества и города    | сообществ и городов           |
| japan   | Япония       | префектура               | префектуры             | префектуры             | префектур                     |
| india   | Индия        | штат или территория      | штаты и территории     | штата и территории     | штатов и территорий           |
| china   | Китай        | провинция или район      | провинции и районы     | провинции и района     | провинций и районов           |

In a land's own file: "Province" = Провинция, "State" = Штат, "Territory" (Canada) = Территория, "Federal district" = Федеральный округ, "City-state" = Город-земля, "Autonomous community" = Автономное сообщество, "Autonomous city" = Автономный город, "Metropolis" = Столичная префектура, "Union territory" = Союзная территория, "Municipality" (China) = Город центрального подчинения, "Special administrative region" = Специальный административный район. Every `regionLabel` is **Регион**. In a text about one land's figures "state" is штат, and in Germany земля.

## f. `inSentence`

Used only to make a common noun clear or small inside a sentence. It is always the nominative, never another case:

- A name that starts with a common noun has a capital in `name` and a small letter in `inSentence`: "Остров Мэн" → "остров Мэн", "Острова Кука" → "острова Кука", "Штат Мехико" → "штат Мехико".
- A lake whose name is a noun has the bare name in `name` and the word in `inSentence`: "Виктория" → "озеро Виктория". The same for a river or a desert that has the name of a country, a state or a city: "Конго" → "река Конго", "Тар" → "пустыня Тар".
- All other rows have no `inSentence`. Units: only for a name that starts with a common noun ("Остров Принца Эдуарда").

A value from `inSentence` can start with a small letter. When your sentence starts with the name, give it a capital with `upper()`.

## g. Sentences with a name they cannot change

A name comes in the nominative and stays in it. Put it after a colon, after "Это", before a dash, or alone at the start. No verb or adjective agrees with a name: it can be feminine or plural (Филиппины, Афины, США).

| English                                      | Russian                                                     |
| -------------------------------------------- | ----------------------------------------------------------- |
| Find X.                                      | Найдите на карте: X                                         |
| Where is X?                                  | Где на карте X? (no verb: "Где на карте Афины?")            |
| That is X. / Correct. That is X.             | Это X. / Верно. Это X.                                      |
| Not correct. That is X.                      | Неверно. Это X.                                             |
| X is not correct. Try again.                 | X — неверный ответ. Попробуйте ещё раз.                     |
| Close. That is X. T is its neighbour.        | Близко. Это X. T — сосед.                                   |
| X is a neighbour of the answer.              | X — сосед загаданного места.                                |
| The answer is X. / not X                     | Ответ: X. / Неверно. X — не тот ответ.                      |
| You chose X. (one name or a list)            | Вы выбрали: X.                                              |
| What is the capital of X?                    | X: какая столица?                                           |
| C is the capital of X.                       | X: столица — C.                                             |
| C is the capital of which country?           | C — столица какой страны?                                   |
| Capital: C.                                  | Столица: C.                                                 |
| Whose flag is this? / That is the flag of X. | Чей это флаг? / Это флаг: X.                                |
| Which is the flag of X?                      | X: какой флаг?                                              |
| N of M / N of M correct                      | N из M / верно: N из M                                      |
| N of M correct on the first try              | с первой попытки верно: N из M                              |
| N of M seen                                  | просмотрено: N из M                                         |
| in Africa / Learn Africa / Share of Africa   | в Африке / Изучить Африку / Доля Африки (table `CONTINENT`) |
| in the Midwest (a region of a land)          | регион: Средний Запад                                       |
| About X / More about X                       | X: описание / Подробнее: X                                  |
| Share X (button)                             | Поделиться: X                                               |
| X keeps its size.                            | X — без изменения размера.                                  |
| X has no figure. (one name or a list)        | Нет данных: X.                                              |
| in the game G                                | в игре «G»                                                  |

Ranks. "26th of 197" = "26-е место из 197"; "3rd of 236 places" = "3-е место среди 236 стран и территорий"; "joint 1st of 194" = "делит 1-е место из 194"; "Rank 1 is the highest." = "1-е место — самый высокий показатель." "The highest" = "самый высокий показатель", "the lowest" = "самый низкий показатель", "the 3rd highest" = "3-е место сверху", "the 3rd lowest" = "3-е место снизу", "the joint 3rd lowest" = "делит 3-е место снизу". A rank of a player is "место" too.

The labels `most` and `least` start with a capital and are "Самые …" (nominative plural) or "Больше всего … / Меньше всего …". "Most people first" is `Сначала ${lower(most)}`: "Сначала самые населённые", "Сначала больше всего кофе".

A number of people that comes as a written value can be any number, so do not put "человек" after it when another form is possible: "Население: 17,2 миллиона."

A noun that comes as a value (`one`, `many`, `the`, a continent, a kind) is in the nominative. Take its other forms from these tables. Copy the ones you need into your file, with only the rows and fields you use.

<!-- prettier-ignore -->
```ts
const upper = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
const lower = (s: string) => s.charAt(0).toLowerCase() + s.slice(1);

/** Forms of a noun, by `one`. `few` and `genPl` go after a count; `lit` is "highlighted". */
const NOUN: Record<string, { acc: string; gen: string; few: string; genPl: string; datPl: string; which: string; ofWhich: string; every: string; lit: string; litAcc: string }> = {
	страна: { acc: 'страну', gen: 'страны', few: 'страны', genPl: 'стран', datPl: 'странам', which: 'какая страна', ofWhich: 'какой страны', every: 'каждую страну', lit: 'выделена', litAcc: 'выделенную страну' },
	территория: { acc: 'территорию', gen: 'территории', few: 'территории', genPl: 'территорий', datPl: 'территориям', which: 'какая территория', ofWhich: 'какой территории', every: 'каждую территорию', lit: 'выделена', litAcc: 'выделенную территорию' },
	место: { acc: 'место', gen: 'места', few: 'места', genPl: 'мест', datPl: 'местам', which: 'какое место', ofWhich: 'какого места', every: 'каждое место', lit: 'выделено', litAcc: 'выделенное место' },
	штат: { acc: 'штат', gen: 'штата', few: 'штата', genPl: 'штатов', datPl: 'штатам', which: 'какой штат', ofWhich: 'какого штата', every: 'каждый штат', lit: 'выделен', litAcc: 'выделенный штат' },
	'субъект федерации': { acc: 'субъект федерации', gen: 'субъекта федерации', few: 'субъекта федерации', genPl: 'субъектов федерации', datPl: 'субъектам федерации', which: 'какой субъект федерации', ofWhich: 'какого субъекта федерации', every: 'каждый субъект федерации', lit: 'выделен', litAcc: 'выделенный субъект федерации' },
	'провинция или территория': { acc: 'провинцию или территорию', gen: 'провинции или территории', few: 'провинции и территории', genPl: 'провинций и территорий', datPl: 'провинциям и территориям', which: 'какая провинция или территория', ofWhich: 'какой провинции или территории', every: 'каждую провинцию и территорию', lit: 'выделена', litAcc: 'выделенную провинцию или территорию' },
	земля: { acc: 'землю', gen: 'земли', few: 'земли', genPl: 'земель', datPl: 'землям', which: 'какая земля', ofWhich: 'какой земли', every: 'каждую землю', lit: 'выделена', litAcc: 'выделенную землю' },
	область: { acc: 'область', gen: 'области', few: 'области', genPl: 'областей', datPl: 'областям', which: 'какая область', ofWhich: 'какой области', every: 'каждую область', lit: 'выделена', litAcc: 'выделенную область' },
	'сообщество или город': { acc: 'сообщество или город', gen: 'сообщества или города', few: 'сообщества и города', genPl: 'сообществ и городов', datPl: 'сообществам и городам', which: 'какое сообщество или какой город', ofWhich: 'какого сообщества или города', every: 'каждое сообщество и каждый город', lit: 'выделен', litAcc: 'выделенное сообщество или город' },
	префектура: { acc: 'префектуру', gen: 'префектуры', few: 'префектуры', genPl: 'префектур', datPl: 'префектурам', which: 'какая префектура', ofWhich: 'какой префектуры', every: 'каждую префектуру', lit: 'выделена', litAcc: 'выделенную префектуру' },
	'штат или территория': { acc: 'штат или территорию', gen: 'штата или территории', few: 'штата и территории', genPl: 'штатов и территорий', datPl: 'штатам и территориям', which: 'какой штат или какая территория', ofWhich: 'какого штата или какой территории', every: 'каждый штат и каждую территорию', lit: 'выделена', litAcc: 'выделенный штат или территорию' },
	'провинция или район': { acc: 'провинцию или район', gen: 'провинции или района', few: 'провинции и района', genPl: 'провинций и районов', datPl: 'провинциям и районам', which: 'какая провинция или какой район', ofWhich: 'какой провинции или какого района', every: 'каждую провинцию и каждый район', lit: 'выделен', litAcc: 'выделенную провинцию или район' }
};

/** The 6 kinds of feature. Горы is a plural. */
const KIND: Record<string, { which: string; lit: string; acc: string }> = {
	река: { which: 'какая река', lit: 'выделена', acc: 'реку' },
	озеро: { which: 'какое озеро', lit: 'выделено', acc: 'озеро' },
	горы: { which: 'какие горы', lit: 'выделены', acc: 'горы' },
	пустыня: { which: 'какая пустыня', lit: 'выделена', acc: 'пустыню' },
	море: { which: 'какое море', lit: 'выделено', acc: 'море' },
	океан: { which: 'какой океан', lit: 'выделен', acc: 'океан' }
};

const CONTINENT: Record<string, { in: string; acc: string; gen: string }> = {
	Африка: { in: 'в Африке', acc: 'Африку', gen: 'Африки' },
	Азия: { in: 'в Азии', acc: 'Азию', gen: 'Азии' },
	Европа: { in: 'в Европе', acc: 'Европу', gen: 'Европы' },
	'Северная Америка': { in: 'в Северной Америке', acc: 'Северную Америку', gen: 'Северной Америки' },
	'Южная Америка': { in: 'в Южной Америке', acc: 'Южную Америку', gen: 'Южной Америки' },
	Океания: { in: 'в Океании', acc: 'Океанию', gen: 'Океании' }
};

const LAND: Record<string, { in: string; gen: string }> = {
	США: { in: 'в США', gen: 'США' }, Мексика: { in: 'в Мексике', gen: 'Мексики' },
	Канада: { in: 'в Канаде', gen: 'Канады' }, Бразилия: { in: 'в Бразилии', gen: 'Бразилии' },
	Германия: { in: 'в Германии', gen: 'Германии' }, Италия: { in: 'в Италии', gen: 'Италии' },
	Испания: { in: 'в Испании', gen: 'Испании' }, Япония: { in: 'в Японии', gen: 'Японии' },
	Индия: { in: 'в Индии', gen: 'Индии' }, Китай: { in: 'в Китае', gen: 'Китая' }
};
```

If the value can be a noun that a table does not have, fall back to the noun itself (`NOUN[one]?.acc ?? one`). Where a message gets `many` and not `one`, key the table by `many` (штаты, субъекты федерации, …). `plural()` needs `one`, `few`, `many`, `other`: 1 страна, 3 страны, 5 стран; `other` (a fraction) is the same as `few`. "21 провинция и территория" is right for `one`.

"Which state is highlighted?" = `${upper(NOUN[one].which)} ${NOUN[one].lit}?`. "Choose the state on the map." = `Выберите на карте ${NOUN[one].acc}.` "Quiz about the states" = `Викторина по ${NOUN[one].datPl}`. "No other state" = `Нет соседних ${NOUN[one].genPl}`.

## h. Names

- Countries: the short name of a Russian school atlas. США, ЮАР, ОАЭ, Великобритания, Южная Корея, Северная Корея, ДР Конго, Республика Конго, Центральноафриканская Республика, Кот-д’Ивуар, Кабо-Верде, Восточный Тимор, Мьянма, Эсватини, Чехия, Северная Македония, Турция, Палестина, Тайвань, Косово, Гонконг, Макао. Where two names are in use: Беларусь (not Белоруссия), Молдова (not Молдавия), Киргизия (not Кыргызстан), Туркменистан, Таиланд. The capital of Ukraine is Киев. "in Ukraine" = "на Украине". All spellings are in data.json: use them everywhere.
- In the descriptions a name declines as usual: "столица Перу", "граница с Филиппинами".
- An independent state of islands has a capital in the second word (Соломоновы Острова, Маршалловы Острова); an island group that is not a state has a small one (Фарерские острова, Каймановы острова).
- Rivers, lakes and ranges: see section f. Adjective names keep the noun: Ладожское озеро, Красное море, Скалистые горы, Оранжевая река. Янцзы, Хуанхэ, Меконг, Ганг, Инд, Евфрат, Тигр, Рейн, Эльба, Висла. "Río de la Plata" = Ла-Плата, "Rub’ al Khali" = Руб-эль-Хали, "English Channel" = Ла-Манш, "Persian Gulf" = Персидский залив, "Sea of Japan" = Японское море; where the English gives two names, keep both: "Японское море (Восточное море)".
- Saint: Сент- in English names, Сен- in French, Синт- in Dutch, Сан- in Spanish and Portuguese, always with a hyphen. Apostrophe: ’ (Кот-д’Ивуар).
- Chinese names by Palladius (Сычуань, Чунцин, Шэньси is Shaanxi and Шаньси is Shanxi), Japanese by Polivanov (Тиба, Коти, Айти, Гумма). Short names of provinces with no kind of unit: Синьцзян, Тибет, Гуанси, Нинся, Внутренняя Монголия.
- The reference file has wrong names for Italy and Spain (they are provinces) and for the State of Mexico. Use: Валле-д’Аоста, Пьемонт, Ломбардия, Трентино-Альто-Адидже, Венето, Фриули-Венеция-Джулия, Лигурия, Эмилия-Романья, Тоскана, Умбрия, Марке, Лацио, Абруццо, Молизе, Кампания, Апулия, Базиликата, Калабрия, Сицилия, Сардиния; Страна Басков, Арагон, Каталония, Эстремадура, Андалусия, Галисия, Кастилия и Леон, Кастилия-Ла-Манча, Валенсия, Мурсия, Канарские острова, Ла-Риоха; Штат Мехико (the state) and Мехико (the city).
- Disputed places: the same status as the English, no stronger and no weaker. "claimed by X" = "на которую (на который, на которое) претендует X"; "recognised only by Turkey" = "признанное только Турцией"; "Self-declared state" = "Самопровозглашённое государство"; "Partially recognised state" = "Частично признанное государство"; "Disputed territory" = "Спорная территория"; "(status disputed)" = "(статус оспаривается)". A sentence about Crimea, the Golan Heights or Western Sahara is translated word for word, with nothing added. "Falkland Islands" = Фолклендские острова.
