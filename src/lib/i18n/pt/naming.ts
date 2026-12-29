import { atStart, num, plural } from '../format.ts';
import type { Messages } from '../index.ts';

/** A name with its article after a preposition: "do Brasil", "de Cuba". */
const ARTICLE = /^(?:o|a|os|as) /;
const de = (name: string) => (ARTICLE.test(name) ? `d${name}` : `de ${name}`);
/** "Onde fica o Nilo?", "Onde ficam os Alpes?" */
const fica = (name: string) => (/^[oa]s /.test(name) ? 'ficam' : 'fica');

/** The one kind of feature that is feminine is "cordilheira". */
const fem = (noun: string) => /^cordilheira/i.test(noun);
/** "um rio", "uma cordilheira". */
const um = (noun: string) => `${fem(noun) ? 'uma' : 'um'} ${noun}`;

/** The name of a choice inside a line: "Qualquer ordem" becomes "qualquer ordem". */
const small = (text: string) => text.charAt(0).toLocaleLowerCase('pt-BR') + text.slice(1);

const startsWith = (first: string, letters: number, words: number) => {
	const size = plural(letters, { one: `${num(letters)} letra`, other: `${num(letters)} letras` });
	return words > 1
		? `O nome começa com ${first}. Tem ${size} em ${num(words)} palavras.`
		: `O nome começa com ${first}. Tem ${size}.`;
};

/** "8 de 10 nomes". */
const names = (n: number, total: number) =>
	plural(total, {
		one: `${num(n)} de ${num(total)} nome`,
		other: `${num(n)} de ${num(total)} nomes`
	});

/** The cities that take an article: "a Cidade do México", "o Cairo", "Paris". */
const cityName = (city: string) =>
	/^Cidade d/.test(city)
		? `a ${city}`
		: /^(?:Cairo|Rio de Janeiro)$/.test(city)
			? `o ${city}`
			: city;

