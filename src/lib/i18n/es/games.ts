import { list, num, plural } from '../format.ts';
import type { Messages } from '../index.ts';

type Games = Messages['games'];
type Level = 'easy' | 'medium' | 'hard';
type LevelOrAll = Level | 'all';

const levelInLine: Record<LevelOrAll, string> = {
	easy: 'fácil',
	medium: 'medio',
	hard: 'difícil',
	all: 'todos los niveles'
};

/** A position in an order. It agrees with "lugar" and "dato": "3.º". */
const position = (n: number) => `${num(n)}.º`;
/** A full stop, but not a second one: "Washington D. C." */
const stop = (text: string) => (text.endsWith('.') ? text : `${text}.`);
/** "17,2 millones habitantes" → "17,2 millones de habitantes". */
const conDe = (text: string) =>
	text.replace(/(mill[oó]n(?:es)?|bill[oó]n(?:es)?) (?!de )(?=\p{L})/gu, '$1 de ');

const common: Games['common'] = {
	quit: 'Salir',
	changeGame: 'Cambiar el juego',
	preparing: 'Espera un momento. El sitio está preparando el juego de hoy.',
	showAnswer: 'Mostrar la respuesta',
	answerIs: (name) => `La respuesta es ${name}.`,

	howHard: 'Dificultad',
	levels: { easy: 'Fácil', medium: 'Medio', hard: 'Difícil', all: 'Todos' },
	placesOfLevel: {
		easy: 'Los países más grandes y conocidos',
		medium: 'Países de tamaño medio',
		hard: 'Países pequeños',
		all: 'Todos los lugares'
	},

	whichFigures: 'Qué datos',
	allFigures: (count) => `Todos (${num(count)})`,
	allFiguresDetail: 'Datos de todos los grupos',
	groupExamples: (names) => `Por ejemplo: ${list(names)}`,

	title: (where, level) => `${where}, ${levelInLine[level]}`,
	done: (game, title) => `${game} · ${title} · completa`,
	doneBare: (game) => `${game} · completa`,

	progress: {
		pair: (n, total, title) => `Pareja ${num(n)} de ${num(total)} · ${title}`,
		map: (n, total, where) => `Mapa ${num(n)} de ${num(total)} · ${where}`,
		place: (n, total, title) => `Lugar ${num(n)} de ${num(total)} · ${title}`,
		route: (n, total, title) => `Ruta ${num(n)} de ${num(total)} · ${title}`,
		set: (n, total, title) => `Grupo ${num(n)} de ${num(total)} · ${title}`
	},

	start: {
		pairs: (n) =>
			plural(n, { one: `Empezar: ${num(n)} pareja`, other: `Empezar: ${num(n)} parejas` }),
		maps: (n) => plural(n, { one: `Empezar: ${num(n)} mapa`, other: `Empezar: ${num(n)} mapas` }),
		places: (n) =>
			plural(n, { one: `Empezar: ${num(n)} lugar`, other: `Empezar: ${num(n)} lugares` }),
		routes: (n) => plural(n, { one: `Empezar: ${num(n)} ruta`, other: `Empezar: ${num(n)} rutas` }),
		sets: (n) => plural(n, { one: `Empezar: ${num(n)} grupo`, other: `Empezar: ${num(n)} grupos` })
	},
	noPlaces: 'No hay lugares con estos ajustes',

	howMany: {
		pairs: 'Cuántas parejas',
		maps: 'Cuántos mapas',
		places: 'Cuántos lugares',
		routes: 'Cuántas rutas'
	},

	summary: (places, level) => `${places} · ${levelInLine[level]}`,

	guessesLeft: (n) =>
		plural(n, { one: `Queda ${num(n)} intento.`, other: `Quedan ${num(n)} intentos.` }),
	lastGuess: 'Este es tu último intento.'
};

