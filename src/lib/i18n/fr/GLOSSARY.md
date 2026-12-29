# French (fr) glossary for Learn Maps

International standard French, as a school atlas prints it. Every translator of French follows this file exactly.

## a. Form of address and tone

- The reader is **vous**. Never tu, never "on" for the reader. The people who run the site are **nous**. The site is **le site**.
- An instruction, a heading or a question speaks to the reader in the imperative: "Choisissez un pays sur la carte." A button, a link, a tab or a menu word that does an action is in the infinitive: "Commencer", "Voir le classement", "Afficher la réponse".
- Do not show the reader's gender. "Vous avez choisi…", "Vous avez trouvé…" are right; "Vous êtes connecté" is not: write "Connexion : email", "Votre compte est déconnecté", "Bienvenue". "Are you new to the site?" = "Vous découvrez le site ?".
- Generic masculine for the others: un joueur, les joueurs, un ami, votre ami, un habitant. No middle dot (joueur·se).
- Plain and short, one idea in each sentence. No exclamation marks, no praise that the English does not have, no "veuillez", no "s’il vous plaît".
- Capitals: sentence case. Only the first word and proper names have a capital: "Sources et licences", "Choisir un jeu". Accents stay on capitals: État, Île, Éthiopie, À propos.
- "État" (a state, of the world or of a country) always has a capital. Names of peoples have one (les Français); adjectives and languages do not (le français).

## b. Punctuation, digits, numbers and units

- Before : ; ? ! there is one no-break space, and one inside « ». Also between a number and its unit, and before %. In a .ts file write it as `\u00a0`; in a .json file it is the character itself. No space before . , …
- **Do not type these by hand.** Write ordinary spaces and ', then run `node /private/tmp/claude-501/s/532565114451/scratchpad/fr-spaces.mjs <files>` on your .ts and .json files, before prettier. It puts in the no-break spaces and the typographic apostrophe ’, and it does not touch code. It is safe to run again. If the script is gone, do the same by hand.
- Quote marks: « … », and “ … ” inside them. English ‘…’ or “…” becomes « … ».
- Apostrophe: ’ everywhere, in names too (N’Djamena, Côte d’Ivoire).
- The marks · ‹ › → × … and the dash of a range stay, in the same role.
- Lists: "A, B et C", with no comma before "et"; `list()` does it.
- Digits 0–9 through `num()`: "1 234 567,8" (narrow no-break space, decimal comma). In fixed text write the same: "390 000", "2,5 %". A year has no space: 1917.
- Units: **km, m, km², mm, °C, %, µg/m³, t** (tonnes, after a number; the word is "tonne"), **hab./km²** (people per km²), h, min, s. "25 °C", "30 %", "4 806 m".
- Money: the sign comes after the number in a sentence: "3 $". (In the tables the sign is in the field `prefix`: leave it there. The code writes it after the number, and it also writes "de" in "1,28 million de km²".)
- Large numbers: mille, million(s), milliard(s) (English billion), billion(s) (English trillion): "5,6 millions", "1,4 milliard". The plural starts at 2: "1,9 million", "2 millions". Before a noun they take **de**: "84 millions d’habitants", "1,28 million de km²". See `count()` in section g.
- "about" = environ. "more than" = plus de. "under 2.5%" = "moins de 2,5 %". "two thirds" = deux tiers, "half" = la moitié, "a quarter" = un quart.
- Numbers stay digits where the English has digits, and words where it has words.
- A year in a sentence: "en 2011", "de 1940 à 1991"; a label: "2010–2025". A century: "au XVe siècle". A date: "le 1er janvier", "le 28 décembre".
- A position in an order: **1er, 2e, 3e** (masculine; 1re only before a feminine noun that is in your own text). Never "2ème", never superscript.
- Rank: "26e sur 197", "1er ex æquo sur 194". "joint" = **ex æquo**.
- "the highest" = le plus élevé; "the 3rd highest" = le 3e plus élevé; "the lowest" = le plus bas; "the 3rd lowest" = le 3e plus bas. (The noun is "le chiffre".)
- Latitude and longitude: "60° N", "30° S"; compact: "10,7° S 53,2° O". West is **O**.
- Compass: nord, nord-est, est, sud-est, sud, sud-ouest, ouest, nord-ouest: small letters for a direction, a capital only in a name (Afrique du Nord).
- A clock stays "4:05". Read aloud: "1 minute 5 secondes".

