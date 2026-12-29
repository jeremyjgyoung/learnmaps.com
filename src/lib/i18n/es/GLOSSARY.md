# Spanish (español, `es`): glossary and decisions

Every translator of Spanish follows this file. One Spanish for all readers: correct in Latin America and in Spain, in the plain style of a good school atlas. Where the Academies accept two forms, this file picks one. Never use a word that only one country uses (`computadora` / `ordenador`, `celular` / `móvil`, `coger`, `vale`).

## a. Form of address and tone

- The reader is **tú**, everywhere, also on the Privacy and Terms pages: `Elige`, `Escribe`, `tu puntuación`, `puedes`. Never `usted`, `vos`, `vosotros`. Leave out the pronoun `tú`.
- What the reader did: the simple past (`Elegiste Francia.`), not `has elegido`.
- **Instructions and headings** that tell the reader what to do: the imperative (`Elige un país en el mapa.`).
- **Buttons, links, menu words, modes and options** that name an action: the infinitive (`Compartir`, `Ver los resultados`, `Buscar en el mapa`, `Escribir el nombre`). Also `account.animals.how`, so that it reads after "Para desbloquearlo:". A link inside a sentence takes the form that the sentence needs (`Inicia sesión` + ` para…`).
- Do not show the reader's gender: no `¿Estás listo?`, no `conectado`; write `Iniciaste sesión`.
- The people who run the site are "we" without a pronoun: `Guardamos…`, `Recopilamos…`.
- Active, short sentences. `se` + verb is right where nobody matters (`se pregunta otra vez`). No `por favor`, no exclamation marks, no praise that the English does not have.
- Sentence case for titles and buttons: only the first word and names have a capital (`Fuentes y licencias`). Languages, days, months and people (`los finlandeses`) are in lower case.

## b. Punctuation, digits, numbers and units

- `¿…?` always has both marks. A colon is followed by a small letter. No comma before `y` / `o` in a list. `list()` writes `y` and changes it to `e` by itself; in fixed text write `e` before the sound i (`Francia e Italia`) and `u` before the sound o.
- Quote marks: **“…”**, and inside them ‘…’. Where the English has ‘…’ alone, write “…”.
- `·`, `‹ ›`, `→`, `×`, `…` stay, in the same role. Do not use an English dash between parts of a sentence: use a colon, a comma or two sentences.
- `solo` and `este / ese` have no accent mark. `aún` = still.
- Digits: always `num()` in messages. It gives `1234` (four digits: no mark), `12.345` and `63,6`. Write the same in fixed text and in the descriptions: `1340 km`, `4806 m`, `390.000`, `2,5 %`. A year has no mark: `1917`.
- Large numbers: thousand = `mil`, million = `millón / millones`, **billion = `mil millones`**, **trillion = `billón / billones`**. "390,000" → `390.000`; "5.6 million" → `5,6 millones`; "1.4 billion" → `1400 millones`; "4 trillion" → `4 billones`. (Figures from the tables come as `1,4 mil millones`: also right.) Never round.
- `millón`, `millones`, `billón`, `billones` take **de** before a noun or a unit: `5,6 millones de personas`, `1,28 millones de km²`, but `390.000 personas`. When the number comes as a value, use the helper `conDe` (section g).
- Number and unit: one ordinary space: `98 km`, `4806 m`, `9,8 millones de km²`, `25 °C`, `600 mm`, `5 µg/m³`. **The per cent sign too: `30 %`**. Money: `$` before the number with no space (`$3`); in words, `dólares`.
- km, m, km², °C, %, mm do not change and have no full stop. Tonnes: `toneladas` in a sentence, `t` against a number from the tables. Density: `hab./km²` against a number, `habitantes por km²` in words.
- "about 10%" → `cerca del 10 %` (with a count: `unas 390.000 personas`, `unos 1,4 millones de…`). "more than" → `más de`. "under 2.5%" → `menos de 2,5 %`. A percentage takes an article in a sentence: `el 75 % de la tierra`. Fractions: `la mitad`, `un tercio`, `dos tercios`, `una cuarta parte`.
- Ranges: `2010–2025` in a label; `de 1940 a 1991`, `de 0 a 1` in a sentence. Centuries: `siglo XV`. BC / AD: `a. C.` / `d. C.`
- Position in an order: a rank is **puesto N** (`puesto 26 de 197`). With "highest / lowest": `el más alto`, `el 3.º más alto` (it agrees with `dato`). A day is `día 28`. Never English endings. "Joint" → `con empate`, at the end (`puesto 1 de 194, con empate`; `el 2.º más alto, con empate`).
- Latitude and longitude: `60° N`, `30° S`, `10,7° S 53,2° O`. **West is `O`**, not W.
- Clock: `4:05`. Read aloud: `45 segundos`, `2 minutos`, `1 minuto y 5 segundos`.
- Compass: norte, noreste, este, sureste, sur, suroeste, oeste, noroeste (not `nordeste`, `sudeste`). With a verb: `al noreste`.

