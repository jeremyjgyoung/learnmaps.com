import { list, num, plural } from '../format.ts';
import type { Messages } from '../index.ts';

type Level = 'easy' | 'medium' | 'hard';
type LevelOrAll = Level | 'all';

/** A name with its article after a preposition: "do Brasil", "de Cuba". */
const ARTICLE = /^(?:o|a|os|as) /;
const de = (name: string) => (ARTICLE.test(name) ? `d${name}` : `de ${name}`);

/** "8,09 bilhões de habitantes", but "390.000 habitantes". */
const counted = (figure: string, noun: string) =>
	/lh(?:ão|ões)$/.test(figure) ? `${figure} de ${noun}` : `${figure} ${noun}`;

const levelInLine: Record<LevelOrAll, string> = {
	easy: 'fácil',
	medium: 'médio',
	hard: 'difícil',
	all: 'todos os níveis'
};

/** A position in an order. It goes with "lugar" and "indicador", which are masculine. */
const position = (n: number) => `${num(n)}º`;

const common: Messages['games']['common'] = {
	quit: 'Sair',
	changeGame: 'Mudar o jogo',
	preparing: 'Aguarde um momento. O site está preparando o jogo de hoje.',
	showAnswer: 'Mostrar a resposta',
	answerIs: (name) => `A resposta é ${name}.`,

	howHard: 'Dificuldade',
	levels: { easy: 'Fácil', medium: 'Médio', hard: 'Difícil', all: 'Todos' },
	placesOfLevel: {
		easy: 'Os maiores países e os mais conhecidos',
		medium: 'Países de tamanho médio',
		hard: 'Países pequenos',
		all: 'Todos os lugares'
	},

	whichFigures: 'Quais indicadores',
	allFigures: (count) => `Todos os ${num(count)}`,
	allFiguresDetail: 'Indicadores de todos os grupos',
	groupExamples: (names) => `Por exemplo: ${list(names)}`,

	title: (where, level) => `${where}, ${levelInLine[level]}`,
	done: (game, title) => `${game} · ${title} · rodada concluída`,
	doneBare: (game) => `${game} · rodada concluída`,

	progress: {
		pair: (n, total, title) => `Par ${num(n)} de ${num(total)} · ${title}`,
		map: (n, total, where) => `Mapa ${num(n)} de ${num(total)} · ${where}`,
		place: (n, total, title) => `Lugar ${num(n)} de ${num(total)} · ${title}`,
		route: (n, total, title) => `Rota ${num(n)} de ${num(total)} · ${title}`,
		set: (n, total, title) => `Grupo ${num(n)} de ${num(total)} · ${title}`
	},

	start: {
		pairs: (n) => plural(n, { one: `Começar: ${num(n)} par`, other: `Começar: ${num(n)} pares` }),
		maps: (n) => plural(n, { one: `Começar: ${num(n)} mapa`, other: `Começar: ${num(n)} mapas` }),
		places: (n) =>
			plural(n, { one: `Começar: ${num(n)} lugar`, other: `Começar: ${num(n)} lugares` }),
		routes: (n) => plural(n, { one: `Começar: ${num(n)} rota`, other: `Começar: ${num(n)} rotas` }),
		sets: (n) => plural(n, { one: `Começar: ${num(n)} grupo`, other: `Começar: ${num(n)} grupos` })
	},
	noPlaces: 'Não há lugares com estas configurações',

	howMany: {
		pairs: 'Quantos pares',
		maps: 'Quantos mapas',
		places: 'Quantos lugares',
		routes: 'Quantas rotas'
	},

	summary: (places, level) => `${places} · ${levelInLine[level]}`,

	guessesLeft: (n) =>
		plural(n, {
			one: `Você tem mais ${num(n)} palpite.`,
			other: `Você tem mais ${num(n)} palpites.`
		}),
	lastGuess: 'Este é seu último palpite.'
};

