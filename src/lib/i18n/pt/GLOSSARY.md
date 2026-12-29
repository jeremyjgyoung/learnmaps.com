# Portuguese (pt) glossary for Learn Maps

Brazilian Portuguese, spelling of the 1990 agreement (ideia, voo, Coreia). Every translator of Portuguese follows this file exactly.

## a. Form of address and tone

- Address the reader as **você**. Leave the pronoun out where the verb is clear. Never tu, never "o usuário".
- Headings of a task and instructions use the imperative of você: escolha, encontre, digite, veja, arraste, coloque, tente. Buttons and links that do something use the infinitive: Começar, Continuar, Jogar de novo, Compartilhar, Mostrar a resposta, Ver o ranking. The options of a game (types, modes) use the imperative: "Encontre no mapa".
- Do not show the reader's gender. Not "você está conectado / conectada" but "Você entrou como …"; not "o primeiro" but "Seja a primeira pessoa …"; "bem-vindo" never.
- Plain school Portuguese: short sentences, everyday words. No European forms (ecrã, telemóvel, registar, equipa, planear). "está preparando", never "está a preparar". No "clique": use "escolha".
- Titles, buttons and labels take a capital only on the first word and on names: "Terra e água".
- "o Learn Maps", "no Learn Maps", "do Learn Maps": the name is masculine and takes an article.

## b. Punctuation, digits, numbers and units

- Quote marks: “ ” and, inside them, ‘ ’. Dash — with spaces only where the English has one. No space before : ; ? !. After a colon, a small letter, except a name or a full sentence of an instruction.
- No comma before "e" in a list; `list()` does it: "A, B e C".
- Digits: always through `num()`. It gives a point between thousands and a decimal comma: 1.340; 63,6; 4.806 m. A year has no point: 1917.
- A number and its unit have a space: "40 km", "4.421 m", "17 km²", "25 °C", "900 mm". The % sign has no space: "30%". Do not write "25º C" or "kms".
- Units: km, m, km², mm, °C, %, µg/m³. Tonnes = **toneladas** in words, **t** as a suffix (" t"). Years = anos.
- "per" = **por**: "habitantes por km²", "por pessoa", "por ano".
- Money: the `prefix` has one normal space after it: "US$ " ("US$ 17.100"), "R$ ", "C$ " (Canada), "€ ", "¥ ". In words: dólares, dólares internacionais, reais, dólares canadenses, euros, ienes, pesos.
- Large numbers: thousands in digits ("390.000"), then milhão / milhões, bilhão / bilhões (10⁹), trilhão / trilhões (10¹²). "5.6 million" = "5,6 milhões"; "1.4 billion" = "1,4 bilhão". The form follows the whole part: 1,9 milhão, 2 milhões. Never "mil milhões". Never round.
- After milhão, bilhão, trilhão comes **de** before a noun: "84 milhões de habitantes", "1,5 milhão de km²". Not after a thousand: "390.000 habitantes". Where a message puts a figure before a noun, copy this helper:

```ts
/** "8,09 bilhões de habitantes", but "390.000 habitantes". */
const counted = (figure: string, noun: string) =>
	/lh(?:ão|ões)$/.test(figure) ? `${figure} de ${noun}` : `${figure} ${noun}`;
/** The same for a figure that already has its unit: "1,28 milhão de km²". */
const withDe = (figure: string) => figure.replace(/(lh(?:ão|ões)) (?!de )(?=\S)/, '$1 de ');
```

- "about 10%" = "cerca de 10%". "half" = metade; "two thirds" = dois terços; "one quarter" = um quarto. "under 2.5%" = "menos de 2,5%".
- Position in an order: **3º** (sign º, masculine: it goes with "lugar"): "26º de 197". With "indicador": "o 3º mais alto". Feminine only when the noun is written beside it: "a 17ª unidade".
- joint: "26º de 197 (empate)", "o 2º mais alto (empate)".
- A time for a screen reader: "2 min 5 s". A clock stays "4:05". Centuries: "século XVIII". Dates: "28 de dezembro de 2026". Months and days take a small letter.
- Compass: norte, nordeste, leste, sudeste, sul, sudoeste, oeste, noroeste. Letters: **N, S, L, O**. "60° N"; "10,7° S 53,2° O". Small letter for a direction ("no norte do país"), capital in a name (Coreia do Norte, a região Norte).

