# Indonesian (Bahasa Indonesia, `id`): glossary and decisions

Every translator of Indonesian follows this file. The language is standard Indonesian
(EYD edisi V, KBBI), in the plain style of a school atlas: short sentences, active verbs
where they read well, no slang, no regional words, no English left in.

## a. Form of address and tone

- The reader is **Anda**, always with a capital A: `skor Anda`, `Anda memilih …`. Never
  `kamu`, `-mu`, `kalian`, `kau`. It is the neutral polite form: right for a pupil, for an
  adult, and for the Privacy and Terms pages.
- Leave the pronoun out where Indonesian does not need it: `Pilih negara di peta.`
- Instructions are the plain base verb: `Pilih`, `Ketik`, `Seret`, `Tekan`, `Coba lagi`.
  No `-lah`, no `silakan`, no `tolong`, no `yuk`, no exclamation marks.
- The people who run the site are **kami** (never `kita`). The site is **situs ini**.
- Calm and factual. No praise that the English does not have (`Hebat!`), no softening
  (`belum tepat` for "not correct").
- Headings, buttons and labels are in sentence case: only the first word and proper
  names have a capital (`Pilih permainan`, `Sumber dan lisensi`). The names of the parts
  of the site keep their capital in a sentence: Atlas, Belajar, Bermain, Ulangan.
- Indonesian has no plural form and no article. Write the bare noun after a number
  (`54 tempat`). Do not double a noun for a plural where a count or `semua` is there
  (`semua tempat`, not `semua tempat-tempat`). Do not add `sebuah`, `seorang`, `buah`.
- A value that is a common noun (`one`, `many`, a kind of feature) comes in lower case.
  Where it starts a sentence, give it a capital in your part file with a small helper
  (`text.charAt(0).toUpperCase() + text.slice(1)`).

## b. Punctuation, digits, numbers and units

- Full stop, comma, colon, question mark as in English, with no space before them.
- Quote marks: **“…”**; inside a quote **‘…’**. Where the English has ‘…’ as the only
  quote, write “…”. The apostrophe in a name stays as the name has it (`N'Djamena`).
- Lists of three or more take the comma before `dan` / `atau`: `A, B, dan C`. `list()`
  gives the same. Two items: `A dan B`.
- The middle dot `·`, the arrows `‹ › →`, `×` and `…` stay, in the same place and role.
- A range of years or numbers in a label: en dash with no spaces (`2010–2025`). In a
  sentence: `dari 1940 sampai 1991`, `0 sampai 1`.
- Digits: Western digits. `num()` writes `1.234.567,5`: the full stop groups thousands,
  the comma is the decimal mark. In fixed text and in descriptions write the same:
  `390.000`, `1.340 km`, `10,5 juta`, `2,5%`. A year has no full stop: `1917`.
- Large numbers: `ribu`, `juta`, `miliar`, `triliun`, after the digits and with a space:
  `84 juta`, `1,4 miliar`, `1,28 juta km²`. Same value as the English, never rounded.
- Numbers stay digits where the English has digits. Words where the English has words
  (`dua pertiga`, `seperempat`, `separuh`, `tiga`).
- Number and unit: one space, the symbol not changed: `98 km`, `4.806 m`, `2 km²`,
  `25 °C`, `600 mm`, `5 µg/m³`. The per cent sign has no space: `30%`.
- Abbreviations: **km**, **m**, **km²**, **°C**, **%**, **mm**. Tonnes: **ton** (a word,
  not `t`). Money: `$` before the number, as the English has it (`$3`).
- "about 10%" → `sekitar 10%`. "more than" → `lebih dari`. "under 2.5%" → `di bawah 2,5%`.
- A position in an order: **ke-** with the digits: `ke-3`, `ke-26 dari 197`,
  `hari ke-28`, `abad ke-15`. "the highest" → `tertinggi`; "the 3rd highest" →
  `tertinggi ke-3`; "the lowest" → `terendah`; "joint" → `bersama`, after the rank
  (`tertinggi bersama`, `ke-2 bersama dari 194`). Never English endings.