## c. Fixed terms (one translation each)

| English                           | French                                                     | Note                                                                                                                     |
| --------------------------------- | ---------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------ |
| choose                            | choisir                                                    | "You chose X" = "Vous avez choisi : X"                                                                                   |
| highlighted                       | en surbrillance                                            | never changes: "le pays en surbrillance"; "the map highlights X" = "la carte met X en surbrillance"                      |
| figure                            | chiffre                                                    | m; "Tous ses chiffres", "Comparer deux chiffres"                                                                         |
| place                             | lieu                                                       | m, plural lieux; a country or a territory. Never "endroit"                                                               |
| country / territory               | pays / territoire                                          | m; "Countries only" = "Pays seulement", "With territories" = "Avec les territoires"                                      |
| continent / capital               | continent (m) / capitale (f)                               | "capitale" for every land, also Italy, Japan and China (so `atlas.unit.capital` is always "Capitale")                    |
| neighbour                         | voisin                                                     | m, for every place: "un voisin"                                                                                          |
| Correct. (feedback)               | Bonne réponse.                                             |                                                                                                                          |
| Not correct. (feedback)           | Mauvaise réponse.                                          | never "Faux", "Raté"                                                                                                     |
| correct / not correct (adjective) | bon / mauvais                                              | "la bonne position", "le bon ordre"; "N of M correct" = "N bonnes réponses sur M"                                        |
| Close. (a near miss)              | Presque.                                                   |                                                                                                                          |
| on the first try                  | au premier essai                                           | in the score ring: "1er essai"                                                                                           |
| try / Try again.                  | essai / Réessayez.                                         | button: Réessayer                                                                                                        |
| guess (noun / verb)               | proposition / deviner                                      | "Devinez le lieu."; "5 guesses left" = "5 propositions restantes"; "Last guess" = "Dernière proposition"                 |
| hint, clue                        | indice                                                     | m; the same word for both                                                                                                |
| round                             | partie                                                     | f; "Partie terminée", "Partie parfaite"                                                                                  |
| game                              | jeu                                                        | m; "Play a game" = "Jouer à un jeu"                                                                                      |
| score / streak                    | score (m) / série (f)                                      | "Votre série est de 5 jours."                                                                                            |
| level                             | niveau                                                     | easy / medium / hard = Facile / Moyen / Difficile; "all levels" = "tous les niveaux"                                     |
| Start                             | Commencer                                                  | "Commencer : 10 questions"                                                                                               |
| continue                          | continuer                                                  | "Continuer : Afrique"                                                                                                    |
| again                             | "Play again" = Rejouer; "asked again" = posé de nouveau    |                                                                                                                          |
| Review (part of the site)         | Révision                                                   | f, with its capital: "dans Révision"                                                                                     |
| today's game                      | le jeu du jour                                             |                                                                                                                          |
| challenge                         | défi                                                       | "Challenge a friend" = "Défier un ami"                                                                                   |
| leaderboard, board                | classement                                                 | "on the leaderboard" = "au classement"                                                                                   |
| leaderboard round                 | partie classée                                             |                                                                                                                          |
| learn                             | apprendre                                                  | "Learn Africa" = "Apprendre l’Afrique"; "learnt" = appris                                                                |
| account / profile                 | compte / profil                                            | "Your profile" = "Votre profil"                                                                                          |
| sign in / sign out                | se connecter / se déconnecter                              | the sign-in = la connexion                                                                                               |
| animal / picture / photo          | animal / image / photo                                     |                                                                                                                          |
| locked / unlock                   | verrouillé / débloquer                                     | "Animal débloqué"                                                                                                        |
| map                               | carte                                                      | f                                                                                                                        |
| Atlas / Learn / Play              | Atlas / Apprendre / Jouer                                  | the three menu words; "in the Atlas" = "dans l’Atlas"                                                                    |
| outline                           | contour                                                    | m                                                                                                                        |
| shape / size                      | forme (f) / taille (f)                                     | "True size" = "Taille réelle"                                                                                            |
| flag                              | drapeau                                                    |                                                                                                                          |
| pin                               | repère                                                     | m; "Put a pin on…" = "Placer un repère sur…"                                                                             |
| position (on a map, in an order)  | position                                                   | f; only for a Jigsaw piece: **place** ("à sa place")                                                                     |
| type (on a keyboard)              | taper                                                      | "Tapez le nom d’un pays"                                                                                                 |
| name (verb)                       | nommer                                                     | "Nommer le pays"; "named" = "nommés"                                                                                     |
| find                              | trouver                                                    |                                                                                                                          |
| show                              | montrer (a map, a picture, a colour) / afficher (a button) | "La carte montre…", "Afficher la réponse"                                                                                |
| order                             | ordre                                                      | "in order" = "dans l’ordre"; "sort by" = "trier par"                                                                     |
| time limit / lives                | limite de temps / vies                                     |                                                                                                                          |
| data / No data                    | données / Aucune donnée                                    |                                                                                                                          |
| share (a link)                    | partager                                                   |                                                                                                                          |
| share (part of a total)           | part                                                       | f; "of the total" = "du total"                                                                                           |
| copy the link                     | copier le lien                                             | "The link is copied." = "Le lien est copié."                                                                             |
| state, province (unit of a land)  | see section e                                              |                                                                                                                          |
| region                            | région                                                     | f; for a part of a land and a part of the world                                                                          |
| state (in a status)               | État                                                       |                                                                                                                          |
| population / people               | population / habitants                                     | persons in general: personnes                                                                                            |
| area                              | superficie                                                 | f                                                                                                                        |
| output                            | production                                                 | "Output per person" = "Production par habitant"                                                                          |
| land                              | terre, terres                                              | land area = superficie terrestre; farmland = terres agricoles; protected land = terres protégées                         |
| border / coast                    | frontière / côte                                           | "No land borders" = "Aucune frontière terrestre"; landlocked = "sans accès à la mer"                                     |
| world / Everywhere / Where        | monde / Partout / Où                                       | "The world" = "Le monde"                                                                                                 |
| river (the kind)                  | cours d’eau                                                | m, never changes. In a description of a place: **fleuve** if it goes to the sea, **rivière** if it goes to another river |
| lake / mountain range             | lac / chaîne de montagnes                                  |                                                                                                                          |
| desert / sea / ocean              | désert / mer / océan                                       | gulf, bay = golfe, baie                                                                                                  |
| feature (river, lake, sea…)       | élément géographique                                       | m; "élément" where the full term came just before                                                                        |
| piece / board (Jigsaw)            | pièce / plateau                                            |                                                                                                                          |
| pair / set / route                | paire (f) / lot (m) / itinéraire (m)                       |                                                                                                                          |
| projection / equator              | projection / équateur                                      | to stretch = étirer                                                                                                      |
| drag / press                      | faire glisser / appuyer sur                                | "Faites glisser…", "Appuyez sur Tab pour vous déplacer et sur Entrée pour choisir."                                      |
| highest / lowest                  | le plus élevé / le plus bas                                |                                                                                                                          |
| seen                              | vu                                                         | as a label that never changes: "Vu : 12 sur 54"                                                                          |
| complete                          | terminé                                                    | "· complete" after a game = "· terminé"                                                                                  |
| progress / save / delete          | progression (f) / enregistrer / supprimer                  |                                                                                                                          |
| Privacy / Terms                   | Confidentialité / Conditions                               | "Conditions d’utilisation" in the text                                                                                   |
| device / browser / link / page    | appareil / navigateur / lien / page                        |                                                                                                                          |
| Wait for the map.                 | La carte se charge.                                        | "did not load" = "ne s’est pas chargée"                                                                                  |
| Load the page again.              | Rechargez la page.                                         |                                                                                                                          |

