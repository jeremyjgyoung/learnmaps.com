import { list, num, plural } from '../format.ts';
import type { Messages } from '../index.ts';

/** A position in an order: "3º". It goes with "lugar" and "indicador". */
const nth = (n: number) => `${num(n)}º`;

/** A year has no mark between the thousands: "2011". */
const year = (y: number) => num(y, { useGrouping: false });

const tenths = (n: number) => num(n, { minimumFractionDigits: 1, maximumFractionDigits: 1 });

const parallel = (degrees: number) => `${num(Math.abs(degrees))}° ${degrees > 0 ? 'N' : 'S'}`;

/** "1,8 vez o tamanho real", but "4,0 vezes o tamanho real". */
const timesTrueSize = (times: number) => {
	const shown = Number(times.toFixed(1));
	return plural(shown, {
		one: `${tenths(shown)} vez o tamanho real`,
		other: `${tenths(shown)} vezes o tamanho real`
	});
};

/** "8,09 bilhões de habitantes", but "390.000 habitantes". */
const counted = (figure: string, noun: string) =>
	/lh(?:ão|ões)$/.test(figure) ? `${figure} de ${noun}` : `${figure} ${noun}`;

/** A name with its article after "em": "no Brasil", "em Cuba". */
const em = (name: string) => (/^(?:o|a|os|as) /.test(name) ? `n${name}` : `em ${name}`);

/** The nouns of the lands that are feminine. */
const fem = (noun: string) =>
	/^(?:província|unidade|entidade|região|regiões|comunidade)/i.test(noun);

/** "os estados", "as províncias". */
const os = (noun: string) => `${fem(noun) ? 'as' : 'os'} ${noun}`;

/** A label with a small first letter, to go after a colon. */
const small = (label: string) => label.charAt(0).toLowerCase() + label.slice(1);

const TIE = ' (empate)';

/** Keeps "(empate)" at the end: "o 2º mais alto de 38 na Ásia (empate)". */
const among = (standout: string, rest: string) =>
	standout.endsWith(TIE)
		? `${standout.slice(0, -TIE.length)} ${rest}${TIE}`
		: `${standout} ${rest}`;

