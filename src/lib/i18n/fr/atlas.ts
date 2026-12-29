import { atStart, list, num, plural } from '../format.ts';
import type { Messages } from '../index.ts';

/** A position in an order; it goes with "chiffre", "rang", "lieu": "1er", "2e". */
const nth = (n: number) => (n === 1 ? '1er' : `${num(n)}e`);

const year = (y: number) => num(y, { useGrouping: false });

const tenths = (n: number) => num(n, { minimumFractionDigits: 1, maximumFractionDigits: 1 });

const parallel = (degrees: number) => `${num(Math.abs(degrees))}°\u00a0${degrees > 0 ? 'N' : 'S'}`;

/** How many times too large the map draws a country: "1,8 fois sa taille réelle". */
const timesReal = (times: number) => `${tenths(times)} fois sa taille réelle`;

/** "of" before a name or a noun: du Pérou, des Alpes, de l’Iran, de La Havane, d’Oslo, de Lima. */
const de = (name: string) => {
	if (/^le /i.test(name)) return `du ${name.slice(3)}`;
	if (/^les /i.test(name)) return `des ${name.slice(4)}`;
	const elided = /^(?:[aeiouàâäåéèêëîïôöùûüœæ]|ha[ïi]|hel|hiro|hono|hab)/i;
	return elided.test(name) && !/^oua/i.test(name) ? `d’${name}` : `de ${name}`;
};

/** A figure and what it counts: "17,2 millions d’habitants", "581 000 habitants". */
const count = (figure: string, noun: string) =>
	/(?:million|milliard|billion)s?$/.test(figure) ? `${figure} ${de(noun)}` : `${figure} ${noun}`;

/** "les provinces et les territoires" */
const les = (many: string) =>
	many
		.split(' et ')
		.map((noun) => `les ${noun}`)
		.join(' et ');

/** "in" before a land, by the name that a sentence gives it. */
const IN_LAND: Record<string, string> = {
	'les États-Unis': 'aux États-Unis',
	'le Mexique': 'au Mexique',
	'le Canada': 'au Canada',
	'le Brésil': 'au Brésil',
	'l’Allemagne': 'en Allemagne',
	'l’Italie': 'en Italie',
	'l’Espagne': 'en Espagne',
	'le Japon': 'au Japon',
	'l’Inde': 'en Inde',
	'la Chine': 'en Chine'
};