export const naming: Messages['naming'] = {
	kicker: (game, choices) => `${game} · ${choices.join(', ')}`,
	kickerResults: (game, choices) => `${game} · ${choices.join(', ')} · rodada concluída`,
	summary: (where, choices) => [where, ...choices.map(small)].join(' · '),
	changeGame: 'Mudar o jogo',
	clock: (minutes, seconds) => `${num(minutes)}:${num(seconds, { minimumIntegerDigits: 2 })}`,

	setup: {
		about:
			'Digite o nome de todos os lugares até completar o mapa. Escolha um lugar no mapa e digite o nome dele. As opções abaixo mudam a ordem dos lugares, o que você digita e o que termina a rodada.',
		start: (n) =>
			plural(n, { one: `Começar: ${num(n)} lugar`, other: `Começar: ${num(n)} lugares` }),
		noPlaces: 'Esta opção não tem lugares',

		order: 'Ordem dos lugares',
		orders: {
			pick: {
				name: 'Você escolhe',
				detail: 'Escolha um lugar no mapa e digite o nome dele.'
			},
			any: {
				name: 'Qualquer ordem',
				detail:
					'Digite os nomes em qualquer ordem. O mapa colore cada lugar quando você digita o nome dele.'
			},
			next: {
				name: 'Um de cada vez',
				detail: 'O mapa destaca um lugar e depois o próximo lugar.'
			},
			chain: {
				name: 'Vizinhos',
				detail:
					'Você pode escolher só os vizinhos dos lugares que estão completos. As ilhas ficam por último.'
			},
			flag: {
				name: 'Pela bandeira',
				detail:
					'O jogo mostra uma bandeira. Quando você digita o nome do lugar, o mapa colore esse lugar.'
			}
		},

		what: 'O que digitar',
		whats: {
			country: { name: 'Nomes', detail: 'Digite o nome de cada lugar.' },
			capital: { name: 'Capitais', detail: 'Digite a capital de cada lugar.' }
		},

		which: 'Quantos',
		all: 'Todos',
		allDetail: (n) => plural(n, { one: `${num(n)} lugar`, other: `${num(n)} lugares` }),
		missed: 'Sem acerto na última rodada',
		missedDetail: (n) =>
			plural(n, {
				one: `${num(n)} lugar daqui que você não acertou na primeira tentativa na última rodada.`,
				other: `Os ${num(n)} lugares daqui que você não acertou na primeira tentativa na última rodada.`
			}),
		missedNone: 'Não há lugares sem acerto aqui.',

		typing: 'Como digitar',
		typings: {
			list: {
				name: 'Com lista',
				detail: 'Escolha em uma lista dos nomes que correspondem às letras que você digita.'
			},
			free: {
				name: 'Sem lista',
				detail: 'Não há lista. O jogo aceita um nome longo com 1 ou 2 letras incorretas.'
			}
		},

		ends: 'O que termina a rodada',
		endings: {
			none: {
				name: 'Sem limite',
				detail: 'Jogue até completar o mapa ou até sair da rodada.'
			},
			clock: {
				name: 'Com limite de tempo',
				detail: (time, n) =>
					plural(n, {
						one: `Você tem ${time} para ${num(n)} lugar.`,
						other: `Você tem ${time} para estes ${num(n)} lugares.`
					})
			},
			lives: {
				name: (n) => plural(n, { one: `${num(n)} vida`, other: `${num(n)} vidas` }),
				detail: (n) =>
					plural(n, {
						one: `A rodada termina depois de ${num(n)} nome incorreto.`,
						other: `A rodada termina depois de ${num(n)} nomes incorretos.`
					}),
				notWithAnyOrder: (order) => `Não disponível com “${order}”.`
			}
		}
	},

	play: {
		quit: 'Sair',

		everyCountry: 'Digite o nome de todos os países',
		everyPlace: 'Digite o nome de todos os lugares',
		everyCapital: 'Digite o nome de todas as capitais',
		choosePlace: 'Escolha um lugar e digite o nome dele.',
		whichCountry: 'Que país é este?',
		whichPlace: 'Que lugar é este?',
		capitalOf: (place) => `Qual é a capital ${de(place)}?`,
		flagCountry: 'Que país tem esta bandeira?',
		flagPlace: 'Que lugar tem esta bandeira?',
		flagCapital: 'Qual é a capital do lugar com esta bandeira?',
		flagAlt: 'A bandeira da pergunta',

		anyOrder:
			'Digite os nomes em qualquer ordem. O mapa colore cada lugar quando você digita o nome dele.',
		neighboursOpen: (n) =>
			plural(n, {
				one: `Você pode escolher ${num(n)} lugar. Ele faz fronteira com um lugar que está completo.`,
				other: `Você pode escolher ${num(n)} lugares. Eles fazem fronteira com os lugares que estão completos.`
			}),
		placesRemain: (n) =>
			plural(n, {
				one: `Falta ${num(n)} lugar.`,
				other: `Faltam ${num(n)} lugares. Comece por qualquer lugar.`
			}),

		typeCountry: 'Digite um país',
		typePlace: 'Digite um lugar',
		typeCapital: 'Digite uma capital',

		correct: (name) => `Correto. A resposta é ${name}.`,
		correctCapital: (capital, place) =>
			`Correto. ${atStart(cityName(capital))} é a capital ${de(place)}.`,
		notCorrect: (given) => `Incorreto. A resposta não é ${given}. Tente de novo.`,
		notCorrectTyped: (typed) => `Incorreto. A resposta não é “${typed}”. Tente de novo.`,
		answerIs: (name) => `A resposta é ${name}.`,
		capitalIs: (capital, place) => `A capital ${de(place)} é ${cityName(capital)}.`,
		alreadyDone: (name) => `Este nome já está completo: ${name}.`,
		capitalAlreadyDone: (capital, place) => `${capital}, a capital ${de(place)}, já está completa.`,
		notInRound: (typed) => `“${typed}” não é um nome desta rodada.`,

		firstLetter: 'Mostrar a primeira letra',
		showAnswer: 'Mostrar a resposta',

		named: names,
		shown: (n) => plural(n, { one: `${num(n)} mostrado`, other: `${num(n)} mostrados` }),
		timeLeft: (time) => `Restam ${time}`,
		livesLeft: (n) => plural(n, { one: `Resta ${num(n)} vida`, other: `Restam ${num(n)} vidas` })
	},

	hints: {
		shown: startsWith,
		heard: (first, letters, words) => `Dica. ${startsWith(first, letters, words)}`
	},

	// The key is about places and about capitals, so its words do not agree with either.
	map: {
		capitals: 'Capitais',
		places: 'Lugares',
		shown: 'Resposta mostrada',
		withHelp: 'Com ajuda',
		named: 'Sem ajuda',
		chosen: 'Sua escolha'
	},

	results: {
		titles: {
			perfect: 'Rodada perfeita',
			complete: 'Mapa completo',
			quit: 'Rodada interrompida',
			time: 'Tempo esgotado',
			lives: 'Sem vidas'
		},
		heard: {
			perfect: (named, total) => `Rodada perfeita. Você digitou ${names(named, total)}.`,
			complete: (named, total) => `Mapa completo. Você digitou ${names(named, total)}.`,
			quit: (named, total) => `Rodada interrompida. Você digitou ${names(named, total)}.`,
			time: (named, total) => `Tempo esgotado. Você digitou ${names(named, total)}.`,
			lives: (named, total) => `Sem vidas. Você digitou ${names(named, total)}.`
		},
		ring: 'nomes',
		firstTry: 'Na primeira tentativa',
		outOf: (n, total) => `${num(n)} de ${num(total)}`,
		time: 'Tempo',
		notNamed: (n) => `Nomes que faltaram: ${num(n)}`,
		outlined: (n) =>
			plural(n, {
				one: 'O mapa mostra o contorno. Coloque o ponteiro sobre o contorno para ver o nome.',
				other: 'O mapa mostra os contornos. Coloque o ponteiro sobre um contorno para ver o nome.'
			}),
		helped: (n) =>
			`Com uma dica, depois de um nome incorreto ou com a resposta mostrada: ${num(n)}`,
		capitalAndPlace: (capital, place) => `${capital}, ${place}`,
		playMissed: (n) =>
			plural(n, {
				one: `Jogar com ${num(n)} nome sem acerto`,
				other: `Jogar com os ${num(n)} nomes sem acerto`
			}),
		playAgain: 'Jogar de novo'
	},

	landAndWater: {
		about:
			'Encontre um acidente geográfico no mapa pelo nome ou diga o nome do acidente geográfico em destaque. Você também pode digitar o nome de todos os acidentes geográficos. O mapa também mostra os outros do mesmo tipo. Assim, você escolhe o rio correto entre os rios próximos.',
		// Short, for a button: each feature is one name to type.
		startFeatures: (n) =>
			plural(n, { one: `Começar: ${num(n)} nome`, other: `Começar: ${num(n)} nomes` }),
		startQuestions: (n) =>
			plural(n, { one: `Começar: ${num(n)} pergunta`, other: `Começar: ${num(n)} perguntas` }),

		where: 'Onde',
		everywhere: 'O mundo todo',
		what: 'O quê',
		everything: 'Tudo',
		features: (n) =>
			plural(n, {
				one: `${num(n)} acidente geográfico`,
				other: `${num(n)} acidentes geográficos`
			}),
		noFeatures: 'Nenhum acidente geográfico aqui',
		howMany: 'Quantas perguntas',

		mode: 'Como responder',
		modes: {
			find: {
				name: 'Encontre no mapa',
				detail: 'O jogo dá o nome de um acidente geográfico. Escolha o acidente geográfico no mapa.'
			},
			name: {
				name: 'Diga o nome',
				detail: 'O mapa destaca um acidente geográfico. Escolha o nome dele.'
			},
			all: {
				name: 'Todos os nomes',
				detail:
					'Escolha um acidente geográfico e digite o nome dele. Continue até que todos tenham seu nome.'
			}
		},

		question: (n, total, choices) => `Pergunta ${num(n)} de ${num(total)} · ${choices.join(', ')}`,
		findHeading: (name) => `Onde ${fica(name)} ${name}?`,
		findLead: (kind) =>
			`Escolha a resposta no mapa. Com o teclado, pressione Tab para se mover e Enter para escolher. A resposta é ${um(kind)}.`,
		nameHeading: (kind) => `Que ${kind} está em destaque?`,
		whichKind: (kind) => `Que ${kind} é ${fem(kind) ? 'esta' : 'este'}?`,
		chooseFeature: 'Escolha um acidente geográfico e digite o nome dele.',
		featuresRemain: (n) =>
			plural(n, {
				one: `Falta ${num(n)} acidente geográfico.`,
				other: `Faltam ${num(n)} acidentes geográficos. Comece por qualquer um.`
			}),
		typeName: 'Digite o nome',

		findNotCorrect: (chosen) => `Incorreto. Você escolheu ${chosen}. Tente de novo.`,
		findShown: (chosen, target) =>
			`Incorreto. Você escolheu ${chosen}. Agora o mapa destaca ${target}.`,

		highlighted: (n) =>
			plural(n, {
				one: 'Ele está em destaque no mapa.',
				other: 'Eles estão em destaque no mapa.'
			}),
		highlightedAndNamed: (n) =>
			plural(n, {
				one: 'Ele está em destaque no mapa, com o nome.',
				other: 'Eles estão em destaque no mapa, com os nomes.'
			}),

		preparing: 'O site está preparando o jogo de hoje.'
	}
};