## c. Fixed terms (one translation each)

| English                                       | Portuguese                                                   | Note                                                                                                        |
| --------------------------------------------- | ------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------- |
| choose                                        | escolher                                                     | "Escolha …"; "You chose X." = "Você escolheu X."                                                            |
| highlighted                                   | em destaque                                                  | never changes: "o país em destaque", "a província em destaque"; "The map highlights X" = "O mapa destaca X" |
| figure                                        | indicador                                                    | m; plural indicadores. The number of one place too: "o indicador mais alto"                                 |
| place                                         | lugar                                                        | m; a country or a territory. Never local, never localidade                                                  |
| country / territory                           | país / território                                            | "Countries only" = "Só países"; "With territories" = "Com territórios"                                      |
| continent / capital                           | continente (m) / capital (f)                                 |                                                                                                             |
| neighbour                                     | vizinho                                                      | label "Vizinhos". In a sentence with a name use **faz fronteira com** (no gender)                           |
| Correct. / correct                            | Correto. / correto                                           | never certo                                                                                                 |
| Not correct. / not correct                    | Incorreto. / incorreto                                       | never errado                                                                                                |
| answers correct (a count)                     | acertos                                                      | "Acertos na primeira tentativa: 8 de 10"                                                                    |
| Close. (a near miss)                          | Quase.                                                       |                                                                                                             |
| on the first try                              | na primeira tentativa                                        | in the ring of the score: "1ª tentativa"                                                                    |
| try / Try again.                              | tentativa / Tente de novo.                                   |                                                                                                             |
| guess                                         | palpite                                                      | m; "Your guess" = "Seu palpite"; "Last guess" = "Último palpite"; "Guess" (verb) = "Dê um palpite"          |
| hint                                          | dica                                                         | f                                                                                                           |
| clue (Mystery place)                          | pista                                                        | f                                                                                                           |
| round                                         | rodada                                                       | f; "Round complete" = "Rodada concluída"; "Perfect round" = "Rodada perfeita"                               |
| complete / completed                          | concluído, concluída                                         |                                                                                                             |
| score                                         | pontuação                                                    | f                                                                                                           |
| streak                                        | sequência                                                    | f; "Sua sequência é de 5 dias."                                                                             |
| level                                         | nível                                                        | m; "all levels" = "todos os níveis"; "How hard" = "Dificuldade"                                             |
| easy / medium / hard                          | fácil / médio / difícil                                      |                                                                                                             |
| Start                                         | Começar                                                      | "Começar: 10 perguntas"; "Start a quiz about …" = "Começar um quiz sobre …"                                 |
| Quit                                          | Sair                                                         | "sair da rodada"                                                                                            |
| continue                                      | continuar                                                    | "Continuar: África"                                                                                         |
| again                                         | de novo                                                      | never novamente; "Play again" = "Jogar de novo"                                                             |
| Review (part of the site)                     | Revisão                                                      | f, capital letter; "In Review" = "Na Revisão"                                                               |
| today's game                                  | jogo de hoje                                                 | "Tomorrow's game" = "jogo de amanhã"                                                                        |
| challenge                                     | desafio                                                      | m; "Challenge a friend" = "Desafiar um amigo"                                                               |
| leaderboard                                   | ranking                                                      | m; one list on it ("board") = lista (f)                                                                     |
| leaderboard round                             | rodada do ranking                                            |                                                                                                             |
| rank                                          | posição                                                      | f; "Rank 1 is the highest." = "A posição 1 é a mais alta."                                                  |
| lesson                                        | lição                                                        | f                                                                                                           |
| quiz / game                                   | quiz (m) / jogo (m)                                          |                                                                                                             |
| question / answer                             | pergunta / resposta                                          | both f                                                                                                      |
| Show the answer                               | Mostrar a resposta                                           | "You asked for the answer." = "Você pediu a resposta."                                                      |
| the site                                      | o site                                                       |                                                                                                             |
| account / profile                             | conta / perfil                                               | "Your profile" = "Seu perfil"; "Delete account" = "Excluir conta"                                           |
| sign in / sign out                            | entrar / sair da conta                                       | the sign-in = o login                                                                                       |
| delete / remove / save / keep                 | excluir / remover / salvar / guardar                         |                                                                                                             |
| animal (a player's picture)                   | animal                                                       | m; picture = imagem (f), photo = foto (f)                                                                   |
| locked / unlock / unlocked                    | bloqueado / desbloquear / desbloqueado                       |                                                                                                             |
| player / friend                               | jogador / amigo                                              | m; "A friend" = "Um amigo"                                                                                  |
| map                                           | mapa                                                         | m; "World map" = "Mapa-múndi"                                                                               |
| Atlas / Learn / Play                          | Atlas / Aprender / Jogar                                     | the three menu words                                                                                        |
| learn (a place) / learnt                      | aprender / aprendido                                         |                                                                                                             |
| outline                                       | contorno                                                     | m; "Find the outline that pulses." = "Encontre o contorno que pulsa."                                       |
| shape                                         | forma                                                        | f                                                                                                           |
| size / true size                              | tamanho / tamanho real                                       | m                                                                                                           |
| flag                                          | bandeira                                                     | f                                                                                                           |
| pin                                           | marcador                                                     | m; "Put a pin on …" = "Coloque um marcador em …"                                                            |
| position (on the map, in an order)            | posição                                                      | f                                                                                                           |
| type (on a keyboard)                          | digitar                                                      | "Digite …"                                                                                                  |
| name (verb)                                   | dizer o nome                                                 | "Diga o nome do país" ; when it is typed: "Digite o nome". Never nomear                                     |
| N named                                       | nomes                                                        | "8 de 10 nomes"                                                                                             |
| find                                          | encontrar                                                    | "Encontre …"                                                                                                |
| order                                         | ordem                                                        | f; "in order" = "em ordem"                                                                                  |
| time / time limit / lives                     | tempo / limite de tempo / vidas                              | "3 vidas"                                                                                                   |
| source / licence                              | fonte (f) / licença (f)                                      | "Sources and licences" = "Fontes e licenças"                                                                |
| No data                                       | Sem dados                                                    | data = dados                                                                                                |
| share (a link)                                | compartilhar                                                 |                                                                                                             |
| share (a part of a total)                     | parcela                                                      | f; "of the total" = "do total"                                                                              |
| copy the link                                 | copiar o link                                                | "The link is copied." = "Link copiado."                                                                     |
| status (of a place)                           | situação                                                     | f                                                                                                           |
| its own name                                  | nome que adota                                               |                                                                                                             |
| region (a group, and a unit of Italy)         | região                                                       | f; "Zone" (India) = zona                                                                                    |
| more, higher / less, lower                    | mais, mais alto / menos, mais baixo                          |                                                                                                             |
| population / area                             | população / área                                             | f                                                                                                           |
| people                                        | pessoas                                                      | the count of the people who live in a place = **habitantes**                                                |
| land (not sea)                                | terra                                                        | "No land borders" = "Sem fronteiras terrestres"                                                             |
| border / coast                                | fronteira / litoral                                          | "has no coast", "landlocked" = "não tem litoral"                                                            |
| the world / in the world                      | o mundo / no mundo                                           |                                                                                                             |
| Everywhere / Where / All                      | O mundo todo / Onde / Todos, Todas                           |                                                                                                             |
| river / lake / mountain range                 | rio / lago / cordilheira                                     | mountain = montanha                                                                                         |
| desert / sea / ocean / gulf / bay / island    | deserto / mar / oceano / golfo / baía / ilha                 |                                                                                                             |
| feature (river, lake, sea…)                   | acidente geográfico                                          | m; "features" = acidentes geográficos                                                                       |
| piece / board (Jigsaw)                        | peça (f) / tabuleiro (m)                                     |                                                                                                             |
| pair / route / set                            | par (m) / rota (f) / grupo (m)                               |                                                                                                             |
| projection / equator                          | projeção (f) / linha do equador (f)                          | "at the equator" = "na linha do equador"                                                                    |
| Privacy / Terms                               | Privacidade / Termos                                         |                                                                                                             |
| Language / Main menu                          | Idioma / Menu principal                                      | language that people speak = língua                                                                         |
| progress / settings / browser / device / page | progresso / configurações / navegador / dispositivo / página |                                                                                                             |
| Load the page again.                          | Recarregue a página.                                         | "Wait for …" = "Aguarde …"                                                                                  |
| Change the game                               | Mudar o jogo                                                 |                                                                                                             |
| drag / press                                  | arrastar / pressionar                                        | "Com o teclado, pressione Tab para se mover e Enter para escolher."                                         |
| for example                                   | por exemplo                                                  |                                                                                                             |

The names of figures (the same in the lands; data.json has the rest): Population = População; How crowded = Densidade demográfica; People in towns and cities = População urbana; Median age = Idade mediana; Life expectancy = Expectativa de vida; Area = Área; Land area = Área terrestre; Temperature = Temperatura; Rain and snow = Chuva e neve; Sunshine = Horas de sol; Output per person = PIB per capita; Size of the economy = Tamanho da economia; Income per person = Renda por pessoa; Household income = Renda por domicílio; Poverty = Pobreza; Unemployment = Desemprego; Years of school = Anos de estudo; People with a degree = Pessoas com diploma superior; Cannot read or write = Não sabem ler nem escrever; Growth since 2020 = Crescimento desde 2020; Growth in 10 years = Crescimento em 10 anos; Aged 65 and over = 65 anos ou mais; Born in another country = Nascidos em outro país; Home owners = Domicílios próprios. A household that is counted is a **domicílio**, never a família; Highest point = Ponto mais alto; Water = Água.

`most` and `least`: never an adjective that agrees with the place. Use "Mais …" / "Menos …" or "Maior …" / "Menor …" with a noun: "Mais habitantes", "Maior área", "Maior densidade", "Temperatura mais alta", "Mais chuva e neve". "X first" = "Primeiro: X".

## d. The 15 games and the 6 groups of figures

quiz = **Quiz**; shapes = **Formas**; higher-or-lower = **Maior ou menor**; which-figure = **O que o mapa mostra?**; hot-and-cold = **Perto ou longe**; border-route = **Rota das fronteiras**; size-sort = **Ordem de tamanho**; resized = **Tamanho alterado**; jigsaw = **Quebra-cabeça**; further-north = **Mais ao norte?**; capitals = **Capitais**; flags = **Bandeiras**; land-and-water = **Terra e água**; mystery-place = **Lugar misterioso**; name-them-all = **Todos os nomes**.

Groups of figures: people = **Pessoas**, land = **Terra**, economy = **Economia**, living = **Qualidade de vida**, air = **Ar e mar**, grows = **Cultivos e pesca**.
Groups of games: Onde ficam os lugares · Formas e bandeiras · Capitais · Indicadores · Um país em detalhe.
A game's name in a sentence comes after "jogo": "Minha pontuação no jogo Capitais é …".

## e. The 10 lands

| Land    | name           | the               | one                     | many                     | Gender |
| ------- | -------------- | ----------------- | ----------------------- | ------------------------ | ------ |
| usa     | Estados Unidos | os Estados Unidos | estado                  | estados                  | m      |
| mexico  | México         | o México          | entidade federativa     | entidades federativas    | f      |
| canada  | Canadá         | o Canadá          | província ou território | províncias e territórios | f      |
| brazil  | Brasil         | o Brasil          | unidade federativa      | unidades federativas     | f      |
| germany | Alemanha       | a Alemanha        | estado                  | estados                  | m      |
| italy   | Itália         | a Itália          | região                  | regiões                  | f      |
| spain   | Espanha        | a Espanha         | comunidade ou cidade    | comunidades e cidades    | f      |
| japan   | Japão          | o Japão           | província               | províncias               | f      |
| india   | Índia          | a Índia           | estado ou território    | estados e territórios    | m      |
| china   | China          | a China           | província ou região     | províncias e regiões     | f      |

Portuguese has two count forms, `one` (also for 0) and `other`. Nouns of the world map: país / países, território / territórios, lugar / lugares, all m.
Kinds of unit: State = Estado, Province = Província, Territory = Território, Federal district = Distrito federal, City-state = Cidade-estado, Union territory = Território da União, Municipality = Município, Special administrative region = Região administrativa especial, Autonomous region = Região autônoma, Autonomous community = Comunidade autônoma, Autonomous city = Cidade autônoma, Metropolis = Metrópole, The capital of Mexico = A capital do México.
`regionLabel`: Região; Italy "Parte da Itália"; India "Zona".

## f. `inSentence`

Portuguese **uses** it. Give it to every row of `countries`, `features` and `units` whose name takes an article in Brazilian use, with the article in small letters: "o Brasil", "a Bahia", "os Alpes", "o lago Vitória". Leave the field out when the name has no article: Portugal, Cuba, São Paulo.

- `features`: every row has it. The kind takes a small letter: "o mar Negro", "a baía de Hudson", "o golfo do México", "o oceano Pacífico", "o rio Amarelo".
- `countries`: see data.json.
- `units`, with an article. Every unit not in this list has no article.
  - usa: o Alabama, o Alasca, o Arizona, o Arkansas, a Califórnia, a Carolina do Norte, a Carolina do Sul, o Colorado, a Dakota do Norte, a Dakota do Sul, a Flórida, a Geórgia, o Havaí, o Kansas, o Kentucky, a Louisiana, o Maine, o Michigan, o Mississippi, o Missouri, o Nebraska, o Novo México, o Oregon, a Pensilvânia, o Tennessee, o Texas, a Virgínia, a Virgínia Ocidental, o Wisconsin, o Wyoming
  - mexico: a Baixa Califórnia, a Baixa Califórnia do Sul, o Estado do México, a Cidade do México
  - canada: a Colúmbia Britânica, a Ilha do Príncipe Eduardo, a Nova Escócia, o Quebec, os Territórios do Noroeste, o Yukon
  - brazil: o Acre, o Amapá, o Amazonas, a Bahia, o Ceará, o Distrito Federal, o Espírito Santo, o Maranhão, o Pará, a Paraíba, o Paraná, o Piauí, o Rio de Janeiro, o Rio Grande do Norte, o Rio Grande do Sul, o Tocantins
  - germany: a Baixa Saxônia, a Baviera, a Renânia do Norte-Vestfália, a Renânia-Palatinado, o Sarre, a Saxônia, a Saxônia-Anhalt, a Turíngia
  - italy: every region: o Vale de Aosta, o Piemonte, a Ligúria, a Lombardia, o Trentino-Alto Ádige, o Vêneto, o Friuli-Venezia Giulia, a Emília-Romanha, a Toscana, a Úmbria, as Marcas, o Lácio, o Abruzo, o Molise, a Campânia, a Apúlia, a Basilicata, a Calábria, a Sicília, a Sardenha
  - spain: a Andaluzia, as Astúrias, a Cantábria, a Catalunha, a Comunidade Valenciana, a Extremadura, a Galícia, as Ilhas Baleares, as Ilhas Canárias, o País Basco
  - india: as Ilhas Andamão e Nicobar, o Punjab, o Rajastão
  - china: a Mongólia Interior, o Tibete. japan: none

## g. Sentences with a name they cannot change

**Two kinds of message.** Portuguese joins a preposition and an article ("do Brasil", "na Bahia"), so it matters which form a message gets.

1. The name comes with its article ("o Brasil") in every message where it stands **inside** the English sentence: "Find X", "That is X", "The answer is X", "the capital of X", "the flag of X", "Where does X go?", "You chose X", `atlas.card.about`, `atlas.numbers.standoutInLand`, every value `the` or `land` of a land, and the messages of land and water. Write a natural sentence and copy the helpers you need:

```ts
/** A name with its article after a preposition: "do Brasil", "de Cuba"; "na Bahia", "em Goiás". */
const ARTICLE = /^(?:o|a|os|as) /;
const de = (name: string) => (ARTICLE.test(name) ? `d${name}` : `de ${name}`);
const em = (name: string) => (ARTICLE.test(name) ? `n${name}` : `em ${name}`);
/** "Onde fica o Nilo?", "Onde ficam os Alpes?" */
const fica = (name: string) => (/^[oa]s /.test(name) ? 'ficam' : 'fica');
```

2. The name comes plain ("Brasil") only where it is a label or starts the English sentence: the list is in the brief, under "Names in messages". There, never put de, em, a, por before the name and never make a word agree with it.

In the table, a sentence of kind 1 takes the natural form: "Encontre o Brasil no mapa", "A resposta é o Brasil.", "Qual é a capital do Brasil?", "Esta é a bandeira do Brasil.", "Você escolheu a bandeira do Brasil.", "Bandeira do Brasil", "Contorno do Brasil". The patterns with a colon are for kind 2 only.

| English                                 | Kind 2 (plain name)                                               | Kind 1 (with its article)          |
| --------------------------------------- | ----------------------------------------------------------------- | ---------------------------------- |
| Find X                                  | Encontre no mapa: X                                               |                                    |
| Correct. That is X.                     | Correto. A resposta é X.                                          | the same                           |
| Not correct. That is X.                 | Incorreto. Você escolheu X.                                       | the same                           |
| The answer is X. / The answer is not X. | A resposta é X. / A resposta não é X.                             |                                    |
| X is not correct. Try again.            | A resposta não é X. Tente de novo.                                |                                    |
| What is the capital of X?               | X: qual é a capital?                                              | Qual é a capital do Brasil? (`de`) |
| Correct. C is the capital of X.         | Correto. X, capital: C.                                           | Correto. C é a capital do Brasil.  |
| Close. That is X. T is its neighbour.   | Quase. Você escolheu X, que faz fronteira com o lugar correto: T. |                                    |
| X is a neighbour of the answer.         | X faz fronteira com a resposta.                                   |                                    |
| Capital: C.                             | Capital: C.                                                       |                                    |
| Whose flag is this?                     | De que lugar é esta bandeira?                                     |                                    |
| Which is the flag of X?                 | Qual é a bandeira? X                                              |                                    |
| Correct. That is the flag of X.         | Correto. Esta é a bandeira deste lugar: X.                        |                                    |
| Not correct. That is the flag of X.     | Incorreto. Você escolheu a bandeira deste lugar: X.               |                                    |
| Flag of X / Outline of X                | Bandeira: X / Contorno: X                                         |                                    |
| Where does X go?                        | Qual é a posição desta peça: X?                                   |                                    |
| Where is X?                             | (a city) Onde fica X?                                             | Onde fica o Nilo? (`fica`)         |
| About X / More about X                  | X: saiba mais ›                                                   | Sobre o Brasil                     |
| X has no figure.                        | Sem indicador: X.                                                 |                                    |
| X keeps its size.                       | O tamanho deste lugar não muda: X.                                |                                    |
| X is already complete.                  | Este nome já está completo: X.                                    | the same                           |
| Share X                                 | Compartilhar: X                                                   |                                    |

- N of M = "N de M". N of M correct on the first try = "Acertos na primeira tentativa: N de M".
- Continents are all feminine and take the article, so write it: `na ${continent}`, `da ${continent}`, `sobre a ${continent}`. The lesson of a continent: "Lição: África". The world: "no mundo", "do mundo".
- Regions of a land: "na região ${region}" ("na região Nordeste").
- The nouns that come as values (`one`, `many`, a kind of feature) have a gender. "em destaque", "cada", "qualquer" and "que" do not change: "Que estado está em destaque?", "Que província está em destaque?", "cada região". Where an article or an adjective is needed, copy these:

```ts
/** The nouns of the lands and of the features that are feminine. */
const fem = (noun: string) =>
	/^(?:província|unidade|entidade|região|regiões|comunidade|cordilheira)/i.test(noun);
/** "o estado", "a província"; "do estado", "da província" is `d${o(noun)}`. */
const o = (noun: string) => `${fem(noun) ? 'a' : 'o'} ${noun}`;
/** "os estados", "as províncias"; "dos estados" is `d${os(noun)}`. */
const os = (noun: string) => `${fem(noun) ? 'as' : 'os'} ${noun}`;
/** "um estado", "uma província". */
const um = (noun: string) => `${fem(noun) ? 'uma' : 'um'} ${noun}`;
```

## h. Names

- Countries and capitals: the names of Brazilian school atlases and newspapers; data.json has them all. Among them: **República Tcheca** (not Tchéquia), Belarus (not Bielorrússia), Moldávia, **Países Baixos** (not Holanda), Vaticano, Mianmar, Irã, Vietnã, Quênia, Zimbábue, Botsuana, Malaui, Essuatíni, Burkina Faso, Costa do Marfim, Cabo Verde, Timor-Leste, Turquia, Bahrein, Catar, Iêmen, Quirguistão, Tadjiquistão, Seicheles, Maurício, República Democrática do Congo, República do Congo, Kiev, Moscou, Pequim, Nova Délhi, Teerã, Bagdá, Amsterdã, Copenhague, Helsinque, Madri.
- States of the United States: Nova York, Nova Jersey, New Hampshire, Pensilvânia, Louisiana, Novo México, Havaí, Alasca, Califórnia, Flórida, Geórgia, Virgínia, Carolina / Dakota do Norte, do Sul; the rest as in English. The city is "Nova York" too.
- Other units: Colúmbia Britânica, Quebec, Ontário, Novo Brunswick, Nova Escócia, Terra Nova e Labrador; Quioto, Tóquio; Xangai, Tibete, Sichuan, Guangdong (pinyin, no accents); Délhi, Odisha, Gujarat, Bengala Ocidental, Jammu e Caxemira, Kerala, Karnataka; Baixa Saxônia, Baviera, Hesse, Renânia do Norte-Vestfália, Mecklemburgo-Pomerânia Ocidental, Brandemburgo, Hamburgo, Berlim; Castela e Leão, Castela-La Mancha, Aragão, Múrcia, Navarra, Madri; Yucatán, Michoacán and the other Mexican names in Spanish.
- A peak or a small town with no Portuguese name keeps its local spelling. "Mount" = Monte ("Monte Rainier"), "Peak" stays with the name ("Granite Peak"). Inside a sentence the kind has a small letter: "o monte Fuji", "o mar Negro", "as montanhas Rochosas".
- Rivers, lakes and seas: a river has its bare name (Nilo, Congo, Reno). The kind comes first where the English has it: Lago Vitória, Mar Negro, Montes Urais. Amazonas is the river; the forest is "a Amazônia".
- Disputed places: the same status as the English, no stronger and no weaker. "claimed by X" = "reivindicado pela Somália" (reivindicado / reivindicada por); "recognised only by Turkey" = "reconhecido só pela Turquia"; "Self-declared state" = Estado autodeclarado; "Partially recognised state" = Estado parcialmente reconhecido; "Disputed territory" = Território em disputa; "(status disputed)" = "(situação em disputa)". "Overseas" = ultramarino. "state" in the sense of a sovereign state = Estado, with a capital.
- Falkland Islands = Ilhas Malvinas. Western Sahara = Saara Ocidental. Sea of Japan = Mar do Japão. Persian Gulf = Golfo Pérsico. Where the English gives two names, keep both. Palestine = Palestina. Taiwan, Kosovo, Hong Kong, Macau.
- Publishers and sources keep their names (World Bank, Our World in Data, Eurostat, FAO, Copernicus). Only "the UN" and "United Nations" become **ONU** / **Nações Unidas**. In a sentence about the world, use Portuguese: União Europeia, OTAN, Organização Mundial da Saúde.