Also: leçon, quiz (m), Quitter, joueur, ami, source, licence, plus / moins, par exemple, comme (such as), donc (thus), estimer, calculer.
Names that stay as they are: Learn Maps, Google, Natural Earth, Our World in Data, World Bank, Eurostat, Copernicus, INEGI, IBGE, Census Bureau, Statistics Canada, CC BY 4.0. Write them with no article: "les données de World Bank". Bodies with a French name in ordinary use take it: UN = **ONU**, the FAO = la FAO, European Union = Union européenne, World Health Organization = Organisation mondiale de la santé, NATO = OTAN, Soviet Union = Union soviétique.

## d. The 15 games and the 6 groups of figures

| id              | Name                      | id             | Name             |
| --------------- | ------------------------- | -------------- | ---------------- |
| quiz            | Quiz                      | further-north  | Plus au nord ?   |
| shapes          | Formes                    | capitals       | Capitales        |
| higher-or-lower | Plus ou moins             | flags          | Drapeaux         |
| which-figure    | Que montre la carte ?     | land-and-water | Terres et eaux   |
| hot-and-cold    | Près ou loin              | mystery-place  | Lieu mystère     |
| border-route    | De frontière en frontière | name-them-all  | Tous les noms    |
| size-sort       | Par ordre de taille       | resized        | Tailles changées |
| jigsaw          | Puzzle                    |                |                  |