## c. Fixed terms

| English                                    | Spanish                                         | Note                                                                                                                    |
| ------------------------------------------ | ----------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| choose                                     | elegir                                          | never `seleccionar`, `escoger`. "Clear the selection" `Quitar la selección`                                             |
| highlighted                                | resaltado / resaltada                           | verb `resaltar`                                                                                                         |
| figure                                     | dato                                            | m; `Dos datos`, `el dato más alto`. Never `cifra`                                                                       |
| data                                       | datos                                           | "No data" `Sin datos`; "X has no figure" `X no tiene datos`                                                             |
| place                                      | lugar                                           | m; a country or a territory. Never for a position                                                                       |
| country / territory                        | país / territorio                               | both m                                                                                                                  |
| disputed territory / area                  | territorio en disputa / zona en disputa         |                                                                                                                         |
| continent / capital                        | continente (m) / capital (f)                    |                                                                                                                         |
| neighbour                                  | vecino                                          | m; label `Vecinos`. In a sentence about a named place: `limita con`                                                     |
| correct / Correct.                         | correcto / Correcto.                            |                                                                                                                         |
| Not correct.                               | No es correcto.                                 | with a name: `X no es la respuesta correcta.` Never `incorrecto`, `mal`                                                 |
| Close. (a near miss)                       | Casi.                                           |                                                                                                                         |
| try, guess (nouns)                         | intento                                         | m; the same word. "2 guesses left" `Quedan 2 intentos`. Guess (verb) `adivinar`                                         |
| on the first try                           | al primer intento                               | in the score ring only, where 12 letters fit: `a la primera`                                                            |
| Try again.                                 | Inténtalo de nuevo.                             | button `Intentar de nuevo`                                                                                              |
| again                                      | de nuevo                                        | "Play again" `Jugar de nuevo`; "is asked again" `se pregunta de nuevo`                                                  |
| hint, clue                                 | pista                                           | f; one word for both                                                                                                    |
| question / answer                          | pregunta / respuesta                            | "Show the answer" `Mostrar la respuesta`; "You asked for the answer." `Pediste la respuesta.`                           |
| round                                      | ronda                                           | f; `Ronda completa`, `Ronda perfecta`                                                                                   |
| score                                      | puntuación                                      | f                                                                                                                       |
| streak                                     | racha                                           | f; `Tu racha es de 5 días.`                                                                                             |
| level                                      | nivel                                           | m; `todos los niveles`                                                                                                  |
| easy / medium / hard / all                 | Fácil / Medio / Difícil / Todos                 |                                                                                                                         |
| Start                                      | Empezar                                         | `Empezar: 10 preguntas`                                                                                                 |
| Quit                                       | Salir                                           | never for "sign out"                                                                                                    |
| continue                                   | continuar                                       | `Continuar: África`                                                                                                     |
| complete, completed, done                  | completo, completa                              | a round, a lesson, a map. In a line of small text: `… · completa` (ronda, lección)                                      |
| Review (part of the site)                  | Repaso                                          | m, capital R: `se pregunta de nuevo en Repaso`. "to look at again" `para repasar`                                       |
| today's game                               | el juego de hoy                                 |                                                                                                                         |
| challenge                                  | reto                                            | m; "Challenge a friend" `Retar a un amigo`                                                                              |
| friend / player                            | amigo / jugador                                 |                                                                                                                         |
| leaderboard                                | clasificación                                   | f; one list on it ("board"): `tabla`                                                                                    |
| leaderboard round                          | ronda para la clasificación                     | not `ronda de clasificación` (a qualifying round)                                                                       |
| lesson                                     | lección                                         | f                                                                                                                       |
| quiz                                       | cuestionario                                    | m                                                                                                                       |
| game / play                                | juego / jugar                                   |                                                                                                                         |
| the site                                   | el sitio                                        |                                                                                                                         |
| account / profile                          | cuenta / perfil                                 | `Tu perfil`, `Eliminar la cuenta`                                                                                       |
| sign in / sign out                         | iniciar sesión / cerrar sesión                  | "the sign-in" `el inicio de sesión`                                                                                     |
| animal, picture, photo                     | animal, imagen, foto                            |                                                                                                                         |
| locked / unlock                            | bloqueado / desbloquear                         |                                                                                                                         |
| map                                        | mapa                                            | m; `Mapa del mundo`, `en el mapa`                                                                                       |
| Atlas / Learn / Play                       | Atlas / Aprender / Jugar                        | the three menu words; capital letter as names                                                                           |
| learn                                      | aprender                                        | learnt `aprendido`. "Learn Africa": see section g                                                                       |
| outline                                    | contorno                                        | m                                                                                                                       |
| shape (of a place, in the games)           | silueta                                         | f. In Projections, where a map keeps or changes shapes: `forma`                                                         |
| size / true size                           | tamaño / tamaño real                            |                                                                                                                         |
| flag / pin                                 | bandera / marcador                              | "Put a pin on …" `Poner un marcador en …`                                                                               |
| position                                   | posición                                        | f; "in position" `en su posición`                                                                                       |
| type (keyboard)                            | escribir                                        |                                                                                                                         |
| name (verb)                                | nombrar                                         | `Nombrar el país`; "N of M named" `N de M nombrados`                                                                    |
| find (an instruction)                      | buscar                                          | "You found it" `Lo encontraste`                                                                                         |
| order / sort                               | orden / ordenar                                 | `en orden`                                                                                                              |
| time limit / lives                         | límite de tiempo / vidas                        |                                                                                                                         |
| source / licence                           | fuente / licencia                               | `Fuentes y licencias`                                                                                                   |
| share (a link)                             | compartir                                       |                                                                                                                         |
| share (a part, in %)                       | porcentaje                                      | in the texts of figures. "Its share of the total" on the resized maps, and "N% of the total": `parte` / `N % del total` |
| link / copy the link                       | enlace / copiar el enlace                       | `El enlace está copiado.`                                                                                               |
| state (unit) / State (sovereign)           | estado / Estado                                 | capital E only for a sovereign state                                                                                    |
| province / region / zone                   | provincia / región / zona                       | f                                                                                                                       |
| feature (river, lake, sea…)                | elemento geográfico                             | m; short, in counts and buttons: `elemento`                                                                             |
| river, lake, desert, sea, ocean            | río, lago, desierto, mar, océano                | all m                                                                                                                   |
| mountain range / gulf / bay / strait       | cordillera (f) / golfo / bahía (f) / estrecho   |                                                                                                                         |
| coast / island / border                    | costa / isla / frontera                         | "No land borders" `Sin fronteras terrestres`; landlocked `sin salida al mar`                                            |
| people                                     | personas; habitantes                            | who live in a place, with a count: `habitantes`; all else: `personas`                                                   |
| population / area                          | población / superficie                          | never `área` for a size                                                                                                 |
| land                                       | tierra                                          | farmland `tierras agrícolas`; protected land `tierras protegidas`                                                       |
| output                                     | producción                                      | "everything made there" `todo lo que se produce allí`                                                                   |
| world / Everywhere                         | mundo / Todo el mundo                           | "in the world" `del mundo` after highest, else `en el mundo`                                                            |
| Where / With territories / Countries only  | Dónde / Con territorios / Solo países           |                                                                                                                         |
| highest / lowest                           | el más alto / el más bajo                       | "the middle figure" `el dato central`; average `promedio`                                                               |
| more / less                                | más / menos                                     |                                                                                                                         |
| paler / darker colour                      | color más claro / más oscuro                    |                                                                                                                         |
| projection / equator / globe               | proyección / ecuador / globo terráqueo          |                                                                                                                         |
| stretch (a map)                            | estirar                                         |                                                                                                                         |
| drag / press / release                     | arrastrar / pulsar / soltar                     | `pulsa Tab`, `pulsa Entrar`                                                                                             |
| mouse / touch screen / keyboard            | ratón / pantalla táctil / teclado               | arrow keys `teclas de flecha`                                                                                           |
| piece / board (Jigsaw)                     | pieza / tablero                                 |                                                                                                                         |
| pair / route / set                         | pareja / ruta / grupo                           |                                                                                                                         |
| seen / known / not started                 | visto / aprendido / sin empezar                 |                                                                                                                         |
| progress / save / keep / delete            | progreso / guardar / guardar / eliminar         |                                                                                                                         |
| browser / device / settings                | navegador / dispositivo / ajustes               |                                                                                                                         |
| Privacy / Terms                            | Privacidad / Condiciones                        |                                                                                                                         |
| for example / such as / thus               | por ejemplo / como / por eso                    |                                                                                                                         |
| today / tomorrow / this week               | hoy / mañana / esta semana                      |                                                                                                                         |
| Wait for the map.                          | Espera a que se cargue el mapa.                 |                                                                                                                         |
| The map did not load. Load the page again. | El mapa no se cargó. Vuelve a cargar la página. |                                                                                                                         |
| World Heritage (Site)                      | Patrimonio Mundial                              | the name UNESCO uses. Never `Patrimonio de la Humanidad`                                                                |
| head of state                              | jefe de Estado / jefa de Estado                 | never `jefe del Estado`                                                                                                 |
| official language                          | idioma oficial                                  | `lengua` is right for a family, a mother tongue or an indigenous language                                               |
| time zone                                  | huso horario                                    | never `zona horaria`                                                                                                    |
| limestone                                  | piedra caliza                                   | "a limestone rock" `una roca caliza`                                                                                    |
| beef                                       | carne de res                                    |                                                                                                                         |
| independence                               | independizarse / la independencia               | `se independizó en 1979`                                                                                                |
| Britain (as a ruler, after 1801)           | el Reino Unido                                  | `Gran Bretaña` for the island and for the years before                                                                  |
| inland province                            | provincia del interior                          | `sin salida al mar` is for countries                                                                                    |

