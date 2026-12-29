import { list, num, plural } from '../format.ts';
import type { Messages } from '../index.ts';

/** A full stop, but not a second one: "Washington D. C." */
const stop = (text: string) => (text.endsWith('.') ? text : `${text}.`);

const outOf = (right: number, total: number) => `${num(right)} de ${num(total)}`;

/** The adjective goes with "respuestas". */
const firstTry = (right: number, total: number) =>
	plural(total, {
		one: `${outOf(right, total)} correcta al primer intento`,
		other: `${outOf(right, total)} correctas al primer intento`
	});

const streakIs = (days: number) =>
	plural(days, {
		one: `Tu racha es de ${num(days)} día.`,
		other: `Tu racha es de ${num(days)} días.`
	});

const games = (n: number) => plural(n, { one: `${num(n)} juego`, other: `${num(n)} juegos` });

const countries = (n: number) => plural(n, { one: `${num(n)} país`, other: `${num(n)} países` });

const counted = {
	place: (n: number) => plural(n, { one: `${num(n)} lugar`, other: `${num(n)} lugares` }),
	capital: (n: number) => plural(n, { one: `${num(n)} capital`, other: `${num(n)} capitales` }),
	flag: (n: number) => plural(n, { one: `${num(n)} bandera`, other: `${num(n)} banderas` })
};

/** The article of what Review asks about: "de los 23 lugares", "de las 23 capitales". */
const theCounted = { place: 'los', capital: 'las', flag: 'las' };

type Due = readonly { skill: keyof typeof counted; n: number }[];

const dueList = (due: Due) => list(due.map((d) => counted[d.skill](d.n)));

const withOutline = (feedback: string, outline: boolean) =>
	outline ? `${feedback} Busca el contorno que parpadea.` : feedback;

/** Feminine nouns: the first word decides the article ("la provincia o territorio"). */
const fem = (noun: string) =>
	/^(entidad|provincia|unidad|regi[oó]n|comunidad|prefectura|cordillera)/i.test(noun);
const el = (one: string) => `${fem(one) ? 'la' : 'el'} ${one}`;
const los = (many: string) => `${fem(many) ? 'las' : 'los'} ${many}`;
/** An adjective is masculine if one of the two nouns is ("la provincia o territorio resaltado"). */
const allFem = (noun: string) => fem(noun) && !/territorio/.test(noun);
const upper = (text: string) => text.charAt(0).toUpperCase() + text.slice(1);