A game named in a sentence is in quote marks: "au jeu « Capitales »".
Groups of figures: people = **Habitants**, land = **Terres**, economy = **Économie**, living = **Qualité de vie**, air = **Air et mer**, grows = **Cultures et pêche**.
The figures of a land have the same words as the figures of the world in data.json: copy `name`, `unit`, `most`, `least` and `about` from there where the English is the same (Densité de population, Âge médian, Espérance de vie, Superficie, "Le plus d’habitants", "Le moins d’habitants").
Groups of games: Où sont les lieux · Formes et drapeaux · Capitales · Chiffres · Un pays en détail.

## e. The 10 lands

| Land    | name       | the            | one                    | many                     | Gender of `one` |
| ------- | ---------- | -------------- | ---------------------- | ------------------------ | --------------- |
| usa     | États-Unis | les États-Unis | État                   | États                    | m               |
| mexico  | Mexique    | le Mexique     | entité fédérative      | entités fédératives      | f               |
| canada  | Canada     | le Canada      | province ou territoire | provinces et territoires | f, m            |
| brazil  | Brésil     | le Brésil      | unité fédérative       | unités fédératives       | f               |
| germany | Allemagne  | l’Allemagne    | Land                   | Länder                   | m               |
| italy   | Italie     | l’Italie       | région                 | régions                  | f               |
| spain   | Espagne    | l’Espagne      | communauté ou ville    | communautés et villes    | f               |
| japan   | Japon      | le Japon       | préfecture             | préfectures              | f               |
| india   | Inde       | l’Inde         | État ou territoire     | États et territoires     | m               |
| china   | Chine      | la Chine       | province ou région     | provinces et régions     | f               |

French has no other count form: `one` for 0 and 1, `many` from 2 (after "million" too; `plural()` does it). In the United States, Mexico, Brazil and India a single state in a description is "État", in Germany "Land" (les Länder).
In a land's own file: State = État, Province = Province, Territory = Territoire, Federal district = District fédéral, City-state = Ville-État, Autonomous region = Région autonome, Autonomous community = Communauté autonome, Autonomous city = Ville autonome, Union territory = Territoire de l’Union, Metropolis = Métropole, Municipality = Municipalité, Special administrative region = Région administrative spéciale. `regionLabel`: Région; India: Zone; Italy: Partie de l’Italie. `figuresFrom` has no article, because it follows a colon: "Eurostat", "INEGI, l’institut de statistique du Mexique".

## f. `inSentence`

