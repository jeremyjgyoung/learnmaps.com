import { atStart, list, num, plural } from '../format.ts';
import type { Messages } from '../index.ts';

/** A position in an order: "1er", "2e". */
const nth = (n: number) => (n === 1 ? '1er' : `${num(n)}e`);

const within = (continent: string | null) => (continent ? `en ${continent}` : 'dans le monde');

/** A label with a small first letter, to go inside a line. */
const small = (label: string) => label.charAt(0).toLowerCase() + label.slice(1);

/** "to" before the name of a land: au Mexique, aux États-Unis, à l’Italie. */
const to = (the: string) => {
	if (the.startsWith('le ')) return `au ${the.slice(3)}`;
	return the.startsWith('les ') ? `aux ${the.slice(4)}` : `à ${the}`;
};

// The nouns of the lands. A double noun gets its article twice: "la province ou le territoire".
const FEMININE = /^(?:entité|unité|province|région|communauté|ville|préfecture)/;
const each = (noun: string, form: (word: string) => string) =>
	noun
		.split(/( ou | et )/)
		.map((part, i) => (i % 2 ? part : form(part)))
		.join('');
const fem = (noun: string) => FEMININE.test(noun);
const un = (one: string) => each(one, (n) => `${fem(n) ? 'une' : 'un'} ${n}`);
const noOther = (one: string) => each(one, (n) => `${fem(n) ? 'aucune' : 'aucun'} autre ${n}`);
const les = (many: string) => each(many, (n) => `les ${n}`);
const des = (many: string) => each(many, (n) => `des ${n}`);