const higher: Games['higher'] = {
	about:
		'El juego muestra 2 lugares y 1 dato, por ejemplo la población o los bosques. Elige el lugar con el dato más alto.',
	gaps: { easy: 'Muy distintos', medium: 'Más parecidos', hard: 'Muy parecidos' },
	figureNote: (name, about) => `${name}. ${about}`,
	correct: (more, less) => `Correcto. ${more.name}: ${more.figure}. ${less.name}: ${less.figure}.`,
	notCorrect: (more, less) =>
		`No es correcto. ${more.name}: ${more.figure}. ${less.name}: ${less.figure}.`,
	summaryAll: (places, count, level) =>
		`${places} · los ${num(count)} datos · ${levelInLine[level]}`,
	summaryGroup: (places, group, level) => `${places} · datos: ${group} · ${levelInLine[level]}`
};

const whichFigure: Games['whichFigure'] = {
	about:
		'Los colores del mapa muestran 1 dato, por ejemplo la lluvia o la edad mediana. El mapa no da el nombre del dato. Elige el dato entre 4 nombres. Cada mapa muestra el mundo o 1 continente.',
	ask: '¿Qué muestra este mapa?',
	darker: 'Un color más oscuro muestra un dato más alto.',
	correct: (name, about) => `Correcto. El mapa muestra este dato: ${name}. ${about}`,
	notCorrect: (name) => `No es correcto. El mapa no muestra este dato: ${name}.`,
	summaryAll: (count) => `Los ${num(count)} datos · el mundo y cada continente`,
	summaryGroup: (group) => `Datos: ${group} · el mundo y cada continente`
};

const answerIsTo: Games['hot']['answerIsTo'] = {
	north: 'La respuesta está al norte.',
	'north-east': 'La respuesta está al noreste.',
	east: 'La respuesta está al este.',
	'south-east': 'La respuesta está al sureste.',
	south: 'La respuesta está al sur.',
	'south-west': 'La respuesta está al suroeste.',
	west: 'La respuesta está al oeste.',
	'north-west': 'La respuesta está al noroeste.'
};

const hot: Games['hot'] = {
	about: (guesses) =>
		`El juego esconde 1 lugar. Adivina un lugar. Si el intento no es correcto, el juego te dice a qué distancia está de la respuesta y en qué dirección está la respuesta. El color del intento en el mapa muestra la distancia. Tienes ${num(guesses)} intentos.`,
	ask: 'Busca el lugar escondido.',
	foundFirst: (name) => `Correcto. La respuesta es ${name}. Lo encontraste al primer intento.`,
	found: (name, guesses) =>
		plural(guesses, {
			one: `Correcto. La respuesta es ${name}. Lo encontraste en ${num(guesses)} intento.`,
			other: `Correcto. La respuesta es ${name}. Lo encontraste en ${num(guesses)} intentos.`
		}),
	answerIsTo,
	clueAway: (name, km, direction) =>
		`${name} está a ${num(km)} km de la respuesta. ${answerIsTo[direction]}`,
	clueNeighbour: (name, direction) => `${name} limita con la respuesta. ${answerIsTo[direction]}`,
	guesses: 'Tus intentos',
	tileAway: (km, direction) => `Está a ${num(km)} km de la respuesta. ${answerIsTo[direction]}`,
	tileNeighbour: (direction) => `Limita con la respuesta. ${answerIsTo[direction]}`,
	keyTitle: 'Distancia a la respuesta',
	over: (km) => `Más de ${num(km)} km`,
	between: (from, to) => `De ${num(from)} km a ${num(to)} km`,
	under: (km) => `Menos de ${num(km)} km`,
	mapAway: (km) => `${num(km)} km`,
	mapNeighbour: 'Limita con la respuesta'
};

const routesInLine: Record<'short' | 'medium' | 'long', string> = {
	short: 'rutas cortas',
	medium: 'rutas medias',
	long: 'rutas largas'
};