export const round: Messages['round'] = {
	settingUp: 'Preparando tu ronda…',

	score: {
		firstTry,
		ring: (value, total) => `${num(value)}/${num(total)}`,
		ringCaption: 'a la primera',
		ringLabel: (value, total, caption) => `${outOf(value, total)} ${caption}`
	},

	play: {
		seeResults: 'Ver los resultados',
		next: 'Siguiente',
		progress: (answered, total, right) =>
			`Respondiste ${outOf(answered, total)} ${plural(total, { one: 'pregunta', other: 'preguntas' })}. ${firstTry(right, answered)}.`
	},

	results: {
		complete: 'Ronda completa',
		perfect: 'Ronda perfecta',
		accuracy: 'Precisión',
		percent: (share) => num(share, { style: 'percent', maximumFractionDigits: 0 }),
		time: 'Tiempo',
		missed: 'Para repasar',
		chose: (names) => `Elegiste ${list(names)}.`,
		askedForAnswer: 'Pediste la respuesta.',
		notFirstTry: 'No fue correcto al primer intento.',
		replayMissed: (n) =>
			plural(n, {
				one: 'Jugar de nuevo solo con la que no fue correcta',
				other: `Jugar de nuevo solo con las ${num(n)} que no fueron correctas`
			}),
		again: 'Jugar de nuevo'
	},

	setup: {
		games: 'Juegos',
		change: 'Cambia la ronda',
		kept: 'El sitio guarda tus opciones.',
		where: 'Dónde',
		everywhere: 'Todo el mundo',
		places: counted.place,
		whichPlaces: 'Qué lugares',
		countriesOnly: 'Solo países',
		countriesOnlyDetail: 'Miembros de la ONU, observadores de la ONU, Taiwán y Kosovo',
		withTerritories: 'Con territorios',
		addsSuchAs: (n, examples) =>
			plural(n, {
				one: `Añade ${num(n)} territorio, por ejemplo ${list(examples)}.`,
				other: `Añade ${num(n)} territorios, por ejemplo ${list(examples)}.`
			}),
		adds: (n, names) =>
			plural(n, {
				one: `Añade ${num(n)} territorio: ${list(names)}.`,
				other: `Añade ${num(n)} territorios: ${list(names)}.`
			}),
		noTerritories: 'Aquí no hay territorios.',
		length: (n) => num(n),
		all: 'Todos',
		detail: (detail) => `: ${detail}`
	},

	after: {
		playLeaderboardRound: 'Jugar la ronda para la clasificación',
		countsForLeaderboard: 'Tu puntuación cuenta para la clasificación.',
		leaderboardRound: 'Ronda para la clasificación',
		score: (right, total, time) => `${outOf(right, total)} en ${time}.`,
		sendToFriend: 'Envía el enlace a un amigo. Tu amigo recibe las mismas preguntas.',
		challengeFriend: 'Retar a un amigo',
		anotherLeaderboardRound: 'Jugar otra ronda para la clasificación',
		challenge: 'Reto',
		friendScore: (name, right, total, time) =>
			`La puntuación de ${name || 'tu amigo'} fue ${outOf(right, total)} en ${time}.`,
		yourScore: (right, total, time) => `Tu puntuación fue ${outOf(right, total)} en ${time}.`,
		youWin: 'Ganaste.',
		theyWin: 'Esta vez ganó tu amigo.',
		tie: 'Empate.',
		sendScoreBack: 'Enviar tu puntuación a tu amigo',
		shareWords: (right, total, game) =>
			`Mi puntuación en “${game}” en Learn Maps es ${outOf(right, total)}. ¿Puedes conseguir una puntuación mejor?`,
		todayKept: 'Tu puntuación de hoy está en la clasificación.',
		bestThisWeek: 'Esta es tu mejor puntuación de esta semana.',
		seeLeaderboard: 'Ver la clasificación',
		firstTryCounts: 'Hoy solo cuenta tu primer intento.',
		notBest:
			'Esta no es tu mejor puntuación de esta semana. Tu puntuación anterior sigue en la clasificación.',
		notSent: 'El sitio no pudo enviar esta puntuación a la clasificación.',
		signIn: 'Iniciar sesión para poner tus puntuaciones en la clasificación'
	},

	daily: {
		kicker: (day) => `El juego de hoy · día ${num(day)}`,
		streak: streakIs,
		tomorrow: (game) => `El juego de mañana es “${game}”.`,
		share: 'Compartir',
		linkCopied: 'El enlace está copiado. Pégalo donde quieras.',
		resultCopied: 'El resultado está copiado.',
		notCopied: 'Este navegador no puede copiar el resultado.',
		done: (right, total, days) => `Completo. ${firstTry(right, total)}. ${streakIs(days)}`,
		continueStreak: (about, days) =>
			plural(days, {
				one: `${about} Continúa tu racha de ${num(days)} día.`,
				other: `${about} Continúa tu racha de ${num(days)} días.`
			}),
		result: (o) =>
			[
				`Learn Maps · día ${num(o.day)} · ${o.game}`,
				`${o.squares} ${firstTry(o.right, o.total)}`,
				plural(o.streak, {
					one: `Racha: ${num(o.streak)} día`,
					other: `Racha: ${num(o.streak)} días`
				})
			].join('\n'),
		today: 'Hoy',
		todayDone: 'Hoy · completo'
	},

	share: {
		button: 'Compartir',
		copied: 'El enlace está copiado.',
		notCopied: 'Este navegador no puede copiar el enlace.',

		cards: {
			site: {
				kicker: (n) => `Atlas · lecciones · ${games(n)}`,
				title: 'Aprende el mundo en un mapa',
				line: 'Mira cada país, su bandera, capital y datos. Luego ponte a prueba.'
			},
			play: {
				kicker: (n) => `Jugar · ${games(n)}`,
				title: 'Elige un juego',
				line: 'Banderas, capitales, fronteras, siluetas y un juego nuevo cada día.'
			},
			pages: {
				learn: {
					kicker: 'Aprender',
					title: 'Aprende los países',
					line: 'Aprende un continente a la vez y un país a la vez.'
				},
				review: {
					kicker: 'Jugar',
					title: 'Repaso',
					line: 'Pregunta de nuevo lo que no fue correcto, hasta que lo sepas.'
				},
				leaderboard: {
					kicker: 'Jugar',
					title: 'Clasificación',
					line: 'Juego de hoy, rachas más largas y mejor ronda de cada juego.'
				},
				compare: {
					kicker: 'Atlas',
					title: 'Dos datos',
					line: 'Cada país es un punto. Dos datos dan su posición.'
				},
				trueSize: {
					kicker: 'Atlas',
					title: 'Tamaño real',
					line: 'Arrastra un país al norte o al sur. Mira cuánto lo estira el mapa.'
				},
				projections: {
					kicker: 'Atlas',
					title: 'Proyecciones',
					line: 'Cuatro maneras de dibujar el mismo mundo y qué estira cada una.'
				},
				sources: {
					kicker: 'Learn Maps',
					title: 'Fuentes y licencias',
					line: 'Las fuentes de los mapas y de los datos.'
				},
				privacy: {
					kicker: 'Learn Maps',
					title: 'Privacidad',
					line: 'Qué guarda el sitio y cómo puedes eliminarlo.'
				},
				terms: {
					kicker: 'Learn Maps',
					title: 'Condiciones',
					line: 'Las condiciones de uso del sitio, en palabras sencillas.'
				}
			},
			atlasKicker: (group) => `Atlas · ${group}`,
			learnKicker: (n) => `Aprender · ${countries(n)}`,
			learnLine: 'Mira sus países uno a uno. Luego ponte a prueba.',
			quizKicker: (quiz, n) => `${quiz} · ${countries(n)}`,
			quizLine: 'Busca cada país en el mapa o nombra el país resaltado.',
			gameKicker: (group) => `Jugar · ${group}`,
			landLearnKicker: (count, many) => `Aprender · ${num(count)} ${many}`,
			landLearnTitle: (many, the) => `${upper(los(many))} de ${the}`,
			landLearnLine: (many) => `Mira ${los(many)} ${allFem(many) ? 'una a una' : 'uno a uno'}.`,
			landLine: (tagline) => `${tagline}.`,
			countryKicker: (continent) => `${continent} · país`,
			territoryKicker: (continent) => `${continent} · territorio`,
			placeLine: (capital) =>
				capital
					? `Capital: ${stop(capital)} Su bandera, sus vecinos y sus datos están en el mapa.`
					: 'Su bandera, sus vecinos y sus datos están en el mapa.',
			scoreKicker: (game) => `${game || 'Learn Maps'} · reto`,
			scoreTitle: (right, total) => `¿Superas ${outOf(right, total)}?`,
			scoreTitleAt: (right, total, game) =>
				`¿Puedes conseguir una puntuación mejor que ${outOf(right, total)} en ${game ? `“${game}”` : 'Learn Maps'}?`,
			scoreLine: (name, right, total, time) =>
				`${name || 'Un amigo'} logró ${outOf(right, total)} en ${time}. Juega con las mismas preguntas.`,
			scoreLinePlay: (name, right, total, time) =>
				`La puntuación de ${name || 'un amigo'} fue ${outOf(right, total)} en ${time}. Juega la misma ronda.`
		}
	},

	review: {
		title: 'Repaso',
		count: counted,
		link: (due) => `${dueList(due)} para repasar`,
		dueToday: (due) => `${dueList(due)} para repasar hoy`,
		nothingDue: 'No hay nada para repasar hoy',
		loading: 'Buscando qué preguntar de nuevo hoy…',
		how: (gaps) =>
			'Lo que no respondes correctamente al primer intento en un juego se pregunta de nuevo en Repaso al día siguiente. ' +
			`Cada vez que lo respondes correctamente al primer intento, se pregunta de nuevo más adelante: después de ${list(gaps.map((g) => num(g)))} días. ` +
			'Después de eso, ya lo sabes.',
		start: (skill, n, total) =>
			n < total
				? `Empezar: ${num(n)} de ${theCounted[skill]} ${counted[skill](total)}`
				: `Empezar: ${counted[skill](n)}`,
		playGame: 'Jugar',
		later: 'Para más adelante',
		tomorrow: (n) =>
			plural(n, { one: `${num(n)} pregunta mañana`, other: `${num(n)} preguntas mañana` }),
		thisWeek: (n) =>
			plural(n, {
				one: `${num(n)} pregunta más adelante esta semana`,
				other: `${num(n)} preguntas más adelante esta semana`
			}),
		afterThisWeek: (n) =>
			plural(n, {
				one: `${num(n)} pregunta después de esta semana`,
				other: `${num(n)} preguntas después de esta semana`
			}),
		doneKicker: 'Repaso · completo',
		backToPlay: 'Volver a Jugar',
		progress: (n, total) => `Repaso · ${outOf(n, total)}`,
		quit: 'Salir',
		find: (name) => `Busca ${name}`,
		findHow: (one) =>
			`Elige ${el(one)} en el mapa. Con un teclado, pulsa Tab para moverte y pulsa Entrar para elegir.`,
		capitalOf: (name) => `¿Cuál es la capital de ${name}?`,
		whoseFlag: '¿De qué lugar es esta bandera?',
		flagAlt: 'La bandera que hay que nombrar',
		whichHighlighted: (one) => `¿Qué ${one} está ${allFem(one) ? 'resaltada' : 'resaltado'}?`,

		feedback: {
			capital: (city, name) => `Correcto. ${city} es la capital de ${name}.`,
			flag: (name) => `Correcto. Es la bandera de ${name}.`,
			placeWithCapital: (name, capital) => `Correcto. Es ${name}. Capital: ${stop(capital)}`,
			place: (name) => `Correcto. Es ${name}.`,
			notThat: (name) => `${name} no es la respuesta correcta. Inténtalo de nuevo.`,
			close: (chosen, target, outline) =>
				withOutline(`Casi. Elegiste ${chosen}. Limita con ${target}.`, outline),
			notCorrect: (chosen, outline) => withOutline(`No es correcto. Elegiste ${chosen}.`, outline)
		}
	},

	playPage: {
		title: 'Jugar',
		games,
		leaderboard: 'Clasificación',
		heading: 'Elige un juego',
		again: 'Jugar de nuevo',
		land: (count, many, n) => `${num(count)} ${many} · ${games(n)}`
	},

	motion: {
		label: 'Movimiento',
		levels: { smooth: 'Suave', slow: 'Muy lento', off: 'Desactivado' }
	},

	picker: {
		world: 'El mundo',
		seen: (seen, total) => `${outOf(seen, total)} vistos`,
		topSeen: (top, seen, total) => `Los primeros ${num(top)} · ${outOf(seen, total)} vistos`
	},

	related: {
		heading: 'Pruébalo en un juego'
	}
};
