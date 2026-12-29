import { list, num, plural } from '../format.ts';
import type { Messages } from '../index.ts';

type Level = 'easy' | 'medium' | 'hard';
type LevelOrAll = Level | 'all';

/** "of" before a name: du Pérou, des Pays-Bas, de l’Iran, de Cuba. */
const de = (name: string) => {
	if (/^le\s/i.test(name)) return `du ${name.slice(3)}`;
	if (/^les\s/i.test(name)) return `des ${name.slice(4)}`;
	const elided = /^(?:[aeiouàâäåéèêëîïôöùûüœæ]|ha[ïi]|hel|hiro|hono|hab)/i;
	return elided.test(name) && !/^oua/i.test(name) ? `d’${name}` : `de ${name}`;
};
/** "That is": C’est le Pérou. Ce sont les Pays-Bas. */
const cest = (name: string) => (/^les /.test(name) ? `Ce sont ${name}.` : `C’est ${name}.`);
/** A figure and what it counts: "17,2 millions d’habitants", "581 000 habitants". */
const count = (figure: string, noun: string) =>
	/(?:million|milliard|billion)s?$/.test(figure) ? `${figure} ${de(noun)}` : `${figure} ${noun}`;

const levelInLine: Record<LevelOrAll, string> = {
	easy: 'facile',
	medium: 'moyen',
	hard: 'difficile',
	all: 'tous les niveaux'
};

/** A position in an order: 1er, 2e, 3e. */
const position = (n: number) => (n === 1 ? `${num(n)}er` : `${num(n)}e`);

const common: Messages['games']['common'] = {
	quit: 'Quitter',
	changeGame: 'Modifier le jeu',
	preparing: 'Attendez un moment. Le site prépare le jeu du jour.',
	showAnswer: 'Afficher la réponse',
	answerIs: (name) => `La réponse\u00a0: ${name}.`,

	howHard: 'Niveau',
	levels: { easy: 'Facile', medium: 'Moyen', hard: 'Difficile', all: 'Tous' },
	placesOfLevel: {
		easy: 'Les pays les plus grands et les plus connus',
		medium: 'Les pays de taille moyenne',
		hard: 'Les petits pays',
		all: 'Tous les lieux'
	},

	whichFigures: 'Quels chiffres',
	allFigures: (count) => `Les ${num(count)}`,
	allFiguresDetail: 'Des chiffres de tous les groupes',
	groupExamples: (names) => `Par exemple\u00a0: ${list(names)}`,

	title: (where, level) => `${where}, ${levelInLine[level]}`,
	done: (game, title) => `${game} · ${title} · terminé`,
	doneBare: (game) => `${game} · terminé`,

	progress: {
		pair: (n, total, title) => `Paire ${num(n)} sur ${num(total)} · ${title}`,
		map: (n, total, where) => `Carte ${num(n)} sur ${num(total)} · ${where}`,
		place: (n, total, title) => `Lieu ${num(n)} sur ${num(total)} · ${title}`,
		route: (n, total, title) => `Itinéraire ${num(n)} sur ${num(total)} · ${title}`,
		set: (n, total, title) => `Lot ${num(n)} sur ${num(total)} · ${title}`
	},

	start: {
		pairs: (n) =>
			plural(n, {
				one: `Commencer\u00a0: ${num(n)} paire`,
				other: `Commencer\u00a0: ${num(n)} paires`
			}),
		maps: (n) =>
			plural(n, {
				one: `Commencer\u00a0: ${num(n)} carte`,
				other: `Commencer\u00a0: ${num(n)} cartes`
			}),
		places: (n) =>
			plural(n, {
				one: `Commencer\u00a0: ${num(n)} lieu`,
				other: `Commencer\u00a0: ${num(n)} lieux`
			}),
		routes: (n) =>
			plural(n, {
				one: `Commencer\u00a0: ${num(n)} itinéraire`,
				other: `Commencer\u00a0: ${num(n)} itinéraires`
			}),
		sets: (n) =>
			plural(n, { one: `Commencer\u00a0: ${num(n)} lot`, other: `Commencer\u00a0: ${num(n)} lots` })
	},
	noPlaces: 'Ces réglages ne donnent aucun lieu',

	howMany: {
		pairs: 'Nombre de paires',
		maps: 'Nombre de cartes',
		places: 'Nombre de lieux',
		routes: 'Nombre d’itinéraires'
	},

	summary: (places, level) => `${places} · ${levelInLine[level]}`,

	guessesLeft: (n) =>
		plural(n, {
			one: `Il vous reste ${num(n)} proposition.`,
			other: `Il vous reste ${num(n)} propositions.`
		}),
	lastGuess: 'C’est votre dernière proposition.'
};

