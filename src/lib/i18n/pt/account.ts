import { num, plural } from '../format.ts';
import type { Messages } from '../index.ts';

export const account: Messages['account'] = {
	common: {
		profile: 'Seu perfil',
		signIn: 'Entrar',
		signOut: 'Sair da conta',
		leaderboard: 'Ranking',
		notNow: 'Agora não',
		number: (n) => num(n)
	},

	button: {
		label: (name) => `Seu perfil: ${name}`
	},

	page: {
		kicker: 'Conta',
		offTitle: 'As contas ainda não estão disponíveis',
		offText:
			'As contas ainda não estão configuradas neste site. O site salva seu progresso neste navegador, como sempre fez.',
		backToMap: 'Voltar ao mapa',
		checking: 'O site está verificando quem entrou na conta…',
		noConnection: 'Sem conexão',
		unreachable:
			'O site não consegue se conectar à sua conta. Seu progresso está seguro neste navegador.',
		tryAgain: 'Tentar de novo',
		signedInAs: (email) => `Você entrou como ${email}`,
		saveFailed:
			'O site não conseguiu salvar seu progresso desta vez. Ele tenta de novo automaticamente.',
		// "às 14:05", but "à 1:05".
		savedAt: (time) =>
			`O site salvou seu progresso na sua conta ${/^0?1\b/.test(time) ? 'à' : 'às'} ${time}.`,
		saving: 'O site está salvando seu progresso na sua conta…',
		onBoard: 'No ranking',
		onBoardYes: 'O ranking mostra seu nome, sua imagem e suas pontuações.',
		onBoardNo: 'Desativado. Outras pessoas não veem seu nome nem suas pontuações.',
		save: 'Salvar',
		saved: 'Salvo.',
		seeLeaderboard: 'Ver o ranking',
		deleteTitle: 'Excluir sua conta',
		deleteText:
			'Isto exclui seu login, seu perfil, todas as suas pontuações e a cópia do seu progresso na sua conta. Você não pode desfazer isto. O progresso neste navegador continua neste navegador.',
		deleteAsk: 'Você quer excluir tudo isto permanentemente?',
		deleteYes: 'Sim, excluir',
		deleteNo: 'Manter a conta',
		deleteButton: 'Excluir conta…',
		free: 'Grátis · opcional',
		saveTitle: 'Salve seu progresso',
		saveText:
			'Entre para guardar o que você aprendeu em todos os seus dispositivos. Se quiser, você também pode colocar suas pontuações no ranking. Nenhuma parte do site precisa de uma conta.',
		places: 'Lugares',
		inReview: 'Na Revisão',
		streak: 'Sequência',
		holds: 'Este é o progresso neste navegador agora. Quando você entra, ele vai para sua conta.',
		signInFailed: 'O login não foi concluído. Tente de novo.',
		withGoogle: 'Continuar com o Google',
		keeps:
			'Quando você entra, o site guarda seu nome do Google, seu endereço de e-mail, sua imagem e seu progresso.',
		whatIsKept: 'O que o site guarda e como excluir',
		terms: 'Termos'
	},

	profile: {
		nameLabel: 'Nome no ranking',
		nameNote: 'Use só o primeiro nome ou um apelido. Outras pessoas veem esse nome.',
		name: {
			short: (n) => `Use pelo menos ${num(n)} caracteres.`,
			long: (n) => `Use no máximo ${num(n)} caracteres.`,
			letters: 'Use só letras, números e espaços.',
			empty: 'Use pelo menos 1 letra ou 1 número.',
			rude: 'Escolha um nome diferente.'
		},
		picture: 'Imagem',
		animal: 'Animal',
		photo: 'Foto',
		fromGoogle: 'Do Google',
		learntMeans:
			'Um lugar conta como aprendido quando o número de respostas corretas sobre ele é igual ou maior que o de incorretas.'
	},

	join: {
		kicker: 'Você entrou · seu progresso está salvo',
		title: 'Participar do ranking?',
		text: 'Se você participar, o ranking mostra sua pontuação no jogo de hoje, sua sequência e suas melhores rodadas do ranking. Ele mostra tudo isso com este nome e esta imagem. Ele não mostra mais nada sobre você.',
		yes: 'Participar do ranking',
		change: {
			before: 'Você pode mudar isto a qualquer momento em ',
			link: 'Seu perfil',
			after: '.'
		}
	},

	// The names of the animals have both genders and the names of the countries come
	// without an article, so each stands in a label.
	animals: {
		yours: (n, total) => `Seus animais · ${num(n)} de ${num(total)}`,
		locked: (n) => `Bloqueados · ${num(n)} para desbloquear`,
		titled: (animal, home) => `${animal}, ${home}`,
		from: (animal, home) => `${animal}, país: ${home}`,
		lockedLabel: (animal) => `${animal}, animal bloqueado`,
		heading: (animal, home) => `${animal} · ${home}.`,
		how: {
			start: 'Disponível desde o início',
			learn: (home) => `Aprenda este país: ${home}`,
			play: {
				places: 'Termine um jogo sobre onde ficam os lugares',
				looks: 'Termine um jogo sobre formas ou bandeiras',
				capitals: 'Termine um jogo sobre capitais',
				figures: 'Termine um jogo sobre indicadores',
				lands: 'Termine um jogo sobre as partes de um país'
			},
			daily: 'Jogue o jogo de hoje',
			streak: (n) =>
				plural(n, {
					one: `Jogue o jogo de hoje ${num(n)} dia seguido`,
					other: `Jogue o jogo de hoje ${num(n)} dias seguidos`
				}),
			perfect: (n) =>
				`Acerte todas as respostas na primeira tentativa em uma rodada de ${num(n)} perguntas ou mais`,
			review: 'Termine uma rodada da Revisão',
			night: 'Termine uma rodada à noite',
			december: 'Termine uma rodada em dezembro',
			known: (n) =>
				plural(n, { one: `Aprenda ${num(n)} lugar`, other: `Aprenda ${num(n)} lugares` })
		},
		why: {
			start: 'Está disponível desde o início.',
			learn: (home) => `Você aprendeu este país: ${home}.`,
			play: {
				places: 'Você terminou um jogo sobre onde ficam os lugares.',
				looks: 'Você terminou um jogo sobre formas ou bandeiras.',
				capitals: 'Você terminou um jogo sobre capitais.',
				figures: 'Você terminou um jogo sobre indicadores.',
				lands: 'Você terminou um jogo sobre as partes de um país.'
			},
			daily: 'Você jogou o jogo de hoje.',
			streak: (n) =>
				plural(n, {
					one: `Você jogou o jogo de hoje ${num(n)} dia seguido.`,
					other: `Você jogou o jogo de hoje ${num(n)} dias seguidos.`
				}),
			perfect: 'Você acertou todas as respostas de uma rodada na primeira tentativa.',
			review: 'Você terminou uma rodada da Revisão.',
			night: 'Você terminou uma rodada à noite.',
			december: 'Você terminou uma rodada em dezembro.',
			known: (n) =>
				plural(n, {
					one: `Você aprendeu ${num(n)} lugar.`,
					other: `Você aprendeu ${num(n)} lugares.`
				})
		},
		unlocked: 'Animal desbloqueado',
		unlockedMore: (n) => `Animal desbloqueado · mais ${num(n)} para ver`,
		use: (animal) => `Usar como sua imagem: ${animal}`,
		next: 'Próximo animal',
		continue: 'Continuar',
		signInToUse: {
			before: '',
			link: 'Entre',
			after: ' para usar este animal como sua imagem no ranking.'
		},
		seeAll: 'Ver todos os seus animais'
	},

	leaderboard: {
		title: 'Ranking',
		kicker: 'Jogar · ranking',
		shareTitle: 'Ranking do Learn Maps',
		share: 'Compartilhar',
		off: 'Este site ainda não tem um ranking. O site guarda suas pontuações e sua sequência neste navegador.',
		chooseGame: 'Escolher um jogo',
		whichBoard: 'Qual lista',
		tabs: { today: 'Hoje', streaks: 'Sequências', game: 'Jogos' },
		dayGame: (day, game) => `Dia ${num(day)} · ${game}.`,
		sameRound: 'Todos os jogadores recebem a mesma rodada. Sua primeira tentativa é a que conta.',
		playToday: 'Jogar o jogo de hoje',
		streaksNote:
			'Uma sequência é o número de dias seguidos em que um jogador jogou o jogo de hoje. Esta lista mostra só as sequências que continuam agora.',
		game: 'Jogo',
		whichScores: 'Quais pontuações',
		thisWeek: 'Esta semana',
		allTime: 'Todo o período',
		playRound: 'Jogar uma rodada do ranking',
		loading: 'A lista está carregando…',
		failed: 'O site não conseguiu carregar a lista. Verifique sua conexão. Depois, tente de novo.',
		empty: 'Ainda não há ninguém nesta lista. Seja a primeira pessoa.',
		rank: (n) => num(n),
		you: (name) => `${name} (você)`,
		score: (correct, total) => `${num(correct)}/${num(total)}`,
		days: (n) => plural(n, { one: `${num(n)} dia`, other: `${num(n)} dias` }),
		players: (n) =>
			plural(n, {
				one: `${num(n)} jogador está nesta lista.`,
				other: `${num(n)} jogadores estão nesta lista.`
			}),
		signInNote: {
			before: '',
			link: 'Entre',
			after: ' para salvar seu progresso e colocar suas pontuações aqui.'
		},
		notOn: 'Você não está no ranking, por isso outras pessoas não veem suas pontuações.',
		joinIt: 'Participar do ranking',
		rules:
			'A ordem é pelo número de acertos na primeira tentativa e, depois, pelo tempo. O navegador de cada jogador envia as pontuações desse jogador.'
	},

	policy: {
		contact: 'Contato:',
		mayUpdate:
			'Podemos atualizar esta página. A data no início da página é a data da versão mais recente.'
	},

	privacy: {
		title: 'Privacidade',
		intro: (date) =>
			`Esta página diz o que o Learn Maps coleta, como usamos esses dados e como excluí-los. Última atualização: ${date}.`,
		collectTitle: 'O que coletamos',
		collect: {
			browser:
				'Se você não tem uma conta, o site salva seu progresso e suas configurações no seu navegador, no seu dispositivo.',
			google:
				'Quando você entra com o Google, recebemos seu nome, seu endereço de e-mail e sua imagem de perfil.',
			progress:
				'Se você tem uma conta, também armazenamos seu progresso de aprendizagem e suas pontuações no jogo de hoje e nas rodadas do ranking. Armazenamos esses dados para que você possa usá-los em mais de um dispositivo.',
			board:
				'Se você participa do ranking, armazenamos o nome e a imagem que você escolhe para ele.',
			technical:
				'Registramos dados técnicos básicos e dados de uso, por exemplo o endereço IP, o navegador e as páginas que você vê.'
		},
		useTitle: 'Como usamos os dados',
		use: 'Usamos os dados para operar sua conta, para manter seu progresso igual nos seus dispositivos, para mostrar o ranking e para melhorar o site. Não vendemos suas informações pessoais. Prestadores de serviços que nos ajudam a operar o site processam essas informações para nós.',
		board:
			'Você só está no ranking se escolher estar nele. Nesse caso, outras pessoas veem o nome e a imagem que você escolheu e suas pontuações.',
		challenge:
			'Quando você compartilha o link de um desafio, o próprio link contém a pontuação, e o nome e o animal que você usou. Cada pessoa que tem o link pode ler esses dados.',
		cookies:
			'O site usa cookies e o armazenamento do seu navegador, por exemplo para manter você na sua conta e para salvar seu progresso.',
		choicesTitle: 'Suas escolhas',
		choices: {
			before: 'A página ',
			link: 'Seu perfil',
			after:
				' tem um botão “Excluir conta”. Ele remove sua conta, suas pontuações e seu progresso sincronizado do nosso banco de dados. Você também pode sair do ranking nessa página. Para remover os dados que um navegador salvou, limpe os dados deste site nesse navegador.'
		}
	},

	terms: {
		title: 'Termos',
		intro: (date) =>
			`Esta página apresenta os termos de uso do Learn Maps. Última atualização: ${date}.`,
		usingTitle: 'Uso do site',
		about:
			'O Learn Maps é um site grátis onde você aprende os países do mundo. Ele tem lições e jogos. A conta é opcional. Se você usa o site, você concorda com estes termos.',
		doNot:
			'Não tente quebrar nem sobrecarregar o site. Não tente ter acesso à conta de outra pessoa. Não tente coletar os nomes e as pontuações de outras pessoas em grandes quantidades.',
		accountsTitle: 'Contas e ranking',
		yours: {
			before: 'Você entra com o Google. A conta é só sua. A página ',
			link: 'Privacidade',
			after: ' diz o que armazenamos e como excluir esses dados.'
		},
		board:
			'Você escolhe se participa do ranking. Envie só pontuações de rodadas que foram jogadas por você. Podemos ocultar um nome ou uma pontuação, ou remover uma conta.',
		dataTitle: 'Os mapas e os indicadores',
		data: {
			before: 'Os mapas e os indicadores vêm das fontes na página ',
			link: 'Fontes e licenças',
			after:
				'. Cada fonte tem sua própria licença. O site é para aprender. Ele pode estar desatualizado ou incorreto. Por isso, não dependa dele para viagens, para navegação ou para assuntos oficiais. O site mostra as fronteiras e os nomes como essas fontes os apresentam.'
		},
		asIsTitle: 'No estado em que está',
		asIs: 'Fornecemos o site no estado em que está, sem garantia. O site pode mudar, pode ficar indisponível por algum tempo ou pode ser encerrado. Você pode perder o progresso salvo e as pontuações salvas.'
	},

	sources: {
		title: 'Fontes',
		heading: 'As fontes dos dados',
		intro:
			'O próprio Learn Maps não coleta dados. Esta página dá crédito às pessoas que coletaram os dados. Ela também dá a licença de cada fonte.',
		mapTitle: 'O mapa',
		mapChanges:
			'O Learn Maps desenha o mapa de novo em uma só projeção e não mostra a Antártida. Ele também separa alguns territórios do país em que a fonte os desenha. O Learn Maps mede as áreas neste mapa.',
		borders:
			'Uma fronteira no mapa mostra quem controla a terra, não quem tem direito a ela. Por isso, o mapa mostra a Crimeia na Rússia, as Colinas de Golã em Israel e a maior parte do Saara Ocidental no Marrocos.',
		countries:
			'Os 197 países são os 193 Estados-membros das Nações Unidas, seus 2 Estados observadores, Taiwan e Kosovo. Taiwan é um país no mapa-múndi, por isso o mapa das províncias da China não o inclui.',
		usaTitle: 'Os Estados Unidos',
		usaMap:
			'O mapa dos estados mostra o Alasca e o Havaí abaixo do sudoeste, como a maioria dos mapas dos Estados Unidos. Ele mostra o Alasca menor do que os outros estados. As 4 regiões são as do Census Bureau.',
		physicalTitle: 'Terra e água',
		physical:
			'O Learn Maps mantém cerca de 100 dos acidentes geográficos mais conhecidos. Ele simplifica os contornos e os desenha de novo na projeção do mapa.',
		flagsTitle: 'Bandeiras',
		figuresTitle: 'Os indicadores',
		downloaded: (count) => ({
			before: `O Learn Maps baixou todos os ${num(count)} indicadores do `,
			between:
				'. O Our World in Data reúne os indicadores das organizações abaixo e compartilha seu próprio trabalho sob a licença ',
			after: '.'
		}),
		downloadedOn: (count, date) => ({
			before: `O Learn Maps baixou todos os ${num(count)} indicadores do `,
			between: ` em ${date}. O Our World in Data reúne os indicadores das organizações abaixo e compartilha seu próprio trabalho sob a licença `,
			after: '.'
		}),
		credit: {
			some: (cite) => ({ before: `${cite} – processado por `, after: '' }),
			minor: (cite) => ({ before: `${cite} – com pouco processamento feito por `, after: '' }),
			major: (cite) => ({ before: `${cite} – com muito processamento feito por `, after: '' })
		},
		firstTitle: 'Quem publicou primeiro os indicadores',
		first:
			'O Our World in Data lista todas as obras que um gráfico usou em qualquer momento. A lista abaixo tem só as obras de onde vêm os indicadores deste site. Todos estes indicadores são de 2010 ou mais recentes.',
		protectedLand: (owner) =>
			`A parcela de terra protegida vem dos dados desta organização: ${owner}. Ninguém pode usar estes dados para fins comerciais sem a permissão dela.`,
		landFigures: (count) =>
			plural(count, {
				one: `O site mostra ${num(count)} indicador.`,
				other: `O site mostra ${num(count)} indicadores.`
			}),
		landFiguresOn: (date) => `O Learn Maps baixou os indicadores em ${date}.`,
		cited: (cite) => `${cite}.`,
		citedYear: (cite, year) => `${cite}, ${year}.`,
		changesTitle: 'O que o Learn Maps muda',
		changes:
			'O Learn Maps mantém o indicador mais recente de cada lugar e o arredonda. Ele coloca os lugares em ordem e os separa em 5 tons. As organizações que publicaram os dados não verificaram nem aprovaram o resultado. Cada erro no resultado é um erro do Learn Maps.'
	},

	shared: {
		title: (correct, total, game) =>
			`Você consegue uma pontuação melhor que ${num(correct)} de ${num(total)} no jogo ${game}?`,
		heading: (correct, total) =>
			`Você consegue uma pontuação melhor que ${num(correct)} de ${num(total)}?`,
		line: (name, correct, total, time) =>
			`A pontuação de ${name} foi ${num(correct)} de ${num(total)} em ${time}. Jogue a mesma rodada.`,
		lineFriend: (correct, total, time) =>
			`A pontuação de um amigo foi ${num(correct)} de ${num(total)} em ${time}. Jogue a mesma rodada.`,
		kicker: (game) => `Desafio · ${game}`,
		friend: 'Um amigo',
		score: (name, correct, total) => `${name} · ${num(correct)} de ${num(total)}`,
		inTime: (time) => `em ${time}, na primeira tentativa`,
		same: (blurb, total) =>
			plural(total, {
				one: `${blurb} Você recebe a mesma ${num(total)} pergunta. Você não precisa de uma conta.`,
				other: `${blurb} Você recebe as mesmas ${num(total)} perguntas. Você não precisa de uma conta.`
			}),
		play: 'Jogar a rodada',
		allGames: 'Ver todos os jogos',
		aboutSite:
			'O Learn Maps é um mapa do mundo grátis para aprender. Ele mostra cada país com sua bandeira, sua capital e seus indicadores. Ele também tem lições e jogos.',
		countryIn: (continent) => `${continent} · país`,
		territoryIn: (continent) => `${continent} · território`,
		placeLine: (capital) =>
			`Capital: ${capital}. A bandeira, os vizinhos e os indicadores estão no mapa.`,
		openOnMap: 'Abrir no mapa'
	},

	errors: {
		failed: 'Não funcionou. Tente de novo.',
		offline: 'Não há conexão. Tente de novo quando tiver internet.',
		signedOut: 'Você saiu da conta. Entre. Depois, tente de novo.',
		tooMany: 'Houve pedidos demais. Tente de novo daqui a pouco.',
		name: 'Escolha um nome diferente.',
		locked: (animal, how) => `Este animal está bloqueado: ${animal}. Para desbloquear: ${how}.`
	}
};
