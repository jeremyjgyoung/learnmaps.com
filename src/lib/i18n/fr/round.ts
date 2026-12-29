import { atStart, list, num, plural } from '../format.ts';
import type { Messages } from '../index.ts';

const outOf = (right: number, total: number) => `${num(right)} sur ${num(total)}`;

const firstTry = (right: number, total: number) =>
	plural(right, {
		one: `${num(right)} bonne réponse sur ${num(total)} au premier essai`,
		other: `${num(right)} bonnes réponses sur ${num(total)} au premier essai`
	});

const streakIs = (days: number) =>
	plural(days, {
		one: `Votre série est de ${num(days)} jour.`,
		other: `Votre série est de ${num(days)} jours.`
	});

const games = (n: number) => plural(n, { one: `${num(n)} jeu`, other: `${num(n)} jeux` });

const countries = (n: number) => `${num(n)} pays`;

const counted = {
	place: (n: number) => plural(n, { one: `${num(n)} lieu`, other: `${num(n)} lieux` }),
	capital: (n: number) => plural(n, { one: `${num(n)} capitale`, other: `${num(n)} capitales` }),
	flag: (n: number) => plural(n, { one: `${num(n)} drapeau`, other: `${num(n)} drapeaux` })
};

type Due = readonly { skill: keyof typeof counted; n: number }[];

const dueList = (due: Due) => list(due.map((d) => counted[d.skill](d.n)));

const withOutline = (feedback: string, outline: boolean) =>
	outline ? `${feedback} Trouvez le contour qui clignote.` : feedback;

/** "of" before a name or a noun: du Pérou, des Alpes, de l’Iran, de La Havane, d’Oslo, de Lima. */
const de = (name: string) => {
	if (/^le /i.test(name)) return `du ${name.slice(3)}`;
	if (/^les /i.test(name)) return `des ${name.slice(4)}`;
	const elided = /^(?:[aeiouàâäåéèêëîïôöùûüœæ]|ha[ïi]|hel|hiro|hono|hab)/i;
	return elided.test(name) && !/^oua/i.test(name) ? `d’${name}` : `de ${name}`;
};
/** "That is": c’est le Pérou, ce sont les Alpes. */
const cest = (name: string) => (/^les /.test(name) ? `Ce sont ${name}.` : `C’est ${name}.`);

// The nouns of the lands. A double noun gets its article twice: "la province ou le territoire".
const FEMININE = /^(?:entité|unité|province|région|communauté|ville|préfecture)/;
const VOWEL = /^[aeiouéèêîôÉÎO]/i;
const each = (noun: string, form: (word: string) => string) =>
	noun
		.split(/( ou | et )/)
		.map((part, i) => (i % 2 ? part : form(part)))
		.join('');
const fem = (noun: string) => FEMININE.test(noun);
const le = (one: string) =>
	each(one, (n) => (VOWEL.test(n) ? `l’${n}` : `${fem(n) ? 'la' : 'le'} ${n}`));
const quel = (one: string) => each(one, (n) => `${fem(n) ? 'quelle' : 'quel'} ${n}`);
const les = (many: string) => each(many, (n) => `les ${n}`);
/** "one at a time": feminine only when every noun is. */
const oneByOne = (many: string) => (many.split(' et ').every(fem) ? 'une par une' : 'un par un');