export const atlas: Messages['atlas'] = {
	common: {
		atlas: 'Atlas',
		inAtlas: (page) => `${page} — Atlas`,
		countries: 'Países',
		riversAndMountains: 'Rios e montanhas',
		world: 'Mundo',
		country: 'País',
		territory: 'Território',
		noData: 'Sem dados',
		clear: 'Limpar a seleção',
		selected: (name) => `Você escolheu ${name}.`,
		sources: 'Fontes e licenças',
		twoFigures: 'Dois indicadores',
		trueSize: 'Tamanho real',
		projections: 'Projeções',
		test: (game) => `Teste seu conhecimento: ${game}`,
		mapWait: 'Aguarde o mapa.',
		mapFailed: 'O mapa não carregou. Recarregue a página.'
	},

	loading: {
		figures: 'Aguarde os indicadores.',
		figuresFailed: 'Os indicadores não carregaram. Recarregue a página.',
		description: 'Aguarde a descrição.',
		descriptionFailed: 'A descrição não carregou. Recarregue a página.',
		capitals: 'Aguarde as capitais.',
		capitalsFailed: 'As capitais não carregaram. Recarregue a página.',
		water: 'Aguarde os rios e os mares.',
		waterFailed: 'Os rios e os mares não carregaram. Recarregue a página.'
	},

	numbers: {
		ordinal: (n) => nth(n),
		percent: (n) => `${n}%`,
		under: (figure) => `menos de ${figure}`,
		inYear: (figure, y) => `${figure} em ${year(y)}`,
		withUnit: (figure, unit) => counted(figure, unit),
		ofTotal: (share) => `${share} do total`,
		yearLabel: (y) => year(y),
		yearsLabel: (from, to) => `${year(from)}–${year(to)}`,
		coords: (lat, lon) =>
			`${tenths(Math.abs(lat))}° ${lat >= 0 ? 'N' : 'S'} ${tenths(Math.abs(lon))}° ${lon >= 0 ? 'L' : 'O'}`,
		latitude: (degrees) => parallel(degrees),

		keyUnder: (limit) => `Menos de ${limit}`,
		keyRange: (from, to) => `${from} a ${to}`,
		keyOver: (limit) => `${limit} ou mais`,

		rank: (place, of, joint, among) => {
			const count =
				among === 'countries'
					? plural(of, { one: `${num(of)} país`, other: `${num(of)} países` })
					: among === 'places'
						? plural(of, { one: `${num(of)} lugar`, other: `${num(of)} lugares` })
						: num(of);
			return `${nth(place)} de ${count}${joint ? TIE : ''}`;
		},
		standout: (end, place, joint) => {
			const which = end === 'top' ? 'mais alto' : 'mais baixo';
			return `o ${place === 1 ? '' : `${nth(place)} `}${which}${joint ? TIE : ''}`;
		},
		standoutInWorld: (standout, of) => among(standout, `de ${num(of)}`),
		standoutInContinent: (standout, of, continent) =>
			among(standout, `de ${num(of)} na ${continent}`),
		standoutInRegion: (standout, of, region) =>
			among(standout, `de ${num(of)} na região ${region}`),
		standoutInLand: (standout, of, land) => among(standout, `de ${num(of)} ${em(land)}`),

		middle: (figure) => `O indicador do meio é de ${figure}.`,
		middleHalves: (figure) =>
			`O indicador do meio é de ${figure}. Metade dos lugares está acima dele e metade está abaixo.`,

		// The names come with no article here, so they go after a colon.
		onlyHolder: (name, whole) => `Há só um lugar na lista: ${name}. O total é de ${whole}.`,
		holderOne: (name, more, whole) =>
			more
				? `Um só lugar tem mais da metade do total: ${name}. Todos os lugares da lista têm juntos ${whole}.`
				: `Um só lugar tem metade do total: ${name}. Todos os lugares da lista têm juntos ${whole}.`,
		holdersFew: (names, more, whole) =>
			more
				? `Estes lugares têm juntos mais da metade do total: ${list(names)}. Todos os lugares da lista têm juntos ${whole}.`
				: `Estes lugares têm juntos metade do total: ${list(names)}. Todos os lugares da lista têm juntos ${whole}.`,
		holdersMany: (count, more, whole) =>
			more
				? `Os ${num(count)} maiores têm juntos mais da metade do total. Todos os lugares da lista têm juntos ${whole}.`
				: `Os ${num(count)} maiores têm juntos metade do total. Todos os lugares da lista têm juntos ${whole}.`,

		missing: (names) => `Sem indicador: ${list(names)}.`,
		noCrop: (count, among) =>
			among === 'countries'
				? plural(count, {
						one: 'O outro país não tem produção registrada. O mapa não colore esse país.',
						other: `Os outros ${num(count)} países não têm produção registrada. O mapa não colore esses países.`
					})
				: plural(count, {
						one: 'O outro lugar não tem produção registrada. O mapa não colore esse lugar.',
						other: `Os outros ${num(count)} lugares não têm produção registrada. O mapa não colore esses lugares.`
					}),

		yearsOne: (y) => `Os indicadores são de ${year(y)}.`,
		yearsSpan: (from, to) => `Os indicadores são de ${year(from)} a ${year(to)}.`,
		yearsMostLast: (from, to) =>
			`Os indicadores são de ${year(from)} a ${year(to)}. A maioria é de ${year(to)}.`,
		yearsMostFrom: (from, to, most) =>
			`Os indicadores são de ${year(from)} a ${year(to)}. A maioria é de ${year(most)} ou de um ano posterior.`,
		cardYear: (y) =>
			`A maioria dos indicadores é de ${year(y)}. Quando um indicador é de outro ano, esse ano aparece junto.`,
		cardYears: (from, to) =>
			`A maioria dos indicadores é de ${year(from)} a ${year(to)}. Quando um indicador é de outro ano, esse ano aparece junto.`
	},

	compass: {
		north: 'norte',
		northEast: 'nordeste',
		east: 'leste',
		southEast: 'sudeste',
		south: 'sul',
		southWest: 'sudoeste',
		west: 'oeste',
		northWest: 'noroeste'
	},

	home: {
		title: 'Explore o mundo',
		seen: (seen, total) => `Você viu ${num(seen)} de ${num(total)} países e territórios`,
		heading: 'Escolha um país para aprender sobre ele',
		intro:
			'Este é um mapa do mundo para aprender. Ele tem uma lição para cada continente, jogos e um atlas de indicadores.',
		find: 'Encontrar',
		startHere: 'Ou comece aqui',
		waterCount: (find, oceans) =>
			plural(oceans, {
				one: `${num(find)} para encontrar · ${num(oceans)} oceano`,
				other: `${num(find)} para encontrar · ${num(oceans)} oceanos`
			}),
		waterHint:
			'Escolha um rio, um lago, uma cordilheira, um deserto ou um mar no mapa para ver o nome.',
		theOceans: 'Os oceanos'
	},

	find: {
		placeholder: 'Digite o nome de um país',
		show: 'Mostrar a lista',
		hide: 'Ocultar a lista',
		list: 'Lugares',
		none: 'Nenhum lugar com esse nome'
	},

	card: {
		share: (name) => `Compartilhar: ${name}`,
		capital: 'Capital',
		continent: 'Continente',
		coast: 'Litoral',
		landlocked: 'Não tem litoral.',
		status: 'Situação',
		ownName: 'Nome que adota',
		about: (name) => `Sobre ${name}`,
		suppliedBy: (source) => `O ${source} fornece os indicadores.`,
		rankOne: 'A posição 1 é a mais alta.',
		line: 'A linha abaixo de cada indicador mostra sua posição entre o indicador mais baixo e o indicador mais alto.',
		neighbours: (count) => `Faz fronteira com ${num(count)}`,
		noNeighbours: 'Sem fronteiras terrestres',
		learn: (continent) => `Lição: ${continent}`,
		quiz: (continent) => `Começar um quiz sobre a ${continent}`,
		notInLesson:
			'Este lugar não está em uma lição. Escolha um de seus vizinhos ou volte para o mundo.',

		standsOut: 'Destaca-se por',
		allFigures: 'Todos os seus indicadores',
		chooseOne: 'Escolha um para ver no mapa',
		similar: 'Lugares mais parecidos',
		byRank: 'Pela posição, nos indicadores que os dois têm'
	},

	unit: {
		all: (many) => `${fem(many) ? 'Todas' : 'Todos'} ${os(many)}`,
		kind: (kind) => kind.charAt(0).toUpperCase() + kind.slice(1),
		// One word for the capital of a state, a province or a region.
		capital: () => 'Capital',
		capitalAndCity: 'Capital e maior cidade',
		city: 'Maior cidade',
		joined: (order, count) => `${nth(order)} de ${num(count)}`,
		languages: 'Também se fala',
		peak: 'Ponto mais alto',
		height: (peak, metres) => `${peak}, ${metres} m`,
		figuresFrom: (who) => `Fonte dos indicadores: ${who}.`,
		rankOne: (count, many) =>
			`A posição 1 é a mais alta entre ${fem(many) ? 'as' : 'os'} ${num(count)} ${many}.`,
		plainMap: 'Mapa simples',
		learn: (many) => `Aprender ${os(many)} a partir daqui`,
		quiz: (many) => `Começar um quiz sobre ${os(many)}`
	},

	showing: {
		label: 'O mapa mostra',
		menu: 'O que o mapa mostra',
		places: 'Lugares',
		tools: 'Ferramentas'
	},

	legend: {
		scale: 'Uma cor mais clara mostra menos. Uma cor mais escura mostra mais.',
		less: 'Menos',
		more: 'Mais',
		notStarted: 'Não iniciado',
		seen: 'Visto',
		known: 'Conhecido',
		selected: 'Selecionado'
	},

	figure: {
		share: 'Compartilhar este mapa',
		anchor: (name) =>
			`O tamanho deste lugar não muda: ${name}. É o lugar com o maior indicador em relação à área. Os outros lugares ficam menores.`,
		allFigures: 'Todos os seus indicadores',
		where: 'Onde',
		withTerritories: 'Com territórios',
		inOrder: (count, territories, continent, unit) => {
			const what = territories
				? plural(count, { one: `${num(count)} lugar`, other: `${num(count)} lugares` })
				: plural(count, { one: `${num(count)} país`, other: `${num(count)} países` });
			return `${what}${continent === null ? '' : ` da ${continent}`} em ordem · ${unit}`;
		},
		first: (end) => `Primeiro: ${small(end)}`,
		ranges: 'Quantos há em cada faixa',
		holders: 'Os lugares que têm mais',
		have: (count, total) =>
			plural(count, {
				one: `${num(count)} dos ${num(total)} lugares do mapa tem um indicador.`,
				other: `${num(count)} dos ${num(total)} lugares do mapa têm um indicador.`
			}),
		compare: 'Comparar com outro indicador',
		source: 'Fonte',
		allSources: 'Todas as fontes e licenças'
	},

	totals: {
		people: {
			name: 'Habitantes',
			resize: 'Alterar o tamanho por habitantes',
			drawn: 'O mapa desenha cada lugar com o tamanho da sua parcela dos habitantes.'
		},
		'city-people': {
			name: 'População urbana',
			resize: 'Alterar o tamanho por população urbana',
			drawn:
				'O mapa desenha cada lugar com o tamanho da sua parcela das pessoas que vivem em cidades.'
		},
		'forest-area': {
			name: 'Florestas',
			resize: 'Alterar o tamanho por florestas',
			drawn: 'O mapa desenha cada lugar com o tamanho da sua parcela das florestas.'
		},
		'farmland-area': {
			name: 'Terras agrícolas',
			resize: 'Alterar o tamanho por terras agrícolas',
			drawn: 'O mapa desenha cada lugar com o tamanho da sua parcela das terras agrícolas.'
		},
		'protected-area': {
			name: 'Terras protegidas',
			resize: 'Alterar o tamanho por terras protegidas',
			drawn: 'O mapa desenha cada lugar com o tamanho da sua parcela das terras protegidas.'
		},
		earnings: {
			name: 'PIB total',
			resize: 'Alterar o tamanho por PIB total',
			drawn:
				'O mapa desenha cada lugar com o tamanho da sua parcela do valor de tudo o que o mundo produz em um ano.'
		},
		'co2-total': {
			name: 'CO₂ emitido',
			resize: 'Alterar o tamanho por CO₂ emitido',
			drawn: 'O mapa desenha cada lugar com o tamanho da sua parcela do CO₂ emitido.'
		},
		'fish-catch': {
			name: 'Peixes e frutos do mar',
			resize: 'Alterar o tamanho por peixes e frutos do mar',
			drawn: 'O mapa desenha cada lugar com o tamanho da sua parcela dos peixes pescados e criados.'
		},
		'coffee-crop': {
			name: 'Café',
			resize: 'Alterar o tamanho por café',
			drawn: 'O mapa desenha cada lugar com o tamanho da sua parcela do café cultivado.'
		},
		'cocoa-crop': {
			name: 'Cacau',
			resize: 'Alterar o tamanho por cacau',
			drawn: 'O mapa desenha cada lugar com o tamanho da sua parcela do cacau cultivado.'
		},
		'rice-crop': {
			name: 'Arroz',
			resize: 'Alterar o tamanho por arroz',
			drawn: 'O mapa desenha cada lugar com o tamanho da sua parcela do arroz cultivado.'
		},
		'wheat-crop': {
			name: 'Trigo',
			resize: 'Alterar o tamanho por trigo',
			drawn: 'O mapa desenha cada lugar com o tamanho da sua parcela do trigo cultivado.'
		},
		'banana-crop': {
			name: 'Banana',
			resize: 'Alterar o tamanho por banana',
			drawn: 'O mapa desenha cada lugar com o tamanho da sua parcela da banana cultivada.'
		},
		'sugar-cane-crop': {
			name: 'Cana-de-açúcar',
			resize: 'Alterar o tamanho por cana-de-açúcar',
			drawn: 'O mapa desenha cada lugar com o tamanho da sua parcela da cana-de-açúcar cultivada.'
		},
		'palm-oil-crop': {
			name: 'Óleo de palma',
			resize: 'Alterar o tamanho por óleo de palma',
			drawn: 'O mapa desenha cada lugar com o tamanho da sua parcela do óleo de palma produzido.'
		}
	},

	compare: {
		heading: 'Compare dois indicadores',
		intro:
			'Cada país é um ponto. Escolha um indicador que cresce da esquerda para a direita e outro que cresce de baixo para cima. Depois veja se os países com um indicador mais alto também têm o outro mais alto.',
		up: 'De baixo para cima',
		across: 'Da esquerda para a direita',
		swap: 'Trocar os dois indicadores',
		chart: (up, across, pattern) => `Comparação de dois indicadores: ${up} e ${across}. ${pattern}`,
		highlight: 'Destacar um continente',
		shows: (count, continent) => {
			const where = continent === null ? '' : ` da ${continent}`;
			return plural(count, {
				one: `O que mostra ${num(count)} país${where}`,
				other: `O que mostram os ${num(count)} países${where}`
			});
		},
		caution: 'Isto é um padrão, e não uma causa. Outra coisa pode mudar os dois indicadores.',

		tooFew: 'Poucos lugares têm os dois indicadores. Não é possível mostrar um padrão.',
		same: 'Um dos indicadores é igual em todos esses lugares. Por isso não há padrão.',
		little: 'Um indicador mais alto diz pouco sobre o outro.',
		// "mais de um" also means "more than one", so the sentences say "mais alto".
		more: (often) =>
			often === 3
				? 'Nos lugares em que um indicador é mais alto, o outro quase sempre é mais alto.'
				: often === 2
					? 'Nos lugares em que um indicador é mais alto, o outro geralmente é mais alto.'
					: 'Nos lugares em que um indicador é mais alto, o outro é mais alto em mais da metade das vezes.',
		less: (often) =>
			often === 3
				? 'Nos lugares em que um indicador é mais alto, o outro quase sempre é mais baixo.'
				: often === 2
					? 'Nos lugares em que um indicador é mais alto, o outro geralmente é mais baixo.'
					: 'Nos lugares em que um indicador é mais alto, o outro é mais baixo em mais da metade das vezes.',

		linesBoth: (times) =>
			`Nas duas direções, cada linha vale ${times === 100 ? 'cem' : 'dez'} vezes a anterior.`,
		linesAcross: (times) =>
			`Da esquerda para a direita, cada linha vale ${times === 100 ? 'cem' : 'dez'} vezes a anterior.`,
		linesUp: (times) =>
			`De baixo para cima, cada linha vale ${times === 100 ? 'cem' : 'dez'} vezes a anterior.`,
		hidden: (count) =>
			plural(count, {
				one: `${num(count)} país não aparece, porque um de seus indicadores é zero.`,
				other: `${num(count)} países não aparecem, porque um de seus indicadores é zero.`
			}),
		sentences: (sentences) => sentences.join(' ')
	},

	trueSize: {
		heading: 'Qual é o tamanho real?',
		intro:
			'Este mapa usa a projeção de Mercator. A projeção mantém corretas as formas das áreas pequenas. Mas ela estica mais a terra que fica mais longe da linha do equador. A 60°, ela desenha a terra com 4 vezes o tamanho real. Escolha um país. Depois arraste o país para o norte ou para o sul e veja o tamanho mudar.',
		area: (area) => `Sua área real é de ${area}. Uma nova posição não muda essa área.`,
		atHome: (lat, times) => {
			const where = lat === null ? 'na linha do equador' : `a ${parallel(lat)}`;
			return times === null
				? `Em sua posição real, ${where}, o mapa desenha o país no tamanho real.`
				: `Em sua posição real, ${where}, o mapa desenha o país com ${timesTrueSize(times)}.`;
		},
		moved: (lat, times) => {
			const where = lat === null ? 'Na linha do equador' : `A ${parallel(lat)}`;
			return times === null
				? `${where}, o mapa desenha o país no tamanho real.`
				: `${where}, o mapa desenha o país com ${timesTrueSize(times)}.`;
		},
		note: 'A medida é do centro do país. O mapa estica mais as bordas distantes.',
		toEquator: 'Mover para a linha do equador',
		back: 'Mover de volta',
		orChoose: 'Ou escolha um país no mapa.',
		map: 'Mapa-múndi na projeção de Mercator. Escolha um país.',
		piece: (name) =>
			`${name}. Arraste o país para outra latitude ou pressione as teclas de seta para mover o país.`,
		equator: 'Linha do equador'
	},

	projections: {
		heading: 'O mundo redondo em um mapa plano',
		intro:
			'Não é possível deixar plano um mundo redondo sem esticar alguma parte dele. Cada projeção mantém algumas coisas corretas e muda outras. Escolha cada projeção e veja a terra se mover.',
		group: 'Projeção',
		keeps: 'Mantém correto:',
		stretches: 'Estica:',
		circles: 'Círculos de tamanho igual',
		circlesNote:
			'Cada círculo cobre a mesma área de solo. Onde um mapa estica a terra, os círculos ficam maiores ou perdem a forma redonda.',
		globe: 'O mundo em um globo. Arraste o globo ou pressione as teclas de seta para girá-lo.',
		flat: 'O mundo em um mapa plano',
		kinds: {
			mercator: {
				name: 'Mercator',
				short: 'Para guiar um navio',
				keeps:
					'Ela mantém os ângulos corretos. Assim, as áreas pequenas mantêm suas formas, e uma rota com um só rumo da bússola é uma linha reta.',
				stretches:
					'Ela estica a terra que fica longe da linha do equador e estica mais a terra perto dos polos. Ela não consegue mostrar os polos. A Groenlândia parece tão grande quanto a África, mas a África é 14 vezes maior.'
			},
			'equal-earth': {
				name: 'Equal Earth',
				short: 'Todas as áreas corretas',
				keeps:
					'Ela mantém correta a área de cada lugar. Assim, você pode comparar tamanhos em todas as partes do mapa.',
				stretches:
					'Ela muda as formas. Perto das bordas do mapa, as formas ficam mais achatadas e inclinadas.'
			},
			'natural-earth': {
				name: 'Natural Earth',
				short: 'O mapa deste site',
				keeps:
					'Ela não mantém nada totalmente correto. Ela muda um pouco cada coisa, para que o mundo inteiro pareça quase correto.',
				stretches: 'Ela estica as áreas e as formas, mas só um pouco. Perto dos polos, estica mais.'
			},
			globe: {
				name: 'Globo',
				short: 'Não estica nada',
				keeps:
					'Ele mantém tudo correto: áreas, formas, distâncias e direções. Um globo real faz o mesmo.',
				stretches:
					'Ele não estica nada. Mas mostra só metade do mundo por vez, e você vê as bordas de lado. Arraste o globo para girá-lo.'
			}
		}
	}
};