French **uses** `inSentence`: the plain name with its article, in small letters before the name: "la France", "le Nil", "les Alpes", "l’Iran", "les îles Féroé", "le lac Victoria". Never a form with de, à or en.

- Give it to every country and feature that takes an article. Those without an article do not get the field: Cuba, Haïti, Israël, Oman, Chypre, Malte, Madagascar, Djibouti, Monaco, Singapour, Taïwan, Bahreïn, La Réunion, Mayotte, the names in Saint(e)-, and so on. data.json has them all.
- Units of a land: the same rule. United States, Canada, Germany, Italy, Spain, India, China: the article in use ("le Texas", "la Californie", "l’Ohio", "le Québec", "la Bavière", "les Pouilles", "la Galice", "le Kerala", "le Sichuan"). A unit that is a city has none (Berlin, Ceuta, Delhi, Pékin). "l’État de New York" and "l’État de Washington". Mexico: "l’État de Sonora" for all, but "la Basse-Californie", "la Basse-Californie du Sud", "le Yucatán" and "Mexico" (no field). Brazil: "l’État de Bahia" for all, but "le District fédéral". Japan: no field (one says "Aomori").

## g. Sentences with a name they cannot change

**A name comes in one of two forms. Look which one, and write the sentence for it.**

1. **With its article ("le Pérou", "les Pays-Bas", "Cuba")**: wherever the English has the name inside the sentence or after "of": find X, that is X, the answer is X, the capital / flag / outline / position of X, where does X go, about X, more about X, and every value called `the` or `land`. "of" = `de(name)`: "la capitale du Pérou". "to, in" + a country cannot be made: avoid it.
2. **Plain ("Pérou")**: where the English starts with the name or gives it alone (X is not correct, X is a neighbour of the answer, X is 40 km from the answer, X is connected to the route, X is in position, X has no figure, X alone has…, Share X, X to Y), in lists of names, and for every figure and game. A plain name cannot stand in a French sentence ("Pérou est" is wrong): put it before or after a colon, or in brackets.

To be sure, search for the message in src/routes and src/lib: `nameInSentence` or `featureInSentence` gives form 1, `nameOf` or `.name` gives form 2. If you cannot tell, use a colon: it is right for both. A verb or an adjective must never agree with a name of form 2, and for form 1 only through `cest()` and `va()`.

| English                                          | Form   | French                                                                  |
| ------------------------------------------------ | ------ | ----------------------------------------------------------------------- |
| Find X.                                          | 1      | Trouvez le Pérou                                                        |
| Correct. That is X. Capital: C.                  | 1      | Bonne réponse. C’est le Pérou. Capitale : Lima.                         |
| Not correct. That is X.                          | 1      | Mauvaise réponse. C’est le Pérou.                                       |
| The answer is X.                                 | 1      | La réponse : le Pérou.                                                  |
| Correct. The answer is X. (X may be plural)      | 1      | Bonne réponse. C’est le Pérou. / Ce sont les Pays-Bas. (`cest()`)       |
| The answer is not X.                             | 1      | Ce n’est pas le Pérou.                                                  |
| What is the capital of X?                        | 1      | Quelle est la capitale du Pérou ?                                       |
| Correct. C is the capital of X.                  | 1      | Bonne réponse. Lima est la capitale du Pérou.                           |
| Which is the flag of X? / That is the flag of X. | 1      | Quel est le drapeau du Pérou ? / C’est le drapeau du Pérou.             |
| Close. That is X. Y is its neighbour.            | 1      | Presque. Vous avez choisi la Bolivie, un voisin du Pérou.               |
| Where does X go? / Where is X?                   | 1      | Où va le Pérou ? / Où se trouve le Nil ? (les Alpes: vont, se trouvent) |
| About X / More about X                           | 1      | À propos du Pérou / En savoir plus sur le Pérou                         |
| X is already complete.                           | 1      | Déjà terminé : le Nil.                                                  |
| You chose X (one name or a list)                 | 1 or 2 | Vous avez choisi : X et Y.                                              |
| X is not correct. Try again.                     | 2      | Pérou : mauvaise réponse. Réessayez.                                    |
| X is a neighbour of the answer.                  | 2      | Pérou : c’est un voisin de la réponse.                                  |
| X is 40 km from the answer.                      | 2      | Pérou : à 40 km de la réponse.                                          |
| X has no figure. / X alone has half…             | 2      | Aucun chiffre : Pérou. / Un seul lieu a la moitié du total : Pérou.     |
| X keeps its size.                                | 2      | Pérou : la taille ne change pas.                                        |
| Share X / X to Y (a route)                       | 2      | Partager : Pérou / Pérou → Chili                                        |
| The map shows F (a figure).                      | 2      | La carte montre : Forêt.                                                |
| N of M / N of M correct on the first try         |        | N sur M / N bonnes réponses sur M au premier essai                      |
| in Africa / in the world                         |        | en Afrique / dans le monde                                              |