Names that stay: Learn Maps, Google, Natural Earth, Our World in Data, World Bank, FAO, Copernicus, Eurostat, Census Bureau, Statistics Canada, INEGI, IBGE, CC BY 4.0. In a sentence about the world, a body takes its Spanish name: ONU, Naciones Unidas, Unión Europea, OTAN, Organización Mundial de la Salud, Unión Soviética.

## d. The 15 games and the 6 groups of figures (as in data.json)

| Game                    | Spanish               | Game           | Spanish          |
| ----------------------- | --------------------- | -------------- | ---------------- |
| Quiz                    | Cuestionario          | Jigsaw         | Rompecabezas     |
| Shapes                  | Siluetas              | Further north? | ¿Más al norte?   |
| Higher or lower         | Mayor o menor         | Capitals       | Capitales        |
| What does the map show? | ¿Qué muestra el mapa? | Flags          | Banderas         |
| Near or far             | Cerca o lejos         | Land and water | Tierra y agua    |
| Border route            | Ruta de fronteras     | Mystery place  | Lugar misterioso |
| Size sort               | Ordenar por tamaño    | Name them all  | Nómbralos todos  |
| Resized                 | Cambio de tamaño      |                |                  |

Groups of games: Dónde están los lugares · Siluetas y banderas · Capitales · Datos · Un país en detalle. Games of a land: `Estados de México`, `Capitales de México`, `Siluetas de México`, `Rompecabezas de México`.
Groups of figures: People **Personas** · Land **Tierra** · Economy **Economía** · Quality of life **Calidad de vida** · Air and sea **Aire y mar** · Crops and fish **Cultivos y pesca**.
Figures that come back in the files of the lands (same words there): Población, Densidad de población, Población urbana, Edad mediana, Esperanza de vida, Superficie (Land area `Superficie de tierra`), Tierras agrícolas, Bosques, Temperatura, Lluvia y nieve, Producción por persona, Pobreza. Others: Growth in 10 years / since 2020 `Crecimiento en 10 años` / `desde 2020` · Size of the economy `Tamaño de la economía` · People with a degree `Personas con título universitario` · Highest point `Punto más alto` · Aged 65 and over `65 años o más` · Born in another country `Nacidos en otro país` · Homes with internet `Hogares con internet`. Share from farming / manufacturing `Peso de la agricultura` / `Peso de la industria`. The suffix of every share is ` %`, with the space; tonnes are ` t`.

