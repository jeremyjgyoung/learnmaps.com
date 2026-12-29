import { list, num, plural } from '../format.ts';
import type { Messages } from '../index.ts';

/** A position in an order: "3º". */
const nth = (n: number) => `${num(n)}º`;

/** The names of the continents are all feminine and take an article. */
const within = (continent: string | null) => (continent ? `na ${continent}` : 'no mundo');

/** The nouns of the lands that are feminine. */
const fem = (noun: string) =>
	/^(?:província|unidade|entidade|região|regiões|comunidade)/i.test(noun);
/** "os estados", "as províncias"; "dos estados" is `d${os(noun)}`. */
const os = (noun: string) => `${fem(noun) ? 'as' : 'os'} ${noun}`;
/** "um estado", "uma província". */
const um = (noun: string) => `${fem(noun) ? 'uma' : 'um'} ${noun}`;
/** "os 50 estados", "as 47 províncias". */
const osN = (count: number, many: string) => `${fem(many) ? 'as' : 'os'} ${num(count)} ${many}`;
/** "todos os 50 estados", "todas as 47 províncias". */
const todos = (count: number, many: string) =>
	`${fem(many) ? 'todas' : 'todos'} ${osN(count, many)}`;

/** The name of a land with no article, for a heading: "Estados Unidos". */
const bare = (the: string) => the.replace(/^(?:o|a|os|as) /, '');

const large = (text: string) => text.charAt(0).toUpperCase() + text.slice(1);
/** A label with a small first letter, to go after a colon or inside a sentence. */
const small = (label: string) => label.charAt(0).toLowerCase() + label.slice(1);

