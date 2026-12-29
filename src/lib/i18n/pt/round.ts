import { atStart, list, num, plural } from '../format.ts';
import type { Messages } from '../index.ts';

const outOf = (right: number, total: number) => `${num(right)} de ${num(total)}`;

const firstTry = (right: number, total: number) =>
	`Acertos na primeira tentativa: ${outOf(right, total)}`;

const streakIs = (days: number) =>
	plural(days, {
		one: `Sua sequência é de ${num(days)} dia.`,
		other: `Sua sequência é de ${num(days)} dias.`
	});

const games = (n: number) => plural(n, { one: `${num(n)} jogo`, other: `${num(n)} jogos` });

const countries = (n: number) => plural(n, { one: `${num(n)} país`, other: `${num(n)} países` });

const counted = {
	place: (n: number) => plural(n, { one: `${num(n)} lugar`, other: `${num(n)} lugares` }),
	capital: (n: number) => plural(n, { one: `${num(n)} capital`, other: `${num(n)} capitais` }),
	flag: (n: number) => plural(n, { one: `${num(n)} bandeira`, other: `${num(n)} bandeiras` })
};

/** "10 dos 14 lugares", "10 das 14 capitais". */
const OF_THE = { place: 'dos', capital: 'das', flag: 'das' } as const;

type Due = readonly { skill: keyof typeof counted; n: number }[];

const dueList = (due: Due) => list(due.map((d) => counted[d.skill](d.n)));

const withOutline = (feedback: string, outline: boolean) =>
	outline ? `${feedback} Encontre o contorno que pulsa.` : feedback;

/** "do Brasil", "de Cuba". */
const de = (name: string) => (/^(?:o|a|os|as) /.test(name) ? `d${name}` : `de ${name}`);
/** "o Brasil faz fronteira", "os Estados Unidos fazem fronteira". */
const faz = (name: string) => (/^[oa]s /.test(name) ? 'fazem' : 'faz');

/** The nouns of the lands that are feminine. "país" is masculine. */
const fem = (noun: string) =>
	/^(?:província|unidade|entidade|região|regiões|comunidade)/i.test(noun);
const o = (noun: string) => `${fem(noun) ? 'a' : 'o'} ${noun}`;
const os = (noun: string) => `${fem(noun) ? 'as' : 'os'} ${noun}`;

/** The cities that take an article: "a Cidade do México", "o Cairo", "Paris". */
const cityName = (city: string) =>
	/^Cidade d/.test(city)
		? `a ${city}`
		: /^(?:Cairo|Rio de Janeiro)$/.test(city)
			? `o ${city}`
			: city;