const higher: Messages['games']['higher'] = {
	about:
		'O jogo mostra 2 lugares e 1 indicador, por exemplo população ou florestas. Escolha o lugar com o indicador mais alto.',
	gaps: { easy: 'Bem diferentes', medium: 'Mais próximos', hard: 'Muito próximos' },
	figureNote: (name, about) => `${name}. ${about}`,
	correct: (more, less) => `Correto. ${more.name}: ${more.figure}. ${less.name}: ${less.figure}.`,
	notCorrect: (more, less) =>
		`Incorreto. ${more.name}: ${more.figure}. ${less.name}: ${less.figure}.`,
	summaryAll: (places, count, level) =>
		`${places} · todos os ${num(count)} indicadores · ${levelInLine[level]}`,
	summaryGroup: (places, group, level) =>
		`${places} · indicadores: ${group} · ${levelInLine[level]}`
};

const whichFigure: Messages['games']['whichFigure'] = {
	about:
		'As cores do mapa mostram 1 indicador, por exemplo chuva ou idade mediana. O mapa não dá o nome do indicador. Escolha o indicador entre 4 nomes. Cada mapa mostra o mundo ou 1 continente.',
	ask: 'O que este mapa mostra?',
	darker: 'Uma cor mais escura mostra um indicador mais alto.',
	correct: (name, about) => `Correto. O mapa mostra este indicador: ${name}. ${about}`,
	notCorrect: (name) => `Incorreto. O mapa não mostra este indicador: ${name}.`,
	summaryAll: (count) => `Todos os ${num(count)} indicadores · o mundo e cada continente`,
	summaryGroup: (group) => `Indicadores: ${group} · o mundo e cada continente`
};

const answerIsTo: Messages['games']['hot']['answerIsTo'] = {
	north: 'A resposta fica ao norte.',
	'north-east': 'A resposta fica a nordeste.',
	east: 'A resposta fica a leste.',
	'south-east': 'A resposta fica a sudeste.',
	south: 'A resposta fica ao sul.',
	'south-west': 'A resposta fica a sudoeste.',
	west: 'A resposta fica a oeste.',
	'north-west': 'A resposta fica a noroeste.'
};

const hot: Messages['games']['hot'] = {
	about: (guesses) =>
		`O jogo esconde 1 lugar. Dê um palpite sobre o lugar. Se o palpite estiver incorreto, o jogo diz a distância e a direção até a resposta. A cor do palpite no mapa mostra a distância. Você tem ${num(guesses)} palpites.`,
	ask: 'Encontre o lugar escondido.',
	foundFirst: (name) =>
		`Correto. A resposta é ${name}. Você encontrou o lugar na primeira tentativa.`,
	found: (name, guesses) =>
		plural(guesses, {
			one: `Correto. A resposta é ${name}. Você encontrou o lugar com ${num(guesses)} palpite.`,
			other: `Correto. A resposta é ${name}. Você encontrou o lugar com ${num(guesses)} palpites.`
		}),
	answerIsTo,
	clueAway: (name, km, direction) =>
		`${name}: a ${num(km)} km da resposta. ${answerIsTo[direction]}`,
	// "Este lugar" is the subject, so that the verb is right for "Estados Unidos" too.
	clueNeighbour: (name, direction) =>
		`${name}: este lugar faz fronteira com a resposta. ${answerIsTo[direction]}`,
	guesses: 'Seus palpites',
	tileAway: (km, direction) => `Fica a ${num(km)} km da resposta. ${answerIsTo[direction]}`,
	tileNeighbour: (direction) => `Faz fronteira com a resposta. ${answerIsTo[direction]}`,
	keyTitle: 'Distância até a resposta',
	over: (km) => `Mais de ${num(km)} km`,
	between: (from, to) => `De ${num(from)} km a ${num(to)} km`,
	under: (km) => `Menos de ${num(km)} km`,
	mapAway: (km) => `${num(km)} km`,
	mapNeighbour: 'Vizinho da resposta'
};

const routesInLine = {
	short: 'rotas curtas',
	medium: 'rotas médias',
	long: 'rotas longas'
};

