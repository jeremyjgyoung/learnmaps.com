import { atStart, list, num, plural } from '../format.ts';
import type { Messages } from '../index.ts';

/** "of" before a name: du Pérou, des Alpes, de l’Iran, de La Havane, d’Oslo, de Lima. */
const de = (name: string) => {
	if (/^le\s/i.test(name)) return `du ${name.slice(3)}`;
	if (/^les\s/i.test(name)) return `des ${name.slice(4)}`;
	const elided = /^(?:[aeiouàâäåéèêëîïôöùûüœæ]|ha[ïi]|hel|hiro|hono|hab)/i;
	return elided.test(name) && !/^oua/i.test(name) ? `d’${name}` : `de ${name}`;
};
/** "That is": C’est le Pérou. Ce sont les Alpes. */
const cest = (name: string) => (/^les /.test(name) ? `Ce sont ${name}.` : `C’est ${name}.`);
/** "goes": va le Pérou, vont les Pays-Bas. */
const va = (name: string) => (/^les /.test(name) ? `vont ${name}` : `va ${name}`);

// The nouns of the units and features. A double noun gets the word twice: "la province ou
// le territoire", "les provinces et les territoires".
const FEMININE = /^(?:entité|unité|province|région|communauté|ville|préfecture|chaîne|mer)/;
const VOWEL = /^[aeiouéèêîôÉÎO]/i;
const each = (noun: string, form: (word: string) => string) =>
	noun
		.split(/( ou | et )/)
		.map((part, i) => (i % 2 ? part : form(part)))
		.join('');
const fem = (noun: string) => FEMININE.test(noun);
const un = (one: string) => each(one, (n) => `${fem(n) ? 'une' : 'un'} ${n}`);
const dun = (one: string) => each(one, (n) => `${fem(n) ? 'd’une' : 'd’un'} ${n}`);
const the = (n: string) => (VOWEL.test(n) ? `l’${n}` : `${fem(n) ? 'la' : 'le'} ${n}`);
const le = (one: string) => each(one, the);
const du = (one: string) => each(one, (n) => de(the(n)));
const cela = (n: string) => `${fem(n) ? 'cette' : VOWEL.test(n) ? 'cet' : 'ce'} ${n}`;
const ce = (one: string) => each(one, cela);
const dece = (one: string) => each(one, (n) => `de ${cela(n)}`);
const son = (one: string) => each(one, (n) => `${fem(n) && !VOWEL.test(n) ? 'sa' : 'son'} ${n}`);
const quel = (one: string) => each(one, (n) => `${fem(n) ? 'quelle' : 'quel'} ${n}`);
const dequel = (one: string) => each(one, (n) => `de ${fem(n) ? 'quelle' : 'quel'} ${n}`);
const aucunAutre = (one: string) => each(one, (n) => `${fem(n) ? 'aucune' : 'aucun'} autre ${n}`);
const les = (many: string) => each(many, (n) => `les ${n}`);

/** A choice inside a line. Only its first letter goes small: "nommer l’État". */
const lower = (text: string) => text.charAt(0).toLowerCase() + text.slice(1);

const neighbours = (n: number) =>
	n === 0 ? 'Aucun voisin.' : `Nombre de voisins\u00a0: ${num(n)}.`;

const days = (n: number) => plural(n, { one: `${num(n)} jour`, other: `${num(n)} jours` });

const players = (n: number) => plural(n, { one: `${num(n)} joueur`, other: `${num(n)} joueurs` });

const guesses = (n: number) =>
	plural(n, {
		one: `${num(n)} proposition restante`,
		other: `${num(n)} propositions restantes`
	});

const firstTry = (correct: number, total: number) =>
	plural(correct, {
		one: `${num(correct)} bonne réponse sur ${num(total)} au premier essai`,
		other: `${num(correct)} bonnes réponses sur ${num(total)} au premier essai`
	});