## e. The 10 lands

`the` is the same as `name`: a land has no article.

| Land    | `name`, `the`                  | `one`                  | `many`                   | Article |
| ------- | ------------------------------ | ---------------------- | ------------------------ | ------- |
| usa     | Estados Unidos (singular verb) | estado                 | estados                  | el, los |
| mexico  | México                         | entidad federativa     | entidades federativas    | la, las |
| canada  | Canadá                         | provincia o territorio | provincias y territorios | la, las |
| brazil  | Brasil                         | unidad federativa      | unidades federativas     | la, las |
| germany | Alemania                       | estado                 | estados                  | el, los |
| italy   | Italia                         | región                 | regiones                 | la, las |
| spain   | España                         | comunidad o ciudad     | comunidades y ciudades   | la, las |
| japan   | Japón                          | prefectura             | prefecturas              | la, las |
| india   | India                          | estado o territorio    | estados y territorios    | el, los |
| china   | China                          | provincia o región     | provincias y regiones    | la, las |

Kinds: State `Estado` · Province `Provincia` · Territory `Territorio` · Union territory `Territorio de la unión` · Federal district `Distrito federal` · City-state `Ciudad-estado` · Autonomous region `Región autónoma` · Autonomous community / city `Comunidad autónoma` / `Ciudad autónoma` · Metropolis `Metrópoli` · Municipality `Municipio` · Special administrative region `Región administrativa especial`. `regionLabel`: Region `Región`, Zone `Zona`, Part of Italy `Parte de Italia`. Names of regions: Norte, Noreste, Sur, Oeste, Centro, Medio Oeste…