const route: Messages['games']['route'] = {
	about:
		'O jogo dá 2 países que não têm fronteira em comum. Diga os nomes dos países entre eles. Cada país deve fazer fronteira com o próximo país. Use o menor número possível de países. Você pode dizer os países em qualquer ordem.',
	howFar: 'Distância',
	lengths: { short: 'Curta', medium: 'Média', long: 'Longa' },
	between: (fewest, most) => `De ${num(fewest)} a ${num(most)} países entre as 2 pontas`,
	title: (where, length) => `${where}, ${routesInLine[length]}`,
	summary: (places, length) => `${places} · ${routesInLine[length]}`,
	// The names come without an article, so no preposition can stand before them.
	ends: (from, to) => `${from} → ${to}`,
	instruction: (least) =>
		plural(least, {
			one: `Diga os nomes dos países entre eles. Cada país deve fazer fronteira com o próximo país. A rota mais curta passa por ${num(least)} país.`,
			other: `Diga os nomes dos países entre eles. Cada país deve fazer fronteira com o próximo país. A rota mais curta passa por ${num(least)} países.`
		}),
	given: 'Os países da sua resposta',
	showRoute: 'Mostrar uma rota',
	joinedShortest: (names) => `Correto. A rota é: ${list(names)}. Nenhuma rota é mais curta.`,
	joinedLonger: (names, least) =>
		plural(least, {
			one: `A rota está completa: ${list(names)}. Só ${num(least)} país é necessário.`,
			other: `A rota está completa: ${list(names)}. Só ${num(least)} países são necessários.`
		}),
	connected: (name) => `Este país está ligado à rota: ${name}.`,
	notConnected: (name) => `Por enquanto, este país não está ligado à rota: ${name}.`,
	oneRoute: (names) => `Uma rota possível: ${list(names)}.`,
	askedForRoute: 'Você pediu uma rota.',
	notNecessary: (names) => `Países a mais: ${list(names)}.`,
	longer: 'Sua rota foi mais longa do que a rota mais curta.',
	keyTitle: 'Rota',
	keyNotConnected: 'Sem ligação',
	keyConnected: 'Com ligação',
	keyEnds: 'Início e fim'
};

const sortByInLine = { area: 'por área', population: 'por população' };

const sort: Messages['games']['sort'] = {
	about: (count) =>
		`O jogo mostra ${num(count)} contornos. Cada contorno preenche seu quadro. Escolha os contornos em ordem, do menor lugar ao maior lugar. Depois, confira a ordem.`,
	sortBy: 'Ordenar por',
	by: {
		area: {
			name: 'Área',
			detail: 'A área de cada lugar',
			ask: 'Da menor área à maior área'
		},
		population: {
			name: 'População',
			detail: 'O número de habitantes de cada lugar',
			ask: 'Do menor ao maior número de habitantes'
		}
	},
	howManySets: (count) => `Quantos grupos de ${num(count)}`,
	title: (where, by) => `${where}, ${sortByInLine[by]}`,
	summary: (places, by) => `${places} · ${sortByInLine[by]}`,
	instruction: (count) =>
		`Escolha os ${num(count)} lugares em ordem. Cada contorno preenche seu quadro. O tamanho de um contorno não mostra o tamanho do lugar.`,
	outlineOf: (name) => `Contorno ${de(name)}`,
	position,
	choose: 'Escolher este lugar',
	toChoose: (n) =>
		plural(n, { one: `Escolha mais ${num(n)} lugar`, other: `Escolha mais ${num(n)} lugares` }),
	check: 'Conferir a ordem',
	allCorrect: (count) => `Correto. Todos os ${num(count)} estão na ordem correta.`,
	wrongPositions: (n) =>
		plural(n, {
			one: `Incorreto. ${num(n)} lugar está na posição incorreta.`,
			other: `Incorreto. ${num(n)} lugares estão na posição incorreta.`
		}),
	correctOrder: 'A ordem correta',
	rank: (n, name) => `${num(n)}. ${name}`,
	figurePutAt: (figure, n) => `${figure}. Você colocou este lugar na posição ${num(n)}.`,
	places: (names) => list(names),
	missed: (names) => `Na posição incorreta: ${list(names)}.`
};

