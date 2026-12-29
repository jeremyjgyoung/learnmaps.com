# Bengali (bn) glossary for Learn Maps

Standard Bengali (চলিত ভাষা) that reads well in Bangladesh and in West Bengal. Every translator of Bengali follows this file exactly.

## a. Form of address and tone

- Address the reader as **আপনি**, with the polite imperative: বেছে নিন, খুঁজুন, টাইপ করুন, চাপুন. Never তুমি or তুই. No "দয়া করে". Leave আপনি out where the verb already shows it, but keep it in "আপনি X বেছে নিয়েছেন।"
- Plain school Bengali: short sentences, everyday words. No সাধু forms (করিয়াছে, হইতে). Bengali has no gender and no article: add nothing for them.
- A loan word in Bengali script is right where it is the usual word of Bengali apps (কুইজ, স্কোর, লিংক, রাউন্ড, সাইন ইন). No Latin word, except the names in the brief (Learn Maps, Google, World Bank, CC BY 4.0) and the keys Tab and Enter.
- Words that divide the two sides: use the one that both sides read without a stop. Water is **জল** alone and in compounds (জলভাগ, জলবিদ্যুৎ); never পানি.
- The people who run the site are **আমরা**. The site is **সাইটটি** or "এই সাইট".
- Spelling: Bangla Academy rules, with ই-কার and উ-কার in loan words (গ্রিস, জার্মানি, ফরাসি, লাইব্রেরি), but চীন. Write হলো, কোনো, ভালো, মতো, আরও, এখনো, কী (what) and কি (yes/no question). "-গুলো", not "-গুলি". ং in বাংলা, হংকং, ব্যাংক, লিংক; ঙ্গ and ঙ্ক inside a word (টোঙ্গা, শ্রীলঙ্কা). খ্রিস্টপূর্ব, খ্রিস্টাব্দ. "শুধু", not কেবল. "জন্য", "সঙ্গে" (not সাথে), "থেকে".
- Characters: no ZWJ or ZWNJ in the name of a place (the search box cannot match it). The letters য়, ড়, ঢ় have two encodings. After you write a file, put it in NFC, so that a word is the same in every file:
  `python3 -c "import sys,unicodedata as u; [open(f,'w',encoding='utf-8').write(t) for f in sys.argv[1:] for t in [u.normalize('NFC',open(f,encoding='utf-8').read())]]" <files>`

## b. Punctuation, digits, numbers and units

- Full stop: the danda **।** with no space before it. ? ! , : ; as in English, with no space before. A label and its value: "রাজধানী: লিমা".
- Quote marks: “ ” and, inside them, ‘ ’.
- Digits: Bengali ০–৯ everywhere, in fixed text and in JSON too ("৩টি", "২.৫%"). In a message, always through `num()`, which gives Bengali grouping (১২,৩৪,৫৬৭) and a decimal point (৬৩.৬).
- A number and its unit: number, space, unit ("৪০ কিমি", "৪,৪২১ মি", "০ °সে"). The % sign has no space: "৩০%".
- km = **কিমি**, m = **মি**, km² = **বর্গ কিমি**, mm = **মিমি**, °C = **°সে**, % = **%**, tonnes = **টন**, µg/m³ stays, $ stays before the number ("$৩"); "dollars" = ডলার. No dots in কিমি, মি, মিমি, সে.
- "per" = প্রতি: "প্রতি বর্গ কিমিতে", মাথাপিছু = per person, নারীপ্রতি = per woman. Years = বছর ("৬৩.৬ বছর"), days = দিন.
- A thing that is counted takes **টি** on the number, with no space: "৫টি দেশ", "১টি প্রশ্ন". Not with দিন, বছর, কিমি, লাখ, কোটি, %. People take জন: "৫ জন খেলোয়াড়". After a number the noun has no plural: never "৫টি দেশগুলো".
- An ending on a number or a sign takes a hyphen, if the number has no টি or unit: "৬০%-এর", "১০০-এর". With টি it joins: "১৯৭টির".
- A time for a screen reader is in whole words: "২ মিনিট ৫ সেকেন্ড". A clock stays "৪:০৫".
- Large numbers: the site writes "৫.৬ লাখ", "১.৭ কোটি", "৮০৯ কোটি", "২৫ লাখ কোটি". Do the same in the descriptions, with the same value: thousand = হাজার, 100,000 = ১ লাখ, million = ১০ লাখ, 10 million = ১ কোটি, billion = ১০০ কোটি, trillion = ১ লাখ কোটি. So "390,000" is "৩,৯০,০০০", "5.6 million" is "৫৬ লাখ", "10.5 million" is "১.০৫ কোটি", "84 million" is "৮.৪ কোটি", "1.4 billion" is "১৪০ কোটি". Never লক্ষ, মিলিয়ন or বিলিয়ন. Never round.
- A small number that is a word in English is a word: দুই, তিন, "এক-চতুর্থাংশ", "দুই-তৃতীয়াংশ", "অর্ধেক". "about 10%" = "প্রায় ১০%". "more than" = "-এর বেশি" / "বেশি"; "under 2.5%" = "২.৫%-এর কম".
- A year has no grouping, and takes সাল in a sentence: "১৯১৭ সালে". A range in a sentence: "১৯৪০ থেকে ১৯৯১ সাল পর্যন্ত"; in a label: "২০১০–২০২৫". A century: "১৮শ শতকে"; "the 1800s" as a century is "১৯শ শতকে", because "১৮০০-এর দশক" is only ten years. A decade: "১৮৩০-এর দশকে". BC = খ্রিস্টপূর্ব.
- Latitude and longitude: in a sentence or a label of a line, the whole word ("৬০° উত্তর", "৩০° দক্ষিণ"); in compact coordinates, "১০.৭° দ. ৫৩.২° প." (উ. দ. পূ. প.).
- Compass: উত্তর, উত্তর-পূর্ব, পূর্ব, দক্ষিণ-পূর্ব, দক্ষিণ, দক্ষিণ-পশ্চিম, পশ্চিম, উত্তর-পশ্চিম. In a sentence add দিক / দিকে: "উত্তর দিকে".
- Position in an order: ১ম, ২য়, ৩য়, ৪র্থ, ৫ম, ৬ষ্ঠ, ৭ম, ৮ম, ৯ম, ১০ম, ১১তম, ১২তম … (helper `nth` in section g). "26th of 197" = "১৯৭টির মধ্যে ২৬তম". A place in a row is "২ নম্বর".