const higher: Messages['games']['higher'] = {
	about:
		'Le jeu montre 2 lieux et 1 chiffre, par exemple la population ou la forêt. Choisissez le lieu qui a le chiffre le plus élevé.',
	gaps: { easy: 'Très éloignés', medium: 'Plus proches', hard: 'Très proches' },
	figureNote: (name, about) => `${name}. ${about}`,
	correct: (more, less) =>
		`Bonne réponse. ${more.name}\u00a0: ${more.figure}. ${less.name}\u00a0: ${less.figure}.`,
	notCorrect: (more, less) =>
		`Mauvaise réponse. ${more.name}\u00a0: ${more.figure}. ${less.name}\u00a0: ${less.figure}.`,
	summaryAll: (places, count, level) =>
		`${places} · les ${num(count)} chiffres · ${levelInLine[level]}`,
	summaryGroup: (places, group, level) =>
		`${places} · chiffres\u00a0: ${group} · ${levelInLine[level]}`
};

const whichFigure: Messages['games']['whichFigure'] = {
	about:
		'Les couleurs de la carte montrent 1 chiffre, par exemple la pluie ou l’âge médian. La carte ne donne pas le nom du chiffre. Choisissez le chiffre parmi 4 noms. Chaque carte montre le monde ou 1 continent.',
	ask: 'Que montre cette carte\u00a0?',
	darker: 'Une couleur plus foncée montre un chiffre plus élevé.',
	correct: (name, about) => `Bonne réponse. La carte montre\u00a0: ${name}. ${about}`,
	notCorrect: (name) => `Mauvaise réponse. La carte ne montre pas «\u00a0${name}\u00a0».`,
	summaryAll: (count) => `Les ${num(count)} chiffres · le monde et chaque continent`,
	summaryGroup: (group) => `Chiffres\u00a0: ${group} · le monde et chaque continent`
};

const answerIsTo: Messages['games']['hot']['answerIsTo'] = {
	north: 'La réponse est au nord.',
	'north-east': 'La réponse est au nord-est.',
	east: 'La réponse est à l’est.',
	'south-east': 'La réponse est au sud-est.',
	south: 'La réponse est au sud.',
	'south-west': 'La réponse est au sud-ouest.',
	west: 'La réponse est à l’ouest.',
	'north-west': 'La réponse est au nord-ouest.'
};

const hot: Messages['games']['hot'] = {
	about: (guesses) =>
		`Le jeu cache 1 lieu. Devinez ce lieu. Après une mauvaise proposition, le jeu vous donne la distance et la direction de la réponse. La couleur de la proposition sur la carte montre la distance. Vous avez droit à ${num(guesses)} propositions.`,
	ask: 'Trouvez le lieu caché.',
	foundFirst: (name) => `Bonne réponse. ${cest(name)} Vous avez trouvé au premier essai.`,
	found: (name, guesses) =>
		plural(guesses, {
			one: `Bonne réponse. ${cest(name)} Vous avez trouvé en ${num(guesses)} proposition.`,
			other: `Bonne réponse. ${cest(name)} Vous avez trouvé en ${num(guesses)} propositions.`
		}),
	answerIsTo,
	clueAway: (name, km, direction) =>
		`${name}\u00a0: à ${num(km)}\u00a0km de la réponse. ${answerIsTo[direction]}`,
	clueNeighbour: (name, direction) =>
		`${name}\u00a0: c’est un voisin de la réponse. ${answerIsTo[direction]}`,
	guesses: 'Vos propositions',
	tileAway: (km, direction) =>
		`Ce lieu est à ${num(km)}\u00a0km de la réponse. ${answerIsTo[direction]}`,
	tileNeighbour: (direction) => `C’est un voisin de la réponse. ${answerIsTo[direction]}`,
	keyTitle: 'Distance de la réponse',
	over: (km) => `Plus de ${num(km)}\u00a0km`,
	between: (from, to) => `De ${num(from)}\u00a0km à ${num(to)}\u00a0km`,
	under: (km) => `Moins de ${num(km)}\u00a0km`,
	mapAway: (km) => `${num(km)}\u00a0km`,
	mapNeighbour: 'Un voisin de la réponse'
};

const routesInLine = {
	short: 'itinéraires courts',
	medium: 'itinéraires moyens',
	long: 'itinéraires longs'
};