/** The same sentences as `atlas.totals`. */
const drawn: Messages['games']['resized']['drawn'] = {
	people: 'O mapa desenha cada lugar com o tamanho da sua parcela dos habitantes.',
	'city-people':
		'O mapa desenha cada lugar com o tamanho da sua parcela das pessoas que vivem em cidades.',
	'forest-area': 'O mapa desenha cada lugar com o tamanho da sua parcela das florestas.',
	'farmland-area': 'O mapa desenha cada lugar com o tamanho da sua parcela das terras agrícolas.',
	'protected-area': 'O mapa desenha cada lugar com o tamanho da sua parcela das terras protegidas.',
	earnings:
		'O mapa desenha cada lugar com o tamanho da sua parcela do valor de tudo o que o mundo produz em um ano.',
	'co2-total': 'O mapa desenha cada lugar com o tamanho da sua parcela do CO₂ emitido.',
	'fish-catch':
		'O mapa desenha cada lugar com o tamanho da sua parcela dos peixes pescados e criados.',
	'coffee-crop': 'O mapa desenha cada lugar com o tamanho da sua parcela do café cultivado.',
	'cocoa-crop': 'O mapa desenha cada lugar com o tamanho da sua parcela do cacau cultivado.',
	'rice-crop': 'O mapa desenha cada lugar com o tamanho da sua parcela do arroz cultivado.',
	'wheat-crop': 'O mapa desenha cada lugar com o tamanho da sua parcela do trigo cultivado.',
	'banana-crop': 'O mapa desenha cada lugar com o tamanho da sua parcela da banana cultivada.',
	'sugar-cane-crop':
		'O mapa desenha cada lugar com o tamanho da sua parcela da cana-de-açúcar cultivada.',
	'palm-oil-crop':
		'O mapa desenha cada lugar com o tamanho da sua parcela do óleo de palma produzido.'
};

const resized: Messages['games']['resized'] = {
	about:
		'O mapa desenha cada país com o tamanho da sua parcela de um total, por exemplo habitantes, florestas ou terras agrícolas. Um país com uma parcela grande para sua área continua grande. Um país com uma parcela pequena fica pequeno. Escolha o total entre 4 nomes.',
	ask: 'O que os tamanhos neste mapa mostram?',
	note: 'O mapa diminui cada país até a área ficar igual à sua parcela de um total.',
	drawn,
	correct: (total) => `Correto. ${drawn[total]}`,
	correctKept: (total, kept) => `Correto. ${drawn[total]} O tamanho deste lugar não muda: ${kept}.`,
	notCorrect: (name) => `Incorreto. Os tamanhos não mostram este total: ${name}.`,
	summary: (maps) =>
		plural(maps, {
			one: `${num(maps)} mapa · o mundo e cada continente`,
			other: `${num(maps)} mapas · o mundo e cada continente`
		})
};

/** The letters of the compass: L is leste, O is oeste. */
const side = { N: 'N', S: 'S', E: 'L', W: 'O' };

const north: Messages['games']['north'] = {
	about:
		'O jogo mostra 2 capitais e 1 direção. Escolha a capital que fica mais longe nessa direção. Depois da sua resposta, o mapa mostra as 2 capitais. Para leste e oeste, as 2 capitais ficam sempre no mesmo continente.',
	gaps: { easy: 'Bem distantes', medium: 'Mais próximas', hard: 'A poucos graus' },
	ask: {
		north: 'Que capital fica mais ao norte?',
		south: 'Que capital fica mais ao sul?',
		east: 'Que capital fica mais a leste?',
		west: 'Que capital fica mais a oeste?'
	},
	capitalOf: (capital, country) => `${capital}, ${country}`,
	degrees: (value, letter) =>
		`${num(value, { minimumFractionDigits: 1, maximumFractionDigits: 1 })}° ${side[letter]}`,
	correct: (answer, other) =>
		`Correto. ${answer.capital} fica a ${answer.degrees}. ${other.capital} fica a ${other.degrees}.`,
	notCorrect: (answer, other) =>
		`Incorreto. ${answer.capital} fica a ${answer.degrees}. ${other.capital} fica a ${other.degrees}.`,
	pointLabel: (capital, degrees) => `${capital} ${degrees}`
};

