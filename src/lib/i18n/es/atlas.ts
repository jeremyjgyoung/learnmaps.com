import { list, num, plural } from '../format.ts';
import type { Messages } from '../index.ts';

/** A position in an order; it goes with "dato": "3.º". */
const nth = (n: number) => `${num(n)}.º`;

const year = (y: number) => num(y, { useGrouping: false });

const tenths = (n: number) => num(n, { minimumFractionDigits: 1, maximumFractionDigits: 1 });

const parallel = (degrees: number) => `${num(Math.abs(degrees))}° ${degrees > 0 ? 'N' : 'S'}`;

/** How many times too large the map draws a country: "1,8 veces su tamaño real". */
const timesReal = (times: number) => `${tenths(times)} veces su tamaño real`;

/** Feminine nouns: the first word decides the article ("la provincia o territorio"). */
const fem = (noun: string) =>
	/^(entidad|provincia|unidad|regi[oó]n|comunidad|prefectura|cordillera)/i.test(noun);
const los = (many: string, count?: number) =>
	`${fem(many) ? 'las' : 'los'} ${count === undefined ? '' : `${num(count)} `}${many}`;
const upper = (text: string) => text.charAt(0).toUpperCase() + text.slice(1);
/** A small first letter, but "CO₂" stays as it is. */
const lower = (text: string) =>
	/^\p{Lu}\p{Ll}/u.test(text) ? text.charAt(0).toLowerCase() + text.slice(1) : text;
/** "17,2 millones habitantes" → "17,2 millones de habitantes". */
const conDe = (text: string) =>
	text.replace(/(mill[oó]n(?:es)?|bill[oó]n(?:es)?) (?!de )(?=\p{L})/gu, '$1 de ');

/** "el más alto" + "de 197", with "con empate" kept at the end. */
const among = (standout: string, rest: string) =>
	standout.replace(/(, con empate)?$/, (tie) => ` ${rest}${tie}`);

/** "en el Medio Oeste", "en las Islas", "en Kanto": the regions of the lands. */
const inRegion = (region: string) => {
	if (/^(Nor|Sur|Sud|Este|Oeste|Centro|Medio|Atlántico)/.test(region)) return `en el ${region}`;
	return /^(Islas|Provincias)/.test(region) ? `en las ${region}` : `en ${region}`;
};