const route: Games['route'] = {
	about:
		'El juego da 2 países que no tienen una frontera común. Escribe los nombres de los países que hay entre ellos. Cada país debe ser vecino del país siguiente. Usa el menor número posible de países. Puedes dar los países en cualquier orden.',
	howFar: 'Distancia entre los países',
	lengths: { short: 'Corta', medium: 'Media', long: 'Larga' },
	between: (fewest, most) => `De ${num(fewest)} a ${num(most)} países entre los 2 extremos`,
	title: (where, length) => `${where}, ${routesInLine[length]}`,
	summary: (places, length) => `${places} · ${routesInLine[length]}`,
	ends: (from, to) => `De ${from} a ${to}`,
	instruction: (least) =>
		plural(least, {
			one: `Escribe los nombres de los países que hay entre ellos. Cada país debe ser vecino del país siguiente. La ruta más corta pasa por ${num(least)} país.`,
			other: `Escribe los nombres de los países que hay entre ellos. Cada país debe ser vecino del país siguiente. La ruta más corta pasa por ${num(least)} países.`
		}),
	given: 'Los países de tu respuesta',
	showRoute: 'Mostrar una ruta',
	joinedShortest: (names) => `Correcto. La ruta es ${list(names)}. Ninguna ruta es más corta.`,
	joinedLonger: (names, least) =>
		plural(least, {
			one: `La ruta está completa: ${list(names)}. Solo ${num(least)} país es necesario.`,
			other: `La ruta está completa: ${list(names)}. Solo ${num(least)} países son necesarios.`
		}),
	connected: (name) => `${name} conecta con la ruta.`,
	notConnected: (name) => `${name} no conecta con la ruta en este momento.`,
	oneRoute: (names) => `Una ruta posible: ${list(names)}.`,
	askedForRoute: 'Pediste una ruta.',
	notNecessary: (names) =>
		plural(names.length, {
			one: `No hacía falta: ${list(names)}.`,
			other: `No hacían falta: ${list(names)}.`
		}),
	longer: 'Tu ruta fue más larga que la ruta más corta.',
	keyTitle: 'Ruta',
	keyNotConnected: 'No conectado',
	keyConnected: 'Conectado',
	keyEnds: 'Inicio y final'
};

const sortByInLine: Record<'area' | 'population', string> = {
	area: 'por superficie',
	population: 'por población'
};

const sort: Games['sort'] = {
	about: (count) =>
		`El juego muestra ${num(count)} contornos. Cada contorno llena su marco. Elige los contornos en orden, del lugar más pequeño al lugar más grande. Después, comprueba el orden.`,
	sortBy: 'Ordenar por',
	by: {
		area: {
			name: 'Superficie',
			detail: 'La superficie de cada lugar',
			ask: 'De la superficie más pequeña a la más grande'
		},
		population: {
			name: 'Población',
			detail: 'El número de habitantes de cada lugar',
			ask: 'De menos habitantes a más habitantes'
		}
	},
	howManySets: (count) => `Cuántos grupos de ${num(count)}`,
	title: (where, by) => `${where}, ${sortByInLine[by]}`,
	summary: (places, by) => `${places} · ${sortByInLine[by]}`,
	instruction: (count) =>
		`Elige los ${num(count)} lugares en orden. Cada contorno llena su marco. El tamaño de un contorno no muestra el tamaño del lugar.`,
	outlineOf: (name) => `Contorno de ${name}`,
	position,
	choose: 'Elegir este lugar',
	toChoose: (n) =>
		plural(n, { one: `Elige ${num(n)} lugar más`, other: `Elige ${num(n)} lugares más` }),
	check: 'Comprobar el orden',
	allCorrect: (count) => `Correcto. Los ${num(count)} están en el orden correcto.`,
	wrongPositions: (n) =>
		plural(n, {
			one: `No es correcto. Hay ${num(n)} en una posición que no es correcta.`,
			other: `No es correcto. Hay ${num(n)} en una posición que no es correcta.`
		}),
	correctOrder: 'El orden correcto',
	rank: (n, name) => `${num(n)}. ${name}`,
	figurePutAt: (figure, n) => `${figure}. Lo pusiste en la posición ${num(n)}.`,
	places: (names) => list(names),
	missed: (names) => `En una posición que no es correcta: ${list(names)}.`
};