export const quiz: Messages['quiz'] = {
	noun: {
		country: 'pays',
		territory: 'territoire',
		place: 'lieu'
	},

	setup: {
		where: 'Où',
		questionType: 'Type de question',
		howToAnswer: 'Comment répondre',
		level: 'Niveau',
		questionCount: 'Nombre de questions',
		shapeCount: 'Nombre de formes',
		pieceCount: 'Nombre de pièces',
		startQuestions: (count) =>
			plural(count, {
				one: `Commencer\u00a0: ${num(count)} question`,
				other: `Commencer\u00a0: ${num(count)} questions`
			}),
		startShapes: (count) =>
			plural(count, {
				one: `Commencer\u00a0: ${num(count)} forme`,
				other: `Commencer\u00a0: ${num(count)} formes`
			}),
		noShapes: 'Ce choix n’a aucune forme',
		startPieces: (count) =>
			plural(count, {
				one: `Commencer\u00a0: ${num(count)} pièce`,
				other: `Commencer\u00a0: ${num(count)} pièces`
			}),
		summary: (where, choice) => `${where} · ${lower(choice)}`,
		summaryWithLevel: (where, level, mode) => `${where} · ${lower(level)} · ${lower(mode)}`
	},

	play: {
		question: (n, total, where) => `Question ${num(n)} sur ${num(total)} · ${where}`,
		whereAndChoice: (where, choice) => `${where}, ${choice}`,
		complete: (game, where) => `${game} · ${where} · terminé`,
		quit: 'Quitter',
		changeGame: 'Modifier le jeu',
		showAnswer: 'Afficher la réponse',
		preparingToday: 'Le site prépare le jeu du jour.',
		learnUnits: (many) => `Apprendre ${les(many)}`
	},

	find: {
		title: (game, where) => `${game}\u00a0: ${where}`,
		about:
			'Trouvez chaque pays sur la carte, ou nommez le pays en surbrillance. Après une mauvaise réponse, la question est posée de nouveau dans Révision.',
		aboutLand: (one, land) =>
			`Trouvez chaque ${one} sur la carte ${de(land)}, ou nommez ${le(one)} en surbrillance. Après une mauvaise réponse, la question est posée de nouveau dans Révision.`,
		types: {
			find: 'Trouver sur la carte',
			name: 'Nommer le pays',
			mix: 'Mixte'
		},
		nameUnit: (one) => `Nommer ${le(one)}`,
		findDetail: (example) =>
			`Par exemple\u00a0: «\u00a0Trouvez ${example}\u00a0». Choisissez le pays sur la carte.`,
		// The example of a land already has its article: "la Hesse".
		findDetailLand: (example, one) =>
			`Par exemple\u00a0: «\u00a0Trouvez ${example}\u00a0». Choisissez ${le(one)} sur la carte.`,
		nameDetail: 'Un pays est en surbrillance. Choisissez son nom.',
		nameDetailLand: (one) => `${atStart(un(one))} est en surbrillance. Choisissez son nom.`,
		mixDetail: 'Le jeu pose les deux types de question, l’un après l’autre.',
		findPlace: (name) => `Trouvez ${name}`,
		chooseOnMap:
			'Choisissez le pays sur la carte. Avec un clavier, appuyez sur Tab pour vous déplacer et sur Entrée pour choisir.',
		chooseOnMapLand: (one) =>
			`Choisissez ${le(one)} sur la carte. Avec un clavier, appuyez sur Tab pour vous déplacer et sur Entrée pour choisir.`,
		whichHighlighted: 'Quel pays est en surbrillance\u00a0?',
		whichHighlightedLand: (one) => `${atStart(quel(one))} est en surbrillance\u00a0?`,
		correct: (name, capital) => `Bonne réponse. ${cest(name)} Capitale\u00a0: ${capital}.`,
		correctNoCapital: (name) => `Bonne réponse. ${cest(name)}`,
		notCorrectName: (name) => `${name}\u00a0: mauvaise réponse. Réessayez.`,
		notCorrect: (chosen) => `Mauvaise réponse. ${cest(chosen)}`,
		notCorrectShown: (chosen) =>
			`Mauvaise réponse. ${cest(chosen)} Trouvez le contour qui clignote.`,
		close: (chosen, target) => `Presque. Vous avez choisi ${chosen}, un voisin ${de(target)}.`,
		closeShown: (chosen, target) =>
			`Presque. Vous avez choisi ${chosen}, un voisin ${de(target)}. Trouvez le contour qui clignote.`,
		learnContinent: (continent) => `Apprendre l’${continent}`,
		changeQuiz: 'Modifier le quiz',
		preparing: 'Le site prépare votre quiz.'
	},

	shapes: {
		about:
			'Le jeu montre un contour, sans carte autour. Rien ne montre sa taille. Donnez son nom. La carte montre ensuite sa position.',
		aboutLand: (one) =>
			`Le jeu montre le contour ${dun(one)}, sans carte autour. Rien ne montre sa taille. Donnez son nom. La carte montre ensuite sa position.`,
		modes: {
			type: 'Taper le nom',
			pick: 'Choisir parmi 4'
		},
		modeDetails: {
			type: 'Vous recevez un indice après chaque mauvaise proposition.',
			pick: 'C’est plus facile. Un des 4 noms est le bon.'
		},
		levels: {
			easy: 'Facile',
			medium: 'Moyen',
			hard: 'Difficile',
			all: 'Tous'
		},
		levelDetails: {
			easy: 'Les plus grands pays et les formes que la plupart des personnes connaissent.',
			medium: 'Les pays de taille moyenne et les formes faciles à reconnaître.',
			hard: 'Les petits pays et les formes qui ne sont pas faciles à reconnaître.',
			all: 'Toutes les formes.'
		},
		allLevels: 'tous les niveaux',
		shape: (n, total, where) => `Forme ${num(n)} sur ${num(total)} · ${where}`,
		whichCountry: 'Quel est ce pays\u00a0?',
		whichPlace: 'Quel est ce lieu\u00a0?',
		whichUnit: (one) => `${fem(one) ? 'Quelle' : 'Quel'} est ${ce(one)}\u00a0?`,
		lastGuess: 'Dernière proposition',
		guessesLeft: guesses,
		wrongGuesses: 'Mauvaises propositions',
		hints: 'Indices',
		correct: (name, capital) => `Bonne réponse. ${cest(name)} Capitale\u00a0: ${capital}.`,
		correctNoCapital: (name) => `Bonne réponse. ${cest(name)}`,
		answer: (name, capital) => `La réponse\u00a0: ${name}. Capitale\u00a0: ${capital}.`,
		answerNoCapital: (name) => `La réponse\u00a0: ${name}.`,
		notCorrect: (name) => `${name}\u00a0: mauvaise réponse.`,
		close: (name) => `Presque. ${name}\u00a0: mauvaise réponse. C’est un voisin de la réponse.`,
		hintContinent: 'Continent',
		hintStatus: 'Statut',
		hintRegion: 'Région',
		hintNeighbours: 'Voisins',
		hintCapital: 'Capitale',
		noNeighbours: 'Aucun voisin',
		noOtherUnit: (one) => atStart(aucunAutre(one)),
		neighbours: (names) => list(names),
		neighboursAndMore: (names, more) =>
			plural(more, {
				one: `${names.join(', ')} et ${num(more)} autre`,
				other: `${names.join(', ')} et ${num(more)} autres`
			})
	},

	capitals: {
		about:
			'Ce jeu a 3 modes. Vous nommez la capitale d’un pays, vous nommez le pays d’une capitale, ou vous placez un repère sur une capitale sur la carte. Après une mauvaise réponse, la question est posée de nouveau dans Révision.',
		aboutLand: (one) =>
			`Ce jeu a 3 modes. Vous nommez la capitale ${dun(one)}, vous nommez ${le(one)} d’une capitale, ou vous placez un repère sur une capitale sur la carte. Après une mauvaise réponse, la question est posée de nouveau dans Révision.`,
		modes: {
			capital: 'Nommer la capitale',
			country: 'Nommer le pays',
			pin: 'Placer un repère sur la capitale'
		},
		modesLand: () => ({ capital: 'Nommer la capitale', pin: 'Placer un repère sur la capitale' }),
		nameUnit: (one) => `Nommer ${le(one)}`,
		capitalDetail: 'Un pays est en surbrillance. Choisissez sa capitale.',
		capitalDetailLand: (one) => `${atStart(un(one))} est en surbrillance. Choisissez sa capitale.`,
		countryDetail: 'La question donne une capitale. Choisissez son pays.',
		countryDetailLand: (one) => `La question donne une capitale. Choisissez ${son(one)}.`,
		pinDetail: (km) =>
			`Placez un repère sur la carte, à ${num(km)}\u00a0km ou moins de la capitale.`,
		pinDetailLand: (km) =>
			`Placez un repère sur la carte, à ${num(km)}\u00a0km ou moins de la capitale.`,
		whatCapital: (place) => `Quelle est la capitale ${de(place)}\u00a0?`,
		whichCountry: (city) => `${city} est la capitale de quel pays\u00a0?`,
		whichUnit: (city, one) => `${city} est la capitale ${dequel(one)}\u00a0?`,
		whereIs: (city) => `Où se trouve ${city}\u00a0?`,
		pinHelp: (place, km) =>
			`C’est la capitale ${de(place)}. La carte montre le contour ${de(place)}. Choisissez la position de la capitale sur la carte. Un repère à ${num(km)}\u00a0km ou moins est une bonne réponse. Ce mode demande une souris ou un écran tactile.`,
		correct: (city, place) => `Bonne réponse. ${city} est la capitale ${de(place)}.`,
		notCorrect: (choice) => `${choice}\u00a0: mauvaise réponse. Réessayez.`,
		pinCorrect: (distance, city) => `Bonne réponse. Votre repère est à ${distance} ${de(city)}.`,
		pinNotCorrect: (distance, city) =>
			`Mauvaise réponse. Votre repère est à ${distance} ${de(city)}.`,
		km: (km) => `${num(km)}\u00a0km`,
		shown: (city) => `La carte montre la position ${de(city)}.`,
		cityAndPlace: (city, place) => `${city}, ${place}`,
		youChose: (names) => `Vous avez choisi\u00a0: ${list(names)}.`,
		askedForAnswer: 'Vous avez demandé la réponse.',
		pinTooFar: 'Votre repère était trop loin.'
	},

	flags: {
		about:
			'Ce jeu a 2 modes. Vous nommez le pays d’un drapeau, ou vous choisissez le drapeau d’un pays parmi 4 drapeaux. Les autres choix viennent des voisins du pays, donc certains choix se ressemblent. Après une mauvaise réponse, la question est posée de nouveau dans Révision.',
		modes: {
			flag: 'Nommer le pays',
			country: 'Choisir le drapeau'
		},
		modeDetails: {
			flag: 'Le jeu montre un drapeau. Choisissez son pays.',
			country: 'Un pays est en surbrillance. Choisissez son drapeau.'
		},
		whoseFlag: 'Quel lieu a ce drapeau\u00a0?',
		whichFlag: (place) => `Quel est le drapeau ${de(place)}\u00a0?`,
		flagToName: 'Le drapeau à nommer',
		flagNumber: (n) => `Drapeau ${num(n)}`,
		flagOf: (place) => `Drapeau ${de(place)}`,
		correct: (place) => `Bonne réponse. C’est le drapeau ${de(place)}.`,
		notCorrectName: (name) => `${name}\u00a0: mauvaise réponse. Réessayez.`,
		notCorrectFlag: (place) => `Mauvaise réponse. C’est le drapeau ${de(place)}. Réessayez.`
	},

	jigsaw: {
		about:
			'Le plateau montre un continent sans aucun pays à sa place. Le jeu vous donne les pays un par un, chacun à sa taille réelle. Faites glisser chaque pays à sa place. Le jeu n’utilise pas les pays trop petits pour être déplacés.',
		aboutLand: (land, many) =>
			`Le plateau montre ${land}, sans ${les(many)}. Le jeu vous donne ${les(many)}, une pièce à la fois. Chaque pièce a sa taille réelle sur la carte. Faites glisser chaque pièce à sa place.`,
		levels: {
			easy: 'Facile',
			hard: 'Difficile'
		},
		levelDetails: {
			easy: 'Le plateau montre les frontières.',
			hard: 'Le plateau est une seule forme, sans frontières.'
		},
		piece: (n, total, where) => `Pièce ${num(n)} sur ${num(total)} · ${where}`,
		whereGoes: (name) => `Où ${va(name)}\u00a0?`,
		whereGo: (name) => `Où ${va(name)}\u00a0?`,
		how: 'Faites glisser la pièce à sa place sur le plateau. Avec un clavier, appuyez sur les flèches pour déplacer la pièce et sur Entrée pour la lâcher.',
		putForMe: 'Mettre la pièce à sa place',
		board: 'Plateau du puzzle',
		loosePiece: (name) =>
			`${name}, une pièce qui n’est pas à sa place. Faites-la glisser à sa place. Avec un clavier, appuyez sur les flèches pour la déplacer et sur Entrée pour la lâcher.`,
		loading: 'Le site prépare le plateau.',
		failed: 'Le plateau ne s’est pas chargé. Rechargez la page.',
		correct: (name) => `Bonne réponse. Pièce à sa place\u00a0: ${name}.`,
		notCorrect: 'Mauvaise réponse. Réessayez.',
		notCorrectOutlined: 'Mauvaise réponse. Le contour montre la bonne place.',
		positionOf: (name) => `Voici la place ${de(name)}.`,
		putForYou: 'Le jeu a mis la pièce à sa place.',
		notFirstTry: 'Mauvaise réponse au premier essai.',
		towards: {
			north: 'La bonne place est au nord de la pièce.',
			'north-east': 'La bonne place est au nord-est de la pièce.',
			east: 'La bonne place est à l’est de la pièce.',
			'south-east': 'La bonne place est au sud-est de la pièce.',
			south: 'La bonne place est au sud de la pièce.',
			'south-west': 'La bonne place est au sud-ouest de la pièce.',
			west: 'La bonne place est à l’ouest de la pièce.',
			'north-west': 'La bonne place est au nord-ouest de la pièce.'
		}
	},

	map: {
		zoomIn: 'Zoom avant',
		zoomOut: 'Zoom arrière',
		reset: 'Réinitialiser',
		loading: 'Le site dessine la carte.',
		failed: 'La carte ne s’est pas chargée. Rechargez la page.',
		noData: 'Aucune donnée',
		nameAndFigure: (name, figure) => `${name} · ${figure}`,
		nameAndFigureHeard: (name, figure) => `${name}, ${figure}`,
		aUnit: (one) => atStart(un(one)),
		aFeature: 'Un élément géographique',
		outlineToName: (one) => `Contour ${du(one)} à nommer`,
		outlineLoading: 'Le site dessine le contour.',
		outlineFailed: 'Le contour ne s’est pas chargé. Rechargez la page.'
	},

	guessBox: {
		typeCountry: 'Tapez le nom d’un pays',
		typeUnit: (one) => `Tapez le nom ${dun(one)}`,
		yourGuess: 'Votre proposition',
		yourAnswer: 'Votre réponse',
		guessLabel: (one) => `Votre proposition\u00a0: le nom ${dun(one)}`,
		matches: 'Noms qui correspondent',
		noMatch: 'Aucun nom ne correspond.',
		matchCount: (count) =>
			count === 0
				? 'Aucun nom ne correspond.'
				: plural(count, {
						one: `${num(count)} nom correspond.`,
						other: `${num(count)} noms correspondent.`
					})
	},

	spoken: {
		seconds: (s) => plural(s, { one: `${num(s)} seconde`, other: `${num(s)} secondes` }),
		minutes: (min) => plural(min, { one: `${num(min)} minute`, other: `${num(min)} minutes` }),
		minutesSeconds: (min, s) =>
			`${plural(min, { one: `${num(min)} minute`, other: `${num(min)} minutes` })} ${plural(s, { one: `${num(s)} seconde`, other: `${num(s)} secondes` })}`,
		timeLeft: (time) => `Temps restant\u00a0: ${time}`,
		secondsLeft: (s) =>
			plural(s, {
				one: `Il reste ${num(s)} seconde.`,
				other: `Il reste ${num(s)} secondes.`
			}),
		outOf: (correct, total) => `${num(correct)} sur ${num(total)}`,
		firstTry,
		roundOver: (heading, correct, total) => `${heading}. ${firstTry(correct, total)}.`,
		namingOver: (heading, named, total) =>
			`${heading}. Vous en avez nommé ${num(named)} sur ${num(total)}.`,
		unnamedInRegion: (region, one, n, total) =>
			`${region}\u00a0: ${one} ${num(n)} sur ${num(total)}, d’ouest en est`,
		unnamed: (one, n, total) => `${atStart(one)} ${num(n)} sur ${num(total)}, d’ouest en est`,
		unnamedInRegionPulses: (region, one, n, total) =>
			`${region}\u00a0: ${one} ${num(n)} sur ${num(total)}, d’ouest en est. Le contour ${dece(one)} clignote.`,
		unnamedPulses: (one, n, total) =>
			`${atStart(one)} ${num(n)} sur ${num(total)}, d’ouest en est. Le contour ${dece(one)} clignote.`,
		highlightedInRegion: (one, region, count) =>
			`${atStart(le(one))} en surbrillance se trouve dans cette région\u00a0: ${region}. ${neighbours(count)}`,
		highlighted: (one, count) => `Voici ${le(one)} en surbrillance. ${neighbours(count)}`,
		namedFeature: (name, kind) => `${name}, ${kind}`,
		highlightedFeatureInRegion: (kind, region) =>
			`${atStart(le(kind))} en surbrillance se trouve dans cette région\u00a0: ${region}.`,
		highlightedFeature: (kind, n, total) =>
			`${atStart(le(kind))} en surbrillance a le numéro ${num(n)} sur ${num(total)}, d’ouest en est.`,
		mapChoosePlace: (title, one) => `${title}. Choisissez ${un(one)}.`,
		mapChooseFeature: (title) => `${title}. Choisissez un élément géographique.`,
		mapChoosePosition: (title) =>
			`${title}. Choisissez une position avec une souris ou un écran tactile.`,
		hint: (label, value) => `Indice. ${label}\u00a0: ${value}.`,
		hintAndGuesses: (label, value, left) => `Indice. ${label}\u00a0: ${value}. ${guesses(left)}.`,
		letterHint: (hint) => `Indice. ${hint}.`,
		guessesLeft: (left) => `${guesses(left)}.`,
		livesLeft: (left) =>
			plural(left, { one: `${num(left)} vie restante.`, other: `${num(left)} vies restantes.` }),
		sortPieceOut: (name) => `${name}, sans position`,
		sortPieceAt: (name, position) => `${name}, position ${num(position)}`,
		boardToday: (count) => `Classement du jour\u00a0: ${players(count)}.`,
		boardStreaks: (count) => `Classement des séries\u00a0: ${players(count)}.`,
		boardWeek: (game, count) => `«\u00a0${game}\u00a0», cette semaine\u00a0: ${players(count)}.`,
		boardAllTime: (game, count) =>
			`«\u00a0${game}\u00a0», depuis le début\u00a0: ${players(count)}.`,
		rowStreak: (rank, name, streak) =>
			`Rang ${num(rank)}\u00a0: ${name}. Série\u00a0: ${days(streak)}.`,
		rowStreakMine: (rank, name, streak) =>
			`Rang ${num(rank)}\u00a0: ${name} (vous). Série\u00a0: ${days(streak)}.`,
		rowScore: (rank, name, correct, total) =>
			`Rang ${num(rank)}\u00a0: ${name}. Score\u00a0: ${num(correct)} sur ${num(total)}.`,
		rowScoreMine: (rank, name, correct, total) =>
			`Rang ${num(rank)}\u00a0: ${name} (vous). Score\u00a0: ${num(correct)} sur ${num(total)}.`,
		rowTimed: (rank, name, correct, total, time) =>
			`Rang ${num(rank)}\u00a0: ${name}. Score\u00a0: ${num(correct)} sur ${num(total)}. Temps\u00a0: ${time}.`,
		rowTimedMine: (rank, name, correct, total, time) =>
			`Rang ${num(rank)}\u00a0: ${name} (vous). Score\u00a0: ${num(correct)} sur ${num(total)}. Temps\u00a0: ${time}.`
	}
};
