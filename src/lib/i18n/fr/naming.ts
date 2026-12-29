import { atStart, num, plural } from '../format.ts';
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
/** "Where is": Où se trouve le Nil ? Où se trouvent les Alpes ? */
const ou = (name: string) =>
	/^les /.test(name) ? `Où se trouvent ${name}\u00a0?` : `Où se trouve ${name}\u00a0?`;

// The kinds of feature. "chaîne de montagnes" and "mer" are feminine.
const fem = (kind: string) => /^(?:chaîne|mer)/.test(kind);
const un = (kind: string) => `${fem(kind) ? 'une' : 'un'} ${kind}`;
const ce = (kind: string) =>
	`${fem(kind) ? 'cette' : /^[aeiouéèêîô]/i.test(kind) ? 'cet' : 'ce'} ${kind}`;
const quel = (kind: string) => `${fem(kind) ? 'Quelle' : 'Quel'} ${kind}`;

/** A choice inside a line. Only its first letter goes small. */
const small = (text: string) => text.charAt(0).toLowerCase() + text.slice(1);

const startsWith = (first: string, letters: number, words: number) => {
	const size = plural(letters, {
		one: `${num(letters)} lettre`,
		other: `${num(letters)} lettres`
	});
	return words > 1
		? `Le nom commence par ${first}. Il a ${size} en ${num(words)} mots.`
		: `Le nom commence par ${first}. Il a ${size}.`;
};

const elements = (n: number) =>
	plural(n, { one: `${num(n)} élément`, other: `${num(n)} éléments` });

const places = (n: number) => plural(n, { one: `${num(n)} lieu`, other: `${num(n)} lieux` });

/** "You named 8 of 10." `en` keeps the participle the same for places, capitals and features. */
const youNamed = (named: number, total: number) =>
	`Vous en avez nommé ${num(named)} sur ${num(total)}.`;