- Latitude and longitude as Indonesian atlases write them: **LU**, **LS**, **BT**, **BB**
  with a space (`60° LU`, `10,7° LS 53,2° BB`).
- A time on a clock stays as the code gives it (`4:05`). Read aloud: `45 detik`,
  `2 menit`, `1 menit 5 detik`.
- The compass: utara, timur laut, timur, tenggara, selatan, barat daya, barat, barat laut.

## c. Fixed terms

One translation each, everywhere. Verbs are given in the form of an instruction.

| English                                    | Indonesian                                       | Note                                                          |
| ------------------------------------------ | ------------------------------------------------ | ------------------------------------------------------------- |
| choose                                     | pilih                                            | never `klik`, `tentukan`                                      |
| highlighted                                | disorot                                          | `negara yang disorot`; highlight (verb) `menyorot`            |
| figure                                     | angka                                            | a number about a place; `Dua angka`, `Semua angkanya`         |
| place                                      | tempat                                           | a country or a territory                                      |
| country                                    | negara                                           |                                                               |
| territory                                  | teritori                                         | not `wilayah`                                                 |
| disputed territory / area                  | wilayah sengketa                                 | the one fixed phrase with `wilayah`                           |
| continent                                  | benua                                            |                                                               |
| capital                                    | ibu kota                                         | two words                                                     |
| neighbour                                  | tetangga                                         | `bertetangga dengan` for "is a neighbour of"                  |
| correct                                    | benar                                            | `Benar.`                                                      |
| not correct                                | salah                                            | `Salah.`; "wrong position" `posisi yang salah`                |
| close (a near miss)                        | Hampir.                                          |                                                               |
| on the first try                           | pada percobaan pertama                           | in the score ring only, where 12 letters fit: `sekali coba`   |
| try (noun)                                 | percobaan                                        | "Try again" `Coba lagi`                                       |
| guess                                      | tebakan                                          | verb `tebak`                                                  |
| hint                                       | petunjuk                                         |                                                               |
| clue (Mystery place)                       | petunjuk                                         | the same word; the two never meet                             |
| round                                      | babak                                            | not `ronde`                                                   |
| score                                      | skor                                             |                                                               |
| streak                                     | runtunan                                         | `Runtunan Anda 5 hari.`                                       |
| level                                      | tingkat                                          |                                                               |
| easy / medium / hard                       | Mudah / Sedang / Sulit                           |                                                               |
| Start                                      | Mulai                                            | `Mulai: 10 pertanyaan`                                        |
| Quit                                       | Berhenti                                         | not `Keluar`, which is "sign out"                             |
| continue                                   | Lanjutkan                                        |                                                               |
| again                                      | lagi                                             | `Main lagi`, `Coba lagi`                                      |
| Review (part of the site)                  | Ulangan                                          | capital U; `ditanyakan lagi di Ulangan`                       |
| today's game                               | permainan hari ini                               |                                                               |
| challenge                                  | tantangan                                        | "Challenge a friend" `Tantang teman`                          |
| leaderboard                                | papan peringkat                                  | one list on it ("board"): `papan`                             |
| leaderboard round                          | babak papan peringkat                            |                                                               |
| lesson                                     | pelajaran                                        |                                                               |
| quiz                                       | kuis                                             |                                                               |
| game                                       | permainan                                        |                                                               |
| play (verb)                                | main / mainkan                                   | `Main lagi`, `Mainkan babak ini`                              |
| the site                                   | situs ini                                        |                                                               |
| account                                    | akun                                             |                                                               |
| profile                                    | profil                                           | "Your profile" `Profil Anda`                                  |
| sign in / sign out                         | Masuk / Keluar                                   |                                                               |
| animal                                     | hewan                                            |                                                               |
| picture / photo                            | gambar / foto                                    |                                                               |
| map                                        | peta                                             | "World map" `Peta dunia`                                      |
| Atlas / Learn / Play                       | Atlas / Belajar / Bermain                        | the three menu words                                          |
| learn (verb, with an object)               | pelajari                                         | `Pelajari Afrika`; learnt `sudah dipelajari`                  |
| outline                                    | garis tepi                                       | the drawn edge of a place                                     |
| shape                                      | bentuk                                           |                                                               |
| flag                                       | bendera                                          |                                                               |
| pin                                        | pin                                              | "put a pin" `pasang pin`                                      |
| position                                   | posisi                                           |                                                               |
| type (keyboard)                            | ketik                                            |                                                               |
| name (verb)                                | sebutkan                                         | `Sebutkan negaranya`; named `disebutkan`                      |
| name (noun)                                | nama                                             |                                                               |
| find (instruction)                         | cari                                             | `Cari Peru`; "you found it" `Anda menemukannya`               |
| show (on the screen, on the map)           | tampilkan / menampilkan                          | `Tampilkan jawaban`                                           |
| show (a colour or a line means)            | menunjukkan                                      | `Warna lebih gelap menunjukkan …`                             |
| answer                                     | jawaban                                          |                                                               |
| question                                   | pertanyaan                                       |                                                               |
| order                                      | urutan                                           | "in order" `berurutan`; "sort by" `Urutkan menurut`           |
| time limit                                 | batas waktu                                      |                                                               |
| lives                                      | nyawa                                            |                                                               |
| source                                     | sumber                                           |                                                               |
| licence                                    | lisensi                                          |                                                               |
| No data                                    | Tidak ada data                                   |                                                               |
| share (verb)                               | Bagikan                                          |                                                               |
| share (a part of a total)                  | bagian                                           | `bagian dari total`; not `persentase`, `pangsa`               |
| link / copy the link                       | tautan / salin tautan                            | `Tautan disalin.`                                             |
| state (unit of a land)                     | negara bagian                                    |                                                               |
| province                                   | provinsi                                         |                                                               |
| region (a group of countries or of states) | kawasan                                          | Italy's unit is `region` (see e)                              |
| feature (river, lake, range, desert, sea)  | kenampakan alam                                  | the school word                                               |
| river / lake / mountain range              | sungai / danau / pegunungan                      |                                                               |
| desert / sea / gulf, bay / ocean           | gurun / laut / teluk / samudra                   | channel, strait: `selat`                                      |
| coast / island / border                    | pantai / pulau / perbatasan                      | landlocked: `terkurung daratan`                               |
| area (size)                                | luas                                             | "land area" `luas daratan`                                    |
| land (not sea)                             | daratan                                          | farmland: `lahan pertanian`                                   |
| people (who live there)                    | penduduk                                         | counted: `jiwa` (`84 juta jiwa`); persons in general: `orang` |
| population                                 | jumlah penduduk                                  |                                                               |
| output (of an economy)                     | produksi                                         | "made there" `diproduksi di sana`                             |
| the world                                  | dunia                                            | "Everywhere" `Di mana saja`                                   |
| total / average / half / middle figure     | total / rata-rata / separuh / angka tengah       |                                                               |
| rank                                       | peringkat                                        |                                                               |
| highest / lowest, most / fewest            | tertinggi / terendah, terbanyak / paling sedikit |                                                               |
| key (of a map)                             | legenda                                          |                                                               |
| projection / equator / latitude            | proyeksi / khatulistiwa / garis lintang          |                                                               |
| true size / stretch                        | ukuran sebenarnya / meregangkan                  |                                                               |
| drag / press / load again                  | seret / tekan / muat ulang                       | `Muat ulang halaman ini.`                                     |
| wait                                       | tunggu                                           | `Tunggu petanya.`                                             |
| piece (Jigsaw) / board                     | keping / papan                                   |                                                               |
| pair / set / route                         | pasangan / set / rute                            |                                                               |
| seen / known / not started                 | dilihat / dikuasai / belum dimulai               |                                                               |
| complete, done                             | selesai                                          |                                                               |
| progress / save / delete                   | kemajuan / simpan / hapus                        |                                                               |
| unlock / locked                            | buka / terkunci                                  |                                                               |
| browser / device / keyboard                | peramban / perangkat / papan ketik               | mouse: `mouse`; touch screen: `layar sentuh`                  |
| player / friend                            | pemain / teman                                   |                                                               |
| today / tomorrow / day                     | hari ini / besok / hari                          |                                                               |
| for example / thus                         | misalnya / jadi                                  |                                                               |
| use                                        | pakai / memakai                                  | not `gunakan`                                                 |
| privacy / terms                            | Privasi / Ketentuan                              |                                                               |