export const atlas: Messages['atlas'] = {
	common: {
		atlas: 'Atlas',
		inAtlas: (page) => `${page} — Atlas`,
		countries: 'Países',
		riversAndMountains: 'Ríos y montañas',
		world: 'Mundo',
		country: 'País',
		territory: 'Territorio',
		noData: 'Sin datos',
		clear: 'Quitar la selección',
		selected: (name) => `Elegiste ${name}.`,
		sources: 'Fuentes y licencias',
		twoFigures: 'Dos datos',
		trueSize: 'Tamaño real',
		projections: 'Proyecciones',
		test: (game) => `Comprobar lo que sabes: ${game}`,
		mapWait: 'Espera a que se cargue el mapa.',
		mapFailed: 'El mapa no se cargó. Vuelve a cargar la página.'
	},

	loading: {
		figures: 'Espera a que se carguen los datos.',
		figuresFailed: 'Los datos no se cargaron. Vuelve a cargar la página.',
		description: 'Espera a que se cargue la descripción.',
		descriptionFailed: 'La descripción no se cargó. Vuelve a cargar la página.',
		capitals: 'Espera a que se carguen las capitales.',
		capitalsFailed: 'Las capitales no se cargaron. Vuelve a cargar la página.',
		water: 'Espera a que se carguen los ríos y los mares.',
		waterFailed: 'Los ríos y los mares no se cargaron. Vuelve a cargar la página.'
	},

	numbers: {
		ordinal: (n) => nth(n),
		percent: (n) => `${n} %`,
		under: (figure) => `menos de ${figure}`,
		inYear: (figure, y) => `${figure} en ${year(y)}`,
		withUnit: (figure, unit) => conDe(`${figure} ${unit}`),
		ofTotal: (share) => `${share} del total`,
		yearLabel: (y) => year(y),
		yearsLabel: (from, to) => `${year(from)}–${year(to)}`,
		coords: (lat, lon) =>
			`${tenths(Math.abs(lat))}° ${lat >= 0 ? 'N' : 'S'} ${tenths(Math.abs(lon))}° ${lon >= 0 ? 'E' : 'O'}`,
		latitude: (degrees) => parallel(degrees),

		keyUnder: (limit) => `Menos de ${limit}`,
		keyRange: (from, to) => `De ${from} a ${to}`,
		keyOver: (limit) => `${limit} o más`,

		rank: (place, of, joint, among) => {
			const count =
				among === 'countries'
					? plural(of, { one: `${num(of)} país`, other: `${num(of)} países` })
					: among === 'places'
						? plural(of, { one: `${num(of)} lugar`, other: `${num(of)} lugares` })
						: num(of);
			return `puesto ${num(place)} de ${count}${joint ? ', con empate' : ''}`;
		},
		standout: (end, place, joint) => {
			const which = end === 'top' ? 'más alto' : 'más bajo';
			return `el ${place === 1 ? '' : `${nth(place)} `}${which}${joint ? ', con empate' : ''}`;
		},
		standoutInWorld: (standout, of) => among(standout, `de ${num(of)}`),
		standoutInContinent: (standout, of, continent) =>
			among(standout, `de ${num(of)} en ${continent}`),
		standoutInRegion: (standout, of, region) =>
			among(standout, `de ${num(of)} ${inRegion(region)}`),
		standoutInLand: (standout, of, land) => among(standout, `de ${num(of)} en ${land}`),

		middle: (figure) => `El dato central es ${figure}.`,
		middleHalves: (figure) =>
			`El dato central es ${figure}. La mitad está por encima y la otra mitad está por debajo.`,

		onlyHolder: (name, whole) => `${name} es el único lugar de la lista. Tiene ${conDe(whole)}.`,
		holderOne: (name, more, whole) =>
			`Un solo lugar, ${name}, tiene ${more ? 'más de la mitad' : 'la mitad'} del total. Todos los lugares de la lista tienen juntos ${conDe(whole)}.`,
		holdersFew: (names, more, whole) =>
			`${list(names)} tienen juntos ${more ? 'más de la mitad' : 'la mitad'} del total. Todos los lugares de la lista tienen juntos ${conDe(whole)}.`,
		holdersMany: (count, more, whole) =>
			`Los ${num(count)} más grandes tienen juntos ${more ? 'más de la mitad' : 'la mitad'} del total. Todos los lugares de la lista tienen juntos ${conDe(whole)}.`,

		missing: (names) =>
			plural(names.length, {
				one: `${list(names)} no tiene datos.`,
				other: `${list(names)} no tienen datos.`
			}),
		noCrop: (count, among) =>
			among === 'countries'
				? plural(count, {
						one: 'El otro país no tiene producción registrada. El mapa no lo colorea.',
						other: `Los otros ${num(count)} países no tienen producción registrada. El mapa no los colorea.`
					})
				: plural(count, {
						one: 'El otro lugar no tiene producción registrada. El mapa no lo colorea.',
						other: `Los otros ${num(count)} lugares no tienen producción registrada. El mapa no los colorea.`
					}),

		yearsOne: (y) => `Los datos son de ${year(y)}.`,
		yearsSpan: (from, to) => `Los datos son de ${year(from)} a ${year(to)}.`,
		yearsMostLast: (from, to) =>
			`Los datos son de ${year(from)} a ${year(to)}. La mayoría son de ${year(to)}.`,
		yearsMostFrom: (from, to, most) =>
			`Los datos son de ${year(from)} a ${year(to)}. La mayoría son de ${year(most)} o de años posteriores.`,
		cardYear: (y) =>
			`La mayoría de los datos son de ${year(y)}. Un dato de otro año muestra su año.`,
		cardYears: (from, to) =>
			`La mayoría de los datos son de ${year(from)} a ${year(to)}. Un dato de otro año muestra su año.`
	},

	compass: {
		north: 'norte',
		northEast: 'noreste',
		east: 'este',
		southEast: 'sureste',
		south: 'sur',
		southWest: 'suroeste',
		west: 'oeste',
		northWest: 'noroeste'
	},

	home: {
		title: 'Explora el mundo',
		seen: (seen, total) => `Viste ${num(seen)} de ${num(total)} países y territorios`,
		heading: 'Elige un país para aprender sobre él',
		intro:
			'Este es un mapa del mundo para aprender. Tiene una lección para cada continente, juegos y un atlas de datos.',
		find: 'Buscar',
		startHere: 'O empieza aquí',
		waterCount: (find, oceans) =>
			plural(oceans, {
				one: `${num(find)} para buscar · ${num(oceans)} océano`,
				other: `${num(find)} para buscar · ${num(oceans)} océanos`
			}),
		waterHint:
			'Elige un río, un lago, una cordillera, un desierto o un mar en el mapa para ver su nombre.',
		theOceans: 'Los océanos'
	},

	find: {
		placeholder: 'Escribe el nombre de un país',
		show: 'Mostrar la lista',
		hide: 'Ocultar la lista',
		list: 'Lugares',
		none: 'Ningún lugar coincide'
	},

	card: {
		share: (name) => `Compartir: ${name}`,
		capital: 'Capital',
		continent: 'Continente',
		coast: 'Costa',
		landlocked: 'Ninguna. No tiene salida al mar.',
		status: 'Estatus',
		ownName: 'Su propio nombre',
		about: (name) => `Acerca de ${name}`,
		suppliedBy: (source) => `${source} proporciona los datos.`,
		rankOne: 'El puesto 1 es el dato más alto.',
		line: 'La línea debajo de cada dato muestra su posición entre el dato más bajo y el dato más alto.',
		neighbours: (count) => `Limita con ${num(count)}`,
		noNeighbours: 'Sin fronteras terrestres',
		learn: (continent) => `Lección: ${continent}`,
		quiz: (continent) => `Empezar un cuestionario sobre ${continent}`,
		notInLesson:
			'Este lugar no está en ninguna lección. Elige uno de sus vecinos o vuelve al mundo.',

		standsOut: 'Destaca por',
		allFigures: 'Todos sus datos',
		chooseOne: 'Elige uno para verlo en el mapa',
		similar: 'Lugares más parecidos',
		byRank: 'Por puesto, en los datos que tienen los dos'
	},

	unit: {
		all: (many) => `${fem(many) ? 'Todas' : 'Todos'} ${los(many)}`,
		kind: (kind) => upper(kind),
		capital: () => 'Capital',
		capitalAndCity: 'Capital y ciudad más grande',
		city: 'Ciudad más grande',
		joined: (order, count) => `puesto ${num(order)} de ${num(count)}`,
		languages: 'También se habla',
		peak: 'Punto más alto',
		height: (peak, metres) => `${peak}, ${metres} m`,
		figuresFrom: (who) => `Los datos son de ${who}.`.replace(' de el ', ' del '),
		rankOne: (count, many) => `El puesto 1 es el dato más alto de ${los(many, count)}.`,
		plainMap: 'Mapa simple',
		learn: (many) => `Aprender ${los(many)} desde aquí`,
		quiz: (many) => `Empezar un cuestionario sobre ${los(many)}`
	},

	showing: {
		label: 'El mapa muestra',
		menu: 'Qué muestra el mapa',
		places: 'Lugares',
		tools: 'Herramientas'
	},

	legend: {
		scale: 'Un color más claro muestra menos. Un color más oscuro muestra más.',
		less: 'Menos',
		more: 'Más',
		notStarted: 'Sin empezar',
		seen: 'Visto',
		known: 'Aprendido',
		selected: 'Elegido'
	},

	figure: {
		share: 'Compartir este mapa',
		anchor: (name) =>
			`${name} tiene la mayor cantidad en relación con su superficie. Mantiene su tamaño y los otros lugares se hacen más pequeños.`,
		allFigures: 'Todos sus datos',
		where: 'Dónde',
		withTerritories: 'Con territorios',
		inOrder: (count, territories, continent, unit) => {
			const what = territories
				? plural(count, { one: `${num(count)} lugar`, other: `${num(count)} lugares` })
				: plural(count, { one: `${num(count)} país`, other: `${num(count)} países` });
			return `${what}${continent === null ? '' : ` de ${continent}`} en orden · ${unit}`;
		},
		first: (end) => `Primero: ${lower(end)}`,
		ranges: 'Cuántos hay en cada rango',
		holders: 'Los lugares con más',
		have: (count, total) =>
			plural(count, {
				one: `${num(count)} de los ${num(total)} lugares del mapa tiene datos.`,
				other: `${num(count)} de los ${num(total)} lugares del mapa tienen datos.`
			}),
		compare: 'Comparar con otro dato',
		source: 'Fuente',
		allSources: 'Todas las fuentes y licencias'
	},

	totals: {
		people: {
			name: 'Población',
			resize: 'Cambiar el tamaño según la población',
			drawn: 'El mapa dibuja cada lugar tan grande como su parte de la población.'
		},
		'city-people': {
			name: 'Población urbana',
			resize: 'Cambiar el tamaño según la población urbana',
			drawn:
				'El mapa dibuja cada lugar tan grande como su parte de las personas que viven en ciudades.'
		},
		'forest-area': {
			name: 'Bosques',
			resize: 'Cambiar el tamaño según los bosques',
			drawn: 'El mapa dibuja cada lugar tan grande como su parte de los bosques.'
		},
		'farmland-area': {
			name: 'Tierras agrícolas',
			resize: 'Cambiar el tamaño según las tierras agrícolas',
			drawn: 'El mapa dibuja cada lugar tan grande como su parte de las tierras agrícolas.'
		},
		'protected-area': {
			name: 'Tierras protegidas',
			resize: 'Cambiar el tamaño según las tierras protegidas',
			drawn: 'El mapa dibuja cada lugar tan grande como su parte de las tierras protegidas.'
		},
		earnings: {
			name: 'Producción total',
			resize: 'Cambiar el tamaño según la producción total',
			drawn:
				'El mapa dibuja cada lugar tan grande como su parte del valor de todo lo que se produce en el mundo en un año.'
		},
		'co2-total': {
			name: 'CO₂ emitido',
			resize: 'Cambiar el tamaño según el CO₂ emitido',
			drawn: 'El mapa dibuja cada lugar tan grande como su parte del CO₂ emitido.'
		},
		'fish-catch': {
			name: 'Pescado y mariscos',
			resize: 'Cambiar el tamaño según el pescado y los mariscos',
			drawn:
				'El mapa dibuja cada lugar tan grande como su parte del pescado que se captura y se cría.'
		},
		'coffee-crop': {
			name: 'Café',
			resize: 'Cambiar el tamaño según el café',
			drawn: 'El mapa dibuja cada lugar tan grande como su parte del café que se cosecha.'
		},
		'cocoa-crop': {
			name: 'Cacao',
			resize: 'Cambiar el tamaño según el cacao',
			drawn: 'El mapa dibuja cada lugar tan grande como su parte del cacao que se cosecha.'
		},
		'rice-crop': {
			name: 'Arroz',
			resize: 'Cambiar el tamaño según el arroz',
			drawn: 'El mapa dibuja cada lugar tan grande como su parte del arroz que se cosecha.'
		},
		'wheat-crop': {
			name: 'Trigo',
			resize: 'Cambiar el tamaño según el trigo',
			drawn: 'El mapa dibuja cada lugar tan grande como su parte del trigo que se cosecha.'
		},
		'banana-crop': {
			name: 'Bananas',
			resize: 'Cambiar el tamaño según las bananas',
			drawn: 'El mapa dibuja cada lugar tan grande como su parte de las bananas que se cosechan.'
		},
		'sugar-cane-crop': {
			name: 'Caña de azúcar',
			resize: 'Cambiar el tamaño según la caña de azúcar',
			drawn:
				'El mapa dibuja cada lugar tan grande como su parte de la caña de azúcar que se cosecha.'
		},
		'palm-oil-crop': {
			name: 'Aceite de palma',
			resize: 'Cambiar el tamaño según el aceite de palma',
			drawn:
				'El mapa dibuja cada lugar tan grande como su parte del aceite de palma que se produce.'
		}
	},

	compare: {
		heading: 'Compara dos datos',
		intro:
			'Cada país es un punto. Elige un dato de izquierda a derecha y un dato de abajo arriba. Luego mira si los países con más de uno tienen también más del otro.',
		up: 'De abajo arriba',
		across: 'De izquierda a derecha',
		swap: 'Intercambiar los dos datos',
		chart: (up, across, pattern) => `${up} en comparación con ${lower(across)}. ${pattern}`,
		highlight: 'Resalta un continente',
		shows: (count, continent) => {
			const where = continent === null ? '' : ` de ${continent}`;
			return plural(count, {
				one: `Qué muestra ${num(count)} país${where}`,
				other: `Qué muestran los ${num(count)} países${where}`
			});
		},
		caution: 'Esto es un patrón y no una causa. Otra cosa puede cambiar los dos datos.',

		tooFew: 'Los lugares que tienen los dos datos son muy pocos para mostrar un patrón.',
		same: 'Uno de los datos es igual en todos estos lugares. Por eso no hay ningún patrón.',
		little: 'Tener más de uno dice poco sobre el otro.',
		more: (often) =>
			often === 3
				? 'Los lugares con más de uno casi siempre tienen más del otro.'
				: often === 2
					? 'Los lugares con más de uno generalmente tienen más del otro.'
					: 'En más de la mitad de los casos, los lugares con más de uno tienen más del otro.',
		less: (often) =>
			often === 3
				? 'Los lugares con más de uno casi siempre tienen menos del otro.'
				: often === 2
					? 'Los lugares con más de uno generalmente tienen menos del otro.'
					: 'En más de la mitad de los casos, los lugares con más de uno tienen menos del otro.',

		linesBoth: (times) =>
			`En las dos direcciones, cada línea vale ${times === 100 ? 'cien' : 'diez'} veces la anterior.`,
		linesAcross: (times) =>
			`De izquierda a derecha, cada línea vale ${times === 100 ? 'cien' : 'diez'} veces la anterior.`,
		linesUp: (times) =>
			`De abajo arriba, cada línea vale ${times === 100 ? 'cien' : 'diez'} veces la anterior.`,
		hidden: (count) =>
			plural(count, {
				one: `No se muestra ${num(count)} país, porque uno de sus datos es cero.`,
				other: `No se muestran ${num(count)} países, porque uno de sus datos es cero.`
			}),
		sentences: (sentences) => sentences.join(' ')
	},

	trueSize: {
		heading: '¿Cuál es su tamaño real?',
		intro:
			'Este mapa usa la proyección de Mercator. La proyección mantiene correctas las formas de las zonas pequeñas. Pero estira más la tierra cuando está más lejos del ecuador. A 60° dibuja la tierra con 4 veces su tamaño real. Elige un país. Luego arrástralo al norte o al sur y mira cómo cambia su tamaño.',
		area: (area) => `Su superficie real es de ${conDe(area)}. Una posición nueva no la cambia.`,
		atHome: (lat, times) =>
			`En su posición real, ${lat === null ? 'en el ecuador' : `a ${parallel(lat)}`}, el mapa lo dibuja con ${times === null ? 'su tamaño real' : timesReal(times)}.`,
		moved: (lat, times) =>
			`${lat === null ? 'En el ecuador' : `A ${parallel(lat)}`}, el mapa lo dibuja con ${times === null ? 'su tamaño real' : timesReal(times)}.`,
		note: 'La medida es para el centro del país. El mapa estira más sus bordes lejanos.',
		toEquator: 'Mover al ecuador',
		back: 'Mover de vuelta',
		orChoose: 'O elige un país en el mapa.',
		map: 'Mapa del mundo en la proyección de Mercator. Elige un país.',
		piece: (name) =>
			`${name}. Arrastra el país a otra latitud o pulsa las teclas de flecha para moverlo.`,
		equator: 'Ecuador'
	},

	projections: {
		heading: 'El mundo redondo en un mapa plano',
		intro:
			'No puedes hacer plano un mundo redondo sin estirar alguna parte. Cada proyección mantiene correctas algunas cosas y cambia otras. Elige cada proyección y mira cómo se mueve la tierra.',
		group: 'Proyección',
		keeps: 'Mantiene correcto:',
		stretches: 'Estira:',
		circles: 'Círculos del mismo tamaño',
		circlesNote:
			'Cada círculo cubre la misma superficie de terreno. Donde un mapa estira la tierra, los círculos se hacen más grandes o pierden su forma redonda.',
		globe:
			'El mundo en un globo terráqueo. Arrastra el globo o pulsa las teclas de flecha para girarlo.',
		flat: 'El mundo en un mapa plano',
		kinds: {
			mercator: {
				name: 'Mercator',
				short: 'Para guiar un barco',
				keeps:
					'Mantiene correctos los ángulos. Por eso las zonas pequeñas mantienen su forma y una ruta con un solo rumbo de la brújula es una línea recta.',
				stretches:
					'Estira la tierra que está lejos del ecuador y la estira más cerca de los polos. No puede mostrar los polos. Groenlandia parece tan grande como África, pero África es 14 veces más grande.'
			},
			'equal-earth': {
				name: 'Equal Earth',
				short: 'Superficies correctas',
				keeps:
					'Mantiene correcta la superficie de cada lugar. Por eso puedes comparar tamaños en todas las partes del mapa.',
				stretches:
					'Cambia las formas. Cerca de los bordes del mapa, las formas son más planas y están inclinadas.'
			},
			'natural-earth': {
				name: 'Natural Earth',
				short: 'El mapa de este sitio',
				keeps:
					'No mantiene nada correcto por completo. Cambia un poco cada cosa para que el mundo entero parezca casi correcto.',
				stretches:
					'Estira las superficies y las formas, pero solo un poco. Cerca de los polos las estira más.'
			},
			globe: {
				name: 'Globo terráqueo',
				short: 'No estira nada',
				keeps:
					'Mantiene correctas todas las cosas: las superficies, las formas, las distancias y las direcciones. Un globo terráqueo real hace lo mismo.',
				stretches:
					'No estira nada. Pero muestra solo la mitad del mundo a la vez y los bordes se ven de lado. Arrastra el globo para girarlo.'
			}
		}
	}
};