const route: Messages['games']['route'] = {
	about:
		'Le jeu donne 2 pays qui n’ont pas de frontière commune. Donnez les noms des pays qui sont entre eux. Chaque pays doit être un voisin du pays suivant. Utilisez le moins de pays possible. Vous pouvez donner les pays dans n’importe quel ordre.',
	howFar: 'Distance entre les 2 pays',
	lengths: { short: 'Court', medium: 'Moyen', long: 'Long' },
	between: (fewest, most) => `De ${num(fewest)} à ${num(most)} pays entre les 2 extrémités`,
	title: (where, length) => `${where}, ${routesInLine[length]}`,
	summary: (places, length) => `${places} · ${routesInLine[length]}`,
	ends: (from, to) => `${from} → ${to}`,
	// "pays" is the same word for one and for many.
	instruction: (least) =>
		`Donnez les noms des pays qui sont entre eux. Chaque pays doit être un voisin du pays suivant. L’itinéraire le plus court passe par ${num(least)} pays.`,
	given: 'Les pays de votre réponse',
	showRoute: 'Afficher un itinéraire',
	joinedShortest: (names) =>
		`Bonne réponse. Voici l’itinéraire\u00a0: ${list(names)}. Aucun itinéraire n’est plus court.`,
	joinedLonger: (names, least) =>
		plural(least, {
			one: `L’itinéraire est terminé\u00a0: ${list(names)}. Seulement ${num(least)} pays est nécessaire.`,
			other: `L’itinéraire est terminé\u00a0: ${list(names)}. Seulement ${num(least)} pays sont nécessaires.`
		}),
	connected: (name) => `${name}\u00a0: ce pays est relié à l’itinéraire.`,
	notConnected: (name) => `${name}\u00a0: ce pays n’est pas relié à l’itinéraire pour le moment.`,
	oneRoute: (names) => `Un itinéraire possible\u00a0: ${list(names)}.`,
	askedForRoute: 'Vous avez demandé un itinéraire.',
	notNecessary: (names) =>
		plural(names.length, {
			one: `Pays non nécessaire\u00a0: ${list(names)}.`,
			other: `Pays non nécessaires\u00a0: ${list(names)}.`
		}),
	longer: 'Votre itinéraire était plus long que l’itinéraire le plus court.',
	keyTitle: 'Itinéraire',
	keyNotConnected: 'Non relié',
	keyConnected: 'Relié',
	keyEnds: 'Départ et arrivée'
};

const sortByInLine = { area: 'par superficie', population: 'par population' };

const sort: Messages['games']['sort'] = {
	about: (count) =>
		`Le jeu montre ${num(count)} contours. Chaque contour remplit son cadre. Choisissez les contours dans l’ordre, du plus petit lieu au plus grand. Puis vérifiez l’ordre.`,
	sortBy: 'Trier par',
	by: {
		area: {
			name: 'Superficie',
			detail: 'La superficie de chaque lieu',
			ask: 'De la plus petite superficie à la plus grande'
		},
		population: {
			name: 'Population',
			detail: 'Le nombre d’habitants de chaque lieu',
			ask: 'De la plus petite population à la plus grande'
		}
	},
	howManySets: (count) => `Nombre de lots de ${num(count)}`,
	title: (where, by) => `${where}, ${sortByInLine[by]}`,
	summary: (places, by) => `${places} · ${sortByInLine[by]}`,
	instruction: (count) =>
		`Choisissez les ${num(count)} lieux dans l’ordre. Chaque contour remplit son cadre. La taille d’un contour ne montre pas la taille du lieu.`,
	outlineOf: (name) => `Contour ${de(name)}`,
	position,
	choose: 'Choisir ce lieu',
	toChoose: (n) =>
		plural(n, { one: `Choisir encore ${num(n)} lieu`, other: `Choisir encore ${num(n)} lieux` }),
	check: 'Vérifier l’ordre',
	allCorrect: (count) => `Bonne réponse. Les ${num(count)} lieux sont dans le bon ordre.`,
	wrongPositions: (n) =>
		plural(n, {
			one: `Mauvaise réponse. ${num(n)} lieu est à la mauvaise position.`,
			other: `Mauvaise réponse. ${num(n)} lieux sont à la mauvaise position.`
		}),
	correctOrder: 'Le bon ordre',
	rank: (n, name) => `${num(n)}. ${name}`,
	figurePutAt: (figure, n) => `${figure}. Vous avez choisi la position ${num(n)}.`,
	places: (names) => list(names),
	missed: (names) => `À la mauvaise position\u00a0: ${list(names)}.`
};