Names that stay as they are: Learn Maps, Google, Natural Earth, Our World in Data, World
Bank, FAO, Copernicus, Eurostat, Census Bureau, Statistics Canada, INEGI, IBGE, CC BY 4.0.
Organisations with an Indonesian name of their own take it: UN → **PBB**, United Nations →
Perserikatan Bangsa-Bangsa, World Health Organization → Organisasi Kesehatan Dunia,
European Union → Uni Eropa, Soviet Union → Uni Soviet. NATO stays.

## d. Games and groups of figures (as in data.json)

| Game                    | Indonesian         | Game           | Indonesian           |
| ----------------------- | ------------------ | -------------- | -------------------- |
| Quiz                    | Kuis               | Jigsaw         | Puzzle               |
| Shapes                  | Bentuk             | Further north? | Lebih ke utara?      |
| Higher or lower         | Tinggi atau rendah | Capitals       | Ibu kota             |
| What does the map show? | Peta apa ini?      | Flags          | Bendera              |
| Near or far             | Dekat atau jauh    | Land and water | Daratan dan perairan |
| Border route            | Rute lintas batas  | Mystery place  | Tempat misterius     |
| Size sort               | Urut ukuran        | Name them all  | Sebutkan semuanya    |
| Resized                 | Ukuran diubah      |                |                      |

