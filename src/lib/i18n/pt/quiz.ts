import { atStart, list, num, plural } from '../format.ts';
import type { Messages } from '../index.ts';

/** A name with its article after a preposition: "do Brasil", "de Cuba". */
const ARTICLE = /^(?:o|a|os|as) /;
const de = (name: string) => (ARTICLE.test(name) ? `d${name}` : `de ${name}`);
/** "o Chile, que faz fronteira", "os Estados Unidos, que fazem fronteira". */
const faz = (name: string) => (/^[oa]s /.test(name) ? 'fazem' : 'faz');

/** The nouns of the lands and of the features that are feminine. */
const fem = (noun: string) =>
	/^(?:província|unidade|entidade|região|regiões|comunidade|cordilheira)/i.test(noun);
/** "o estado", "a província"; "do estado", "da província" is `d${o(noun)}`. */
const o = (noun: string) => `${fem(noun) ? 'a' : 'o'} ${noun}`;
/** "os estados", "as províncias"; "dos estados" is `d${os(noun)}`. */
const os = (noun: string) => `${fem(noun) ? 'as' : 'os'} ${noun}`;
/** "um estado", "uma província". */
const um = (noun: string) => `${fem(noun) ? 'uma' : 'um'} ${noun}`;
/** "este estado", "esta província". */
const este = (noun: string) => (fem(noun) ? 'esta' : 'este');

/** The name of a choice inside a line: "Encontre no mapa" becomes "encontre no mapa". */
const small = (text: string) => text.charAt(0).toLocaleLowerCase('pt-BR') + text.slice(1);

const neighbours = (n: number) =>
	n === 0
		? 'Não tem vizinhos.'
		: plural(n, { one: `Tem ${num(n)} vizinho.`, other: `Tem ${num(n)} vizinhos.` });

const days = (n: number) => plural(n, { one: `${num(n)} dia`, other: `${num(n)} dias` });

const players = (n: number) =>
	plural(n, { one: `${num(n)} jogador`, other: `${num(n)} jogadores` });

/** The cities that take an article: "a Cidade do México", "o Cairo", "Paris". */
const cityName = (city: string) =>
	/^Cidade d/.test(city)
		? `a ${city}`
		: /^(?:Cairo|Rio de Janeiro)$/.test(city)
			? `o ${city}`
			: city;