export const learn: Messages['learn'] = {
	common: {
		title: 'Apprendre',
		noScores: 'Apprendre · aucun score ici',
		back: '‹ Précédent',
		next: 'Suivant ›',
		finish: 'Terminer ›',
		anotherLesson: 'Autre leçon',
		backToLearn: '‹ Apprendre',
		lastLesson: 'Votre dernière leçon',
		continueWith: (name) => `Continuer\u00a0: ${name}`,
		seen: (seen, total) => `Vu\u00a0: ${num(seen)} sur ${num(total)}`,
		seenChoose: (seen, total) =>
			`Vu\u00a0: ${num(seen)} sur ${num(total)} · choisissez un nom pour y aller`,
		capital: 'Capitale',
		neighbours: 'Voisins',
		neighbourList: (names) => list(names),
		more: (name) => `En savoir plus sur ${name} ›`
	},

	topics: {
		places: {
			name: 'Lieux',
			about: 'Apprenez la position de chaque pays, sa capitale et ses voisins.'
		},
		population: {
			name: 'Population',
			about:
				'Apprenez combien de personnes vivent dans chaque pays, et quelle est la densité de population de chaque pays.'
		},
		size: {
			name: 'Taille',
			about:
				'Apprenez la taille de chaque pays, et quelle part de ses terres est couverte de forêt ou utilisée pour l’agriculture.'
		},
		income: {
			name: 'Production par habitant',
			about:
				'Apprenez la valeur de tout ce que chaque pays produit, par habitant. Apprenez aussi combien de temps ses habitants vivent et vont à l’école.'
		},
		climate: {
			name: 'Climat',
			about:
				'Apprenez quelle a été la température de chaque pays pendant un an, et quelle quantité de pluie et de neige y est tombée.'
		}
	},

	theWorld: 'Le monde',

	standing: {
		highest: (of, continent) => `Le plus élevé sur ${num(of)} ${within(continent)}`,
		jointHighest: (of, continent) => `Le plus élevé ex æquo sur ${num(of)} ${within(continent)}`,
		lowest: (of, continent) => `Le plus bas sur ${num(of)} ${within(continent)}`,
		nth: (place, of, continent) =>
			`Le ${nth(place)} plus élevé sur ${num(of)} ${within(continent)}`,
		jointNth: (place, of, continent) =>
			`Le ${nth(place)} plus élevé ex æquo sur ${num(of)} ${within(continent)}`
	},

	index: {
		heading: 'Que voulez-vous apprendre\u00a0?',
		topic: 'Thème',
		oneAtATime: 'La leçon montre un pays à la fois.',
		inOrder: 'La leçon montre les pays dans l’ordre, à partir du chiffre le plus élevé.',
		whichContinent: 'Quel continent\u00a0?',
		worldOrContinent: 'Le monde, ou un continent',
		lands: 'Un pays en détail',
		landProgress: (tagline, seen, total) => `${tagline} · vu\u00a0: ${num(seen)} sur ${num(total)}`
	},

	lesson: {
		title: (continent) => `Apprendre l’${continent}`,
		at: (continent, n, total) => `Apprendre l’${continent} · ${num(n)} sur ${num(total)}`,
		done: (continent) => `Apprendre l’${continent} · terminé`,
		sawAll: (n) => `Vous avez vu les ${num(n)} lieux`,
		doneAbout: (continent) =>
			`La leçon a montré tous les lieux d’${continent}\u00a0: leur position, leur capitale et leurs voisins. Jouez à un jeu pour voir ce que vous avez retenu.`,
		status: 'Statut',
		ownName: 'Son propre nom',
		noLandBorders: 'Aucune frontière terrestre',
		listLabel: (continent) => `Lieux d’${continent}`,
		quiz: (continent) => `Commencer le quiz sur l’${continent}`
	},

	topic: {
		// "Le monde" takes a small letter after the colon. The name of a continent does not change.
		title: (topic, where) => `${topic}\u00a0: ${where.replace(/^Le /, 'le ')}`,
		kicker: (where, topic) => `${where} · ${topic}`,
		kickerAt: (where, topic, n, total) => `${where} · ${topic} · ${num(n)} sur ${num(total)}`,
		kickerDone: (where, topic) => `${where} · ${topic} · terminé`,
		sawAll: (n) => `Vous avez vu les ${num(n)} pays`,
		sawTop: (n) => `Vous avez vu les ${num(n)} premiers pays`,
		summary: (figure, continent, most) => `${figure} ${within(continent)}. ${most} d’abord.`,
		regionOrder: (region, most) => `${region} · ${small(most)} d’abord`,
		rankInWorld: (place, of) => `${nth(place)} sur ${num(of)} pays dans le monde`,
		rankInContinent: (place, of, continent) => `${nth(place)} sur ${num(of)} en ${continent}`,
		rankInBoth: (place, of, continent, worldPlace, worldOf) =>
			`${nth(place)} sur ${num(of)} en ${continent} · ${nth(worldPlace)} sur ${num(worldOf)} dans le monde`,
		shareOf: (continent) => (continent ? `Part du total en ${continent}` : 'Part du total mondial'),
		listLabel: (topic, continent) => `${topic} ${within(continent)}, dans l’ordre`,
		figuresFor: (year) => `Les chiffres portent sur ${year}.`,
		atlasLink: 'Voir tous les lieux et les sources dans l’Atlas'
	},

	continueCard: {
		kicker: 'Continuer à apprendre',
		figure: (topic, continent) => `${topic}\u00a0: ${continent ?? 'le monde'}`,
		continueFigure: (topic, continent) => `Continuer\u00a0: ${topic}, ${continent ?? 'le monde'}`,
		newHere: 'Vous découvrez le site\u00a0?',
		learnContinent: 'Apprendre un continent',
		aboutLesson: 'La leçon montre ses pays un par un. Il n’y a pas de score.'
	},

	land: {
		title: (the, count, many) =>
			`${atStart(the)}\u00a0: ${the.startsWith('les ') ? 'leurs' : 'ses'} ${num(count)} ${many}`,
		heading: (the) => atStart(the),
		chosen: (name) => `Vous avez choisi\u00a0: ${name}.`,
		// The noun comes only in the plural, so for 0 and 1 it goes with the total.
		seen: (seen, count, many) =>
			plural(seen, {
				one: `Vu\u00a0: ${num(seen)} sur ${num(count)} ${many}`,
				other: `Vu\u00a0: ${num(seen)} ${many} sur ${num(count)}`
			}),
		intro: (tagline, one) =>
			`${tagline}. Choisissez ${un(one)} sur la carte. Vous pouvez aussi commencer la leçon ou jouer à un jeu.`,
		learnUnits: (count, many) => `Apprendre les ${num(count)} ${many}`,
		lessonWithCapitals: (one) =>
			`La leçon montre ${un(one)} à la fois\u00a0: sa position, sa capitale et ses voisins.`,
		lessonNoCapitals: (one) =>
			`La leçon montre ${un(one)} à la fois\u00a0: sa position et ses voisins.`,
		byRegion: (many, label) => `${atStart(les(many))} de chaque ${small(label)}`,
		figures: (many) => `Chiffres ${des(many)}`,
		chooseFigure: 'Choisissez-en un pour colorer la carte',
		onTheMap: (unit) => `Sur la carte · ${unit}`,
		plainMap: 'Carte simple',
		games: 'Jeux'
	},

	landLesson: {
		backTo: (name) => `‹ ${name}`,
		at: (many, n, total) => `Apprendre ${les(many)} · ${num(n)} sur ${num(total)}`,
		done: (many) => `Apprendre ${les(many)} · terminé`,
		sawAll: (n, many) => `Vous avez vu les ${num(n)} ${many}`,
		doneAbout: (many) =>
			`Vous avez terminé la leçon sur ${les(many)}. Jouez à un jeu pour voir ce que vous avez retenu.`,
		backToLand: (the) => `Revenir ${to(the)}`,
		largestCity: 'Plus grande ville',
		cityIsCapital: (city) => `${city}, qui est aussi la capitale`,
		type: 'Type',
		languages: 'Langues',
		joinedIn: (year) => `En ${year}`,
		joinedInOrder: (year, order, count) => `En ${year}, ${nth(order)} sur ${num(count)}`,
		noNeighbour: (one) => atStart(noOther(one)),
		listLabel: (many) => atStart(les(many)),
		quizUnits: (many) => `Commencer le quiz sur ${les(many)}`,
		quizCapitals: () => 'Commencer le quiz sur les capitales'
	},

	scope: {
		all: (count, many) => `Les ${num(count)} ${many}`,
		every: (one) => `Chaque ${one}`,
		count: (n, one, many) => plural(n, { one: `${num(n)} ${one}`, other: `${num(n)} ${many}` }),
		allNamed: (count, many) => `Les ${num(count)} ${many}`
	},

	map: {
		world: 'Carte du monde',
		country: 'pays'
	}
};