Groups of games: Letak tempat · Bentuk dan bendera · Ibu kota · Angka · Satu negara
secara rinci. Games of a land: `Negara bagian AS`, `Provinsi Kanada`, `Region Italia`,
`Ibu kota di Meksiko`, `Bentuk di Meksiko`, `Puzzle Meksiko` (`Ibu kota Meksiko` would be
the capital of Mexico).

Groups of figures: People → **Penduduk** · Land → **Daratan** · Economy → **Ekonomi** ·
Quality of life → **Kualitas hidup** · Air and sea → **Udara dan laut** · Crops and fish →
**Tanaman dan ikan**.

Names of figures that come back in other files: Jumlah penduduk, Kepadatan penduduk,
Penduduk kota, Usia median, Harapan hidup, Luas, Lahan pertanian, Hutan, Daratan
dilindungi, Suhu, Hujan dan salju, Produksi per orang, Kemiskinan ekstrem, Lama sekolah.
Crops: Kopi, Kakao, Padi (rice as a crop), Gandum, Pisang, Tebu, Minyak sawit, Ikan dan
makanan laut.

## e. The 10 lands

Indonesian has one count form. `one` and `many` differ only where the English joins two
nouns with "or" / "and". `the` is the plain name: Indonesian has no article.

| Land    | `name` and `the` | `one`                       | `many`                     |
| ------- | ---------------- | --------------------------- | -------------------------- |
| usa     | Amerika Serikat  | negara bagian               | negara bagian              |
| mexico  | Meksiko          | entitas federal             | entitas federal            |
| canada  | Kanada           | provinsi atau teritori      | provinsi dan teritori      |
| brazil  | Brasil           | unit federatif              | unit federatif             |
| germany | Jerman           | negara bagian               | negara bagian              |
| italy   | Italia           | region                      | region                     |
| spain   | Spanyol          | komunitas atau kota         | komunitas dan kota         |
| japan   | Jepang           | prefektur                   | prefektur                  |
| india   | India            | negara bagian atau teritori | negara bagian dan teritori |
| china   | Tiongkok         | provinsi atau daerah        | provinsi dan daerah        |