const mystery: Messages['games']['mystery'] = {
	about:
		'O jogo descreve um lugar com 1 pista de cada vez. As pistas dão o tamanho, os indicadores mais incomuns, o continente, os vizinhos e depois a capital. Encontre o lugar com o menor número possível de pistas. Um palpite incorreto mostra a próxima pista.',
	ask: 'Que lugar é este?',
	clues: 'Pistas',
	clue: (n) => `Pista ${num(n)}`,
	hint: (more) =>
		plural(more, {
			one: `Digite um palpite ou escolha um lugar no mapa. Há mais ${num(more)} pista.`,
			other: `Digite um palpite ou escolha um lugar no mapa. Há mais ${num(more)} pistas.`
		}),
	lastClue: 'Essa foi a última pista.',
	allFigures: 'Todos os indicadores deste lugar',
	nextClue: 'Mostrar a próxima pista',
	found: (name, clues) =>
		plural(clues, {
			one: `Correto. A resposta é ${name}. Você usou ${num(clues)} pista.`,
			other: `Correto. A resposta é ${name}. Você usou ${num(clues)} pistas.`
		}),
	notCorrect: (name) => `Incorreto. A resposta não é ${name}. Esta é a próxima pista.`,
	youGuessed: (names) => `Seus palpites: ${list(names)}.`,
	askedForAnswer: 'Você pediu a resposta.',

	sizeBoth: (people, area) => `Tem ${counted(people, 'habitantes')}. Tem ${area} de terra e lagos.`,
	sizePeople: (people) => `Tem ${counted(people, 'habitantes')}.`,
	sizeArea: (area) => `Tem ${area} de terra e lagos.`,
	northHalf: 'Fica na metade norte do mundo.',
	southHalf: 'Fica na metade sul do mundo.',
	figure: (clue) => {
		const first =
			clue.share === null
				? `${clue.name}: ${clue.figure}.`
				: `${clue.name}: ${clue.figure}, ${clue.share} do total.`;
		const nth = clue.place === 1 ? '' : `${position(clue.place)} `;
		const end = clue.end === 'top' ? 'mais alto' : 'mais baixo';
		const among = clue.countries
			? plural(clue.of, { one: `${num(clue.of)} país`, other: `${num(clue.of)} países` })
			: plural(clue.of, { one: `${num(clue.of)} lugar`, other: `${num(clue.of)} lugares` });
		return `${first} É o ${nth}indicador ${end} de ${among}${clue.joint ? ' (empate)' : ''}.`;
	},
	inContinent: (continent) => `Fica na ${continent}.`,
	inContinentNoCoast: (continent) => `Fica na ${continent}. Não tem litoral.`,
	inContinentIsland: (continent) => `Fica na ${continent}. Tem mar por todos os lados.`,
	oneNeighbour: (named) => `Tem só 1 vizinho: ${named}.`,
	oneNeighbourUnnamed: 'Tem só 1 vizinho.',
	neighbours: (count, named) =>
		plural(count, {
			one: `Tem ${num(count)} vizinho. Um deles: ${named}.`,
			other: `Tem ${num(count)} vizinhos. Um deles: ${named}.`
		}),
	neighboursUnnamed: (count) =>
		plural(count, { one: `Tem ${num(count)} vizinho.`, other: `Tem ${num(count)} vizinhos.` }),
	noNeighboursNorth: (degrees) =>
		`Não tem fronteiras terrestres. Seu centro fica a ${num(degrees, { maximumFractionDigits: 0 })}° ao norte da linha do equador.`,
	noNeighboursSouth: (degrees) =>
		`Não tem fronteiras terrestres. Seu centro fica a ${num(degrees, { maximumFractionDigits: 0 })}° ao sul da linha do equador.`,
	capital: (capital) => `Capital: ${capital}.`,
	firstLetter: (letter, letters) =>
		plural(letters, {
			one: `O nome começa com ${letter}. O nome tem ${num(letters)} letra.`,
			other: `O nome começa com ${letter}. O nome tem ${num(letters)} letras.`
		})
};

export const games: Messages['games'] = {
	common,
	higher,
	whichFigure,
	hot,
	route,
	sort,
	resized,
	north,
	mystery
};