export const quiz: Messages['quiz'] = {
	noun: {
		country: 'país',
		territory: 'território',
		place: 'lugar'
	},

	setup: {
		where: 'Onde',
		questionType: 'Tipo de pergunta',
		howToAnswer: 'Como responder',
		level: 'Nível',
		questionCount: 'Número de perguntas',
		shapeCount: 'Número de formas',
		pieceCount: 'Número de peças',
		startQuestions: (count) =>
			plural(count, {
				one: `Começar: ${num(count)} pergunta`,
				other: `Começar: ${num(count)} perguntas`
			}),
		startShapes: (count) =>
			plural(count, {
				one: `Começar: ${num(count)} forma`,
				other: `Começar: ${num(count)} formas`
			}),
		noShapes: 'Esta opção não tem formas',
		startPieces: (count) =>
			plural(count, {
				one: `Começar: ${num(count)} peça`,
				other: `Começar: ${num(count)} peças`
			}),
		summary: (where, choice) => `${where} · ${small(choice)}`,
		summaryWithLevel: (where, level, mode) => `${where} · ${small(level)} · ${small(mode)}`
	},

	play: {
		question: (n, total, where) => `Pergunta ${num(n)} de ${num(total)} · ${where}`,
		whereAndChoice: (where, choice) => `${where}, ${small(choice)}`,
		complete: (game, where) => `${game} · ${where} · rodada concluída`,
		quit: 'Sair',
		changeGame: 'Mudar o jogo',
		showAnswer: 'Mostrar a resposta',
		preparingToday: 'O site está preparando o jogo de hoje.',
		learnUnits: (many) => `Aprender ${os(many)}`
	},

	find: {
		title: (game, where) => `${game}: ${where}`,
		about:
			'Encontre cada país no mapa ou diga o nome do país em destaque. Se a resposta estiver incorreta, o site pergunta de novo sobre o país na Revisão.',
		aboutLand: (one, land) =>
			`Encontre cada ${one} no mapa ${de(land)} ou diga o nome d${o(one)} em destaque. Se a resposta estiver incorreta, o site pergunta de novo sobre ${o(one)} na Revisão.`,
		types: {
			find: 'Encontre no mapa',
			name: 'Diga o nome do país',
			mix: 'Os dois tipos'
		},
		nameUnit: (one) => `Diga o nome d${o(one)}`,
		findDetail: (example) => `Por exemplo: “Encontre ${example} no mapa”. Escolha o país no mapa.`,
		// The example comes without its article, so it stands after a colon.
		findDetailLand: (example, one) =>
			`Por exemplo: “Encontre no mapa: ${example}”. Escolha ${o(one)} no mapa.`,
		nameDetail: 'Um país está em destaque. Escolha o nome dele.',
		nameDetailLand: (one) => `${atStart(um(one))} está em destaque. Escolha o nome.`,
		mixDetail: 'O jogo alterna os dois tipos de pergunta.',
		findPlace: (name) => `Encontre ${name} no mapa`,
		chooseOnMap:
			'Escolha o país no mapa. Com o teclado, pressione Tab para se mover e Enter para escolher.',
		chooseOnMapLand: (one) =>
			`Escolha ${o(one)} no mapa. Com o teclado, pressione Tab para se mover e Enter para escolher.`,
		whichHighlighted: 'Que país está em destaque?',
		whichHighlightedLand: (one) => `Que ${one} está em destaque?`,
		correct: (name, capital) => `Correto. A resposta é ${name}. Capital: ${capital}.`,
		correctNoCapital: (name) => `Correto. A resposta é ${name}.`,
		notCorrectName: (name) => `A resposta não é ${name}. Tente de novo.`,
		notCorrect: (chosen) => `Incorreto. Você escolheu ${chosen}.`,
		notCorrectShown: (chosen) =>
			`Incorreto. Você escolheu ${chosen}. Encontre o contorno que pulsa.`,
		close: (chosen, target) =>
			`Quase. Você escolheu ${chosen}, que ${faz(chosen)} fronteira com ${target}.`,
		closeShown: (chosen, target) =>
			`Quase. Você escolheu ${chosen}, que ${faz(chosen)} fronteira com ${target}. Encontre o contorno que pulsa.`,
		learnContinent: (continent) => `Lição: ${continent}`,
		changeQuiz: 'Mudar o quiz',
		preparing: 'O site está preparando seu quiz.'
	},

	shapes: {
		about:
			'O jogo mostra um contorno sem mapa ao redor. Nada mostra o tamanho. Diga o nome do lugar. Depois, o mapa mostra onde ele fica.',
		aboutLand: (one) =>
			`O jogo mostra o contorno de ${um(one)} sem mapa ao redor. Nada mostra o tamanho. Diga o nome. Depois, o mapa mostra onde fica.`,
		modes: {
			type: 'Digite o nome',
			pick: 'Escolha entre 4'
		},
		modeDetails: {
			type: 'Você recebe uma dica depois de cada palpite incorreto.',
			pick: 'É mais fácil. Um dos 4 nomes está correto.'
		},
		levels: {
			easy: 'Fácil',
			medium: 'Médio',
			hard: 'Difícil',
			all: 'Todos'
		},
		levelDetails: {
			easy: 'Os maiores países e as formas que a maioria das pessoas conhece.',
			medium: 'Países de tamanho médio e formas fáceis de reconhecer.',
			hard: 'Países pequenos e formas que não são fáceis de reconhecer.',
			all: 'Todas as formas.'
		},
		allLevels: 'todos os níveis',
		shape: (n, total, where) => `Forma ${num(n)} de ${num(total)} · ${where}`,
		whichCountry: 'Que país é este?',
		whichPlace: 'Que lugar é este?',
		whichUnit: (one) => `Que ${one} é ${este(one)}?`,
		lastGuess: 'Último palpite',
		guessesLeft: (n) =>
			plural(n, { one: `Resta ${num(n)} palpite`, other: `Restam ${num(n)} palpites` }),
		wrongGuesses: 'Palpites incorretos',
		hints: 'Dicas',
		correct: (name, capital) => `Correto. A resposta é ${name}. Capital: ${capital}.`,
		correctNoCapital: (name) => `Correto. A resposta é ${name}.`,
		answer: (name, capital) => `A resposta é ${name}. Capital: ${capital}.`,
		answerNoCapital: (name) => `A resposta é ${name}.`,
		notCorrect: (name) => `A resposta não é ${name}.`,
		close: (name) => `Quase. A resposta não é ${name}. Esse lugar faz fronteira com a resposta.`,
		hintContinent: 'Continente',
		hintStatus: 'Situação',
		hintRegion: 'Região',
		hintNeighbours: 'Vizinhos',
		hintCapital: 'Capital',
		noNeighbours: 'Sem vizinhos',
		noOtherUnit: (one) => (fem(one) ? `Nenhuma outra ${one}` : `Nenhum outro ${one}`),
		neighbours: (names) => list(names),
		neighboursAndMore: (names, more) => `${names.join(', ')} e mais ${num(more)}`
	},

	capitals: {
		about:
			'Este jogo tem 3 modos. Diga o nome da capital de um país, diga o nome do país de uma capital ou coloque um marcador em uma capital no mapa. Se a resposta estiver incorreta, o site pergunta de novo sobre a capital na Revisão.',
		aboutLand: (one) =>
			`Este jogo tem 3 modos. Diga o nome da capital de ${um(one)}, diga o nome d${o(one)} de uma capital ou coloque um marcador em uma capital no mapa. Se a resposta estiver incorreta, o site pergunta de novo sobre a capital na Revisão.`,
		modes: {
			capital: 'Diga o nome da capital',
			country: 'Diga o nome do país',
			pin: 'Coloque um marcador na capital'
		},
		modesLand: () => ({ capital: 'Diga o nome da capital', pin: 'Coloque um marcador na capital' }),
		nameUnit: (one) => `Diga o nome d${o(one)}`,
		capitalDetail: 'Um país está em destaque. Escolha a capital dele.',
		capitalDetailLand: (one) => `${atStart(um(one))} está em destaque. Escolha a capital.`,
		countryDetail: 'A pergunta dá uma capital. Escolha o país dessa capital.',
		countryDetailLand: (one) => `A pergunta dá uma capital. Escolha ${o(one)} dessa capital.`,
		pinDetail: (km) => `Coloque um marcador no mapa a no máximo ${num(km)} km da capital.`,
		pinDetailLand: (km) => `Coloque um marcador no mapa a no máximo ${num(km)} km da capital.`,
		whatCapital: (place) => `Qual é a capital ${de(place)}?`,
		whichCountry: (city) => `${atStart(cityName(city))} é a capital de que país?`,
		whichUnit: (city, one) => `${atStart(cityName(city))} é a capital de que ${one}?`,
		whereIs: (city) => `Onde fica ${cityName(city)}?`,
		pinHelp: (place, km) =>
			`É a capital ${de(place)}. O mapa mostra ${place} com um contorno. Escolha a posição da capital no mapa. Um marcador a no máximo ${num(km)} km está correto. Este modo precisa de um mouse ou de uma tela sensível ao toque.`,
		correct: (city, place) => `Correto. ${atStart(cityName(city))} é a capital ${de(place)}.`,
		notCorrect: (choice) => `A resposta não é ${choice}. Tente de novo.`,
		pinCorrect: (distance, city) => `Correto. Seu marcador está a ${distance} da capital, ${city}.`,
		pinNotCorrect: (distance, city) =>
			`Incorreto. Seu marcador está a ${distance} da capital, ${city}.`,
		km: (km) => `${num(km)} km`,
		shown: (city) => `O mapa mostra a posição da capital, ${city}.`,
		cityAndPlace: (city, place) => `${city}, ${place}`,
		youChose: (names) => `Você escolheu ${list(names)}.`,
		askedForAnswer: 'Você pediu a resposta.',
		pinTooFar: 'Seu marcador ficou longe demais.'
	},

	flags: {
		about:
			'Este jogo tem 2 modos. Diga o nome do país de uma bandeira ou escolha a bandeira de um país entre 4 bandeiras. As outras opções são dos vizinhos do país, por isso algumas são parecidas. Se a resposta estiver incorreta, o site pergunta de novo sobre a bandeira na Revisão.',
		modes: {
			flag: 'Diga o nome do país',
			country: 'Escolha a bandeira'
		},
		modeDetails: {
			flag: 'O jogo mostra uma bandeira. Escolha o país dela.',
			country: 'Um país está em destaque. Escolha a bandeira dele.'
		},
		whoseFlag: 'De que lugar é esta bandeira?',
		whichFlag: (place) => `Qual é a bandeira ${de(place)}?`,
		flagToName: 'A bandeira da pergunta',
		flagNumber: (n) => `Bandeira ${num(n)}`,
		flagOf: (place) => `Bandeira ${de(place)}`,
		correct: (place) => `Correto. Esta é a bandeira ${de(place)}.`,
		notCorrectName: (name) => `A resposta não é ${name}. Tente de novo.`,
		notCorrectFlag: (place) => `Incorreto. Você escolheu a bandeira ${de(place)}. Tente de novo.`
	},

	jigsaw: {
		about:
			'O tabuleiro mostra um continente sem nenhum país na posição. O jogo dá os países um de cada vez, cada um no tamanho real. Arraste cada país até sua posição. O jogo não usa países pequenos demais para arrastar.',
		aboutLand: (land, many) =>
			`O tabuleiro mostra ${land} sem ${os(many)} na posição. O jogo dá ${os(many)} em peças, uma de cada vez, cada uma no tamanho real no mapa. Arraste cada peça até sua posição.`,
		levels: {
			easy: 'Fácil',
			hard: 'Difícil'
		},
		levelDetails: {
			easy: 'O tabuleiro mostra as fronteiras.',
			hard: 'O tabuleiro é uma só forma, sem fronteiras.'
		},
		piece: (n, total, where) => `Peça ${num(n)} de ${num(total)} · ${where}`,
		whereGoes: (name) => `Qual é a posição ${de(name)}?`,
		whereGo: (name) => `Qual é a posição ${de(name)}?`,
		how: 'Arraste a peça até sua posição no tabuleiro. Com o teclado, pressione as setas para mover a peça e Enter para soltar.',
		putForMe: 'Colocar a peça na posição',
		board: 'Tabuleiro do quebra-cabeça',
		loosePiece: (name) =>
			`${name}, uma peça fora da posição. Arraste a peça até sua posição. Com o teclado, pressione as setas para mover a peça e Enter para soltar.`,
		loading: 'O site está preparando o tabuleiro.',
		failed: 'O tabuleiro não carregou. Recarregue a página.',
		correct: (name) => `Correto. Peça na posição: ${name}.`,
		notCorrect: 'Incorreto. Tente de novo.',
		notCorrectOutlined: 'Incorreto. O contorno mostra a posição correta.',
		positionOf: (name) => `Esta é a posição ${de(name)}.`,
		putForYou: 'O jogo colocou a peça na posição.',
		notFirstTry: 'Incorreto na primeira tentativa.',
		towards: {
			north: 'A posição correta fica ao norte da peça.',
			'north-east': 'A posição correta fica a nordeste da peça.',
			east: 'A posição correta fica a leste da peça.',
			'south-east': 'A posição correta fica a sudeste da peça.',
			south: 'A posição correta fica ao sul da peça.',
			'south-west': 'A posição correta fica a sudoeste da peça.',
			west: 'A posição correta fica a oeste da peça.',
			'north-west': 'A posição correta fica a noroeste da peça.'
		}
	},

	map: {
		zoomIn: 'Aproximar',
		zoomOut: 'Afastar',
		reset: 'Redefinir',
		loading: 'O site está desenhando o mapa.',
		failed: 'O mapa não carregou. Recarregue a página.',
		noData: 'Sem dados',
		nameAndFigure: (name, figure) => `${name} · ${figure}`,
		nameAndFigureHeard: (name, figure) => `${name}, ${figure}`,
		aUnit: (one) => atStart(um(one)),
		aFeature: 'Um acidente geográfico',
		outlineToName: (one) => `Contorno d${o(one)} da pergunta`,
		outlineLoading: 'O site está desenhando o contorno.',
		outlineFailed: 'O contorno não carregou. Recarregue a página.'
	},

	guessBox: {
		typeCountry: 'Digite o nome de um país',
		typeUnit: (one) => `Digite o nome de ${um(one)}`,
		yourGuess: 'Seu palpite',
		yourAnswer: 'Sua resposta',
		guessLabel: (one) => `Seu palpite: o nome de ${um(one)}`,
		matches: 'Nomes encontrados',
		noMatch: 'Nenhum nome encontrado.',
		matchCount: (count) =>
			count === 0
				? 'Nenhum nome encontrado.'
				: plural(count, {
						one: `${num(count)} nome encontrado.`,
						other: `${num(count)} nomes encontrados.`
					})
	},

	spoken: {
		seconds: (s) => `${num(s)} s`,
		minutes: (min) => `${num(min)} min`,
		minutesSeconds: (min, s) => `${num(min)} min ${num(s)} s`,
		timeLeft: (time) => `Tempo restante: ${time}`,
		secondsLeft: (s) =>
			plural(s, { one: `Resta ${num(s)} segundo.`, other: `Restam ${num(s)} segundos.` }),
		outOf: (correct, total) => `${num(correct)} de ${num(total)}`,
		firstTry: (correct, total) => `Acertos na primeira tentativa: ${num(correct)} de ${num(total)}`,
		roundOver: (heading, correct, total) =>
			`${heading}. Acertos na primeira tentativa: ${num(correct)} de ${num(total)}.`,
		namingOver: (heading, named, total) =>
			plural(total, {
				one: `${heading}. Você digitou ${num(named)} de ${num(total)} nome.`,
				other: `${heading}. Você digitou ${num(named)} de ${num(total)} nomes.`
			}),
		unnamedInRegion: (region, one, n, total) =>
			`${region}: ${one} ${num(n)} de ${num(total)}, de oeste a leste`,
		unnamed: (one, n, total) => `${atStart(one)} ${num(n)} de ${num(total)}, de oeste a leste`,
		unnamedInRegionPulses: (region, one, n, total) =>
			`${region}: ${one} ${num(n)} de ${num(total)}, de oeste a leste. O contorno d${este(one)} ${one} pulsa.`,
		unnamedPulses: (one, n, total) =>
			`${atStart(one)} ${num(n)} de ${num(total)}, de oeste a leste. O contorno d${este(one)} ${one} pulsa.`,
		highlightedInRegion: (one, region, count) =>
			`${atStart(o(one))} em destaque fica nesta região: ${region}. ${neighbours(count)}`,
		highlighted: (one, count) =>
			`${atStart(este(one))} é ${o(one)} em destaque. ${neighbours(count)}`,
		namedFeature: (name, kind) => `${name}, ${kind}`,
		highlightedFeatureInRegion: (kind, region) =>
			`${atStart(o(kind))} em destaque fica nesta região: ${region}.`,
		highlightedFeature: (kind, n, total) =>
			`${atStart(o(kind))} em destaque tem o número ${num(n)} de ${num(total)}, de oeste a leste.`,
		mapChoosePlace: (title, one) => `${title}. Escolha ${um(one)}.`,
		mapChooseFeature: (title) => `${title}. Escolha um acidente geográfico.`,
		mapChoosePosition: (title) =>
			`${title}. Escolha uma posição com um mouse ou uma tela sensível ao toque.`,
		hint: (label, value) => `Dica. ${label}: ${value}.`,
		hintAndGuesses: (label, value, left) =>
			plural(left, {
				one: `Dica. ${label}: ${value}. Resta ${num(left)} palpite.`,
				other: `Dica. ${label}: ${value}. Restam ${num(left)} palpites.`
			}),
		letterHint: (hint) => `Dica. ${hint}.`,
		guessesLeft: (left) =>
			plural(left, { one: `Resta ${num(left)} palpite.`, other: `Restam ${num(left)} palpites.` }),
		livesLeft: (left) =>
			plural(left, { one: `Resta ${num(left)} vida.`, other: `Restam ${num(left)} vidas.` }),
		sortPieceOut: (name) => `${name}, sem posição`,
		sortPieceAt: (name, position) => `${name}, posição ${num(position)}`,
		boardToday: (count) => `Ranking de hoje: ${players(count)}.`,
		boardStreaks: (count) => `Ranking de sequências: ${players(count)}.`,
		boardWeek: (game, count) => `${game}, esta semana: ${players(count)}.`,
		boardAllTime: (game, count) => `${game}, todo o período: ${players(count)}.`,
		rowStreak: (rank, name, streak) => `Posição ${num(rank)}: ${name}. Sequência: ${days(streak)}.`,
		rowStreakMine: (rank, name, streak) =>
			`Posição ${num(rank)}: ${name} (você). Sequência: ${days(streak)}.`,
		rowScore: (rank, name, correct, total) =>
			`Posição ${num(rank)}: ${name}. Pontuação: ${num(correct)} de ${num(total)}.`,
		rowScoreMine: (rank, name, correct, total) =>
			`Posição ${num(rank)}: ${name} (você). Pontuação: ${num(correct)} de ${num(total)}.`,
		rowTimed: (rank, name, correct, total, time) =>
			`Posição ${num(rank)}: ${name}. Pontuação: ${num(correct)} de ${num(total)}. Tempo: ${time}.`,
		rowTimedMine: (rank, name, correct, total, time) =>
			`Posição ${num(rank)}: ${name} (você). Pontuação: ${num(correct)} de ${num(total)}. Tempo: ${time}.`
	}
};