- Kinds of unit: Negara bagian, Provinsi, Teritori, Distrik federal, Teritori persatuan
  (India), Daerah otonom and Daerah administratif khusus (China), Kota setingkat provinsi
  (China), Komunitas otonom and Kota otonom (Spain), Prefektur, Region.
- The label of a land's regions ("Region", "Zone", "Area") is `Kawasan`.
- A unit's name is the plain name with no generic word: `Tokyo`, `Sichuan`, `Bayern`
  as Indonesian writes it, not `Prefektur Tokyo`. A compass word in a name is translated
  where Indonesian does so (`Dakota Utara`, `Carolina Selatan`, `Virginia Barat`,
  `Australia Barat`); "New" stays (`New York`, `New Mexico`), except in the established
  `Selandia Baru`, `Kaledonia Baru`, `Papua Nugini`.
- Count and noun: `50 negara bagian`. "All 50 states" → `Semua 50 negara bagian`.
  "Learn the states" → `Pelajari ${many}`. "The states of the United States" →
  `${Many} ${the}` with a capital first letter (`Negara bagian Amerika Serikat`).

## f. `inSentence`

Used only in `features`, never in `countries` or `units` (a name of a country or a state
is the same in a sentence).

Rule: where the plain name of a feature has no generic noun, `inSentence` puts the noun
in front. The plain name is what the map prints and what a visitor types; the sentence
needs the noun, because `Di mana Nil?` does not read as Indonesian.

- Every river with a bare name: `Nil` → `Sungai Nil`, `Donau` → `Sungai Donau`.
- A desert with a bare name: `Sahara` → `Gurun Sahara`, `Gobi` → `Gurun Gobi`.
- A range with a bare name: `Alpen` → `Pegunungan Alpen`, `Andes` → `Pegunungan Andes`.
- No `inSentence` where the plain name has its noun already: `Sungai Kuning`,
  `Danau Victoria`, `Pegunungan Atlas`, `Gurun Suriah`, `Laut Merah`, `Teluk Benggala`,
  `Selat Inggris`, `Samudra Hindia`, and `Río de la Plata`.

## g. A sentence with a name in it

A name never changes in Indonesian: no case, no gender, no article. Put the plain name
where the English has it, and use `di`, `ke`, `dari` in front of it freely.

| English                                   | Pattern                                                 |
| ----------------------------------------- | ------------------------------------------------------- |
| Find X.                                   | `Cari ${name}`                                          |
| That is X.                                | `Itu ${name}.`                                          |
| Correct. That is X. Capital: Y.           | `Benar. Itu ${name}. Ibu kota: ${capital}.`             |
| X is not correct. Try again.              | `${name} salah. Coba lagi.`                             |
| Not correct. That is X.                   | `Salah. Itu ${name}.`                                   |
| The answer is X. / is not X.              | `Jawabannya ${name}.` / `Jawabannya bukan ${name}.`     |
| the capital of X                          | `ibu kota ${name}`                                      |
| What is the capital of X?                 | `Apa ibu kota ${name}?`                                 |
| X is the capital of Y.                    | `${city} adalah ibu kota ${place}.`                     |
| X is the capital of which country?        | `${city} adalah ibu kota negara mana?`                  |
| Where is X?                               | `Di mana ${name}?`                                      |
| the flag of X                             | `bendera ${name}`                                       |
| X is a neighbour of the answer.           | `${name} bertetangga dengan jawabannya.`                |
| X is its neighbour.                       | `${target} adalah tetangganya.`                         |
| X is N km from the answer.                | `${name} berjarak ${num(km)} km dari jawabannya.`       |
| N of M correct                            | `${num(n)} dari ${num(m)} benar`                        |
| N of M correct on the first try           | `${num(n)} dari ${num(m)} benar pada percobaan pertama` |
| N of M seen / named                       | `${num(n)} dari ${num(m)} dilihat` / `… disebutkan`     |
| Question N of M                           | `Pertanyaan ${num(n)} dari ${num(m)}`                   |
| in X (a continent, a land) / in the world | `di ${continent}` / `di dunia`                          |
| Learn X / About X                         | `Pelajari ${name}` / `Tentang ${name}`                  |
| Which state is highlighted?               | `${Cap(one)} mana yang disorot?`                        |
| Which country is this?                    | `Negara apa ini?` (`${Cap(one)} apa ini?`)              |
| Choose the state on the map.              | `Pilih ${one} di peta.`                                 |
| You chose X.                              | `Anda memilih ${name}.`                                 |
| Today's game · day N                      | `Permainan hari ini · hari ke-${num(day)}`              |