/** Keep these the same as `atlas.totals`. */
const drawn: Games['resized']['drawn'] = {
	people: 'El mapa dibuja cada lugar tan grande como su parte de la población.',
	'city-people':
		'El mapa dibuja cada lugar tan grande como su parte de las personas que viven en ciudades.',
	'forest-area': 'El mapa dibuja cada lugar tan grande como su parte de los bosques.',
	'farmland-area': 'El mapa dibuja cada lugar tan grande como su parte de las tierras agrícolas.',
	'protected-area': 'El mapa dibuja cada lugar tan grande como su parte de las tierras protegidas.',
	earnings:
		'El mapa dibuja cada lugar tan grande como su parte del valor de todo lo que se produce en el mundo en un año.',
	'co2-total': 'El mapa dibuja cada lugar tan grande como su parte del CO₂ emitido.',
	'fish-catch':
		'El mapa dibuja cada lugar tan grande como su parte del pescado que se captura y se cría.',
	'coffee-crop': 'El mapa dibuja cada lugar tan grande como su parte del café que se cosecha.',
	'cocoa-crop': 'El mapa dibuja cada lugar tan grande como su parte del cacao que se cosecha.',
	'rice-crop': 'El mapa dibuja cada lugar tan grande como su parte del arroz que se cosecha.',
	'wheat-crop': 'El mapa dibuja cada lugar tan grande como su parte del trigo que se cosecha.',
	'banana-crop':
		'El mapa dibuja cada lugar tan grande como su parte de las bananas que se cosechan.',
	'sugar-cane-crop':
		'El mapa dibuja cada lugar tan grande como su parte de la caña de azúcar que se cosecha.',
	'palm-oil-crop':
		'El mapa dibuja cada lugar tan grande como su parte del aceite de palma que se produce.'
};

const resized: Games['resized'] = {
	about:
		'El mapa dibuja cada país tan grande como su parte de un total, por ejemplo, la población, los bosques o las tierras agrícolas. Un país con una parte grande para su superficie sigue siendo grande. Un país con una parte pequeña se hace pequeño. Elige el total entre 4 nombres.',
	ask: '¿Qué muestran los tamaños de este mapa?',
	note: 'El mapa reduce cada país hasta que su superficie es igual a su parte de un total.',
	drawn,
	correct: (total) => `Correcto. ${drawn[total]}`,
	correctKept: (total, kept) => `Correcto. ${drawn[total]} ${kept} conserva su tamaño.`,
	notCorrect: (name) => `No es correcto. Los tamaños no muestran este total: ${name}.`,
	summary: (maps) =>
		plural(maps, {
			one: `${num(maps)} mapa · el mundo y cada continente`,
			other: `${num(maps)} mapas · el mundo y cada continente`
		})
};

const side = { N: 'N', S: 'S', E: 'E', W: 'O' };

const north: Games['north'] = {
	about:
		'El juego muestra 2 capitales y 1 dirección. Elige la capital que está más lejos en esa dirección. Después de tu respuesta, el mapa muestra las 2 capitales. Para el este y el oeste, las 2 capitales están siempre en el mismo continente.',
	gaps: { easy: 'Muy separadas', medium: 'Más cercanas', hard: 'A pocos grados' },
	ask: {
		north: '¿Qué capital está más al norte?',
		south: '¿Qué capital está más al sur?',
		east: '¿Qué capital está más al este?',
		west: '¿Qué capital está más al oeste?'
	},
	capitalOf: (capital, country) => `${capital}, ${country}`,
	degrees: (value, letter) =>
		`${num(value, { minimumFractionDigits: 1, maximumFractionDigits: 1 })}° ${side[letter]}`,
	correct: (answer, other) =>
		`Correcto. ${answer.capital} está a ${answer.degrees}. ${other.capital} está a ${other.degrees}.`,
	notCorrect: (answer, other) =>
		`No es correcto. ${answer.capital} está a ${answer.degrees}. ${other.capital} está a ${other.degrees}.`,
	pointLabel: (capital, degrees) => `${capital} ${degrees}`
};

