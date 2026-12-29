import { list, num, plural } from '../format.ts';
import type { Messages } from '../index.ts';

/** Feminine nouns: the first word decides the article ("la provincia o territorio"). */
const fem = (noun: string) =>
	/^(entidad|provincia|unidad|regi[oó]n|comunidad|prefectura|cordillera)/i.test(noun);
const el = (one: string) => `${fem(one) ? 'la' : 'el'} ${one}`;
const un = (one: string) => `${fem(one) ? 'una' : 'un'} ${one}`;
const los = (many: string) => `${fem(many) ? 'las' : 'los'} ${many}`;
/** The adjective is masculine if one of the two nouns is ("la provincia o territorio resaltado"). */
const resaltado = (one: string) =>
	fem(one) && !/territorio/.test(one) ? 'resaltada' : 'resaltado';
const upper = (text: string) => text.charAt(0).toUpperCase() + text.slice(1);
const lower = (text: string) => text.toLowerCase();
/** A full stop, but not a second one: "Washington D. C." */
const stop = (text: string) => (text.endsWith('.') ? text : `${text}.`);

const neighbours = (n: number) =>
	n === 0
		? 'No tiene vecinos.'
		: plural(n, { one: `Tiene ${num(n)} vecino.`, other: `Tiene ${num(n)} vecinos.` });

const firstTry = (correct: number, total: number) =>
	plural(total, {
		one: `${num(correct)} de ${num(total)} correcta al primer intento`,
		other: `${num(correct)} de ${num(total)} correctas al primer intento`
	});

const days = (n: number) => plural(n, { one: `${num(n)} día`, other: `${num(n)} días` });

const players = (n: number) =>
	plural(n, { one: `${num(n)} jugador`, other: `${num(n)} jugadores` });

const seconds = (s: number) => plural(s, { one: `${num(s)} segundo`, other: `${num(s)} segundos` });
const minutes = (min: number) =>
	plural(min, { one: `${num(min)} minuto`, other: `${num(min)} minutos` });

const guessesLeft = (n: number) =>
	plural(n, { one: `Queda ${num(n)} intento`, other: `Quedan ${num(n)} intentos` });

