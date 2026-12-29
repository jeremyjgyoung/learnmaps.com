import { list, num, plural } from '../format.ts';
import type { Messages } from '../index.ts';

/** Feminine nouns: the first word decides the article ("la provincia o territorio"). */
const fem = (noun: string) =>
	/^(entidad|provincia|unidad|regi[oó]n|comunidad|prefectura|cordillera)/i.test(noun);
const un = (one: string) => `${fem(one) ? 'una' : 'un'} ${one}`;
const los = (many: string, count?: number) =>
	`${fem(many) ? 'las' : 'los'} ${count === undefined ? '' : `${num(count)} `}${many}`;
const upper = (text: string) => text.charAt(0).toUpperCase() + text.slice(1);
/** A small first letter, but "CO₂" stays as it is. */
const lower = (text: string) =>
	/^\p{Lu}\p{Ll}/u.test(text) ? text.charAt(0).toLowerCase() + text.slice(1) : text;

/** `continent` is the name of a continent, or null for the whole world. */
const within = (continent: string | null) => `en ${continent ?? 'el mundo'}`;

const THE_WORLD = 'El mundo';

const year = (y: number) => num(y, { useGrouping: false });

export const learn: Messages['learn'] = {
	common: {
		title: 'Aprender',
		noScores: 'Aprender · sin puntuación',
		back: '‹ Anterior',
		next: 'Siguiente ›',
		finish: 'Terminar ›',
		anotherLesson: 'Otra lección',
		backToLearn: '‹ Aprender',
		lastLesson: 'Tu última lección',
		continueWith: (name) => `Continuar: ${name}`,
		seen: (seen, total) => `${num(seen)} de ${num(total)} vistos`,
		seenChoose: (seen, total) =>
			`${num(seen)} de ${num(total)} vistos · elige un nombre para ir allí`,
		capital: 'Capital',
		neighbours: 'Vecinos',
		neighbourList: (names) => list(names),
		more: (name) => `Más sobre ${name} ›`
	},

	topics: {
		places: {
			name: 'Lugares',
			about: 'Aprende la posición de cada país, su capital y sus vecinos.'
		},
		population: {
			name: 'Población',
			about: 'Aprende cuántas personas viven en cada país y cuál es su densidad de población.'
		},
		size: {
			name: 'Tamaño',
			about:
				'Aprende el tamaño de cada país y qué parte de su tierra son bosques o tierras agrícolas.'
		},
		income: {
			name: 'Producción por persona',
			about:
				'Aprende el valor de todo lo que produce cada país, por persona. Aprende también cuántos años viven sus habitantes y cuántos años van a la escuela.'
		},
		climate: {
			name: 'Clima',
			about: 'Aprende qué temperatura tuvo cada país en un año y cuánta lluvia y nieve cayó allí.'
		}
	},

	theWorld: THE_WORLD,

	standing: {
		highest: (of, continent) => `El más alto de ${num(of)} ${within(continent)}`,
		jointHighest: (of, continent) => `El más alto de ${num(of)} ${within(continent)}, con empate`,
		lowest: (of, continent) => `El más bajo de ${num(of)} ${within(continent)}`,
		nth: (place, of, continent) => `El ${num(place)}.º más alto de ${num(of)} ${within(continent)}`,
		jointNth: (place, of, continent) =>
			`El ${num(place)}.º más alto de ${num(of)} ${within(continent)}, con empate`
	},

	index: {
		heading: '¿Qué quieres aprender?',
		topic: 'Tema',
		oneAtATime: 'La lección muestra un país a la vez.',
		inOrder: 'La lección muestra los países en orden, del dato más alto al más bajo.',
		whichContinent: '¿Qué continente?',
		worldOrContinent: 'El mundo o un continente',
		lands: 'Un país en detalle',
		landProgress: (tagline, seen, total) => `${tagline} · ${num(seen)} de ${num(total)} vistos`
	},

	lesson: {
		title: (continent) => `Lección: ${continent}`,
		at: (continent, n, total) => `Lección: ${continent} · ${num(n)} de ${num(total)}`,
		done: (continent) => `Lección: ${continent} · completa`,
		sawAll: (n) =>
			plural(n, { one: `Viste ${num(n)} lugar`, other: `Viste los ${num(n)} lugares` }),
		doneAbout: (continent) =>
			`La lección mostró todos los lugares de ${continent}: su posición, su capital y sus vecinos. Juega para ver cuánto recuerdas.`,
		status: 'Estatus',
		ownName: 'Su propio nombre',
		noLandBorders: 'Sin fronteras terrestres',
		listLabel: (continent) => `Lugares de ${continent}`,
		quiz: (continent) => `Empezar el cuestionario sobre ${continent}`
	},

	topic: {
		title: (topic, where) => `${topic}: ${where === THE_WORLD ? lower(where) : where}`,
		kicker: (where, topic) => `${where} · ${topic}`,
		kickerAt: (where, topic, n, total) => `${where} · ${topic} · ${num(n)} de ${num(total)}`,
		kickerDone: (where, topic) => `${where} · ${topic} · completa`,
		sawAll: (n) => plural(n, { one: `Viste ${num(n)} país`, other: `Viste los ${num(n)} países` }),
		sawTop: (n) =>
			plural(n, { one: 'Viste el primer país', other: `Viste los primeros ${num(n)} países` }),
		summary: (figure, continent, most) =>
			`${figure} ${within(continent)}. Primero: ${lower(most)}.`,
		regionOrder: (region, most) => `${region} · Primero: ${lower(most)}`,
		rankInWorld: (place, of) => `Puesto ${num(place)} de ${num(of)} países en el mundo`,
		rankInContinent: (place, of, continent) => `Puesto ${num(place)} de ${num(of)} en ${continent}`,
		rankInBoth: (place, of, continent, worldPlace, worldOf) =>
			`Puesto ${num(place)} de ${num(of)} en ${continent} · puesto ${num(worldPlace)} de ${num(worldOf)} en el mundo`,
		shareOf: (continent) =>
			continent ? `Parte del total de ${continent}` : 'Parte del total mundial',
		listLabel: (topic, continent) => `${topic} ${within(continent)}, en orden`,
		figuresFor: (y) => `Los datos son de ${year(y)}.`,
		atlasLink: 'Ver todos los lugares y las fuentes en el Atlas'
	},

	continueCard: {
		kicker: 'Continúa aprendiendo',
		figure: (topic, continent) => `${topic}: ${continent ?? 'el mundo'}`,
		continueFigure: (topic, continent) => `Continuar: ${topic}, ${continent ?? 'el mundo'}`,
		newHere: '¿Es tu primera vez en el sitio?',
		learnContinent: 'Aprender un continente',
		aboutLesson: 'La lección muestra sus países uno a uno. No hay puntuación.'
	},

	land: {
		title: (the, count, many) => `${upper(the)}: sus ${num(count)} ${many}`,
		heading: (the) => upper(the),
		chosen: (name) => `Elegiste ${name}.`,
		seen: (seen, count, many) => `Viste ${num(seen)} de ${num(count)} ${many}`,
		intro: (tagline, one) =>
			`${tagline}. Elige cualquier ${one} en el mapa. También puedes empezar la lección o jugar.`,
		learnUnits: (count, many) => `Aprender ${los(many, count)}`,
		lessonWithCapitals: (one) =>
			`La lección muestra ${un(one)} a la vez: su posición, su capital y sus vecinos.`,
		lessonNoCapitals: (one) => `La lección muestra ${un(one)} a la vez: su posición y sus vecinos.`,
		byRegion: (many, label) => `${upper(los(many))} de cada ${lower(label)}`,
		figures: (many) => `Datos de ${los(many)}`,
		chooseFigure: 'Elige uno para colorear el mapa',
		onTheMap: (unit) => `En el mapa · ${unit}`,
		plainMap: 'Mapa simple',
		games: 'Juegos'
	},

	landLesson: {
		backTo: (name) => `‹ ${name}`,
		at: (many, n, total) => `Lección: ${los(many)} · ${num(n)} de ${num(total)}`,
		done: (many) => `Lección: ${los(many)} · completa`,
		sawAll: (n, many) => `Viste ${los(many, n)}`,
		doneAbout: (many) =>
			`Completaste la lección sobre ${los(many)}. Juega para ver cuánto recuerdas.`,
		backToLand: (the) => `Volver a ${the}`,
		largestCity: 'Ciudad más grande',
		cityIsCapital: (city) => `${city}, que también es la capital`,
		type: 'Tipo',
		languages: 'Idiomas',
		joinedIn: (y) => `En ${year(y)}`,
		joinedInOrder: (y, order, count) =>
			`En ${year(y)}, en el puesto ${num(order)} de ${num(count)}`,
		noNeighbour: (one) => `${fem(one) ? 'Ninguna otra' : 'Ningún otro'} ${one}`,
		listLabel: (many) => upper(los(many)),
		quizUnits: (many) => `Empezar el cuestionario sobre ${los(many)}`,
		quizCapitals: () => 'Empezar el cuestionario sobre las capitales'
	},

	scope: {
		all: (count, many) => `${fem(many) ? 'Las' : 'Los'} ${num(count)}`,
		every: (one) => `Cada ${one}`,
		count: (n, one, many) => plural(n, { one: `${num(n)} ${one}`, other: `${num(n)} ${many}` }),
		allNamed: (count, many) => upper(los(many, count))
	},

	map: {
		world: 'Mapa del mundo',
		country: 'país'
	}
};