- `plural()` takes `other` only. Never write `one`.
- A label and its value: `Ibu kota: Lima`, `Benua: Afrika`.
- An animal as "it": `Hewan ini`. A place as "it": `Tempat ini`, or `-nya`.
- `Cap(one)` above is the small helper of section a. No tables of forms are needed for
  the continents, the lands or the compass points.

## h. Names: disputed, or with two forms

Country names follow the KBBI list of countries and the Unicode CLDR, corrected to what
school atlases print. The site takes no side: a status is translated word for word.

- China is **Tiongkok** (the official name since 2014), not `Cina` or `China`. So also
  `Laut Tiongkok Selatan`, `Laut Tiongkok Timur`, `Republik Tiongkok (Taiwan)`.
- The United Kingdom is **Inggris Raya**; England is `Inggris`; the island of Great
  Britain is `Pulau Britania Raya`. "British" in a status is `Inggris Raya`
  (`Teritori Seberang Laut Inggris Raya`). The territory is `Kepulauan Virgin Inggris`.
- The United States is `Amerika Serikat`; `AS` only where room is short (a game's name,
  `Kepulauan Virgin AS`).
- `Pantai Gading` (not Côte d'Ivoire), `Tanjung Verde`, `Guinea Ekuatorial`, `Jibuti`,
  `Cile`, `Kirgizstan`, `Turki`, `Ceko`, `Makedonia Utara`, `Eswatini`, `Myanmar`,
  `Timor Leste`, `Maladewa`, `Suriah`, `Yordania`, `Yunani`, `Swiss`, `Belanda`.
- `São Tomé dan Príncipe` keeps its accents, so that it matches its capital `São Tomé`.
- `RD Kongo` (DR Congo) and `Republik Kongo`.
- `Palestina`, `Taiwan`, `Kosovo`, `Sahara Barat`, `Somaliland`, `Siprus Utara`: the short
  name; the status and `ownName` say the rest.
- `Kepulauan Falkland` only, as the English has only "Falkland Islands".
- `Laut Jepang`, `Teluk Persia`: one name where the English has one. Where the English
  gives two ("Sea of Japan (East Sea)"), give two: `Laut Jepang (Laut Timur)`.
- `Krimea`, `Dataran Tinggi Golan`.
- Capitals take the established Indonesian name: Kairo, Aljir, Damaskus, Yerusalem,
  Bagdad, Teheran, Muskat, Nikosia, Kopenhagen, Brussel, Wina, Lisabon, Roma, Athena,
  Warsawa, Praha, Bukares, Beograd, Moskow, Kyiv (not Kiev), Singapura, Makau. Others stay
  in the local spelling with their accents (Reykjavík, Yaoundé, Chișinău, Bogotá).
  "X City" is `Kota X` (`Kota Meksiko`, `Kota Kuwait`).
- The islands Borneo and New Guinea are `Kalimantan` and `Pulau Papua`.
- The Mediterranean Sea is `Laut Tengah`. The English Channel is `Selat Inggris`.
- The Americas are `Benua Amerika`. The Middle East is `Timur Tengah`. Southern Africa
  (the region) is `Afrika bagian Selatan`, to keep it apart from `Afrika Selatan`.
- A beaver is `biwara` (`berang-berang` is an otter); a hedgehog is `landak susu`.