## c. Fixed terms (one translation each)

| English                                                                     | Bengali                                   | Note                                                                                                          |
| --------------------------------------------------------------------------- | ----------------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| choose                                                                      | বেছে নিন                                  | verb বেছে নেওয়া; "You chose X." = "আপনি X বেছে নিয়েছেন।"                                                      |
| highlighted                                                                 | চিহ্নিত                                    | "চিহ্নিত দেশ"; "The map highlights X" = "মানচিত্রে X চিহ্নিত করা হয়"                                             |
| figure                                                                      | পরিসংখ্যান                                 | a number about a place; "২টি পরিসংখ্যান", "সব পরিসংখ্যান"                                                       |
| place                                                                       | স্থান                                      | a country or a territory; never জায়গা                                                                         |
| country                                                                     | দেশ                                       |                                                                                                               |
| territory                                                                   | ভূখণ্ড                                      | also Canada's; "With territories" = "ভূখণ্ডসহ"                                                                  |
| continent                                                                   | মহাদেশ                                    |                                                                                                               |
| capital                                                                     | রাজধানী                                   |                                                                                                               |
| neighbour                                                                   | প্রতিবেশী                                  | "The neighbours" = "প্রতিবেশীরা"                                                                               |
| correct / Correct.                                                          | সঠিক / সঠিক।                              |                                                                                                               |
| not correct / Not correct.                                                  | সঠিক নয় / সঠিক নয়।                        | never ভুল                                                                                                      |
| Close. (a near miss)                                                        | কাছাকাছি।                                 |                                                                                                               |
| on the first try                                                            | প্রথম চেষ্টায়                               | in the score ring: "প্রথম চেষ্টা"                                                                               |
| try (noun) / Try again.                                                     | চেষ্টা / আবার চেষ্টা করুন।                   |                                                                                                               |
| guess                                                                       | অনুমান                                     | "Guess a place" = "একটি স্থান অনুমান করুন"; "Last guess" = "শেষ অনুমান"                                           |
| hint                                                                        | ইঙ্গিত                                     |                                                                                                               |
| clue (Mystery place)                                                        | সূত্র                                       |                                                                                                               |
| round                                                                       | রাউন্ড                                     | "Round complete" = "রাউন্ড শেষ", "Perfect round" = "নিখুঁত রাউন্ড"                                                |
| complete (after a dot; a place, a map)                                      | শেষ / সম্পূর্ণ                               | "Finish" = "শেষ করুন"; "কুইজ · ইউরোপ · শেষ"; "Map complete" = "মানচিত্র সম্পূর্ণ"                                   |
| score                                                                       | স্কোর                                      |                                                                                                               |
| streak                                                                      | ধারা                                      | "আপনার ধারা ৫ দিনের।"; alone as a label: "খেলার ধারা"; "in a row" = টানা ("টানা ৫ দিন")                       |
| level; easy / medium / hard                                                 | স্তর; সহজ / মাঝারি / কঠিন                  | "all levels" = "সব স্তর"                                                                                       |
| Start                                                                       | শুরু করুন                                    | "শুরু করুন: ১০টি প্রশ্ন"                                                                                           |
| Quit                                                                        | ছেড়ে দিন                                  |                                                                                                               |
| continue                                                                    | চালিয়ে যান                                | "চালিয়ে যান: আফ্রিকা"                                                                                          |
| again                                                                       | আবার                                      | "Play again" = "আবার খেলুন"                                                                                    |
| Review (part of the site)                                                   | পুনরালোচনা                                 | "In Review" = "পুনরালোচনায়"                                                                                    |
| today's game                                                                | আজকের খেলা                                |                                                                                                               |
| challenge                                                                   | চ্যালেঞ্জ                                   | "Challenge a friend" = "বন্ধুকে চ্যালেঞ্জ করুন"                                                                    |
| leaderboard                                                                 | লিডারবোর্ড                                 | one list on it ("board") = বোর্ড                                                                               |
| leaderboard round                                                           | লিডারবোর্ড রাউন্ড                           |                                                                                                               |
| lesson                                                                      | পাঠ                                       |                                                                                                               |
| quiz / game                                                                 | কুইজ / খেলা                                | "১৫টি খেলা"                                                                                                   |
| the site                                                                    | সাইট                                      |                                                                                                               |
| account / Delete account                                                    | অ্যাকাউন্ট / অ্যাকাউন্ট মুছুন                   |                                                                                                               |
| profile / Your profile                                                      | প্রোফাইল / আপনার প্রোফাইল                   |                                                                                                               |
| sign in / sign out                                                          | সাইন ইন করুন / সাইন আউট করুন                | "the sign-in" = সাইন ইন                                                                                       |
| animal (a player's picture)                                                 | প্রাণী                                     | picture = ছবি; photo = ফটো                                                                                    |
| locked / unlock                                                             | তালাবদ্ধ / খোলা                            | "Animal unlocked" = "নতুন প্রাণী খুলেছে"                                                                         |
| map                                                                         | মানচিত্র                                   | "World map" = "বিশ্বের মানচিত্র"; never ম্যাপ                                                                    |
| Atlas / Learn / Play                                                        | অ্যাটলাস / শিখুন / খেলুন                     | the three menu words                                                                                          |
| learn (a named place, the states)                                           | চিনুন                                      | "Learn Africa" = "আফ্রিকা চিনুন"; "You learnt X." = "আপনি X চিনেছেন।"; learn in general = শেখা                  |
| outline                                                                     | রূপরেখা                                    | "the outline that pulses" = "যে রূপরেখা স্পন্দিত হচ্ছে"                                                           |
| shape                                                                       | আকৃতি                                      |                                                                                                               |
| size                                                                        | আকার                                      | "True size" = "প্রকৃত আকার"                                                                                     |
| flag                                                                        | পতাকা                                     |                                                                                                               |
| pin                                                                         | পিন                                       | "Put a pin on …" = "…-তে পিন বসান"                                                                            |
| position (on the map, on the board)                                         | অবস্থান                                    | "in position" = "নিজের অবস্থানে"                                                                               |
| type (on a keyboard)                                                        | টাইপ করুন                                  |                                                                                                               |
| name (verb)                                                                 | নাম বলুন                                   | "Name the country" = "দেশটির নাম বলুন"; "8 named" = "৮টির নাম বলা হয়েছে"                                       |
| find                                                                        | খুঁজুন                                       | past: "খুঁজে পেয়েছেন"                                                                                           |
| order / in order                                                            | ক্রম / ক্রমানুসারে                           |                                                                                                               |
| time limit / Time                                                           | সময়সীমা / সময়                             |                                                                                                               |
| lives                                                                       | জীবন                                      | "৩টি জীবন"                                                                                                    |
| source / licence                                                            | উৎস / লাইসেন্স                             | "Sources and licences" = "উৎস ও লাইসেন্স"                                                                      |
| data, information                                                           | তথ্য                                       | "No data" = "তথ্য নেই"                                                                                         |
| share (a link)                                                              | শেয়ার করুন                                 |                                                                                                               |
| share (a part of a total), part                                             | অংশ                                       | "of the total" = "মোটের"; "30% of the total" = "মোটের ৩০%"                                                    |
| copy the link                                                               | লিংক কপি করুন                              | "The link is copied." = "লিংক কপি হয়েছে।"                                                                     |
| state / province (unit of a land)                                           | রাজ্য / প্রদেশ                              | "রাজ্য" for the United States too, not অঙ্গরাজ্য                                                                 |
| state (sovereign, in a status)                                              | রাষ্ট্র                                     |                                                                                                               |
| region (a group of countries or units; Italy's and Spain's unit; the label) | অঞ্চল                                      | "Zone" = বলয়; "area" of the world = এলাকা                                                                     |
| question                                                                    | প্রশ্ন                                      |                                                                                                               |
| answer                                                                      | উত্তর                                      | the same word as north: never put the two in one sentence. See section g                                      |
| Show the answer                                                             | উত্তর দেখান                                | "You asked for the answer." = "আপনি উত্তর দেখতে চেয়েছেন।"                                                      |
| more, higher / less, lower                                                  | বেশি / কম                                 |                                                                                                               |
| the highest / the lowest (a rank)                                           | সর্বোচ্চ / সর্বনিম্ন                          | "৩য় সর্বোচ্চ", "যৌথ ২য় সর্বনিম্ন"                                                                                 |
| rank / joint                                                                | র‍্যাঙ্ক / যৌথ                              | "Rank 1 is the highest." = "১ম মানে সর্বোচ্চ।"                                                                  |
| population / area (of a place)                                              | জনসংখ্যা / আয়তন                            | people = মানুষ                                                                                                 |
| land / water (a surface)                                                    | ভূমি / জলভাগ                               | "No land borders" = "কোনো স্থলসীমান্ত নেই"; landlocked = স্থলবেষ্টিত                                              |
| border / coast / island                                                     | সীমান্ত / উপকূল / দ্বীপ                      | "Islands" in a name = দ্বীপপুঞ্জ                                                                                 |
| world / The world                                                           | বিশ্ব                                      | "in the world" = "বিশ্বে"; পৃথিবী only for the round planet and the globe                                       |
| Everywhere (choice of where)                                                | সারা বিশ্ব                                 | "Where" = "কোথায়"; "Countries only" = "শুধু দেশ"; All = সব                                                      |
| river / lake / mountain range                                               | নদী / হ্রদ / পর্বতমালা                      | mountain = পর্বত                                                                                               |
| desert / sea / ocean                                                        | মরুভূমি / সাগর / মহাসাগর                    | the sea in general (sea level, sea ice) = সমুদ্র; gulf, bay = উপসাগর                                            |
| feature (river, lake, sea…)                                                 | ভৌগোলিক উপাদান                            | "১২টি ভৌগোলিক উপাদান"                                                                                         |
| piece (Jigsaw) / board                                                      | টুকরো / বোর্ড                               |                                                                                                               |
| route / pair / set                                                          | পথ / জোড়া / সেট                           | "১০টি জোড়া"                                                                                                   |
| player / friend                                                             | খেলোয়াড় / বন্ধু                             |                                                                                                               |
| projection / equator                                                        | অভিক্ষেপ / নিরক্ষরেখা                       |                                                                                                               |
| Privacy / Terms                                                             | গোপনীয়তা / শর্তাবলি                        |                                                                                                               |
| Language / Main menu                                                        | ভাষা / প্রধান মেনু                          |                                                                                                               |
| progress / save / delete                                                    | অগ্রগতি / সেভ করুন / মুছুন                    |                                                                                                               |
| page / browser / device                                                     | পৃষ্ঠা / ব্রাউজার / ডিভাইস                   |                                                                                                               |
| Load the page again.                                                        | পৃষ্ঠাটি আবার লোড করুন।                      | "did not load" = "লোড হয়নি"; "Wait for X" = "X আসছে। অপেক্ষা করুন।"                                             |
| for example / such as                                                       | যেমন                                      |                                                                                                               |
| calculate / estimate (noun)                                                 | হিসাব করা / প্রাক্কলন                       | not অনুমান, which is a guess                                                                                   |
| Change the game                                                             | খেলা বদলান                                |                                                                                                               |
| drag / press                                                                | টেনে নিন / চাপুন                           | "With a keyboard, press Tab to move and Enter to choose." = "কিবোর্ডে সরতে Tab চাপুন এবং বেছে নিতে Enter চাপুন।" |
| United Nations / European Union                                             | জাতিসংঘ / ইউরোপীয় ইউনিয়ন                  | in a sentence; as a source, "UN" stays in Latin letters                                                       |
| highest point                                                               | সর্বোচ্চ বিন্দু                               | never সর্বোচ্চ স্থান or "সবচেয়ে উঁচু বিন্দু"                                                                         |
| all time (leaderboard)                                                      | সর্বকাল                                    | not সব সময়, which is "always"                                                                                 |
| head of state / president                                                   | রাষ্ট্রপ্রধান / রাষ্ট্রপতি                     |                                                                                                               |
| independence                                                                | স্বাধীনতা                                  | "became independent" = "স্বাধীন হয়"                                                                            |
| World Heritage Site                                                         | বিশ্ব ঐতিহ্যবাহী স্থান                       |                                                                                                               |
| national park                                                               | জাতীয় উদ্যান                               |                                                                                                               |
| rainforest                                                                  | রেইনফরেস্ট                                 | not বৃষ্টিবন                                                                                                    |
| coral reef / atoll                                                          | প্রবালপ্রাচীর / প্রবালদ্বীপ                   | one word each; "coral island" = প্রবালের দ্বীপ; the name Great Barrier Reef = গ্রেট ব্যারিয়ার রিফ                 |
| glacier / limestone / savanna                                               | হিমবাহ / চুনাপাথর / সাভানা                 |                                                                                                               |
| tectonic plate                                                              | টেকটোনিক পাত                              |                                                                                                               |
| hot spring / iron ore / wind farm                                           | উষ্ণ প্রস্রবণ / লোহার আকরিক / বায়ুবিদ্যুৎ কেন্দ্র |                                                                                                               |
| drinking water                                                              | খাবার জল                                  |                                                                                                               |
| has no coast                                                                | কোনো সমুদ্র উপকূল নেই                        | of a country                                                                                                  |
| mountain country                                                            | পাহাড়ি দেশ                                |                                                                                                               |
| than any other X                                                            | অন্য যেকোনো Xের চেয়ে                       | not "আর সব X"; "almost any other" = "প্রায় সব Xের চেয়ে"                                                        |
| only about N                                                                | মাত্র N-এর মতো                             | "মাত্র ১৮০ কিমির মতো"; not "মাত্র প্রায়"                                                                         |
| on, over                                                                    | ওপর / ওপরে                                | not উপর / উপরে                                                                                                |

## d. The 15 games and the 6 groups of figures

| id              | Name              |
| --------------- | ----------------- |
| quiz            | কুইজ               |
| shapes          | আকৃতি              |
| higher-or-lower | বেশি না কম        |
| which-figure    | মানচিত্র কী দেখায়? |
| hot-and-cold    | কাছে না দূরে       |
| border-route    | সীমান্তের পথ       |
| size-sort       | আকারের ক্রম        |
| resized         | বদলানো আকার       |
| jigsaw          | জিগস              |
| further-north   | আরও উত্তরে?        |
| capitals        | রাজধানী           |
| flags           | পতাকা             |
| land-and-water  | জল ও স্থল          |
| mystery-place   | রহস্যময় স্থান       |
| name-them-all   | সব নাম বলুন        |

Groups of figures: people = **মানুষ**, land = **ভূমি**, economy = **অর্থনীতি**, living = **জীবনমান**, air = **বায়ু ও সমুদ্র**, grows = **ফসল ও মাছ**.
Groups of games: কোন স্থান কোথায় · আকৃতি ও পতাকা · রাজধানী · পরিসংখ্যান · একটি দেশ বিস্তারিত.
A game of a land: "মার্কিন রাজ্য", "মেক্সিকোর রাজ্য", "মেক্সিকোর রাজধানীগুলো", "মেক্সিকোর আকৃতি", "মেক্সিকো জিগস" (see data.json).

## e. The 10 lands

`the` is the same as `name`: Bengali has no article. `one` and `many` have no plural ending: a count or সব goes before them ("৫০টি রাজ্য", "সব রাজ্য"). Where the English says "the states" with no count, add গুলো to `many`: `${many}গুলো` = "রাজ্যগুলো", with an ending "রাজ্যগুলোর", "রাজ্যগুলোতে". `plural()` needs only `one` and `other`, and the two are nearly always the same in Bengali: then write one string without `plural()`.

| Land    | name and the    | one                     | many                   |
| ------- | --------------- | ----------------------- | ---------------------- |
| usa     | মার্কিন যুক্তরাষ্ট্র | রাজ্য                    | রাজ্য                   |
| mexico  | মেক্সিকো         | ফেডারেল ইউনিট           | ফেডারেল ইউনিট          |
| canada  | কানাডা          | প্রদেশ বা ভূখণ্ড           | প্রদেশ ও ভূখণ্ড           |
| brazil  | ব্রাজিল          | ফেডারেল ইউনিট           | ফেডারেল ইউনিট          |
| germany | জার্মানি         | রাজ্য                    | রাজ্য                   |
| italy   | ইতালি           | অঞ্চল                    | অঞ্চল                   |
| spain   | স্পেন            | অঞ্চল বা শহর             | অঞ্চল ও শহর             |
| japan   | জাপান           | প্রিফেকচার               | প্রিফেকচার              |
| india   | ভারত            | রাজ্য বা কেন্দ্রশাসিত অঞ্চল | রাজ্য ও কেন্দ্রশাসিত অঞ্চল |
| china   | চীন             | প্রদেশ বা অঞ্চল           | প্রদেশ ও অঞ্চল           |

In a land's own file: the name of a region made from a compass word ends in -াঞ্চল (উত্তরাঞ্চল, উত্তর-পূর্বাঞ্চল, মধ্যাঞ্চল). A figure has the same name, unit, `most` and `least` in every land (বেকারত্ব, গড় আয়ু, ডিগ্রিধারী মানুষ, "৬৫ ও তার বেশি বয়স"). "Region" = অঞ্চল, "Part of Italy" = ইতালির অংশ, "Zone" = বলয়. "State" = রাজ্য, "Province" = প্রদেশ, "Territory" (Canada) = ভূখণ্ড, "Union territory" = কেন্দ্রশাসিত অঞ্চল, "Autonomous community" and "Autonomous region" = স্বায়ত্তশাসিত অঞ্চল, "Autonomous city" = স্বায়ত্তশাসিত শহর, "Federal district" = ফেডারেল জেলা, "City-state" = নগর-রাজ্য, "Metropolis" = মহানগর, "Municipality" (China) = কেন্দ্রশাসিত মহানগর, "Special administrative region" = বিশেষ প্রশাসনিক অঞ্চল. Spain's "community" is অঞ্চল everywhere: সম্প্রদায় is a group of people.
The nouns of the world map: দেশ, ভূখণ্ড, স্থান.

## f. `inSentence`

Countries and units do **not** use `inSentence`: no article, and the helpers of section g make the endings.
Features use it, in data.json only: where the plain name has no word for its kind, the sentence form adds it, because "কঙ্গো", "নাইজার", "কলোরাডো" and "মিসৌরি" are also countries or states: name "কঙ্গো", `inSentence` "কঙ্গো নদী"; name "আল্পস", `inSentence` "আল্পস পর্বতমালা"; name "সাহারা", `inSentence` "সাহারা মরুভূমি". In the descriptions write the longer form too, the first time.

## g. Sentences with a name

The name itself never changes, but an ending joins it, and the last letter of the name decides the ending: ভারতের, কানাডার, মুম্বাইয়ের; ভারতে, কানাডায়, পেরুতে. The rule has no exceptions among names, so a message may use a value with an ending through these helpers. Copy the ones you need into your file. Never write `${name}ের` or `${name}-এর` by hand.

```ts
// Bengali only. An ending joins a name, and the last letter of the name decides its form.
const last = (name: string) =>
	name
		.normalize('NFC')
		.replace(/\u0981$/, '')
		.slice(-1);
const VOWELS = 'অআইঈউঊঋএঐওঔ\u09be\u09bf\u09c0\u09c1\u09c2\u09c3\u09c7\u09c8\u09cb\u09cc';
const isConsonant = (c: string) => /[ক-হ]/.test(c) || c === '\u09bc';

/** "of X": ভারতের, কানাডার, হাওয়াইয়ের, হংকংয়ের, Learn Maps-এর. */
const of = (name: string) => {
	const c = last(name);
	if ('ইঈউঊং'.includes(c) || name.endsWith('াও')) return `${name}য়ের`;
	if (VOWELS.includes(c)) return `${name}র`;
	return isConsonant(c) ? `${name}ের` : `${name}-এর`;
};

/** "in X": ভারতে, কানাডায়, পেরুতে, হংকংয়ে, Learn Maps-এ. */
const within = (name: string) => {
	const c = last(name);
	if ('আ\u09be'.includes(c)) return `${name}য়`;
	if (c === 'ং') return `${name}য়ে`;
	if (VOWELS.includes(c)) return `${name}তে`;
	return isConsonant(c) ? `${name}ে` : `${name}-এ`;
};

/** A position in an order: ১ম, ২য়, ৩য়, ৪র্থ, ৫ম, ৬ষ্ঠ, ৭ম, ১১তম. */
const nth = (n: number) =>
	num(n) + (['ম', 'য়', 'য়', 'র্থ', 'ম', 'ষ্ঠ', 'ম', 'ম', 'ম', 'ম'][n - 1] ?? 'তম');
```

The helpers also take a noun (`of(one)`) and a list: `of(list(names))` = "ভারত, নেপাল এবং ভুটানের". The words থেকে, সম্পর্কে, নিয়ে and হিসেবে follow the plain name.

| English                                      | Bengali                                  |
| -------------------------------------------- | ---------------------------------------- |
| Find X.                                      | X খুঁজুন                                    |
| That is X.                                   | এটি X।                                   |
| X is not correct.                            | X সঠিক নয়।                               |
| the capital of X / What is the capital of X? | Xের রাজধানী / Xের রাজধানী কী?            |
| Correct. C is the capital of X.              | সঠিক। Xের রাজধানী C।                     |
| Capital: C.                                  | রাজধানী: C।                              |
| The answer is X.                             | সঠিক উত্তর: X।                            |
| X is a neighbour of the answer.              | X সঠিক স্থানটির প্রতিবেশী।                 |
| That is X. T is its neighbour.               | এটি X, Tের প্রতিবেশী। (with `of(target)`) |
| N of M / N of M correct                      | Mটির মধ্যে Nটি / Mটির মধ্যে Nটি সঠিক       |
| N of M correct on the first try              | Mটির মধ্যে Nটি প্রথম চেষ্টায় সঠিক           |
| N of M places seen                           | Mটি স্থানের মধ্যে Nটি দেখা হয়েছে           |
| in Africa / in the world                     | আফ্রিকায় / বিশ্বে                          |
| About X / More about X                       | X সম্পর্কে / X সম্পর্কে আরও                  |
| Flag of X / Where is X?                      | Xের পতাকা / X কোথায়?                     |
| Where does X go? (also "Where do X go?")     | Xের অবস্থান কোথায়?                        |
| X keeps its size.                            | Xের আকার একই থাকে।                       |
| X has no figure. (one name or a list)        | Xের কোনো পরিসংখ্যান নেই।                  |
| Share X                                      | X শেয়ার করুন                              |
| Which state is highlighted?                  | কোন রাজ্য চিহ্নিত?                         |

- **Answer and north.** Both are উত্তর. In Near or far (`games.hot`) the answer is "লুকানো স্থান": "The answer is to the north." = "লুকানো স্থানটি উত্তর দিকে।"; "X is 40 km from the answer." = "X লুকানো স্থান থেকে ৪০ কিমি দূরে।" In Mystery place and Shapes, where a sentence about the answer needs an ending, say "সঠিক স্থানটি". Do not write "উত্তর হলো X": X can be উত্তর কোরিয়া.
- **Capitals with a note.** A capital can end in a bracket ("সুক্রে (সরকার লা পাজে)"). Put it last, after a colon or before "।", with no ending ("মানচিত্রে রাজধানীর অবস্থান দেখানো হয়েছে: C।"). Use `of(city)` only where the English message puts a capital of the pin or capital game in the sentence.
- The labels `most` and `least` of a figure are "সবচেয়ে বেশি <noun>" and "সবচেয়ে কম <noun>", or "সবচেয়ে বড়" and "সবচেয়ে ছোট". The names of the totals in `atlas.totals` are the names of the figures in data.json (rice = ধান, sugar cane = আখ, palm oil = পাম তেল, forest = বনভূমি, farmland = কৃষিজমি). "Most people first" = "সবচেয়ে বেশি মানুষ আগে".
- A noun that comes as a value is used as it comes: "প্রতিটি রাজ্য", "আর কোনো রাজ্য নেই", "একটি নদী", "এই রাজ্যের নাম কী?". For "the state" add টি: "চিহ্নিত রাজ্যটি", "রাজ্যটির".

## h. Names

- Countries: the short name of Bengali school atlases and news. The whole list is in data.json: use those spellings everywhere. মার্কিন যুক্তরাষ্ট্র, যুক্তরাজ্য, মিশর, গ্রিস, চীন, তুরস্ক, মিয়ানমার, নেদারল্যান্ডস, চেক প্রজাতন্ত্র, আইভরি কোস্ট, কেপ ভার্দে, পূর্ব তিমুর, ইসোয়াতিনি, উত্তর মেসিডোনিয়া, কঙ্গো গণতান্ত্রিক প্রজাতন্ত্র, কঙ্গো প্রজাতন্ত্র, নিরক্ষীয় গিনি, সেশেলস, ইসরায়েল, ফিলিস্তিন, তাইওয়ান, কসোভো, হংকং, ম্যাকাও.
- Compass words in a name: উত্তর / দক্ষিণ / পূর্ব / পশ্চিম before the name (উত্তর কোরিয়া, পশ্চিম আফ্রিকা, দক্ষিণ-পূর্ব এশিয়া). The region Southern Africa is দক্ষিণাঞ্চলীয় আফ্রিকা, not the country দক্ষিণ আফ্রিকা. Middle East = মধ্যপ্রাচ্য.
- States of the United States with a compass word or "New": as Bengali news writes them (নর্থ ডাকোটা, সাউথ ক্যারোলাইনা, ওয়েস্ট ভার্জিনিয়া, নিউ মেক্সিকো, নিউইয়র্ক). "New York City" = নিউইয়র্ক সিটি. For other lands, use the established Bengali name; if there is none, write the local name in Bengali letters. The names of India's states are the ones of West Bengal's atlases (কেরালা, গুজরাট, ওড়িশা, পশ্চিমবঙ্গ).
- "Saint", "St" and French "Saint" = সেন্ট; Dutch "Sint" = সিন্ট; Spanish and Italian "San" = সান, "Santa" = সান্তা; Portuguese "São" = সাও. "City" in a name = সিটি. "Mount X" = মাউন্ট X. "Fort", "Port" = ফোর্ট, পোর্ট.
- The English "a" of "cat" is অ্যা / ্যা (অ্যাঙ্গোলা, অ্যারিজোনা; but আফ্রিকা, আলাস্কা, আলাবামা are fixed). Spanish and Portuguese t, d = ত, দ (বোগোতা, সান্তিয়াগো); English and German t, d = ট, ড (বোস্টন, পটসডাম).
- Rivers, lakes and seas: the kind comes after the name (ভিক্টোরিয়া হ্রদ, লোহিত সাগর, বঙ্গোপসাগর, পারস্য উপসাগর). "Yellow River" = হোয়াংহো, "Nile" = নীলনদ, "Arctic Ocean" = উত্তর মহাসাগর, "Arctic Circle" = সুমেরু বৃত্ত, "Sea of Japan" = জাপান সাগর, "English Channel" = ইংলিশ চ্যানেল, "Rub’ al Khali" = রুব আল-খালি. Where English gives two names, keep both.
- Disputed places: the same status as the English, no stronger and no weaker. "claimed by X" = "X এটি দাবি করে"; "recognised only by Turkey" = "শুধু তুরস্ক এটিকে স্বীকৃতি দেয়"; "Self-declared state" = স্বঘোষিত রাষ্ট্র; "Partially recognised state" = আংশিক স্বীকৃত রাষ্ট্র; "Disputed territory" = বিতর্কিত ভূখণ্ড; "(status disputed)" = "(মর্যাদা বিতর্কিত)". "British Overseas Territory" = সমুদ্রপারের ব্রিটিশ ভূখণ্ড. "Status" = মর্যাদা. Own names: সাহরাউয়ি আরব গণতান্ত্রিক প্রজাতন্ত্র, সোমালিল্যান্ড প্রজাতন্ত্র, ফিলিস্তিন রাষ্ট্র, চীন প্রজাতন্ত্র (তাইওয়ান), উত্তর সাইপ্রাস তুর্কি প্রজাতন্ত্র, কসোভো প্রজাতন্ত্র.
- Publishers as a source stay in Latin letters (UN, FAO, World Bank, Eurostat, INEGI), and take an ending with a hyphen: "World Bank-এর". The same body in a sentence about the world is in Bengali: জাতিসংঘ, বিশ্ব স্বাস্থ্য সংস্থা, বিশ্বব্যাংক.
- Peoples and languages: Dutch = ডাচ (people ডাচরা), not ওলন্দাজ. Spanish: the language is স্প্যানিশ, the people are স্পেনীয়. Muslims = মুসলমান; মুসলিম only as an adjective ("মুসলিম শাসক"). Aztec = অ্যাজটেক, Maya = মায়া, Inca = ইনকা. "First peoples" = আদি জাতিগোষ্ঠী, Indigenous = আদিবাসী, "First Nations" of Canada = ফার্স্ট নেশনস.
- The Indus and the Brahmaputra are নদ: সিন্ধু নদ, ব্রহ্মপুত্র নদ. The Ionian Sea = আয়োনীয় সাগর. "The Americas" = আমেরিকা মহাদেশ, because আমেরিকা alone is read as the United States.