export const round: Messages['round'] = {
	settingUp: 'Preparando sua rodada…',

	score: {
		firstTry,
		ring: (value, total) => `${num(value)}/${num(total)}`,
		ringCaption: '1ª tentativa',
		ringLabel: (value, total, caption) => `${outOf(value, total)} ${caption}`
	},

	play: {
		seeResults: 'Ver os resultados',
		next: 'Avançar',
		progress: (answered, total, right) =>
			`Perguntas respondidas: ${outOf(answered, total)}. ${firstTry(right, answered)}.`
	},

	results: {
		complete: 'Rodada concluída',
		perfect: 'Rodada perfeita',
		accuracy: 'Precisão',
		percent: (share) => num(share, { style: 'percent', maximumFractionDigits: 0 }),
		time: 'Tempo',
		missed: 'Veja estas respostas de novo',
		// The names come with no article here, so they go after a colon.
		chose: (names) => `Você escolheu: ${list(names)}.`,
		askedForAnswer: 'Você pediu a resposta.',
		notFirstTry: 'Incorreto na primeira tentativa.',
		replayMissed: (n) =>
			plural(n, {
				one: `Jogar de novo só com ${num(n)} resposta incorreta`,
				other: `Jogar de novo só com as ${num(n)} respostas incorretas`
			}),
		again: 'Jogar de novo'
	},

	setup: {
		games: 'Jogos',
		change: 'Mudar a rodada',
		kept: 'O site guarda suas escolhas.',
		where: 'Onde',
		everywhere: 'O mundo todo',
		places: counted.place,
		whichPlaces: 'Quais lugares',
		countriesOnly: 'Só países',
		countriesOnlyDetail: 'Membros da ONU, observadores da ONU, Taiwan e Kosovo',
		withTerritories: 'Com territórios',
		addsSuchAs: (n, examples) => `Acrescenta ${num(n)} territórios, por exemplo ${list(examples)}.`,
		adds: (n, names) =>
			plural(n, {
				one: `Acrescenta ${num(n)} território: ${list(names)}.`,
				other: `Acrescenta ${num(n)} territórios: ${list(names)}.`
			}),
		noTerritories: 'Não há territórios aqui.',
		length: (n) => num(n),
		all: 'Todos',
		detail: (detail) => `: ${detail}`
	},

	after: {
		playLeaderboardRound: 'Jogar a rodada do ranking',
		countsForLeaderboard: 'Sua pontuação conta para o ranking.',
		leaderboardRound: 'Rodada do ranking',
		score: (right, total, time) => `${outOf(right, total)} em ${time}.`,
		sendToFriend: 'Envie o link para um amigo. Seu amigo recebe as mesmas perguntas.',
		challengeFriend: 'Desafiar um amigo',
		anotherLeaderboardRound: 'Jogar outra rodada do ranking',
		challenge: 'Desafio',
		friendScore: (name, right, total, time) =>
			name
				? `A pontuação de ${name} foi ${outOf(right, total)} em ${time}.`
				: `A pontuação do seu amigo foi ${outOf(right, total)} em ${time}.`,
		yourScore: (right, total, time) => `Sua pontuação foi ${outOf(right, total)} em ${time}.`,
		youWin: 'Você ganhou.',
		theyWin: 'Seu amigo ganhou desta vez.',
		tie: 'Empate.',
		sendScoreBack: 'Enviar sua pontuação para seu amigo',
		shareWords: (right, total, game) =>
			`Minha pontuação no jogo ${game} no Learn Maps é ${outOf(right, total)}. Você consegue uma pontuação melhor?`,
		todayKept: 'Sua pontuação de hoje está no ranking.',
		bestThisWeek: 'Esta é sua melhor pontuação desta semana.',
		seeLeaderboard: 'Ver o ranking',
		firstTryCounts: 'Só sua primeira tentativa de hoje conta.',
		notBest:
			'Esta não é sua melhor pontuação desta semana. Sua pontuação anterior continua no ranking.',
		notSent: 'O site não conseguiu enviar esta pontuação para o ranking.',
		signIn: 'Entre para colocar suas pontuações no ranking'
	},

	daily: {
		kicker: (day) => `Jogo de hoje · dia ${num(day)}`,
		streak: streakIs,
		// One game's name ends in "?", and takes no full stop after it.
		tomorrow: (game) => `Jogo de amanhã: ${game}${game.endsWith('?') ? '' : '.'}`,
		share: 'Compartilhar',
		linkCopied: 'Link copiado. Cole onde você quiser.',
		resultCopied: 'Resultado copiado.',
		notCopied: 'Este navegador não consegue copiar o resultado.',
		done: (right, total, days) => `Concluído. ${firstTry(right, total)}. ${streakIs(days)}`,
		continueStreak: (about, days) =>
			plural(days, {
				one: `${about} Continue sua sequência de ${num(days)} dia.`,
				other: `${about} Continue sua sequência de ${num(days)} dias.`
			}),
		result: (o) =>
			[
				`Learn Maps · dia ${num(o.day)} · ${o.game}`,
				`${o.squares} ${firstTry(o.right, o.total)}`,
				plural(o.streak, {
					one: `Sequência: ${num(o.streak)} dia`,
					other: `Sequência: ${num(o.streak)} dias`
				})
			].join('\n'),
		today: 'Hoje',
		todayDone: 'Hoje · concluído'
	},

	share: {
		button: 'Compartilhar',
		copied: 'Link copiado.',
		notCopied: 'Este navegador não consegue copiar o link.',

		cards: {
			site: {
				kicker: (n) => `Atlas · lições · ${games(n)}`,
				title: 'Aprenda o mundo em um mapa',
				line: 'Veja bandeira, capital e indicadores de cada país. Faça o teste.'
			},
			play: {
				kicker: (n) => `Jogar · ${games(n)}`,
				title: 'Escolha um jogo',
				line: 'Bandeiras, capitais, fronteiras, formas e um novo jogo a cada dia.'
			},
			pages: {
				learn: {
					kicker: 'Aprender',
					title: 'Aprenda os países',
					line: 'Aprenda um continente por vez e um país por vez.'
				},
				review: {
					kicker: 'Jogar',
					title: 'Revisão',
					line: 'A Revisão pergunta de novo o que você não acertou, até você saber.'
				},
				leaderboard: {
					kicker: 'Jogar',
					title: 'Ranking',
					line: 'Jogo de hoje, maiores sequências e a melhor rodada de cada jogo.'
				},
				compare: {
					kicker: 'Atlas',
					title: 'Dois indicadores',
					line: 'Cada país é um ponto. Dois indicadores dão a posição dele.'
				},
				trueSize: {
					kicker: 'Atlas',
					title: 'Tamanho real',
					line: 'Arraste um país para o norte ou o sul. Veja quanto o mapa o estica.'
				},
				projections: {
					kicker: 'Atlas',
					title: 'Projeções',
					line: 'Quatro modos de desenhar o mesmo mundo e o que cada um estica.'
				},
				sources: {
					kicker: 'Learn Maps',
					title: 'Fontes e licenças',
					line: 'As fontes dos mapas e dos indicadores.'
				},
				privacy: {
					kicker: 'Learn Maps',
					title: 'Privacidade',
					line: 'O que o site guarda e como você pode excluir isso.'
				},
				terms: {
					kicker: 'Learn Maps',
					title: 'Termos',
					line: 'Os termos de uso do site, em palavras simples.'
				}
			},
			atlasKicker: (group) => `Atlas · ${group}`,
			learnKicker: (n) => `Aprender · ${countries(n)}`,
			learnLine: 'Veja seus países, um por vez. Depois faça o teste.',
			quizKicker: (quiz, n) => `${quiz} · ${countries(n)}`,
			quizLine: 'Encontre cada país no mapa ou diga o nome do país em destaque.',
			gameKicker: (group) => `Jogar · ${group}`,
			landLearnKicker: (count, many) => `Aprender · ${num(count)} ${many}`,
			landLearnTitle: (many, the) => `${atStart(os(many))} ${de(the)}`,
			landLearnLine: (many) => `Veja ${os(many)}, ${fem(many) ? 'uma' : 'um'} por vez.`,
			landLine: (tagline) => `${tagline}.`,
			countryKicker: (continent) => `${continent} · país`,
			territoryKicker: (continent) => `${continent} · território`,
			placeLine: (capital) =>
				capital
					? `Capital: ${capital}. Veja bandeira, vizinhos e indicadores no mapa.`
					: 'Veja bandeira, vizinhos e indicadores no mapa.',
			scoreKicker: (game) => `${game || 'Learn Maps'} · desafio`,
			scoreTitle: (right, total) => `Você supera ${outOf(right, total)}?`,
			scoreTitleAt: (right, total, game) =>
				`${game ? `No jogo ${game}` : 'No Learn Maps'}, você consegue uma pontuação melhor que ${outOf(right, total)}?`,
			scoreLine: (name, right, total, time) =>
				`${name || 'Um amigo'} fez ${outOf(right, total)} em ${time}. Jogue com as mesmas perguntas.`,
			scoreLinePlay: (name, right, total, time) =>
				`A pontuação de ${name || 'um amigo'} foi ${outOf(right, total)} em ${time}. Jogue a mesma rodada.`
		}
	},

	review: {
		title: 'Revisão',
		count: counted,
		link: (due) => `${dueList(due)} para ver de novo`,
		dueToday: (due) => `${dueList(due)} para ver de novo hoje`,
		nothingDue: 'Nada para ver de novo hoje',
		loading: 'Procurando o que perguntar de novo hoje…',
		how: (gaps) =>
			'O que você não acerta na primeira tentativa em um jogo volta na Revisão no dia seguinte. ' +
			`Cada vez que você acerta na primeira tentativa, a pergunta volta mais tarde: depois de ${list(gaps.map((g) => num(g)))} dias. ` +
			'Depois disso, você já sabe a resposta.',
		start: (skill, n, total) =>
			n < total
				? `Começar: ${num(n)} ${OF_THE[skill]} ${counted[skill](total)}`
				: `Começar: ${counted[skill](n)}`,
		playGame: 'Jogar um jogo',
		later: 'Perguntas que voltam depois',
		tomorrow: (n) =>
			plural(n, { one: `${num(n)} pergunta amanhã`, other: `${num(n)} perguntas amanhã` }),
		thisWeek: (n) =>
			plural(n, {
				one: `${num(n)} pergunta ainda esta semana`,
				other: `${num(n)} perguntas ainda esta semana`
			}),
		afterThisWeek: (n) =>
			plural(n, {
				one: `${num(n)} pergunta depois desta semana`,
				other: `${num(n)} perguntas depois desta semana`
			}),
		doneKicker: 'Revisão · concluída',
		backToPlay: 'Voltar para Jogar',
		progress: (n, total) => `Revisão · ${outOf(n, total)}`,
		quit: 'Sair',
		find: (name) => `Encontre ${name} no mapa`,
		findHow: (one) =>
			`Escolha ${o(one)} no mapa. Com o teclado, pressione Tab para se mover e Enter para escolher.`,
		capitalOf: (name) => `Qual é a capital ${de(name)}?`,
		whoseFlag: 'De que lugar é esta bandeira?',
		flagAlt: 'A bandeira da pergunta',
		whichHighlighted: (one) => `Que ${one} está em destaque?`,

		feedback: {
			capital: (city, name) => `Correto. ${atStart(cityName(city))} é a capital ${de(name)}.`,
			flag: (name) => `Correto. Esta é a bandeira ${de(name)}.`,
			placeWithCapital: (name, capital) => `Correto. A resposta é ${name}. Capital: ${capital}.`,
			place: (name) => `Correto. A resposta é ${name}.`,
			notThat: (name) => `A resposta não é ${name}. Tente de novo.`,
			close: (chosen, target, outline) =>
				withOutline(
					`Quase. Você escolheu ${chosen}, que ${faz(chosen)} fronteira com ${target}.`,
					outline
				),
			notCorrect: (chosen, outline) => withOutline(`Incorreto. Você escolheu ${chosen}.`, outline)
		}
	},

	playPage: {
		title: 'Jogar',
		games,
		leaderboard: 'Ranking',
		heading: 'Escolha um jogo',
		again: 'Jogar de novo',
		land: (count, many, n) => `${num(count)} ${many} · ${games(n)}`
	},

	motion: {
		label: 'Movimento',
		levels: { smooth: 'Suave', slow: 'Muito lento', off: 'Desligado' }
	},

	picker: {
		world: 'O mundo',
		seen: (seen, total) => `Você viu ${outOf(seen, total)}`,
		topSeen: (top, seen, total) => `Os ${num(top)} primeiros · você viu ${outOf(seen, total)}`
	},

	related: {
		heading: 'Experimente em um jogo'
	}
};