export const round: Messages['round'] = {
	settingUp: 'Préparation de votre partie…',

	score: {
		firstTry,
		ring: (value, total) => `${num(value)}/${num(total)}`,
		ringCaption: '1er essai',
		ringLabel: (value, total, caption) => `${outOf(value, total)} ${caption}`
	},

	play: {
		seeResults: 'Voir les résultats',
		next: 'Suivant',
		progress: (answered, total, right) =>
			`Questions avec une réponse\u00a0: ${outOf(answered, total)}. ${firstTry(right, answered)}.`
	},

	results: {
		complete: 'Partie terminée',
		perfect: 'Partie parfaite',
		accuracy: 'Précision',
		percent: (share) => num(share, { style: 'percent', maximumFractionDigits: 0 }),
		time: 'Temps',
		missed: 'À revoir',
		chose: (names) => `Vous avez choisi\u00a0: ${list(names)}.`,
		askedForAnswer: 'Vous avez demandé la réponse.',
		notFirstTry: 'Mauvaise réponse au premier essai.',
		replayMissed: (n) =>
			plural(n, {
				one: `Rejouer avec seulement ${num(n)} mauvaise réponse`,
				other: `Rejouer avec seulement les ${num(n)} mauvaises réponses`
			}),
		again: 'Rejouer'
	},

	setup: {
		games: 'Jeux',
		change: 'Modifiez la partie',
		kept: 'Le site garde vos choix.',
		where: 'Où',
		everywhere: 'Partout',
		places: counted.place,
		whichPlaces: 'Quels lieux',
		countriesOnly: 'Pays seulement',
		countriesOnlyDetail: 'Membres de l’ONU, observateurs à l’ONU, Taïwan et Kosovo',
		withTerritories: 'Avec les territoires',
		addsSuchAs: (n, examples) =>
			`Ajoute ${num(n)} territoires, par exemple\u00a0: ${list(examples)}.`,
		adds: (n, names) =>
			plural(n, {
				one: `Ajoute ${num(n)} territoire\u00a0: ${list(names)}.`,
				other: `Ajoute ${num(n)} territoires\u00a0: ${list(names)}.`
			}),
		noTerritories: 'Il n’y a aucun territoire ici.',
		length: (n) => num(n),
		all: 'Tous',
		detail: (detail) => `: ${detail}`
	},

	after: {
		playLeaderboardRound: 'Jouer la partie classée',
		countsForLeaderboard: 'Votre score compte pour le classement.',
		leaderboardRound: 'Partie classée',
		score: (right, total, time) => `${outOf(right, total)} en ${time}.`,
		sendToFriend: 'Envoyez le lien à un ami. Votre ami reçoit les mêmes questions.',
		challengeFriend: 'Défier un ami',
		anotherLeaderboardRound: 'Jouer une autre partie classée',
		challenge: 'Défi',
		friendScore: (name, right, total, time) =>
			`${name || 'Votre ami'} a eu un score de ${outOf(right, total)} en ${time}.`,
		yourScore: (right, total, time) =>
			`Vous avez eu un score de ${outOf(right, total)} en ${time}.`,
		youWin: 'Vous gagnez.',
		theyWin: 'Votre ami gagne cette fois.',
		tie: 'Égalité.',
		sendScoreBack: 'Envoyer votre score à votre ami',
		shareWords: (right, total, game) =>
			`Mon score au jeu «\u00a0${game}\u00a0» sur Learn Maps est de ${outOf(right, total)}. Pouvez-vous avoir un meilleur score\u00a0?`,
		todayKept: 'Votre score d’aujourd’hui est au classement.',
		bestThisWeek: 'C’est votre meilleur score de la semaine.',
		seeLeaderboard: 'Voir le classement',
		firstTryCounts: 'Seul votre premier essai d’aujourd’hui compte.',
		notBest:
			'Ce n’est pas votre meilleur score de la semaine. Votre score précédent reste au classement.',
		notSent: 'Le site n’a pas pu envoyer ce score au classement.',
		signIn: 'Se connecter pour mettre vos scores au classement'
	},

	daily: {
		kicker: (day) => `Le jeu du jour · jour ${num(day)}`,
		streak: streakIs,
		tomorrow: (game) => `Le jeu de demain est «\u00a0${game}\u00a0».`,
		share: 'Partager',
		linkCopied: 'Le lien est copié. Collez-le où vous voulez.',
		resultCopied: 'Le résultat est copié.',
		notCopied: 'Ce navigateur ne peut pas copier le résultat.',
		done: (right, total, days) => `Terminé. ${firstTry(right, total)}. ${streakIs(days)}`,
		continueStreak: (about, days) =>
			plural(days, {
				one: `${about} Continuez votre série de ${num(days)} jour.`,
				other: `${about} Continuez votre série de ${num(days)} jours.`
			}),
		result: (o) =>
			[
				`Learn Maps · jour ${num(o.day)} · ${o.game}`,
				`${o.squares} ${firstTry(o.right, o.total)}`,
				plural(o.streak, {
					one: `Série\u00a0: ${num(o.streak)} jour`,
					other: `Série\u00a0: ${num(o.streak)} jours`
				})
			].join('\n'),
		today: 'Aujourd’hui',
		todayDone: 'Aujourd’hui · terminé'
	},

	share: {
		button: 'Partager',
		copied: 'Le lien est copié.',
		notCopied: 'Ce navigateur ne peut pas copier le lien.',

		cards: {
			site: {
				kicker: (n) => `Atlas · leçons · ${games(n)}`,
				title: 'Apprenez le monde sur une carte',
				line: 'Chaque pays, son drapeau, sa capitale, ses chiffres. Testez-vous.'
			},
			play: {
				kicker: (n) => `Jouer · ${games(n)}`,
				title: 'Choisissez un jeu',
				line: 'Drapeaux, capitales, frontières, formes. Un nouveau jeu par jour.'
			},
			pages: {
				learn: {
					kicker: 'Apprendre',
					title: 'Apprenez les pays',
					line: 'Apprenez un continent à la fois, et un pays à la fois.'
				},
				review: {
					kicker: 'Jouer',
					title: 'Révision',
					line: 'Révision pose de nouveau ce que vous ne savez pas encore.'
				},
				leaderboard: {
					kicker: 'Jouer',
					title: 'Classement',
					line: 'Le jeu du jour, les séries les plus longues, les meilleures parties.'
				},
				compare: {
					kicker: 'Atlas',
					title: 'Deux chiffres',
					line: 'Chaque pays est un point. Deux chiffres donnent sa position.'
				},
				trueSize: {
					kicker: 'Atlas',
					title: 'Taille réelle',
					line: 'Faites glisser un pays au nord ou au sud. Voyez la carte l’étirer.'
				},
				projections: {
					kicker: 'Atlas',
					title: 'Projections',
					line: 'Quatre façons de dessiner le même monde, et ce que chacune étire.'
				},
				sources: {
					kicker: 'Learn Maps',
					title: 'Sources et licences',
					line: 'Les sources des cartes et des chiffres.'
				},
				privacy: {
					kicker: 'Learn Maps',
					title: 'Confidentialité',
					line: 'Ce que le site garde, et comment vous pouvez le supprimer.'
				},
				terms: {
					kicker: 'Learn Maps',
					title: 'Conditions',
					line: 'Les conditions d’utilisation du site, en mots simples.'
				}
			},
			atlasKicker: (group) => `Atlas · ${group}`,
			learnKicker: (n) => `Apprendre · ${countries(n)}`,
			learnLine: 'Voyez ses pays un par un. Testez-vous ensuite.',
			quizKicker: (quiz, n) => `${quiz} · ${countries(n)}`,
			quizLine: 'Trouvez chaque pays sur la carte, ou nommez le pays en surbrillance.',
			gameKicker: (group) => `Jouer · ${group}`,
			landLearnKicker: (count, many) => `Apprendre · ${num(count)} ${many}`,
			landLearnTitle: (many, the) => `${atStart(les(many))} ${de(the)}`,
			landLearnLine: (many) => `Voyez ${les(many)} ${oneByOne(many)}.`,
			landLine: (tagline) => `${tagline}.`,
			countryKicker: (continent) => `${continent} · pays`,
			territoryKicker: (continent) => `${continent} · territoire`,
			placeLine: (capital) =>
				capital
					? `Capitale\u00a0: ${capital}. Son drapeau, ses voisins et ses chiffres sont sur la carte.`
					: 'Son drapeau, ses voisins et ses chiffres sont sur la carte.',
			scoreKicker: (game) => `${game || 'Learn Maps'} · défi`,
			scoreTitle: (right, total) => `Mieux que ${outOf(right, total)}\u00a0?`,
			scoreTitleAt: (right, total, game) =>
				`Pouvez-vous avoir un meilleur score que ${outOf(right, total)} ${game ? `au jeu «\u00a0${game}\u00a0»` : 'sur Learn Maps'}\u00a0?`,
			scoreLine: (name, right, total, time) =>
				`${name || 'Un ami'} a eu ${outOf(right, total)} en ${time}. Répondez aux mêmes questions.`,
			scoreLinePlay: (name, right, total, time) =>
				`${name || 'Un ami'} a eu un score de ${outOf(right, total)} en ${time}. Jouez la même partie.`
		}
	},

	review: {
		title: 'Révision',
		count: counted,
		link: (due) => `${dueList(due)} à revoir`,
		dueToday: (due) => `${dueList(due)} à revoir aujourd’hui`,
		nothingDue: 'Rien à revoir aujourd’hui',
		loading: 'Recherche des questions à revoir aujourd’hui…',
		how: (gaps) =>
			'Si vous n’avez pas la bonne réponse au premier essai dans un jeu, la question est posée de nouveau dans Révision le lendemain. ' +
			`Chaque fois que vous avez la bonne réponse au premier essai, la question est posée de nouveau plus tard\u00a0: après ${list(gaps.map((g) => num(g)))} jours. ` +
			'Après cela, vous connaissez la réponse.',
		start: (skill, n, total) =>
			n < total
				? `Commencer\u00a0: ${num(n)} sur ${counted[skill](total)}`
				: `Commencer\u00a0: ${counted[skill](n)}`,
		playGame: 'Jouer à un jeu',
		later: 'À revoir plus tard',
		tomorrow: (n) =>
			plural(n, { one: `${num(n)} question demain`, other: `${num(n)} questions demain` }),
		thisWeek: (n) =>
			plural(n, {
				one: `${num(n)} question plus tard cette semaine`,
				other: `${num(n)} questions plus tard cette semaine`
			}),
		afterThisWeek: (n) =>
			plural(n, {
				one: `${num(n)} question après cette semaine`,
				other: `${num(n)} questions après cette semaine`
			}),
		doneKicker: 'Révision · terminé',
		backToPlay: 'Revenir à «\u00a0Jouer\u00a0»',
		progress: (n, total) => `Révision · ${outOf(n, total)}`,
		quit: 'Quitter',
		find: (name) => `Trouvez ${name}`,
		findHow: (one) =>
			`Choisissez ${le(one)} sur la carte. Avec un clavier, appuyez sur Tab pour vous déplacer et sur Entrée pour choisir.`,
		capitalOf: (name) => `Quelle est la capitale ${de(name)}\u00a0?`,
		whoseFlag: 'Quel lieu a ce drapeau\u00a0?',
		flagAlt: 'Le drapeau à nommer',
		whichHighlighted: (one) => `${atStart(quel(one))} est en surbrillance\u00a0?`,

		feedback: {
			capital: (city, name) => `Bonne réponse. ${city} est la capitale ${de(name)}.`,
			flag: (name) => `Bonne réponse. C’est le drapeau ${de(name)}.`,
			placeWithCapital: (name, capital) =>
				`Bonne réponse. ${cest(name)} Capitale\u00a0: ${capital}.`,
			place: (name) => `Bonne réponse. ${cest(name)}`,
			// The name comes with no article, so it stands before a colon.
			notThat: (name) => `${name}\u00a0: mauvaise réponse. Réessayez.`,
			close: (chosen, target, outline) =>
				withOutline(`Presque. Vous avez choisi ${chosen}, un voisin ${de(target)}.`, outline),
			notCorrect: (chosen, outline) => withOutline(`Mauvaise réponse. ${cest(chosen)}`, outline)
		}
	},

	playPage: {
		title: 'Jouer',
		games,
		leaderboard: 'Classement',
		heading: 'Choisissez un jeu',
		again: 'Rejouer',
		land: (count, many, n) => `${num(count)} ${many} · ${games(n)}`
	},

	motion: {
		label: 'Mouvement',
		levels: { smooth: 'Fluide', slow: 'Très lent', off: 'Aucun' }
	},

	picker: {
		world: 'Le monde',
		seen: (seen, total) => `Vu\u00a0: ${outOf(seen, total)}`,
		topSeen: (top, seen, total) => `Les ${num(top)} premiers · vu\u00a0: ${outOf(seen, total)}`
	},

	related: {
		heading: 'Essayez dans un jeu'
	}
};