The six continents come plain. "en " + name is right for all; elsewhere add the article l’: `l’${continent}`, `de l’${continent}`, `sur l’${continent}`. In a land: aux États-Unis, au Mexique, au Canada, au Brésil, en Allemagne, en Italie, en Espagne, au Japon, en Inde, en Chine (a table keyed by `the`). A region of a land has no safe preposition: put it in brackets, "le plus élevé sur 12 (Midwest)".
City names (capitals) go straight into a sentence, with `de()` for "of" and "from": "à 40 km du Caire".

Copy the helpers that you need into your file (`atStart` for a capital first letter is in ../format.ts: import it):

```ts
/** "of" before a name or a noun: du Pérou, des Alpes, de l’Iran, de La Havane, d’Oslo, de Lima. */
const de = (name: string) => {
	if (/^le /i.test(name)) return `du ${name.slice(3)}`;
	if (/^les /i.test(name)) return `des ${name.slice(4)}`;
	const elided = /^(?:[aeiouàâäåéèêëîïôöùûüœæ]|ha[ïi]|hel|hiro|hono|hab)/i;
	return elided.test(name) && !/^oua/i.test(name) ? `d’${name}` : `de ${name}`;
};
/** "That is": c’est le Pérou, ce sont les Alpes. */
const cest = (name: string) => (/^les /.test(name) ? `Ce sont ${name}.` : `C’est ${name}.`);
/** "goes": va le Pérou, vont les Pays-Bas. */
const va = (name: string) => (/^les /.test(name) ? `vont ${name}` : `va ${name}`);
/** A figure and what it counts: "17,2 millions d’habitants", "581 000 habitants". */
const count = (figure: string, noun: string) =>
	/(?:million|milliard|billion)s?$/.test(figure) ? `${figure} ${de(noun)}` : `${figure} ${noun}`;

// The nouns of the units and features (`one`, `many`, `kind`). A double noun gets the word
// twice: "la province ou le territoire", "les provinces et les territoires".
const FEMININE = /^(?:entité|unité|province|région|communauté|ville|préfecture|chaîne|mer)/;
const VOWEL = /^[aeiouéèêîôÉÎO]/i;
const each = (noun: string, form: (word: string) => string) =>
	noun
		.split(/( ou | et )/)
		.map((part, i) => (i % 2 ? part : form(part)))
		.join('');
const fem = (noun: string) => FEMININE.test(noun);
const un = (one: string) => each(one, (n) => `${fem(n) ? 'une' : 'un'} ${n}`);
const le = (one: string) =>
	each(one, (n) => (VOWEL.test(n) ? `l’${n}` : `${fem(n) ? 'la' : 'le'} ${n}`));
const ce = (one: string) =>
	each(one, (n) => `${fem(n) ? 'cette' : VOWEL.test(n) ? 'cet' : 'ce'} ${n}`);
const quel = (one: string) => each(one, (n) => `${fem(n) ? 'quelle' : 'quel'} ${n}`);
const aucun = (one: string) => each(one, (n) => `${fem(n) ? 'aucune' : 'aucun'} ${n}`);
const les = (many: string) => each(many, (n) => `les ${n}`);
const des = (many: string) => each(many, (n) => `des ${n}`);
```