// The Atlas has the same sentences (`atlas.totals`): keep the two the same.
const drawn: Messages['games']['resized']['drawn'] = {
	people: 'Sur la carte, la taille de chaque lieu correspond à sa part des habitants.',
	'city-people':
		'Sur la carte, la taille de chaque lieu correspond à sa part des habitants qui vivent en ville.',
	'forest-area': 'Sur la carte, la taille de chaque lieu correspond à sa part de la forêt.',
	'farmland-area':
		'Sur la carte, la taille de chaque lieu correspond à sa part des terres agricoles.',
	'protected-area':
		'Sur la carte, la taille de chaque lieu correspond à sa part des terres protégées.',
	earnings:
		'Sur la carte, la taille de chaque lieu correspond à sa part de la valeur de tout ce qui est produit dans le monde en un an.',
	'co2-total': 'Sur la carte, la taille de chaque lieu correspond à sa part du CO₂ émis.',
	'fish-catch':
		'Sur la carte, la taille de chaque lieu correspond à sa part des poissons pêchés et élevés.',
	'coffee-crop': 'Sur la carte, la taille de chaque lieu correspond à sa part du café cultivé.',
	'cocoa-crop': 'Sur la carte, la taille de chaque lieu correspond à sa part du cacao cultivé.',
	'rice-crop': 'Sur la carte, la taille de chaque lieu correspond à sa part du riz cultivé.',
	'wheat-crop': 'Sur la carte, la taille de chaque lieu correspond à sa part du blé cultivé.',
	'banana-crop':
		'Sur la carte, la taille de chaque lieu correspond à sa part des bananes cultivées.',
	'sugar-cane-crop':
		'Sur la carte, la taille de chaque lieu correspond à sa part de la canne à sucre cultivée.',
	'palm-oil-crop':
		'Sur la carte, la taille de chaque lieu correspond à sa part de l’huile de palme produite.'
};

const resized: Messages['games']['resized'] = {
	about:
		'Sur la carte, la taille de chaque pays correspond à sa part d’un total, par exemple les habitants, la forêt ou les terres agricoles. Un pays dont la part est grande pour sa superficie reste grand. Un pays dont la part est petite devient petit. Choisissez le total parmi 4 noms.',
	ask: 'Que montrent les tailles sur cette carte\u00a0?',
	note: 'La carte réduit chaque pays jusqu’à ce que sa superficie soit égale à sa part d’un total.',
	drawn,
	correct: (total) => `Bonne réponse. ${drawn[total]}`,
	correctKept: (total, kept) =>
		`Bonne réponse. ${drawn[total]} ${kept}\u00a0: la taille ne change pas.`,
	notCorrect: (name) => `Mauvaise réponse. Les tailles ne montrent pas «\u00a0${name}\u00a0».`,
	summary: (maps) =>
		plural(maps, {
			one: `${num(maps)} carte · le monde et chaque continent`,
			other: `${num(maps)} cartes · le monde et chaque continent`
		})
};

/** The letter after a latitude or a longitude. West is O. */
const side = { N: 'N', S: 'S', E: 'E', W: 'O' };

const north: Messages['games']['north'] = {
	about:
		'Le jeu montre 2 capitales et 1 direction. Choisissez la capitale qui est le plus loin dans cette direction. Après votre réponse, la carte montre les 2 capitales. Pour l’est et l’ouest, les 2 capitales sont toujours sur le même continent.',
	gaps: { easy: 'Très éloignées', medium: 'Plus proches', hard: 'À quelques degrés' },
	ask: {
		north: 'Quelle capitale est le plus au nord\u00a0?',
		south: 'Quelle capitale est le plus au sud\u00a0?',
		east: 'Quelle capitale est le plus à l’est\u00a0?',
		west: 'Quelle capitale est le plus à l’ouest\u00a0?'
	},
	capitalOf: (capital, country) => `${capital}, ${country}`,
	degrees: (value, letter) =>
		`${num(value, { minimumFractionDigits: 1, maximumFractionDigits: 1 })}°\u00a0${side[letter]}`,
	correct: (answer, other) =>
		`Bonne réponse. ${answer.capital} est à ${answer.degrees}. ${other.capital} est à ${other.degrees}.`,
	notCorrect: (answer, other) =>
		`Mauvaise réponse. ${answer.capital} est à ${answer.degrees}. ${other.capital} est à ${other.degrees}.`,
	pointLabel: (capital, degrees) => `${capital} ${degrees}`
};