export const learn: Messages['learn'] = {
	common: {
		title: 'Aprender',
		noScores: 'Aprender · sem pontuação aqui',
		back: '‹ Voltar',
		next: 'Avançar ›',
		finish: 'Concluir ›',
		anotherLesson: 'Outra lição',
		backToLearn: '‹ Aprender',
		lastLesson: 'Sua última lição',
		continueWith: (name) => `Continuar: ${name}`,
		seen: (seen, total) => `Você viu ${num(seen)} de ${num(total)}`,
		seenChoose: (seen, total) =>
			`Você viu ${num(seen)} de ${num(total)} · escolha um nome para ir até ele`,
		capital: 'Capital',
		neighbours: 'Vizinhos',
		neighbourList: (names) => list(names),
		more: (name) => `Mais sobre ${name} ›`
	},

	topics: {
		places: {
			name: 'Lugares',
			about: 'Aprenda a posição de cada país, sua capital e seus vizinhos.'
		},
		population: {
			name: 'População',
			about: 'Aprenda quantas pessoas vivem em cada país e qual é a densidade demográfica dele.'
		},
		size: {
			name: 'Tamanho',
			about:
				'Aprenda o tamanho de cada país e quanto de sua terra é ocupado por florestas ou terras agrícolas.'
		},
		income: {
			name: 'PIB per capita',
			about:
				'Aprenda o valor de tudo o que cada país produz, por pessoa. Aprenda também quantos anos seus habitantes vivem e estudam.'
		},
		climate: {
			name: 'Clima',
			about: 'Aprenda a temperatura de cada país em um ano e quanta chuva e neve caiu nele.'
		}
	},

	theWorld: 'O mundo',

	standing: {
		highest: (of, continent) => `O mais alto de ${num(of)} ${within(continent)}`,
		jointHighest: (of, continent) => `O mais alto de ${num(of)} ${within(continent)} (empate)`,
		lowest: (of, continent) => `O mais baixo de ${num(of)} ${within(continent)}`,
		nth: (place, of, continent) => `${nth(place)} mais alto de ${num(of)} ${within(continent)}`,
		jointNth: (place, of, continent) =>
			`${nth(place)} mais alto de ${num(of)} ${within(continent)} (empate)`
	},

	index: {
		heading: 'O que você quer aprender?',
		topic: 'Tema',
		oneAtATime: 'A lição mostra um país por vez.',
		inOrder: 'A lição mostra os países em ordem, a partir do indicador mais alto.',
		whichContinent: 'Qual continente?',
		worldOrContinent: 'O mundo ou um continente',
		lands: 'Um país em detalhe',
		landProgress: (tagline, seen, total) => `${tagline} · você viu ${num(seen)} de ${num(total)}`
	},

	lesson: {
		title: (continent) => `Lição: ${continent}`,
		at: (continent, n, total) => `Lição: ${continent} · ${num(n)} de ${num(total)}`,
		done: (continent) => `Lição: ${continent} · concluída`,
		sawAll: (n) => `Você viu todos os ${num(n)} lugares`,
		doneAbout: (continent) =>
			`A lição mostrou todos os lugares da ${continent}: a posição, a capital e os vizinhos de cada um. Jogue um jogo para ver quanto você lembra.`,
		status: 'Situação',
		ownName: 'Nome que adota',
		noLandBorders: 'Sem fronteiras terrestres',
		listLabel: (continent) => `Lugares da ${continent}`,
		quiz: (continent) => `Começar o quiz sobre a ${continent}`
	},

	topic: {
		// "O mundo" takes a small letter after the colon. The name of a continent does not change.
		title: (topic, where) => `${topic}: ${where.replace(/^O /, 'o ')}`,
		kicker: (where, topic) => `${where} · ${topic}`,
		kickerAt: (where, topic, n, total) => `${where} · ${topic} · ${num(n)} de ${num(total)}`,
		kickerDone: (where, topic) => `${where} · ${topic} · lição concluída`,
		sawAll: (n) => `Você viu todos os ${num(n)} países`,
		sawTop: (n) => `Você viu os ${num(n)} primeiros países`,
		summary: (figure, continent, most) =>
			`${figure} ${within(continent)}. Primeiro: ${small(most)}.`,
		regionOrder: (region, most) => `${region} · primeiro: ${small(most)}`,
		rankInWorld: (place, of) => `${nth(place)} de ${num(of)} países no mundo`,
		rankInContinent: (place, of, continent) => `${nth(place)} de ${num(of)} na ${continent}`,
		rankInBoth: (place, of, continent, worldPlace, worldOf) =>
			`${nth(place)} de ${num(of)} na ${continent} · ${nth(worldPlace)} de ${num(worldOf)} no mundo`,
		shareOf: (continent) => (continent ? `Parcela da ${continent}` : 'Parcela do mundo'),
		listLabel: (topic, continent) => `${topic} ${within(continent)}, em ordem`,
		figuresFor: (year) => `Os indicadores são de ${year}.`,
		atlasLink: 'Ver todos os lugares e as fontes no Atlas'
	},

	continueCard: {
		kicker: 'Continuar aprendendo',
		figure: (topic, continent) => `${topic}: ${continent ?? 'o mundo'}`,
		continueFigure: (topic, continent) => `Continuar: ${topic}, ${continent ?? 'o mundo'}`,
		newHere: 'É sua primeira vez no site?',
		learnContinent: 'Aprender um continente',
		aboutLesson: 'A lição mostra os países um por vez. Não há pontuação.'
	},

	land: {
		title: (the, count, many) =>
			`${bare(the)}: ${fem(many) ? 'suas' : 'seus'} ${num(count)} ${many}`,
		heading: (the) => bare(the),
		chosen: (name) => `Você escolheu ${name}.`,
		seen: (seen, count, many) => `Você viu ${num(seen)} de ${num(count)} ${many}`,
		intro: (tagline, one) =>
			`${tagline}. Escolha ${um(one)} no mapa. Você também pode começar a lição ou jogar um jogo.`,
		learnUnits: (count, many) => `Aprender ${osN(count, many)}`,
		lessonWithCapitals: (one) =>
			`A lição mostra ${um(one)} por vez: a posição, a capital e os vizinhos.`,
		lessonNoCapitals: (one) => `A lição mostra ${um(one)} por vez: a posição e os vizinhos.`,
		byRegion: (many, label) => `${large(os(many))} de cada ${small(label)}`,
		figures: (many) => `Indicadores d${os(many)}`,
		chooseFigure: 'Escolha um para colorir o mapa',
		onTheMap: (unit) => `No mapa · ${unit}`,
		plainMap: 'Mapa simples',
		games: 'Jogos'
	},

	landLesson: {
		backTo: (name) => `‹ ${name}`,
		at: (many, n, total) => `Aprender ${os(many)} · ${num(n)} de ${num(total)}`,
		done: (many) => `Aprender ${os(many)} · lição concluída`,
		sawAll: (n, many) => `Você viu ${todos(n, many)}`,
		doneAbout: (many) =>
			`Você concluiu a lição sobre ${os(many)}. Jogue um jogo para ver quanto você lembra.`,
		backToLand: (the) => `Voltar para ${the}`,
		largestCity: 'Maior cidade',
		cityIsCapital: (city) => `${city}, que também é a capital`,
		type: 'Tipo',
		languages: 'Línguas',
		joinedIn: (year) => `Em ${year}`,
		joinedInOrder: (year, order, count) => `Em ${year}, ${nth(order)} de ${num(count)}`,
		noNeighbour: (one) => `${fem(one) ? 'Nenhuma outra' : 'Nenhum outro'} ${one}`,
		listLabel: (many) => large(os(many)),
		quizUnits: (many) => `Começar o quiz sobre ${os(many)}`,
		quizCapitals: () => 'Começar o quiz sobre capitais'
	},

	scope: {
		all: (count, many) => `${fem(many) ? 'Todas as' : 'Todos os'} ${num(count)}`,
		every: (one) => `Cada ${one}`,
		count: (n, one, many) => plural(n, { one: `${num(n)} ${one}`, other: `${num(n)} ${many}` }),
		allNamed: (count, many) => large(todos(count, many))
	},

	map: {
		world: 'Mapa-múndi',
		country: 'país'
	}
};