const mystery: Games['mystery'] = {
	about:
		'El juego describe un lugar con 1 pista a la vez. Las pistas dan su tamaño, sus datos más inusuales, su continente, sus vecinos y después su capital. Encuentra el lugar con el menor número posible de pistas. Un intento que no es correcto muestra la pista siguiente.',
	ask: '¿Qué lugar es?',
	clues: 'Pistas',
	clue: (n) => `Pista ${num(n)}`,
	hint: (more) =>
		plural(more, {
			one: `Escribe un nombre o elige un lugar en el mapa. Queda ${num(more)} pista.`,
			other: `Escribe un nombre o elige un lugar en el mapa. Quedan ${num(more)} pistas.`
		}),
	lastClue: 'Esa fue la última pista.',
	allFigures: 'Todos los datos de este lugar',
	nextClue: 'Mostrar la pista siguiente',
	found: (name, clues) =>
		plural(clues, {
			one: `Correcto. La respuesta es ${name}. Usaste ${num(clues)} pista.`,
			other: `Correcto. La respuesta es ${name}. Usaste ${num(clues)} pistas.`
		}),
	notCorrect: (name) =>
		`No es correcto. La respuesta no es ${name}. Aquí tienes la pista siguiente.`,
	youGuessed: (names) => `Tus intentos: ${list(names)}.`,
	askedForAnswer: 'Pediste la respuesta.',

	sizeBoth: (people, area) =>
		`${conDe(`Tiene ${people} habitantes`)}. ${conDe(`Tiene ${area} de tierra y lagos`)}.`,
	sizePeople: (people) => `${conDe(`Tiene ${people} habitantes`)}.`,
	sizeArea: (area) => `${conDe(`Tiene ${area} de tierra y lagos`)}.`,
	northHalf: 'Está en la mitad norte del mundo.',
	southHalf: 'Está en la mitad sur del mundo.',
	figure: (clue) => {
		const first =
			clue.share === null
				? `${clue.name}: ${clue.figure}.`
				: `${clue.name}: ${clue.figure}, ${clue.share} del total.`;
		const nth = clue.place === 1 ? '' : `${position(clue.place)} `;
		const end = clue.end === 'top' ? 'más alto' : 'más bajo';
		const among = clue.countries
			? plural(clue.of, { one: `${num(clue.of)} país`, other: `${num(clue.of)} países` })
			: plural(clue.of, { one: `${num(clue.of)} lugar`, other: `${num(clue.of)} lugares` });
		return `${first} Es el ${nth}${end} de ${among}${clue.joint ? ', con empate' : ''}.`;
	},
	inContinent: (continent) => `Está en ${continent}.`,
	inContinentNoCoast: (continent) => `Está en ${continent}. No tiene costa.`,
	inContinentIsland: (continent) => `Está en ${continent}. El mar lo rodea por todos los lados.`,
	oneNeighbour: (named) => `Tiene solo 1 vecino: ${named}.`,
	oneNeighbourUnnamed: 'Tiene solo 1 vecino.',
	neighbours: (count, named) =>
		plural(count, {
			one: `Tiene ${num(count)} vecino. Uno de ellos es ${named}.`,
			other: `Tiene ${num(count)} vecinos. Uno de ellos es ${named}.`
		}),
	neighboursUnnamed: (count) =>
		plural(count, { one: `Tiene ${num(count)} vecino.`, other: `Tiene ${num(count)} vecinos.` }),
	noNeighboursNorth: (degrees) =>
		`No tiene fronteras terrestres. Su centro está a ${num(degrees, { maximumFractionDigits: 0 })}° al norte del ecuador.`,
	noNeighboursSouth: (degrees) =>
		`No tiene fronteras terrestres. Su centro está a ${num(degrees, { maximumFractionDigits: 0 })}° al sur del ecuador.`,
	capital: (capital) => `Su capital es ${stop(capital)}`,
	firstLetter: (letter, letters) =>
		plural(letters, {
			one: `Su nombre empieza con ${letter}. Su nombre tiene ${num(letters)} letra.`,
			other: `Su nombre empieza con ${letter}. Su nombre tiene ${num(letters)} letras.`
		})
};

export const games: Games = {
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
