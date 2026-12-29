import { num, plural } from '../format.ts';
import type { Messages } from '../index.ts';

/** The only kind of feature that is a feminine noun. */
const fem = (kind: string) => /^cordillera/i.test(kind);
const small = (text: string) => text.toLocaleLowerCase('es');
/** A full stop, but not a second one: "Washington D. C." */
const stop = (text: string) => (text.endsWith('.') ? text : `${text}.`);

const startsWith = (first: string, letters: number, words: number) => {
	const size = plural(letters, { one: `${num(letters)} letra`, other: `${num(letters)} letras` });
	return words > 1
		? `El nombre empieza con ${first}. Tiene ${size} en ${num(words)} palabras.`
		: `El nombre empieza con ${first}. Tiene ${size}.`;
};

const youNamed = (named: number, total: number) => `Nombraste ${num(named)} de ${num(total)}.`;

export const naming: Messages['naming'] = {
	kicker: (game, choices) => `${game} · ${choices.join(', ')}`,
	kickerResults: (game, choices) => `${game} · ${choices.join(', ')} · completa`,
	summary: (where, choices) => [where, ...choices.map(small)].join(' · '),
	changeGame: 'Cambiar el juego',
	clock: (minutes, seconds) => `${num(minutes)}:${num(seconds, { minimumIntegerDigits: 2 })}`,

	setup: {
		about:
			'Escribe el nombre de cada lugar hasta llenar el mapa. Elige un lugar en el mapa y después escribe su nombre. Las opciones de abajo cambian el orden de los lugares, lo que escribes y lo que termina la ronda.',
		start: (n) =>
			plural(n, { one: `Empezar: ${num(n)} lugar`, other: `Empezar: ${num(n)} lugares` }),
		noPlaces: 'Esta opción no tiene lugares',

		order: 'Orden de los lugares',
		orders: {
			pick: {
				name: 'Tú eliges',
				detail: 'Elige un lugar en el mapa y después escribe su nombre.'
			},
			any: {
				name: 'Cualquier orden',
				detail:
					'Escribe los nombres en cualquier orden. El mapa colorea cada lugar cuando escribes su nombre.'
			},
			next: {
				name: 'De uno en uno',
				detail: 'El mapa resalta un lugar y después el lugar siguiente.'
			},
			chain: {
				name: 'Vecinos',
				detail:
					'Puedes elegir solo los vecinos de los lugares que están completos. Las islas van al final.'
			},
			flag: {
				name: 'Por bandera',
				detail: 'El juego muestra una bandera. Cuando nombras su lugar, el mapa colorea ese lugar.'
			}
		},

		what: 'Qué escribir',
		whats: {
			country: { name: 'Nombres', detail: 'Escribe el nombre de cada lugar.' },
			capital: { name: 'Capitales', detail: 'Escribe la capital de cada lugar.' }
		},

		which: 'Cuántos',
		all: 'Todos',
		allDetail: (n) => plural(n, { one: `${num(n)} lugar`, other: `${num(n)} lugares` }),
		missed: 'Fallados en la última ronda',
		missedDetail: (n) =>
			plural(n, {
				one: `El ${num(n)} lugar de aquí que no nombraste al primer intento en la última ronda.`,
				other: `Los ${num(n)} lugares de aquí que no nombraste al primer intento en la última ronda.`
			}),
		missedNone: 'Aquí no hay lugares fallados.',

		typing: 'Cómo escribir',
		typings: {
			list: {
				name: 'Con lista',
				detail: 'Elige en una lista de los nombres que coinciden con las letras que escribes.'
			},
			free: {
				name: 'Sin lista',
				detail:
					'No hay ninguna lista. El juego acepta un nombre largo con 1 o 2 letras que no son correctas.'
			}
		},

		ends: 'Qué termina la ronda',
		endings: {
			none: {
				name: 'Sin límite',
				detail: 'Juega hasta llenar el mapa o hasta que salgas de la ronda.'
			},
			clock: {
				name: 'Con límite de tiempo',
				detail: (time, n) =>
					plural(n, {
						one: `Tienes ${time} para este ${num(n)} lugar.`,
						other: `Tienes ${time} para estos ${num(n)} lugares.`
					})
			},
			lives: {
				name: (n) => plural(n, { one: `${num(n)} vida`, other: `${num(n)} vidas` }),
				detail: (n) =>
					plural(n, {
						one: `La ronda termina después de ${num(n)} nombre que no es correcto.`,
						other: `La ronda termina después de ${num(n)} nombres que no son correctos.`
					}),
				notWithAnyOrder: (order) => `No está disponible con “${order}”.`
			}
		}
	},

	play: {
		quit: 'Salir',

		everyCountry: 'Nombra cada país',
		everyPlace: 'Nombra cada lugar',
		everyCapital: 'Nombra cada capital',
		choosePlace: 'Elige un lugar y después escribe su nombre.',
		whichCountry: '¿Qué país es?',
		whichPlace: '¿Qué lugar es?',
		capitalOf: (place) => `¿Cuál es la capital de ${place}?`,
		flagCountry: '¿Qué país tiene esta bandera?',
		flagPlace: '¿Qué lugar tiene esta bandera?',
		flagCapital: '¿Cuál es la capital del lugar que tiene esta bandera?',
		flagAlt: 'La bandera que hay que nombrar',

		anyOrder:
			'Escribe los nombres en cualquier orden. El mapa colorea cada lugar cuando escribes su nombre.',
		neighboursOpen: (n) =>
			plural(n, {
				one: `Puedes elegir ${num(n)} lugar. Es vecino de un lugar que está completo.`,
				other: `Puedes elegir ${num(n)} lugares. Son vecinos de los lugares que están completos.`
			}),
		placesRemain: (n) =>
			plural(n, {
				one: `Queda ${num(n)} lugar.`,
				other: `Quedan ${num(n)} lugares. Empieza con cualquier lugar.`
			}),

		typeCountry: 'Escribe un país',
		typePlace: 'Escribe un lugar',
		typeCapital: 'Escribe una capital',

		// After a colon, "los Alpes" needs no verb that agrees with it.
		correct: (name) => `Correcto: ${name}.`,
		correctCapital: (capital, place) => `Correcto. ${capital} es la capital de ${place}.`,
		notCorrect: (given) => `No es correcto. La respuesta no es ${stop(given)} Inténtalo de nuevo.`,
		notCorrectTyped: (typed) =>
			`No es correcto. La respuesta no es “${typed}”. Inténtalo de nuevo.`,
		answerIs: (name) => `Respuesta: ${name}.`,
		capitalIs: (capital, place) => `La capital de ${place} es ${stop(capital)}`,
		alreadyDone: (name) => `Este nombre ya está completo: ${name}.`,
		capitalAlreadyDone: (capital, place) => `${capital}, la capital de ${place}, ya está completa.`,
		notInRound: (typed) => `“${typed}” no es un nombre de esta ronda.`,

		firstLetter: 'Mostrar la primera letra',
		showAnswer: 'Mostrar la respuesta',

		named: (n, total) => `${num(n)} de ${num(total)} nombrados`,
		shown: (n) => plural(n, { one: `${num(n)} mostrado`, other: `${num(n)} mostrados` }),
		timeLeft: (time) => `Quedan ${time}`,
		livesLeft: (n) => plural(n, { one: `Queda ${num(n)} vida`, other: `Quedan ${num(n)} vidas` })
	},

	hints: {
		shown: startsWith,
		heard: (first, letters, words) => `Pista. ${startsWith(first, letters, words)}`
	},

	map: {
		capitals: 'Capitales',
		places: 'Lugares',
		shown: 'Mostrado',
		withHelp: 'Con ayuda',
		named: 'Nombrado',
		chosen: 'Elegido'
	},

	results: {
		titles: {
			perfect: 'Ronda perfecta',
			complete: 'Mapa completo',
			quit: 'Ronda interrumpida',
			time: 'No queda tiempo',
			lives: 'No quedan vidas'
		},
		heard: {
			perfect: (named, total) => `Ronda perfecta. ${youNamed(named, total)}`,
			complete: (named, total) => `Mapa completo. ${youNamed(named, total)}`,
			quit: (named, total) => `Ronda interrumpida. ${youNamed(named, total)}`,
			time: (named, total) => `No queda tiempo. ${youNamed(named, total)}`,
			lives: (named, total) => `No quedan vidas. ${youNamed(named, total)}`
		},
		ring: 'nombrados',
		firstTry: 'Al primer intento',
		outOf: (n, total) => `${num(n)} de ${num(total)}`,
		time: 'Tiempo',
		notNamed: (n) => `Sin nombrar: ${num(n)}`,
		outlined: (n) =>
			plural(n, {
				one: 'El mapa muestra su contorno. Pon el puntero sobre el contorno para ver su nombre.',
				other: 'El mapa muestra sus contornos. Pon el puntero sobre un contorno para ver su nombre.'
			}),
		helped: (n) =>
			`Con una pista, después de un nombre que no era correcto, o mostrados: ${num(n)}`,
		capitalAndPlace: (capital, place) => `${capital}, ${place}`,
		playMissed: (n) =>
			plural(n, {
				one: `Jugar con el ${num(n)} que fallaste`,
				other: `Jugar con los ${num(n)} que fallaste`
			}),
		playAgain: 'Jugar de nuevo'
	},

	landAndWater: {
		about:
			'Busca un elemento geográfico en el mapa a partir de su nombre, o nombra el elemento resaltado. También puedes escribir el nombre de cada elemento. El mapa muestra también los otros del mismo tipo, así que eliges el río correcto entre los ríos cercanos.',
		startFeatures: (n) =>
			plural(n, { one: `Empezar: ${num(n)} elemento`, other: `Empezar: ${num(n)} elementos` }),
		startQuestions: (n) =>
			plural(n, { one: `Empezar: ${num(n)} pregunta`, other: `Empezar: ${num(n)} preguntas` }),

		where: 'Dónde',
		everywhere: 'Todo el mundo',
		what: 'Qué',
		everything: 'Todo',
		features: (n) => plural(n, { one: `${num(n)} elemento`, other: `${num(n)} elementos` }),
		noFeatures: 'Aquí no hay elementos',
		howMany: 'Cuántas preguntas',

		mode: 'Cómo responder',
		modes: {
			find: {
				name: 'Buscarlo',
				detail: 'El juego da el nombre de un elemento geográfico. Elige el elemento en el mapa.'
			},
			name: {
				name: 'Nombrarlo',
				detail: 'El mapa resalta un elemento geográfico. Elige su nombre.'
			},
			all: {
				name: 'Nombrarlos todos',
				detail:
					'Elige un elemento geográfico y después escribe su nombre. Continúa hasta que cada elemento tenga su nombre.'
			}
		},

		question: (n, total, choices) => `Pregunta ${num(n)} de ${num(total)} · ${choices.join(', ')}`,
		// Not "¿Dónde está…?": the verb would have to agree ("¿Dónde están los Alpes?").
		findHeading: (name) => `Busca ${name}`,
		findLead: (kind) =>
			fem(kind)
				? `Es una ${kind}. Elígela en el mapa. Con un teclado, pulsa Tab para moverte y Entrar para elegir.`
				: `Es un ${kind}. Elígelo en el mapa. Con un teclado, pulsa Tab para moverte y Entrar para elegir.`,
		nameHeading: (kind) => `¿Qué ${kind} está ${fem(kind) ? 'resaltada' : 'resaltado'}?`,
		whichKind: (kind) => `¿Qué ${kind} es?`,
		chooseFeature: 'Elige un elemento geográfico y después escribe su nombre.',
		featuresRemain: (n) =>
			plural(n, {
				one: `Queda ${num(n)} elemento.`,
				other: `Quedan ${num(n)} elementos. Empieza con cualquier elemento.`
			}),
		typeName: 'Escribe su nombre',

		findNotCorrect: (chosen) => `No es correcto. Elegiste ${chosen}. Inténtalo de nuevo.`,
		findShown: (chosen, target) =>
			`No es correcto. Elegiste ${chosen}. El mapa resalta ahora ${target}.`,

		highlighted: (n) => plural(n, { one: 'El mapa lo resalta.', other: 'El mapa los resalta.' }),
		highlightedAndNamed: (n) =>
			plural(n, {
				one: 'El mapa lo resalta y muestra su nombre.',
				other: 'El mapa los resalta y muestra sus nombres.'
			}),

		preparing: 'El sitio prepara el juego de hoy.'
	}
};