export const naming: Messages['naming'] = {
	kicker: (game, choices) => `${game} · ${choices.join(', ')}`,
	kickerResults: (game, choices) => `${game} · ${choices.join(', ')} · terminé`,
	summary: (where, choices) => [where, ...choices.map(small)].join(' · '),
	changeGame: 'Modifier le jeu',
	clock: (minutes, seconds) => `${num(minutes)}:${num(seconds, { minimumIntegerDigits: 2 })}`,

	setup: {
		about:
			'Tapez le nom de chaque lieu jusqu’à ce que la carte soit remplie. Choisissez un lieu sur la carte, puis tapez son nom. Les choix ci-dessous changent l’ordre des lieux, ce que vous tapez et ce qui termine la partie.',
		start: (n) => `Commencer\u00a0: ${places(n)}`,
		noPlaces: 'Ce choix n’a aucun lieu',

		order: 'Ordre des lieux',
		orders: {
			pick: {
				name: 'Vous choisissez',
				detail: 'Choisissez un lieu sur la carte, puis tapez son nom.'
			},
			any: {
				name: 'Ordre libre',
				detail:
					'Tapez les noms dans n’importe quel ordre. La carte colore chaque lieu quand vous tapez son nom.'
			},
			next: {
				name: 'Un par un',
				detail: 'La carte met un lieu en surbrillance, puis le lieu suivant.'
			},
			chain: {
				name: 'Voisins',
				detail:
					'Vous pouvez choisir seulement les voisins des lieux terminés. Les îles viennent en dernier.'
			},
			flag: {
				name: 'Par drapeau',
				detail:
					'Le jeu montre un drapeau. Quand vous nommez le lieu de ce drapeau, la carte colore ce lieu.'
			}
		},

		what: 'Ce que vous tapez',
		whats: {
			country: { name: 'Noms', detail: 'Tapez le nom de chaque lieu.' },
			capital: { name: 'Capitales', detail: 'Tapez la capitale de chaque lieu.' }
		},

		which: 'Combien',
		all: 'Tous',
		allDetail: places,
		missed: 'Manqués à la dernière partie',
		missedDetail: (n) =>
			plural(n, {
				one: `Ici, ${num(n)} lieu que vous n’avez pas nommé au premier essai à la dernière partie.`,
				other: `Ici, ${num(n)} lieux que vous n’avez pas nommés au premier essai à la dernière partie.`
			}),
		missedNone: 'Il n’y a aucun lieu manqué ici.',

		typing: 'Comment taper',
		typings: {
			list: {
				name: 'Avec une liste',
				detail: 'Choisissez dans la liste des noms qui correspondent aux lettres que vous tapez.'
			},
			free: {
				name: 'Sans liste',
				detail: 'Il n’y a pas de liste. Le jeu accepte un nom long avec 1 ou 2 mauvaises lettres.'
			}
		},

		ends: 'Ce qui termine la partie',
		endings: {
			none: {
				name: 'Sans limite',
				detail:
					'Jouez jusqu’à ce que la carte soit remplie, ou jusqu’à ce que vous quittiez la partie.'
			},
			clock: {
				name: 'Avec une limite de temps',
				detail: (time, n) =>
					plural(n, {
						one: `Vous avez ${time} pour ${num(n)} lieu.`,
						other: `Vous avez ${time} pour ces ${num(n)} lieux.`
					})
			},
			lives: {
				name: (n) => plural(n, { one: `${num(n)} vie`, other: `${num(n)} vies` }),
				detail: (n) =>
					plural(n, {
						one: `La partie se termine après ${num(n)} mauvais nom.`,
						other: `La partie se termine après ${num(n)} mauvais noms.`
					}),
				notWithAnyOrder: (order) => `Non disponible avec «\u00a0${order}\u00a0».`
			}
		}
	},

	play: {
		quit: 'Quitter',

		everyCountry: 'Nommez tous les pays',
		everyPlace: 'Nommez tous les lieux',
		everyCapital: 'Nommez toutes les capitales',
		choosePlace: 'Choisissez un lieu, puis tapez son nom.',
		whichCountry: 'Quel est ce pays\u00a0?',
		whichPlace: 'Quel est ce lieu\u00a0?',
		capitalOf: (place) => `Quelle est la capitale ${de(place)}\u00a0?`,
		flagCountry: 'Quel pays a ce drapeau\u00a0?',
		flagPlace: 'Quel lieu a ce drapeau\u00a0?',
		flagCapital: 'Quelle est la capitale du lieu qui a ce drapeau\u00a0?',
		flagAlt: 'Le drapeau à nommer',

		anyOrder:
			'Tapez les noms dans n’importe quel ordre. La carte colore chaque lieu quand vous tapez son nom.',
		neighboursOpen: (n) =>
			plural(n, {
				one: `Vous pouvez choisir ${num(n)} lieu. C’est un voisin d’un lieu terminé.`,
				other: `Vous pouvez choisir ${num(n)} lieux. Ce sont des voisins des lieux terminés.`
			}),
		placesRemain: (n) =>
			plural(n, {
				one: `Il reste ${num(n)} lieu.`,
				other: `Il reste ${num(n)} lieux. Commencez par n’importe quel lieu.`
			}),

		typeCountry: 'Tapez un pays',
		typePlace: 'Tapez un lieu',
		typeCapital: 'Tapez une capitale',

		correct: (name) => `Bonne réponse. ${cest(name)}`,
		correctCapital: (capital, place) => `Bonne réponse. ${capital} est la capitale ${de(place)}.`,
		// The name comes plain from one game and with its article from the other.
		notCorrect: (given) => `${atStart(given)}\u00a0: mauvaise réponse. Réessayez.`,
		notCorrectTyped: (typed) => `«\u00a0${typed}\u00a0»\u00a0: mauvaise réponse. Réessayez.`,
		answerIs: cest,
		capitalIs: (capital, place) => `La capitale ${de(place)} est ${capital}.`,
		alreadyDone: (name) => `Déjà terminé\u00a0: ${name}.`,
		capitalAlreadyDone: (capital, place) =>
			`Déjà terminé\u00a0: ${capital}, la capitale ${de(place)}.`,
		notInRound: (typed) => `«\u00a0${typed}\u00a0» n’est pas un nom de cette partie.`,

		firstLetter: 'Afficher la première lettre',
		showAnswer: 'Afficher la réponse',

		named: (n, total) =>
			plural(n, {
				one: `${num(n)} nommé sur ${num(total)}`,
				other: `${num(n)} nommés sur ${num(total)}`
			}),
		shown: (n) => plural(n, { one: `${num(n)} affiché`, other: `${num(n)} affichés` }),
		timeLeft: (time) => `Temps restant\u00a0: ${time}`,
		livesLeft: (n) =>
			plural(n, { one: `${num(n)} vie restante`, other: `${num(n)} vies restantes` })
	},

	hints: {
		shown: startsWith,
		heard: (first, letters, words) => `Indice. ${startsWith(first, letters, words)}`
	},

	map: {
		capitals: 'Capitales',
		places: 'Lieux',
		shown: 'Affiché',
		withHelp: 'Avec aide',
		named: 'Nommé',
		chosen: 'Choisi'
	},

	results: {
		titles: {
			perfect: 'Partie parfaite',
			complete: 'Carte terminée',
			quit: 'Partie arrêtée',
			time: 'Temps écoulé',
			lives: 'Aucune vie restante'
		},
		heard: {
			perfect: (named, total) => `Partie parfaite. ${youNamed(named, total)}`,
			complete: (named, total) => `Carte terminée. ${youNamed(named, total)}`,
			quit: (named, total) => `Partie arrêtée. ${youNamed(named, total)}`,
			time: (named, total) => `Temps écoulé. ${youNamed(named, total)}`,
			lives: (named, total) => `Aucune vie restante. ${youNamed(named, total)}`
		},
		ring: 'nommés',
		firstTry: 'Au premier essai',
		outOf: (n, total) => `${num(n)} sur ${num(total)}`,
		time: 'Temps',
		notNamed: (n) => `Non nommés\u00a0: ${num(n)}`,
		outlined: (n) =>
			plural(n, {
				one: 'La carte montre son contour. Placez le pointeur sur le contour pour voir son nom.',
				other:
					'La carte montre leurs contours. Placez le pointeur sur un contour pour voir son nom.'
			}),
		helped: (n) => `Avec un indice, après un mauvais nom, ou affichés\u00a0: ${num(n)}`,
		capitalAndPlace: (capital, place) => `${capital}, ${place}`,
		playMissed: (n) =>
			plural(n, {
				one: `Rejouer ${num(n)} nom manqué`,
				other: `Rejouer les ${num(n)} noms manqués`
			}),
		playAgain: 'Rejouer'
	},

	landAndWater: {
		about:
			'Trouvez un élément géographique sur la carte à partir de son nom, ou nommez l’élément en surbrillance. Vous pouvez aussi taper le nom de tous les éléments. La carte montre aussi les autres éléments du même type, donc vous choisissez le bon cours d’eau parmi les cours d’eau proches.',
		startFeatures: (n) => `Commencer\u00a0: ${elements(n)}`,
		startQuestions: (n) =>
			plural(n, {
				one: `Commencer\u00a0: ${num(n)} question`,
				other: `Commencer\u00a0: ${num(n)} questions`
			}),

		where: 'Où',
		everywhere: 'Partout',
		what: 'Quoi',
		everything: 'Tout',
		features: elements,
		noFeatures: 'Aucun élément ici',
		howMany: 'Nombre de questions',

		mode: 'Comment répondre',
		modes: {
			find: {
				name: 'Trouver',
				detail: 'Le jeu donne le nom d’un élément géographique. Choisissez l’élément sur la carte.'
			},
			name: {
				name: 'Nommer',
				detail: 'La carte met un élément géographique en surbrillance. Choisissez son nom.'
			},
			all: {
				name: 'Tous les noms',
				detail:
					'Choisissez un élément géographique, puis tapez son nom. Continuez jusqu’à ce que chaque élément ait son nom.'
			}
		},

		question: (n, total, choices) => `Question ${num(n)} sur ${num(total)} · ${choices.join(', ')}`,
		findHeading: ou,
		findLead: (kind) =>
			`Choisissez l’élément sur la carte. Avec un clavier, appuyez sur Tab pour vous déplacer et sur Entrée pour choisir. C’est ${un(kind)}.`,
		nameHeading: (kind) => `${quel(kind)} est en surbrillance\u00a0?`,
		whichKind: (kind) => `${fem(kind) ? 'Quelle' : 'Quel'} est ${ce(kind)}\u00a0?`,
		chooseFeature: 'Choisissez un élément géographique, puis tapez son nom.',
		featuresRemain: (n) =>
			plural(n, {
				one: `Il reste ${num(n)} élément.`,
				other: `Il reste ${num(n)} éléments. Commencez par n’importe quel élément.`
			}),
		typeName: 'Tapez son nom',

		findNotCorrect: (chosen) => `Mauvaise réponse. ${cest(chosen)} Réessayez.`,
		findShown: (chosen, target) =>
			`Mauvaise réponse. ${cest(chosen)} La carte met maintenant ${target} en surbrillance.`,

		highlighted: (n) =>
			plural(n, {
				one: 'La carte le met en surbrillance.',
				other: 'La carte les met en surbrillance.'
			}),
		highlightedAndNamed: (n) =>
			plural(n, {
				one: 'La carte le met en surbrillance et montre son nom.',
				other: 'La carte les met en surbrillance et montre leurs noms.'
			}),

		preparing: 'Le site prépare le jeu du jour.'
	}
};