export const atlas: Messages['atlas'] = {
	common: {
		atlas: 'Atlas',
		inAtlas: (page) => `${page} — Atlas`,
		countries: 'Pays',
		riversAndMountains: 'Cours d’eau et montagnes',
		world: 'Monde',
		country: 'Pays',
		territory: 'Territoire',
		noData: 'Aucune donnée',
		clear: 'Effacer la sélection',
		selected: (name) => `Vous avez choisi\u00a0: ${name}.`,
		sources: 'Sources et licences',
		twoFigures: 'Deux chiffres',
		trueSize: 'Taille réelle',
		projections: 'Projections',
		test: (game) => `Tester vos connaissances\u00a0: ${game}`,
		mapWait: 'La carte se charge.',
		mapFailed: 'La carte ne s’est pas chargée. Rechargez la page.'
	},

	loading: {
		figures: 'Les chiffres se chargent.',
		figuresFailed: 'Les chiffres ne se sont pas chargés. Rechargez la page.',
		description: 'La description se charge.',
		descriptionFailed: 'La description ne s’est pas chargée. Rechargez la page.',
		capitals: 'Les capitales se chargent.',
		capitalsFailed: 'Les capitales ne se sont pas chargées. Rechargez la page.',
		water: 'Les cours d’eau et les mers se chargent.',
		waterFailed: 'Les cours d’eau et les mers ne se sont pas chargés. Rechargez la page.'
	},

	numbers: {
		ordinal: (n) => nth(n),
		percent: (n) => `${n}\u00a0%`,
		under: (figure) => `moins de ${figure}`,
		inYear: (figure, y) => `${figure} en ${year(y)}`,
		withUnit: (figure, unit) => count(figure, unit),
		ofTotal: (share) => `${share} du total`,
		yearLabel: (y) => year(y),
		yearsLabel: (from, to) => `${year(from)}–${year(to)}`,
		coords: (lat, lon) =>
			`${tenths(Math.abs(lat))}°\u00a0${lat >= 0 ? 'N' : 'S'} ${tenths(Math.abs(lon))}°\u00a0${lon >= 0 ? 'E' : 'O'}`,
		latitude: (degrees) => parallel(degrees),

		keyUnder: (limit) => `Moins de ${limit}`,
		keyRange: (from, to) => `De ${from} à ${to}`,
		keyOver: (limit) => `${limit} et plus`,

		rank: (place, of, joint, among) => {
			const total =
				among === 'countries'
					? `${num(of)} pays`
					: among === 'places'
						? plural(of, { one: `${num(of)} lieu`, other: `${num(of)} lieux` })
						: num(of);
			return `${nth(place)}${joint ? ' ex æquo' : ''} sur ${total}`;
		},
		standout: (end, place, joint) => {
			const which = end === 'top' ? 'plus élevé' : 'plus bas';
			return `le ${place === 1 ? '' : `${nth(place)} `}${which}${joint ? ' ex æquo' : ''}`;
		},
		standoutInWorld: (standout, of) => `${standout} sur ${num(of)}`,
		standoutInContinent: (standout, of, continent) => `${standout} sur ${num(of)} en ${continent}`,
		standoutInRegion: (standout, of, region) => `${standout} sur ${num(of)} (${region})`,
		standoutInLand: (standout, of, land) =>
			`${standout} sur ${num(of)} ${IN_LAND[land] ?? `(${land})`}`,

		middle: (figure) => `Le chiffre du milieu est de ${figure}.`,
		middleHalves: (figure) =>
			`Le chiffre du milieu est de ${figure}. La moitié des chiffres sont plus élevés et la moitié sont plus bas.`,

		// The names come with no article, so they stand after a colon.
		onlyHolder: (name, whole) => `Un seul lieu est dans la liste\u00a0: ${name}. Il a ${whole}.`,
		holderOne: (name, more, whole) =>
			`Un seul lieu a ${more ? 'plus de la moitié' : 'la moitié'} du total\u00a0: ${name}. Tous les lieux de la liste ont ensemble ${whole}.`,
		holdersFew: (names, more, whole) =>
			`Ces lieux ont ensemble ${more ? 'plus de la moitié' : 'la moitié'} du total\u00a0: ${list(names)}. Tous les lieux de la liste ont ensemble ${whole}.`,
		holdersMany: (n, more, whole) =>
			`Les ${num(n)} premiers lieux ont ensemble ${more ? 'plus de la moitié' : 'la moitié'} du total. Tous les lieux de la liste ont ensemble ${whole}.`,

		missing: (names) => `Aucun chiffre\u00a0: ${list(names)}.`,
		noCrop: (n, among) =>
			among === 'countries'
				? plural(n, {
						one: 'L’autre pays n’a aucune production enregistrée. La carte ne le colore pas.',
						other: `Les ${num(n)} autres pays n’ont aucune production enregistrée. La carte ne les colore pas.`
					})
				: plural(n, {
						one: 'L’autre lieu n’a aucune production enregistrée. La carte ne le colore pas.',
						other: `Les ${num(n)} autres lieux n’ont aucune production enregistrée. La carte ne les colore pas.`
					}),

		yearsOne: (y) => `Les chiffres portent sur ${year(y)}.`,
		yearsSpan: (from, to) => `Les chiffres portent sur les années ${year(from)} à ${year(to)}.`,
		yearsMostLast: (from, to) =>
			`Les chiffres portent sur les années ${year(from)} à ${year(to)}. La plupart portent sur ${year(to)}.`,
		yearsMostFrom: (from, to, most) =>
			`Les chiffres portent sur les années ${year(from)} à ${year(to)}. La plupart portent sur ${year(most)} ou sur une année plus récente.`,
		cardYear: (y) =>
			`La plupart des chiffres portent sur ${year(y)}. Si un chiffre porte sur une autre année, cette année est indiquée.`,
		cardYears: (from, to) =>
			`La plupart des chiffres portent sur les années ${year(from)} à ${year(to)}. Si un chiffre porte sur une autre année, cette année est indiquée.`
	},

	compass: {
		north: 'nord',
		northEast: 'nord-est',
		east: 'est',
		southEast: 'sud-est',
		south: 'sud',
		southWest: 'sud-ouest',
		west: 'ouest',
		northWest: 'nord-ouest'
	},

	home: {
		title: 'Explorez le monde',
		seen: (seen, total) =>
			plural(seen, {
				one: `Vu\u00a0: ${num(seen)} pays ou territoire sur ${num(total)}`,
				other: `Vu\u00a0: ${num(seen)} pays et territoires sur ${num(total)}`
			}),
		heading: 'Choisissez un pays pour le découvrir',
		intro:
			'Voici une carte du monde pour apprendre. Elle a une leçon pour chaque continent, des jeux et un atlas de chiffres.',
		find: 'Trouver',
		startHere: 'Ou commencez ici',
		waterCount: (find, oceans) =>
			plural(oceans, {
				one: `${num(find)} à trouver · ${num(oceans)} océan`,
				other: `${num(find)} à trouver · ${num(oceans)} océans`
			}),
		waterHint:
			'Choisissez un cours d’eau, un lac, une chaîne de montagnes, un désert ou une mer sur la carte pour voir son nom.',
		theOceans: 'Les océans'
	},

	find: {
		placeholder: 'Tapez le nom d’un pays',
		show: 'Afficher la liste',
		hide: 'Masquer la liste',
		list: 'Lieux',
		none: 'Aucun lieu trouvé'
	},

	card: {
		share: (name) => `Partager\u00a0: ${name}`,
		capital: 'Capitale',
		continent: 'Continent',
		coast: 'Côte',
		landlocked: 'Aucune. Ce lieu est sans accès à la mer.',
		status: 'Statut',
		ownName: 'Son propre nom',
		about: (name) => `À propos ${de(name)}`,
		suppliedBy: (source) => `${source} fournit les chiffres.`,
		rankOne: 'Le rang 1 est le plus élevé.',
		line: 'La ligne sous chaque chiffre montre sa position entre le chiffre le plus bas et le chiffre le plus élevé.',
		neighbours: (n) =>
			plural(n, {
				one: `Frontière avec ${num(n)} voisin`,
				other: `Frontières avec ${num(n)} voisins`
			}),
		noNeighbours: 'Aucune frontière terrestre',
		learn: (continent) => `Apprendre l’${continent}`,
		quiz: (continent) => `Commencer un quiz sur l’${continent}`,
		notInLesson:
			'Ce lieu n’est dans aucune leçon. Choisissez un de ses voisins, ou revenez à la carte du monde.',

		standsOut: 'Se distingue par',
		allFigures: 'Tous ses chiffres',
		chooseOne: 'Choisissez-en un pour le voir sur la carte',
		similar: 'Lieux les plus semblables',
		byRank: 'Selon le rang, pour les chiffres que les deux lieux ont'
	},

	unit: {
		all: (many) => atStart(les(many)),
		kind: (kind) => atStart(kind),
		capital: () => 'Capitale',
		capitalAndCity: 'Capitale et plus grande ville',
		city: 'Plus grande ville',
		joined: (order, total) => `${nth(order)} sur ${num(total)}`,
		languages: 'Autres langues',
		peak: 'Point le plus haut',
		height: (peak, metres) => `${peak}, ${metres}\u00a0m`,
		figuresFrom: (who) => `Source des chiffres\u00a0: ${who}.`,
		rankOne: (total, many) => `Le rang 1 est le plus élevé des ${num(total)} ${many}.`,
		plainMap: 'Carte simple',
		learn: (many) => `Apprendre ${les(many)} à partir d’ici`,
		quiz: (many) => `Commencer un quiz sur ${les(many)}`
	},

	showing: {
		label: 'La carte montre',
		menu: 'Ce que la carte montre',
		places: 'Lieux',
		tools: 'Outils'
	},

	legend: {
		scale:
			'Une couleur plus claire montre un chiffre plus bas. Une couleur plus foncée montre un chiffre plus élevé.',
		less: 'Moins',
		more: 'Plus',
		notStarted: 'Pas commencé',
		seen: 'Vu',
		known: 'Connu',
		selected: 'Sélectionné'
	},

	figure: {
		share: 'Partager cette carte',
		anchor: (name) =>
			`Le lieu qui a le plus par rapport à sa superficie\u00a0: ${name}. Sa taille ne change pas, et les autres lieux deviennent plus petits.`,
		allFigures: 'Tous ses chiffres',
		where: 'Où',
		withTerritories: 'Avec les territoires',
		inOrder: (total, territories, continent, unit) => {
			const what = territories
				? plural(total, { one: `${num(total)} lieu`, other: `${num(total)} lieux` })
				: `${num(total)} pays`;
			return `${what}${continent === null ? '' : ` d’${continent}`} dans l’ordre · ${unit}`;
		},
		first: (end) => `${end} d’abord`,
		ranges: 'Nombre de lieux dans chaque tranche',
		holders: 'Les lieux qui en ont le plus',
		have: (n, total) =>
			plural(n, {
				one: `Sur les ${num(total)} lieux de la carte, ${num(n)} a un chiffre.`,
				other: `Sur les ${num(total)} lieux de la carte, ${num(n)} ont un chiffre.`
			}),
		compare: 'Comparer avec un autre chiffre',
		source: 'Source',
		allSources: 'Toutes les sources et licences'
	},

	totals: {
		people: {
			name: 'Habitants',
			resize: 'Redimensionner selon les habitants',
			drawn: 'Sur la carte, la taille de chaque lieu correspond à sa part des habitants.'
		},
		'city-people': {
			name: 'Habitants des villes',
			resize: 'Redimensionner selon les habitants des villes',
			drawn:
				'Sur la carte, la taille de chaque lieu correspond à sa part des habitants qui vivent en ville.'
		},
		'forest-area': {
			name: 'Forêt',
			resize: 'Redimensionner selon la forêt',
			drawn: 'Sur la carte, la taille de chaque lieu correspond à sa part de la forêt.'
		},
		'farmland-area': {
			name: 'Terres agricoles',
			resize: 'Redimensionner selon les terres agricoles',
			drawn: 'Sur la carte, la taille de chaque lieu correspond à sa part des terres agricoles.'
		},
		'protected-area': {
			name: 'Terres protégées',
			resize: 'Redimensionner selon les terres protégées',
			drawn: 'Sur la carte, la taille de chaque lieu correspond à sa part des terres protégées.'
		},
		earnings: {
			name: 'Production totale',
			resize: 'Redimensionner selon la production totale',
			drawn:
				'Sur la carte, la taille de chaque lieu correspond à sa part de la valeur de tout ce qui est produit dans le monde en un an.'
		},
		'co2-total': {
			name: 'CO₂ émis',
			resize: 'Redimensionner selon le CO₂ émis',
			drawn: 'Sur la carte, la taille de chaque lieu correspond à sa part du CO₂ émis.'
		},
		'fish-catch': {
			name: 'Poissons et fruits de mer',
			resize: 'Redimensionner selon les poissons et fruits de mer',
			drawn:
				'Sur la carte, la taille de chaque lieu correspond à sa part des poissons pêchés et élevés.'
		},
		'coffee-crop': {
			name: 'Café',
			resize: 'Redimensionner selon le café',
			drawn: 'Sur la carte, la taille de chaque lieu correspond à sa part du café cultivé.'
		},
		'cocoa-crop': {
			name: 'Cacao',
			resize: 'Redimensionner selon le cacao',
			drawn: 'Sur la carte, la taille de chaque lieu correspond à sa part du cacao cultivé.'
		},
		'rice-crop': {
			name: 'Riz',
			resize: 'Redimensionner selon le riz',
			drawn: 'Sur la carte, la taille de chaque lieu correspond à sa part du riz cultivé.'
		},
		'wheat-crop': {
			name: 'Blé',
			resize: 'Redimensionner selon le blé',
			drawn: 'Sur la carte, la taille de chaque lieu correspond à sa part du blé cultivé.'
		},
		'banana-crop': {
			name: 'Bananes',
			resize: 'Redimensionner selon les bananes',
			drawn: 'Sur la carte, la taille de chaque lieu correspond à sa part des bananes cultivées.'
		},
		'sugar-cane-crop': {
			name: 'Canne à sucre',
			resize: 'Redimensionner selon la canne à sucre',
			drawn:
				'Sur la carte, la taille de chaque lieu correspond à sa part de la canne à sucre cultivée.'
		},
		'palm-oil-crop': {
			name: 'Huile de palme',
			resize: 'Redimensionner selon l’huile de palme',
			drawn:
				'Sur la carte, la taille de chaque lieu correspond à sa part de l’huile de palme produite.'
		}
	},

	compare: {
		heading: 'Comparez deux chiffres',
		intro:
			'Chaque pays est un point. Choisissez un chiffre à lire de gauche à droite et un chiffre à lire de bas en haut. Voyez ensuite si les pays qui ont plus de l’un ont aussi plus de l’autre.',
		up: 'De bas en haut',
		across: 'De gauche à droite',
		swap: 'Échanger les deux chiffres',
		chart: (up, across, pattern) => `Comparaison\u00a0: ${up} et ${across}. ${pattern}`,
		highlight: 'Continent en surbrillance',
		shows: (n, continent) => {
			const countries = `${num(n)} pays${continent === null ? '' : ` d’${continent}`}`;
			return plural(n, {
				one: `Ce que montre ${countries}`,
				other: `Ce que montrent les ${countries}`
			});
		},
		caution:
			'C’est une tendance et non une cause. Une autre chose peut faire changer les deux chiffres.',

		tooFew: 'Trop peu de lieux ont les deux chiffres pour montrer une tendance.',
		same: 'L’un des deux chiffres est le même dans tous ces lieux. Il n’y a donc pas de tendance.',
		little: 'Avoir plus de l’un dit peu de chose sur l’autre.',
		more: (often) =>
			often === 3
				? 'Les lieux qui ont plus de l’un ont presque toujours plus de l’autre.'
				: often === 2
					? 'Les lieux qui ont plus de l’un ont en général plus de l’autre.'
					: 'Plus d’une fois sur deux, les lieux qui ont plus de l’un ont aussi plus de l’autre.',
		less: (often) =>
			often === 3
				? 'Les lieux qui ont plus de l’un ont presque toujours moins de l’autre.'
				: often === 2
					? 'Les lieux qui ont plus de l’un ont en général moins de l’autre.'
					: 'Plus d’une fois sur deux, les lieux qui ont plus de l’un ont moins de l’autre.',

		linesBoth: (times) =>
			`Dans les deux directions, chaque ligne vaut ${times === 100 ? 'cent' : 'dix'} fois la précédente.`,
		linesAcross: (times) =>
			`De gauche à droite, chaque ligne vaut ${times === 100 ? 'cent' : 'dix'} fois la précédente.`,
		linesUp: (times) =>
			`De bas en haut, chaque ligne vaut ${times === 100 ? 'cent' : 'dix'} fois la précédente.`,
		hidden: (n) =>
			plural(n, {
				one: `${num(n)} pays n’est pas affiché, parce que l’un de ses chiffres est zéro.`,
				other: `${num(n)} pays ne sont pas affichés, parce que l’un de leurs chiffres est zéro.`
			}),
		sentences: (sentences) => sentences.join(' ')
	},

	trueSize: {
		heading: 'Quelle est sa taille réelle\u00a0?',
		intro:
			'Cette carte utilise la projection de Mercator. La projection garde la forme exacte des petites zones. Mais elle étire davantage les terres quand elles sont plus loin de l’équateur. À 60°, elle dessine les terres à 4 fois leur taille réelle. Choisissez un pays. Faites-le ensuite glisser vers le nord ou vers le sud, et voyez sa taille changer.',
		area: (area) => `Sa superficie réelle est de ${area}. Une nouvelle position ne la change pas.`,
		atHome: (lat, times) =>
			`À sa position réelle, ${lat === null ? 'sur l’équateur' : `à ${parallel(lat)}`}, la carte dessine le pays à ${times === null ? 'sa taille réelle' : timesReal(times)}.`,
		moved: (lat, times) =>
			`${lat === null ? 'Sur l’équateur' : `À ${parallel(lat)}`}, la carte dessine le pays à ${times === null ? 'sa taille réelle' : timesReal(times)}.`,
		note: 'La mesure est celle du milieu du pays. La carte étire davantage ses bords éloignés.',
		toEquator: 'Placer sur l’équateur',
		back: 'Remettre à sa position',
		orChoose: 'Ou choisissez un pays sur la carte.',
		map: 'Carte du monde dans la projection de Mercator. Choisissez un pays.',
		piece: (name) =>
			`${name}. Faites glisser ce pays vers une autre latitude, ou appuyez sur les touches fléchées pour le déplacer.`,
		equator: 'Équateur'
	},

	projections: {
		heading: 'Le monde rond sur une carte plate',
		intro:
			'Vous ne pouvez pas aplatir un monde rond sans en étirer une partie. Chaque projection garde certaines choses exactes et en change d’autres. Choisissez chaque projection et voyez les terres se déplacer.',
		group: 'Projection',
		keeps: 'Ce qui reste exact\u00a0:',
		stretches: 'Ce qui est étiré\u00a0:',
		circles: 'Cercles de même taille',
		circlesNote:
			'Chaque cercle couvre la même superficie au sol. Là où une carte étire les terres, les cercles deviennent plus grands ou perdent leur forme ronde.',
		globe:
			'Le monde sur un globe. Faites glisser le globe ou appuyez sur les touches fléchées pour le tourner.',
		flat: 'Le monde sur une carte plate',
		kinds: {
			mercator: {
				name: 'Mercator',
				short: 'Pour diriger un navire',
				keeps:
					'Elle garde les angles exacts. Les petites zones gardent donc leur forme, et une route qui suit un seul cap de la boussole est une ligne droite.',
				stretches:
					'Elle étire les terres qui sont loin de l’équateur, et elle les étire davantage près des pôles. Elle ne peut pas montrer les pôles. Le Groenland semble aussi grand que l’Afrique, mais l’Afrique est 14 fois plus grande.'
			},
			'equal-earth': {
				name: 'Equal Earth',
				short: 'Superficies exactes',
				keeps:
					'Elle garde la superficie exacte de chaque lieu. Vous pouvez donc comparer les tailles dans toutes les parties de la carte.',
				stretches:
					'Elle change les formes. Près des bords de la carte, les formes sont plus plates et elles penchent.'
			},
			'natural-earth': {
				name: 'Natural Earth',
				short: 'La carte de ce site',
				keeps:
					'Elle ne garde rien de tout à fait exact. Elle change un peu chaque chose, pour que le monde entier semble presque exact.',
				stretches:
					'Elle étire les superficies et les formes, mais seulement un peu. Près des pôles, elle les étire davantage.'
			},
			globe: {
				name: 'Globe',
				short: 'Il n’étire rien',
				keeps:
					'Il garde tout exact\u00a0: les superficies, les formes, les distances et les directions. Un vrai globe fait de même.',
				stretches:
					'Il n’étire rien. Mais il montre seulement la moitié du monde à la fois, et vous voyez les bords de côté. Faites glisser le globe pour le tourner.'
			}
		}
	}
};