export const quiz: Messages['quiz'] = {
	noun: {
		country: 'país',
		territory: 'territorio',
		place: 'lugar'
	},

	setup: {
		where: 'Dónde',
		questionType: 'Tipo de pregunta',
		howToAnswer: 'Cómo responder',
		level: 'Nivel',
		questionCount: 'Número de preguntas',
		shapeCount: 'Número de siluetas',
		pieceCount: 'Número de piezas',
		startQuestions: (count) =>
			plural(count, {
				one: `Empezar: ${num(count)} pregunta`,
				other: `Empezar: ${num(count)} preguntas`
			}),
		startShapes: (count) =>
			plural(count, {
				one: `Empezar: ${num(count)} silueta`,
				other: `Empezar: ${num(count)} siluetas`
			}),
		noShapes: 'Esta opción no tiene siluetas',
		startPieces: (count) =>
			plural(count, {
				one: `Empezar: ${num(count)} pieza`,
				other: `Empezar: ${num(count)} piezas`
			}),
		summary: (where, choice) => `${where} · ${lower(choice)}`,
		summaryWithLevel: (where, level, mode) => `${where} · ${lower(level)} · ${lower(mode)}`
	},

	play: {
		question: (n, total, where) => `Pregunta ${num(n)} de ${num(total)} · ${where}`,
		whereAndChoice: (where, choice) => `${where}, ${choice}`,
		complete: (game, where) => `${game} · ${where} · completa`,
		quit: 'Salir',
		changeGame: 'Cambiar el juego',
		showAnswer: 'Mostrar la respuesta',
		preparingToday: 'El sitio está preparando el juego de hoy.',
		learnUnits: (many) => `Aprender ${los(many)}`
	},

	find: {
		title: (game, where) => `${game}: ${where}`,
		about:
			'Buscas cada país en el mapa, o nombras el país resaltado. Si tu respuesta no es correcta, el país se pregunta de nuevo en Repaso.',
		aboutLand: (one, land) =>
			`Buscas cada ${one} en el mapa de ${land}, o nombras ${el(one)} ${resaltado(one)}. Si tu respuesta no es correcta, ${el(one)} se pregunta de nuevo en Repaso.`,
		types: {
			find: 'Buscar en el mapa',
			name: 'Nombrar el país',
			mix: 'Mezcla'
		},
		nameUnit: (one) => `Nombrar ${el(one)}`,
		findDetail: (example) => `Un ejemplo es “Busca ${example}”. Elige el país en el mapa.`,
		findDetailLand: (example, one) =>
			`Un ejemplo es “Busca ${example}”. Elige ${el(one)} en el mapa.`,
		nameDetail: 'Un país está resaltado. Elige su nombre.',
		nameDetailLand: (one) => `${upper(un(one))} está ${resaltado(one)}. Elige su nombre.`,
		mixDetail: 'El juego alterna los dos tipos de pregunta.',
		findPlace: (name) => `Busca ${name}`,
		chooseOnMap:
			'Elige el país en el mapa. Con un teclado, pulsa Tab para moverte y Entrar para elegir.',
		chooseOnMapLand: (one) =>
			`Elige ${el(one)} en el mapa. Con un teclado, pulsa Tab para moverte y Entrar para elegir.`,
		whichHighlighted: '¿Qué país está resaltado?',
		whichHighlightedLand: (one) => `¿Qué ${one} está ${resaltado(one)}?`,
		correct: (name, capital) => `Correcto. Es ${name}. Capital: ${stop(capital)}`,
		correctNoCapital: (name) => `Correcto. Es ${name}.`,
		notCorrectName: (name) => `${name} no es la respuesta correcta. Inténtalo de nuevo.`,
		notCorrect: (chosen) => `No es correcto. Elegiste ${chosen}.`,
		notCorrectShown: (chosen) =>
			`No es correcto. Elegiste ${chosen}. Busca el contorno que parpadea.`,
		close: (chosen, target) => `Casi. Elegiste ${chosen}. Limita con ${target}.`,
		closeShown: (chosen, target) =>
			`Casi. Elegiste ${chosen}. Limita con ${target}. Busca el contorno que parpadea.`,
		learnContinent: (continent) => `Lección: ${continent}`,
		changeQuiz: 'Cambiar el cuestionario',
		preparing: 'El sitio está preparando tu cuestionario.'
	},

	shapes: {
		about:
			'El juego muestra un contorno sin ningún mapa alrededor. Nada muestra su tamaño. Nombra el lugar. Después, el mapa muestra dónde está.',
		aboutLand: (one) =>
			`El juego muestra el contorno de ${un(one)} sin ningún mapa alrededor. Nada muestra su tamaño. Nombra ${el(one)}. Después, el mapa muestra dónde está.`,
		modes: {
			type: 'Escribir el nombre',
			pick: 'Elegir entre 4'
		},
		modeDetails: {
			type: 'Recibes una pista después de cada intento que no es correcto.',
			pick: 'Es más fácil. Uno de los 4 nombres es correcto.'
		},
		levels: {
			easy: 'Fácil',
			medium: 'Medio',
			hard: 'Difícil',
			all: 'Todos'
		},
		levelDetails: {
			easy: 'Los países más grandes y las siluetas que la mayoría de las personas conoce.',
			medium: 'Países de tamaño medio y siluetas fáciles de reconocer.',
			hard: 'Países pequeños y siluetas que no son fáciles de reconocer.',
			all: 'Todas las siluetas.'
		},
		allLevels: 'todos los niveles',
		shape: (n, total, where) => `Silueta ${num(n)} de ${num(total)} · ${where}`,
		whichCountry: '¿Qué país es?',
		whichPlace: '¿Qué lugar es?',
		whichUnit: (one) => `¿Qué ${one} es?`,
		lastGuess: 'Último intento',
		guessesLeft,
		wrongGuesses: 'Intentos que no son correctos',
		hints: 'Pistas',
		correct: (name, capital) => `Correcto. Es ${name}. Capital: ${stop(capital)}`,
		correctNoCapital: (name) => `Correcto. Es ${name}.`,
		answer: (name, capital) => `La respuesta es ${name}. Capital: ${stop(capital)}`,
		answerNoCapital: (name) => `La respuesta es ${name}.`,
		notCorrect: (name) => `${name} no es la respuesta correcta.`,
		close: (name) => `Casi. ${name} no es la respuesta correcta, pero limita con ella.`,
		hintContinent: 'Continente',
		hintStatus: 'Estatus',
		hintRegion: 'Región',
		hintNeighbours: 'Vecinos',
		hintCapital: 'Capital',
		noNeighbours: 'Sin vecinos',
		noOtherUnit: (one) => `${fem(one) ? 'Ninguna otra' : 'Ningún otro'} ${one}`,
		neighbours: (names) => list(names),
		neighboursAndMore: (names, more) => `${names.join(', ')} y ${num(more)} más`
	},

	capitals: {
		about:
			'Este juego tiene 3 modos. Nombras la capital de un país, nombras el país de una capital o pones un marcador en una capital en el mapa. Si tu respuesta no es correcta, la capital se pregunta de nuevo en Repaso.',
		aboutLand: (one) =>
			`Este juego tiene 3 modos. Nombras la capital de ${un(one)}, nombras ${el(one)} de una capital o pones un marcador en una capital en el mapa. Si tu respuesta no es correcta, la capital se pregunta de nuevo en Repaso.`,
		modes: {
			capital: 'Nombrar la capital',
			country: 'Nombrar el país',
			pin: 'Poner un marcador en la capital'
		},
		modesLand: () => ({ capital: 'Nombrar la capital', pin: 'Poner un marcador en la capital' }),
		nameUnit: (one) => `Nombrar ${el(one)}`,
		capitalDetail: 'Un país está resaltado. Elige su capital.',
		capitalDetailLand: (one) => `${upper(un(one))} está ${resaltado(one)}. Elige su capital.`,
		countryDetail: 'La pregunta da una capital. Elige su país.',
		countryDetailLand: (one) => `La pregunta da una capital. Elige su ${one}.`,
		pinDetail: (km) => `Pon un marcador en el mapa a un máximo de ${num(km)} km de la capital.`,
		pinDetailLand: (km) => `Pon un marcador en el mapa a un máximo de ${num(km)} km de la capital.`,
		whatCapital: (place) => `¿Cuál es la capital de ${place}?`,
		whichCountry: (city) => `¿De qué país es capital ${city}?`,
		whichUnit: (city, one) => `¿De qué ${one} es capital ${city}?`,
		whereIs: (city) => `¿Dónde está ${city}?`,
		pinHelp: (place, km) =>
			`Es la capital de ${place}. El mapa muestra el contorno de ${place}. Elige la posición de la capital en el mapa. Un marcador a un máximo de ${num(km)} km es correcto. Este modo necesita un ratón o una pantalla táctil.`,
		correct: (city, place) => `Correcto. ${city} es la capital de ${place}.`,
		notCorrect: (choice) => `${choice} no es la respuesta correcta. Inténtalo de nuevo.`,
		pinCorrect: (distance, city) => `Correcto. Tu marcador está a ${distance} de ${stop(city)}`,
		pinNotCorrect: (distance, city) =>
			`No es correcto. Tu marcador está a ${distance} de ${stop(city)}`,
		km: (km) => `${num(km)} km`,
		shown: (city) => `El mapa muestra la posición de ${stop(city)}`,
		cityAndPlace: (city, place) => `${city}, ${place}`,
		youChose: (names) => `Elegiste ${stop(list(names))}`,
		askedForAnswer: 'Pediste la respuesta.',
		pinTooFar: 'Tu marcador estaba demasiado lejos.'
	},

	flags: {
		about:
			'Este juego tiene 2 modos. Nombras el país de una bandera, o eliges la bandera de un país entre 4 banderas. Las otras opciones son de los vecinos del país, así que algunas se parecen. Si tu respuesta no es correcta, la bandera se pregunta de nuevo en Repaso.',
		modes: {
			flag: 'Nombrar el país',
			country: 'Elegir la bandera'
		},
		modeDetails: {
			flag: 'El juego muestra una bandera. Elige su país.',
			country: 'Un país está resaltado. Elige su bandera.'
		},
		whoseFlag: '¿De qué lugar es esta bandera?',
		whichFlag: (place) => `¿Cuál es la bandera de ${place}?`,
		flagToName: 'La bandera que hay que nombrar',
		flagNumber: (n) => `Bandera ${num(n)}`,
		flagOf: (place) => `Bandera de ${place}`,
		correct: (place) => `Correcto. Es la bandera de ${place}.`,
		notCorrectName: (name) => `${name} no es la respuesta correcta. Inténtalo de nuevo.`,
		notCorrectFlag: (place) => `No es correcto. Es la bandera de ${place}. Inténtalo de nuevo.`
	},

	jigsaw: {
		about:
			'El tablero muestra un continente sin ningún país en su posición. El juego te da los países de uno en uno, cada uno con su tamaño real. Arrastra cada país a su posición. El juego no usa los países que son demasiado pequeños para arrastrarlos.',
		// With the word "piezas", "una a una" does not have to agree with the noun of the land.
		aboutLand: (land, many) =>
			`El tablero muestra ${land} sin ${los(many)} en su posición. ${upper(los(many))} son las piezas. El juego te da las piezas una a una, cada una con su tamaño real en el mapa. Arrastra cada pieza a su posición.`,
		levels: {
			easy: 'Fácil',
			hard: 'Difícil'
		},
		levelDetails: {
			easy: 'El tablero muestra las fronteras.',
			hard: 'El tablero es una sola silueta sin fronteras.'
		},
		piece: (n, total, where) => `Pieza ${num(n)} de ${num(total)} · ${where}`,
		whereGoes: (name) => `¿Cuál es la posición de ${name}?`,
		whereGo: (name) => `¿Cuál es la posición de ${name}?`,
		how: 'Arrastra la pieza a su posición en el tablero. Con un teclado, pulsa las teclas de flecha para mover la pieza y Entrar para soltarla.',
		putForMe: 'Poner la pieza en su posición',
		board: 'Tablero del rompecabezas',
		loosePiece: (name) =>
			`${name}, una pieza que no está en su posición. Arrástrala a su posición. Con un teclado, pulsa las teclas de flecha para moverla y Entrar para soltarla.`,
		loading: 'El sitio está preparando el tablero.',
		failed: 'El tablero no se cargó. Vuelve a cargar la página.',
		correct: (name) => `Correcto. ${name} está en su posición.`,
		notCorrect: 'No es correcto. Inténtalo de nuevo.',
		notCorrectOutlined: 'No es correcto. El contorno muestra la posición correcta.',
		positionOf: (name) => `Esta es la posición de ${name}.`,
		putForYou: 'El juego puso la pieza en su posición.',
		notFirstTry: 'No fue correcto al primer intento.',
		towards: {
			north: 'La posición correcta está al norte de la pieza.',
			'north-east': 'La posición correcta está al noreste de la pieza.',
			east: 'La posición correcta está al este de la pieza.',
			'south-east': 'La posición correcta está al sureste de la pieza.',
			south: 'La posición correcta está al sur de la pieza.',
			'south-west': 'La posición correcta está al suroeste de la pieza.',
			west: 'La posición correcta está al oeste de la pieza.',
			'north-west': 'La posición correcta está al noroeste de la pieza.'
		}
	},

	map: {
		zoomIn: 'Acercar',
		zoomOut: 'Alejar',
		reset: 'Restablecer',
		loading: 'El sitio está dibujando el mapa.',
		failed: 'El mapa no se cargó. Vuelve a cargar la página.',
		noData: 'Sin datos',
		nameAndFigure: (name, figure) => `${name} · ${figure}`,
		nameAndFigureHeard: (name, figure) => `${name}, ${figure}`,
		aUnit: (one) => upper(un(one)),
		aFeature: 'Un elemento geográfico',
		outlineToName: (one) => `Contorno ${fem(one) ? 'de la' : 'del'} ${one} que hay que nombrar`,
		outlineLoading: 'El sitio está dibujando el contorno.',
		outlineFailed: 'El contorno no se cargó. Vuelve a cargar la página.'
	},

	guessBox: {
		typeCountry: 'Escribe el nombre de un país',
		typeUnit: (one) => `Escribe el nombre de ${un(one)}`,
		yourGuess: 'Tu intento',
		yourAnswer: 'Tu respuesta',
		guessLabel: (one) => `Tu intento: el nombre de ${un(one)}`,
		matches: 'Nombres que coinciden',
		noMatch: 'Ningún nombre coincide.',
		matchCount: (count) =>
			count === 0
				? 'Ningún nombre coincide.'
				: plural(count, {
						one: `${num(count)} nombre coincide.`,
						other: `${num(count)} nombres coinciden.`
					})
	},

	spoken: {
		seconds,
		minutes,
		minutesSeconds: (min, s) => `${minutes(min)} y ${seconds(s)}`,
		// The verb would have to agree with the time ("queda 1 minuto", "quedan 45 segundos").
		timeLeft: (time) => `Tiempo restante: ${time}`,
		secondsLeft: (s) =>
			plural(s, { one: `Queda ${num(s)} segundo.`, other: `Quedan ${num(s)} segundos.` }),
		outOf: (correct, total) => `${num(correct)} de ${num(total)}`,
		firstTry,
		roundOver: (heading, correct, total) => `${heading}. ${firstTry(correct, total)}.`,
		namingOver: (heading, named, total) => `${heading}. Nombraste ${num(named)} de ${num(total)}.`,
		unnamedInRegion: (region, one, n, total) =>
			`${region}: ${one} ${num(n)} de ${num(total)}, de oeste a este`,
		unnamed: (one, n, total) => `${upper(one)} ${num(n)} de ${num(total)}, de oeste a este`,
		unnamedInRegionPulses: (region, one, n, total) =>
			`${region}: ${one} ${num(n)} de ${num(total)}, de oeste a este. Su contorno parpadea.`,
		unnamedPulses: (one, n, total) =>
			`${upper(one)} ${num(n)} de ${num(total)}, de oeste a este. Su contorno parpadea.`,
		highlightedInRegion: (one, region, count) =>
			`${upper(el(one))} ${resaltado(one)} está en esta región: ${region}. ${neighbours(count)}`,
		highlighted: (one, count) => `Es ${el(one)} ${resaltado(one)}. ${neighbours(count)}`,
		namedFeature: (name, kind) => `${name}, ${kind}`,
		highlightedFeatureInRegion: (kind, region) =>
			`${upper(el(kind))} ${resaltado(kind)} está en esta región: ${region}.`,
		highlightedFeature: (kind, n, total) =>
			`${upper(el(kind))} ${resaltado(kind)} es el número ${num(n)} de ${num(total)}, de oeste a este.`,
		mapChoosePlace: (title, one) => `${title}. Elige ${un(one)}.`,
		mapChooseFeature: (title) => `${title}. Elige un elemento geográfico.`,
		mapChoosePosition: (title) =>
			`${title}. Elige una posición con un ratón o una pantalla táctil.`,
		hint: (label, value) => `Pista. ${label}: ${stop(value)}`,
		hintAndGuesses: (label, value, left) => `Pista. ${label}: ${stop(value)} ${guessesLeft(left)}.`,
		letterHint: (hint) => `Pista. ${hint}.`,
		guessesLeft: (left) => `${guessesLeft(left)}.`,
		livesLeft: (left) =>
			plural(left, { one: `Queda ${num(left)} vida.`, other: `Quedan ${num(left)} vidas.` }),
		sortPieceOut: (name) => `${name}, todavía sin posición`,
		sortPieceAt: (name, position) => `${name}, posición ${num(position)}`,
		boardToday: (count) => `Clasificación de hoy: ${players(count)}.`,
		boardStreaks: (count) => `Clasificación de rachas: ${players(count)}.`,
		boardWeek: (game, count) => `${game}, esta semana: ${players(count)}.`,
		boardAllTime: (game, count) => `${game}, desde el principio: ${players(count)}.`,
		rowStreak: (rank, name, streak) => `Puesto ${num(rank)}: ${name}. Racha: ${days(streak)}.`,
		rowStreakMine: (rank, name, streak) =>
			`Puesto ${num(rank)}: ${name} (tú). Racha: ${days(streak)}.`,
		rowScore: (rank, name, correct, total) =>
			`Puesto ${num(rank)}: ${name}. Puntuación: ${num(correct)} de ${num(total)}.`,
		rowScoreMine: (rank, name, correct, total) =>
			`Puesto ${num(rank)}: ${name} (tú). Puntuación: ${num(correct)} de ${num(total)}.`,
		rowTimed: (rank, name, correct, total, time) =>
			`Puesto ${num(rank)}: ${name}. Puntuación: ${num(correct)} de ${num(total)}. Tiempo: ${time}.`,
		rowTimedMine: (rank, name, correct, total, time) =>
			`Puesto ${num(rank)}: ${name} (tú). Puntuación: ${num(correct)} de ${num(total)}. Tiempo: ${time}.`
	}
};