const mystery: Messages['games']['mystery'] = {
	about:
		'Le jeu décrit un lieu avec 1 indice à la fois. Les indices donnent sa taille, ses chiffres les plus inhabituels, son continent, ses voisins, puis sa capitale. Trouvez le lieu avec le moins d’indices possible. Une mauvaise proposition montre l’indice suivant.',
	ask: 'Quel est ce lieu\u00a0?',
	clues: 'Indices',
	clue: (n) => `Indice ${num(n)}`,
	hint: (more) =>
		plural(more, {
			one: `Tapez une proposition ou choisissez un lieu sur la carte. Il reste ${num(more)} indice.`,
			other: `Tapez une proposition ou choisissez un lieu sur la carte. Il reste ${num(more)} indices.`
		}),
	lastClue: 'C’était le dernier indice.',
	allFigures: 'Tous les chiffres de ce lieu',
	nextClue: 'Afficher l’indice suivant',
	found: (name, clues) =>
		plural(clues, {
			one: `Bonne réponse. ${cest(name)} Vous avez utilisé ${num(clues)} indice.`,
			other: `Bonne réponse. ${cest(name)} Vous avez utilisé ${num(clues)} indices.`
		}),
	notCorrect: (name) =>
		`Mauvaise réponse. ${/^les /.test(name) ? 'Ce ne sont' : 'Ce n’est'} pas ${name}. Voici l’indice suivant.`,
	youGuessed: (names) => `Vous avez proposé\u00a0: ${list(names)}.`,
	askedForAnswer: 'Vous avez demandé la réponse.',

	sizeBoth: (people, area) =>
		`Ce lieu a ${count(people, 'habitants')}. Il a ${area} de terres et de lacs.`,
	sizePeople: (people) => `Ce lieu a ${count(people, 'habitants')}.`,
	sizeArea: (area) => `Ce lieu a ${area} de terres et de lacs.`,
	northHalf: 'Ce lieu est dans la moitié nord du monde.',
	southHalf: 'Ce lieu est dans la moitié sud du monde.',
	figure: (clue) => {
		const first =
			clue.share === null
				? `${clue.name}\u00a0: ${clue.figure}.`
				: `${clue.name}\u00a0: ${clue.figure}, ${clue.share} du total.`;
		const nth = clue.place === 1 ? '' : `${position(clue.place)} `;
		const end = clue.end === 'top' ? 'plus élevé' : 'plus bas';
		const among = clue.countries
			? `${num(clue.of)} pays`
			: plural(clue.of, { one: `${num(clue.of)} lieu`, other: `${num(clue.of)} lieux` });
		return `${first} C’est le ${nth}${end}${clue.joint ? ' ex æquo' : ''} sur ${among}.`;
	},
	inContinent: (continent) => `Ce lieu est en ${continent}.`,
	inContinentNoCoast: (continent) => `Ce lieu est en ${continent}. Il n’a pas de côte.`,
	inContinentIsland: (continent) =>
		`Ce lieu est en ${continent}. La mer l’entoure de tous les côtés.`,
	oneNeighbour: (named) => `Ce lieu a seulement 1 voisin\u00a0: ${named}.`,
	oneNeighbourUnnamed: 'Ce lieu a seulement 1 voisin.',
	neighbours: (count, named) =>
		plural(count, {
			one: `Ce lieu a ${num(count)} voisin. L’un d’eux\u00a0: ${named}.`,
			other: `Ce lieu a ${num(count)} voisins. L’un d’eux\u00a0: ${named}.`
		}),
	neighboursUnnamed: (count) =>
		plural(count, {
			one: `Ce lieu a ${num(count)} voisin.`,
			other: `Ce lieu a ${num(count)} voisins.`
		}),
	noNeighboursNorth: (degrees) =>
		`Ce lieu n’a aucune frontière terrestre. Son milieu est à ${num(degrees, { maximumFractionDigits: 0 })}° au nord de l’équateur.`,
	noNeighboursSouth: (degrees) =>
		`Ce lieu n’a aucune frontière terrestre. Son milieu est à ${num(degrees, { maximumFractionDigits: 0 })}° au sud de l’équateur.`,
	capital: (capital) => `Sa capitale est ${capital}.`,
	firstLetter: (letter, letters) =>
		plural(letters, {
			one: `Son nom commence par ${letter}. Son nom a ${num(letters)} lettre.`,
			other: `Son nom commence par ${letter}. Son nom a ${num(letters)} lettres.`
		})
};

export const games: Messages['games'] = {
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