"Which state is highlighted?" = `${atStart(quel(one))} est en surbrillance ?`. "The figures of the states" = `Chiffres ${des(many)}`. After a number the noun comes alone: "les 13 provinces et territoires". Do not make a participle agree with `many`: "Vu : 12 États sur 50", not "12 États vus". "All 50 states" = "Les 50 États"; "All states" = `atStart(les(many))`. "Every state" = `chaque ${one}`.
`learn.land.byRegion`: only the first letter of the label goes small ("partie de l’Italie").

## h. Names

- Countries: the short name of French school atlases. The whole list is in data.json: use those spellings everywhere. Choices to know: Birmanie (Myanmar), Biélorussie, Cap-Vert, Côte d’Ivoire, Eswatini, Kirghizistan, Moldavie, Tchéquie, Timor oriental, Vietnam, RD Congo, République du Congo, République centrafricaine, Macédoine du Nord, Koweït, Bahreïn, Vatican, Palestine, Taïwan, Hong Kong, Macao, Salvador, Porto Rico, Palaos, Îles Malouines, Guyane (French Guiana) and Guyana, Saint-Martin (the French part) and Sint Maarten (the Dutch part).
- Capitals and cities: the French name where there is one: Kiev, Pékin, Le Caire, Le Cap, La Haye, Londres, Copenhague, Varsovie, Athènes, Alger, Téhéran, Erevan, Oulan-Bator, Séoul, Mexico (the city; the country is le Mexique), La Nouvelle-Orléans, Philadelphie, Québec (the city, with no article; the province is le Québec), Montréal, Munich, Cologne, Turin, Gênes, Saragosse, Séville, Canton. If there is none, the local spelling with its accents: São Paulo, Rio de Janeiro. Written with no accent in French: Bogota, Brasilia, Reykjavik, Chisinau.
- States of a land: the French name where it is in ordinary use (Californie, Caroline du Nord, Nouveau-Mexique, Virginie-Occidentale, Hawaï, Géorgie, Bavière, Basse-Saxe, Toscane, Pouilles, Andalousie, Pays basque, Pendjab, Bengale-Occidental, Jammu-et-Cachemire, Mongolie-Intérieure, Tibet); otherwise the local name (Nuevo León, Uttar Pradesh). Japan: usual French spelling, with no long marks (Hokkaido, Kyoto, Osaka, Kochi, Hyogo). China: pinyin with no tones, and Pékin, Hong Kong, Macao, Tibet.
- Mountains: "mont Blanc", "mont Whitney" in a sentence, "Mont Whitney" as a label; "pic", "monts", "île(s)", "lac", "mer", "golfe" are small in a sentence and have a capital only at the start of a label. The adjective of a sea has a capital: la mer Rouge, la mer Noire, le golfe Persique, l’océan Atlantique, les montagnes Rocheuses.
- Hyphens link the parts of the name of a state or a region: Trinité-et-Tobago, Saint-Christophe-et-Niévès, Terre-Neuve-et-Labrador, Colombie-Britannique. "Saint" is written in full. Compass words: Afrique du Nord, Afrique de l’Ouest, Afrique australe, Asie du Sud-Est, Europe de l’Est, Moyen-Orient.
- Seas: "Mer du Japon", "Golfe Persique", "Manche" are the names of the French atlases. Where the English gives two names, keep both: "mer du Japon (mer de l’Est)".
- Disputed places: the same status as the English, no stronger and no weaker. "claimed by X" = "revendiqué par X"; "Self-declared state" = "État autoproclamé"; "Partially recognised state" = "État partiellement reconnu"; "Disputed territory" = "Territoire contesté"; "status disputed" = "statut contesté"; "that X controls" = "que X contrôle". Own names: République arabe sahraouie démocratique, République du Somaliland, État de Palestine, République de Chine (Taïwan), République turque de Chypre du Nord, République du Kosovo, État de la Cité du Vatican.