## f. `inSentence`

Used in **`features` only**, for every row: the name with its article, and the kind of feature in lower case (`el Nilo`, `los Alpes`, `el lago Victoria`, `el mar Rojo`). Never in `countries` or `units`: many sentences of the site give the plain name, so all of them use it: `la capital de Países Bajos`, `la bandera de Reino Unido`. In the descriptions, which are free text, write the article as good Spanish does: `los Países Bajos`, `el Reino Unido`, `la República Dominicana`, but `Estados Unidos`, `India`, `Perú`, `Canadá`.

## g. Sentences with a name they cannot change

You do not know the gender or the number of a name. Put it after `Es`, after `de`, as an object, or after a colon. Never make an adjective agree with it (`Suiza es vecina`), and never put a plural verb after it.

| English                                                        | Spanish                                                                               |
| -------------------------------------------------------------- | ------------------------------------------------------------------------------------- |
| Find X.                                                        | `Busca ${name}`                                                                       |
| Correct. That is X. Capital: C.                                | `Correcto. Es ${name}. Capital: ${capital}.`                                          |
| Correct. That is X. (`naming.play.correct`, also for features) | `Correcto: ${name}.`                                                                  |
| Not correct. That is X. (the visitor chose X)                  | `No es correcto. Elegiste ${name}.`                                                   |
| X is not correct. Try again.                                   | `${name} no es la respuesta correcta. Inténtalo de nuevo.`                            |
| Close. That is X. Y is its neighbour.                          | `Casi. Elegiste ${x}. Limita con ${y}.`                                               |
| X is a neighbour of the answer.                                | `${name} limita con la respuesta.`                                                    |
| The answer is X. / is not X.                                   | `La respuesta es ${name}.` / `La respuesta no es ${name}.`                            |
| Where is X? (a feature)                                        | `Busca ${name}` (`Busca los Alpes`), because the verb of `¿Dónde está…?` would change |
| Where is X? (a city)                                           | `¿Dónde está ${city}?`                                                                |
| Where does X go? / Where do X go?                              | `¿Cuál es la posición de ${name}?`                                                    |
| the capital of X / What is the capital of X?                   | `la capital de ${name}` / `¿Cuál es la capital de ${name}?`                           |
| C is the capital of X.                                         | `${city} es la capital de ${name}.`                                                   |
| C is the capital of which country?                             | `¿De qué país es capital ${city}?`                                                    |
| the flag of X / About X / Share X                              | `la bandera de ${name}` / `Acerca de ${name}` / `Compartir: ${name}`                  |
| in X / in Africa / in the world                                | `en ${name}` / `en África` / `en el mundo`                                            |
| Learn X (a continent: link, title)                             | `Lección: ${continent}` (`Lección: Europa · 3 de 44`)                                 |
| Learn the 50 states                                            | `Aprender ${los(many)}`: "Aprender los 50 estados"                                    |
| Learn X (an animal's task)                                     | `Aprender este país: ${home}`; "You learnt X." `Aprendiste este país: ${home}.`       |
| N of M / N of M correct on the first try                       | `${n} de ${m}` / `${n} de ${m} correctas al primer intento` (respuestas)              |
| N of M states seen                                             | `Viste ${n} de ${m} ${many}` (no agreement); without a noun: `${n} de ${m} vistos`    |
| Which state is highlighted? / Which state is this?             | `¿Qué ${one} está ${resaltado(one)}?` / `¿Qué ${one} es?`                             |
| Choose the state on the map.                                   | `Elige ${el(one)} en el mapa.`                                                        |
| No other state / Every state                                   | `Ningún otro estado`, `Ninguna otra región` / `Cada ${one}`                           |

`de` and `a` never meet the article of a feature (`de el Nilo`): keep a feature as an object or after a colon. In fixed text write `del`, `al`; but `de El Salvador`, `a La Habana` keep the article of the name.

The nouns `one` and `many` and the kinds of feature do have a gender. Copy the helpers you need:

```ts
/** Feminine nouns: the first word decides the article ("la provincia o territorio"). */
const fem = (noun: string) =>
	/^(entidad|provincia|unidad|regi[oó]n|comunidad|prefectura|cordillera)/i.test(noun);
const el = (one: string) => `${fem(one) ? 'la' : 'el'} ${one}`;
const un = (one: string) => `${fem(one) ? 'una' : 'un'} ${one}`;
const los = (many: string, count?: number) =>
	`${fem(many) ? 'las' : 'los'} ${count === undefined ? '' : `${num(count)} `}${many}`;
/** The adjective is masculine if one of the two nouns is ("la provincia o territorio resaltado"). */
const resaltado = (one: string) =>
	fem(one) && !/territorio/.test(one) ? 'resaltada' : 'resaltado';
/** A capital letter at the start of a sentence. */
const upper = (text: string) => text.charAt(0).toUpperCase() + text.slice(1);
/** "17,2 millones habitantes" → "17,2 millones de habitantes". Put it round the number and its noun or unit. */
const conDe = (text: string) =>
	text.replace(/(mill[oó]n(?:es)?|bill[oó]n(?:es)?) (?!de )(?=\p{L})/gu, '$1 de ');
```

`conDe` is for `atlas.numbers.withUnit`, for the size clues of Mystery place, and for every area or total that comes already written (`1,28 millones km²`).
Plurals: `plural()` with `one` and `other`; 0 takes `other`. (Spanish `many`, for a full million, falls back to `other`.) The verb agrees too: `Queda 1 intento` / `Quedan 2 intentos`.

## h. Names

- Countries: the short forms of the Academies' list. Catar, Baréin, Botsuana, Malaui, Yibuti, Zimbabue, Kenia, Lesoto, Esuatini, Fiyi, Palaos, Surinam, Bangladés, Bielorrusia, Moldavia, Chequia, Turquía, Myanmar, Costa de Marfil, Cabo Verde, Timor Oriental, Países Bajos, Macedonia del Norte. Where two forms are right, the one that most countries use: **Arabia Saudita, Rumania, Medio Oriente**.
- `República Democrática del Congo` and `República del Congo`. The river is `Congo`. Grenada is `Granada`, Dominica is `Dominica`.
- Saint Martin (France) is `San Martín`; `Sint Maarten` (Netherlands) stays.
- Capitals: the Spanish name where it exists: Pekín, Nueva Delhi, Kiev, Riad, Mascate, Reikiavik, Tallin, Vilna, Ciudad de México, Washington D. C. (with a space). Phnom Penh keeps this spelling (not `Nom Pen`). All spellings are in data.json: use them.
- **Falkland Islands → `Islas Malvinas`**, the only name Spanish atlases use, in Spain too. The capital is `Stanley`, as in the English. The status keeps both facts: `Territorio británico de ultramar, reclamado por Argentina`.
- Western Sahara `Sáhara Occidental`; Palestine `Palestina`; Taiwan `Taiwán`; Kosovo; Somaliland `Somalilandia`; Northern Cyprus `Chipre del Norte`. "claimed by" `reclamado por`; "Self-declared state" `Estado autoproclamado`; "Partially recognised state" `Estado con reconocimiento parcial`; "(status disputed)" `(estatus en disputa)`. Crimea; Altos del Golán.
- Where the English gives two names, keep both: `Mar de Japón (Mar del Este)`.
- `América del Norte`, `América del Sur`, `América Central`. "The Americas" `América`. "American" (of the United States) `estadounidense`, never `americano`.
- The United States is `Estados Unidos`; `EE. UU.` only where room is short (names of games). Britain, British: `Gran Bretaña` (the island), `británico`. `Inglaterra` is only England. Dutch (people) `los neerlandeses`; the language `neerlandés`.
- The generic noun is in lower case inside a sentence: `el río Amarillo`, `el lago Baikal`, `el mar Rojo`, `el golfo de México`, `el océano Índico`, `las montañas Rocosas`. As a label it starts with a capital (`Mar Rojo`).
- Rio Grande → `Río Bravo`, the name used in Mexico (`el río Bravo`). Yangtze → `Yangtsé`.
- States and provinces: the Spanish name where it is established, and the local name with no generic word if not. United States: Nueva York, Nueva Jersey, Nuevo Hampshire, Nuevo México, Dakota del Norte, Carolina del Sur, Virginia Occidental, Pensilvania, Luisiana, Misisipi, Misuri, Míchigan, Oregón, Hawái; the rest as in English (Texas). Canada: Columbia Británica, Nuevo Brunswick, Nueva Escocia, Terranova y Labrador, Isla del Príncipe Eduardo, Territorios del Noroeste, Quebec, Yukón. Brazil: the Portuguese name (Rio Grande do Sul, São Paulo, Pará), but Río de Janeiro, Bahía. Germany: Baviera, Sajonia, Baja Sajonia, Hesse, Turingia, Renania-Palatinado, Sarre, Brandeburgo, Baden-Wurtemberg, Hamburgo. Italy: Valle de Aosta, Piamonte, Lombardía, Véneto, Friuli-Venecia Julia, Trentino-Alto Adigio, Emilia-Romaña, Toscana, Marcas, Lacio, Abruzos, Apulia, Cerdeña, Sicilia. Spain: the official Spanish name (País Vasco, Cataluña, Islas Baleares, Comunidad Valenciana). Japan: no macrons (Tokio, Kioto, Osaka, Hokkaido, Kochi, Hyogo). India: Rajastán, Guyarat, Punyab, Bengala Occidental, Jammu y Cachemira, Islas Andamán y Nicobar; the rest as in English (Odisha, Kerala, Tamil Nadu). China: pinyin with no tones (Sichuan, Xinjiang, Guangdong), but Pekín, Shanghái, Tíbet, Mongolia Interior, Hong Kong, Macao.
- The Natural Earth list (`reference/es.json`) gives provinces in place of regions for Italy and Spain (`Varese`, `Huesca`): do not use those.
- Cities: Nueva York, Filadelfia, Nueva Orleans, San Francisco, Múnich, Colonia, Fráncfort, Milán, Turín, Florencia, Venecia, Nápoles, La Haya, Bombay, Calcuta, Cantón. Peaks keep their local name after `Monte` (`Monte Whitney`), except Mont Blanc and Denali.
