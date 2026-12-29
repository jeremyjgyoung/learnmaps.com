import { num, plural } from '../format.ts';
import type { Messages } from '../index.ts';

/** A full stop, but not a second one: "Capitales de EE. UU.", "Washington D. C." */
const stop = (text: string) => (/[.?]$/.test(text) ? text : `${text}.`);
const lowerFirst = (text: string) => text.charAt(0).toLowerCase() + text.slice(1);

export const account: Messages['account'] = {
	common: {
		profile: 'Tu perfil',
		signIn: 'Iniciar sesión',
		signOut: 'Cerrar sesión',
		leaderboard: 'Clasificación',
		notNow: 'Ahora no',
		number: (n) => num(n)
	},

	button: {
		label: (name) => `Tu perfil: ${name}`
	},

	page: {
		kicker: 'Cuenta',
		offTitle: 'Las cuentas aún no están disponibles',
		offText:
			'Este sitio aún no tiene cuentas. El sitio guarda tu progreso en este navegador, como siempre.',
		backToMap: 'Volver al mapa',
		checking: 'El sitio está comprobando si iniciaste sesión…',
		noConnection: 'Sin conexión',
		unreachable:
			'El sitio no puede conectar con tu cuenta. Tu progreso está a salvo en este navegador.',
		tryAgain: 'Intentar de nuevo',
		signedInAs: (email) => `Sesión iniciada como ${email}`,
		saveFailed:
			'El sitio no pudo guardar tu progreso esta vez. Lo intenta de nuevo automáticamente.',
		savedAt: (time) => `El sitio guardó tu progreso en tu cuenta. Hora: ${time}.`,
		saving: 'El sitio está guardando tu progreso en tu cuenta…',
		onBoard: 'En la clasificación',
		onBoardYes: 'La clasificación muestra tu nombre, tu imagen y tus puntuaciones.',
		onBoardNo: 'No. Otras personas no ven tu nombre ni tus puntuaciones.',
		save: 'Guardar',
		saved: 'Guardado.',
		seeLeaderboard: 'Ver la clasificación',
		deleteTitle: 'Eliminar tu cuenta',
		deleteText:
			'Esto elimina tu inicio de sesión, tu perfil, todas tus puntuaciones y la copia de tu progreso que está en tu cuenta. No puedes deshacerlo. El progreso de este navegador se queda en este navegador.',
		deleteAsk: '¿Quieres eliminar todo esto para siempre?',
		deleteYes: 'Sí, eliminar',
		deleteNo: 'Conservarlo',
		deleteButton: 'Eliminar la cuenta…',
		free: 'Gratis · opcional',
		saveTitle: 'Guarda tu progreso',
		saveText:
			'Inicia sesión para conservar lo que aprendiste en todos tus dispositivos. Si quieres, también puedes poner tus puntuaciones en la clasificación. Ninguna parte del sitio necesita una cuenta.',
		places: 'Lugares',
		inReview: 'En Repaso',
		streak: 'Racha',
		holds:
			'Este es el progreso que hay ahora en este navegador. Cuando inicias sesión, pasa a tu cuenta.',
		signInFailed: 'El inicio de sesión no terminó. Inténtalo de nuevo.',
		withGoogle: 'Continuar con Google',
		keeps:
			'Cuando inicias sesión, el sitio guarda tu nombre de Google, tu dirección de correo electrónico, tu imagen y tu progreso.',
		whatIsKept: 'Qué guarda el sitio y cómo eliminarlo',
		terms: 'Condiciones'
	},

	profile: {
		nameLabel: 'Nombre en la clasificación',
		nameNote: 'Usa un nombre de pila o un apodo. Otras personas lo ven.',
		name: {
			short: (n) =>
				plural(n, {
					one: `Usa al menos ${num(n)} carácter.`,
					other: `Usa al menos ${num(n)} caracteres.`
				}),
			long: (n) =>
				plural(n, {
					one: `Usa un máximo de ${num(n)} carácter.`,
					other: `Usa un máximo de ${num(n)} caracteres.`
				}),
			letters: 'Usa solo letras, números y espacios.',
			empty: 'Usa al menos 1 letra o 1 número.',
			rude: 'Elige otro nombre.'
		},
		picture: 'Imagen',
		animal: 'Animal',
		photo: 'Foto',
		fromGoogle: 'De Google',
		learntMeans:
			'Un lugar está aprendido cuando tienes tantas respuestas correctas sobre él como respuestas que no son correctas, o más.'
	},

	join: {
		kicker: 'Iniciaste sesión · tu progreso está guardado',
		title: '¿Quieres unirte a la clasificación?',
		text: 'Si te unes, la clasificación muestra tu puntuación en el juego de hoy, tu racha y tus mejores rondas para la clasificación. Las muestra con este nombre y esta imagen. No muestra nada más sobre ti.',
		yes: 'Unirse a la clasificación',
		change: {
			before: 'Puedes cambiar esto en cualquier momento en ',
			link: 'Tu perfil',
			after: '.'
		}
	},

	animals: {
		yours: (n, total) => `Tus animales · ${num(n)} de ${num(total)}`,
		locked: (n) => `Bloqueados · ${num(n)} por desbloquear`,
		titled: (animal, home) => `${animal}, ${home}`,
		from: (animal, home) => `${animal}, de ${home}`,
		// No "bloqueado" after the name: it would have to agree ("Llama").
		lockedLabel: (animal) => `${animal}, animal bloqueado`,
		heading: (animal, home) => `${animal} · ${home}.`,
		how: {
			start: 'Disponible desde el principio',
			learn: (home) => `Aprender este país: ${home}`,
			play: {
				places: 'Terminar un juego sobre dónde están los lugares',
				looks: 'Terminar un juego sobre siluetas o banderas',
				capitals: 'Terminar un juego sobre capitales',
				figures: 'Terminar un juego sobre datos',
				lands: 'Terminar un juego sobre las partes de un país'
			},
			daily: 'Jugar al juego de hoy',
			streak: (n) =>
				plural(n, {
					one: `Jugar al juego de hoy ${num(n)} día`,
					other: `Jugar al juego de hoy ${num(n)} días seguidos`
				}),
			perfect: (n) =>
				plural(n, {
					one: `Responder todo correctamente al primer intento en una ronda de ${num(n)} pregunta o más`,
					other: `Responder todo correctamente al primer intento en una ronda de ${num(n)} preguntas o más`
				}),
			review: 'Terminar una ronda de Repaso',
			night: 'Terminar una ronda de noche',
			december: 'Terminar una ronda en diciembre',
			known: (n) =>
				plural(n, { one: `Aprender ${num(n)} lugar`, other: `Aprender ${num(n)} lugares` })
		},
		why: {
			start: 'Está disponible desde el principio.',
			learn: (home) => `Aprendiste este país: ${home}.`,
			play: {
				places: 'Terminaste un juego sobre dónde están los lugares.',
				looks: 'Terminaste un juego sobre siluetas o banderas.',
				capitals: 'Terminaste un juego sobre capitales.',
				figures: 'Terminaste un juego sobre datos.',
				lands: 'Terminaste un juego sobre las partes de un país.'
			},
			daily: 'Jugaste al juego de hoy.',
			streak: (n) =>
				plural(n, {
					one: `Jugaste al juego de hoy ${num(n)} día.`,
					other: `Jugaste al juego de hoy ${num(n)} días seguidos.`
				}),
			perfect: 'Todas tus respuestas en una ronda fueron correctas al primer intento.',
			review: 'Terminaste una ronda de Repaso.',
			night: 'Terminaste una ronda de noche.',
			december: 'Terminaste una ronda en diciembre.',
			known: (n) =>
				plural(n, { one: `Aprendiste ${num(n)} lugar.`, other: `Aprendiste ${num(n)} lugares.` })
		},
		unlocked: 'Animal desbloqueado',
		unlockedMore: (n) => `Animal desbloqueado · ${num(n)} más por ver`,
		use: (animal) => `Usar como tu imagen: ${animal}`,
		next: 'Animal siguiente',
		continue: 'Continuar',
		signInToUse: {
			before: '',
			link: 'Inicia sesión',
			after: ' para usarlo como tu imagen en la clasificación.'
		},
		seeAll: 'Ver todos tus animales'
	},

	leaderboard: {
		title: 'Clasificación',
		kicker: 'Jugar · clasificación',
		shareTitle: 'Clasificación de Learn Maps',
		share: 'Compartir',
		off: 'Este sitio aún no tiene una clasificación. El sitio guarda tus puntuaciones y tu racha en este navegador.',
		chooseGame: 'Elegir un juego',
		whichBoard: 'Qué tabla',
		tabs: { today: 'Hoy', streaks: 'Rachas', game: 'Juegos' },
		dayGame: (day, game) => `Día ${num(day)} · ${stop(game)}`,
		sameRound: 'Todos los jugadores reciben la misma ronda. Cuenta tu primer intento.',
		playToday: 'Jugar al juego de hoy',
		streaksNote:
			'Una racha es el número de días seguidos que un jugador jugó al juego de hoy. Esta tabla muestra solo las rachas que continúan ahora.',
		game: 'Juego',
		whichScores: 'Qué puntuaciones',
		thisWeek: 'Esta semana',
		allTime: 'Desde el principio',
		playRound: 'Jugar una ronda para la clasificación',
		loading: 'La tabla se está cargando…',
		failed: 'El sitio no pudo cargar la tabla. Comprueba tu conexión. Después, inténtalo de nuevo.',
		empty: 'Aún no hay nadie en esta tabla. Ocupa el primer puesto.',
		rank: (n) => num(n),
		you: (name) => `${name} (tú)`,
		score: (correct, total) => `${num(correct)}/${num(total)}`,
		days: (n) => plural(n, { one: `${num(n)} día`, other: `${num(n)} días` }),
		players: (n) =>
			plural(n, {
				one: `${num(n)} jugador está en esta tabla.`,
				other: `${num(n)} jugadores están en esta tabla.`
			}),
		signInNote: {
			before: '',
			link: 'Inicia sesión',
			after: ' para guardar tu progreso y poner tus puntuaciones aquí.'
		},
		notOn: 'No estás en la clasificación, así que otras personas no ven tus puntuaciones.',
		joinIt: 'Unirse a la clasificación',
		rules:
			'El orden es por el número de respuestas correctas al primer intento y después por el tiempo. El navegador de cada jugador envía las puntuaciones de ese jugador.'
	},

	policy: {
		contact: 'Contacto:',
		mayUpdate:
			'Podemos actualizar esta página. La fecha de arriba es la fecha de la versión más reciente.'
	},

	privacy: {
		title: 'Privacidad',
		intro: (date) =>
			`Esta página te dice qué recopila Learn Maps, cómo lo usamos y cómo eliminarlo. Última actualización: ${date}.`,
		collectTitle: 'Qué recopilamos',
		collect: {
			browser:
				'Si no tienes una cuenta, el sitio guarda tu progreso y tus ajustes en tu navegador, en tu dispositivo.',
			google:
				'Cuando inicias sesión con Google, recibimos tu nombre, tu dirección de correo electrónico y tu imagen de perfil.',
			progress:
				'Si tienes una cuenta, también guardamos tu progreso de aprendizaje y tus puntuaciones en el juego de hoy y en las rondas para la clasificación. Los guardamos para que puedas usarlos en más de un dispositivo.',
			board: 'Si te unes a la clasificación, guardamos el nombre y la imagen que eliges para ella.',
			technical:
				'Registramos datos técnicos básicos y datos de uso, por ejemplo la dirección IP, el navegador y las páginas que ves.'
		},
		useTitle: 'Cómo lo usamos',
		use: 'Lo usamos para que tu cuenta funcione, para mantener tu progreso igual en tus dispositivos, para mostrar la clasificación y para mejorar el sitio. No vendemos tu información personal. Los proveedores de servicios que nos ayudan a hacer funcionar el sitio la procesan para nosotros.',
		board:
			'Estás en la clasificación solo si eliges estar en ella. Entonces, otras personas ven el nombre y la imagen que elegiste, y tus puntuaciones.',
		challenge:
			'Cuando compartes el enlace de un reto, el propio enlace contiene la puntuación, y el nombre y el animal que usaste. Cada persona que tiene el enlace puede leerlos.',
		cookies:
			'El sitio usa cookies y el almacenamiento de tu navegador, por ejemplo para mantener tu sesión iniciada y para guardar tu progreso.',
		choicesTitle: 'Tus opciones',
		choices: {
			before: '',
			link: 'Tu perfil',
			after:
				' tiene un botón “Eliminar la cuenta”. Ese botón elimina tu cuenta, tus puntuaciones y tu progreso sincronizado de nuestra base de datos. En esa página también puedes salir de la clasificación. Para eliminar los datos que guardó un navegador, borra los datos de este sitio en ese navegador.'
		}
	},

	terms: {
		title: 'Condiciones',
		intro: (date) =>
			`Esta página da las condiciones de uso de Learn Maps. Última actualización: ${date}.`,
		usingTitle: 'Uso del sitio',
		about:
			'Learn Maps es un sitio gratis donde aprendes los países del mundo. Tiene lecciones y juegos. Una cuenta es opcional. Si usas el sitio, aceptas estas condiciones.',
		doNot:
			'No intentes dañar el sitio ni sobrecargarlo. No intentes acceder a la cuenta de otra persona. No intentes recopilar los nombres y las puntuaciones de otras personas en grandes cantidades.',
		accountsTitle: 'Las cuentas y la clasificación',
		yours: {
			before: 'Inicias sesión con Google. La cuenta es solo tuya. La página ',
			link: 'Privacidad',
			after: ' te dice qué guardamos y cómo eliminarlo.'
		},
		board:
			'Tú eliges si te unes a la clasificación. Envía solo puntuaciones de rondas que jugaste tú. Podemos ocultar un nombre o una puntuación, o eliminar una cuenta.',
		dataTitle: 'Los mapas y los datos',
		data: {
			before: 'Vienen de las fuentes de la página ',
			link: 'Fuentes y licencias',
			after:
				'. Cada fuente tiene su propia licencia. El sitio es para aprender. Puede estar desactualizado o no ser correcto. Por eso, no dependas de él para viajes, para la navegación ni para asuntos oficiales. El sitio muestra las fronteras y los nombres como los dan esas fuentes.'
		},
		asIsTitle: 'Tal como es',
		asIs: 'Ofrecemos el sitio tal como es, sin garantía. El sitio puede cambiar, puede no estar disponible durante un tiempo o puede cerrar. Puedes perder el progreso y las puntuaciones que guardaste.'
	},

	sources: {
		title: 'Fuentes',
		heading: 'Las fuentes de los datos',
		intro:
			'Learn Maps no recopila datos por sí mismo. Esta página reconoce el trabajo de las personas que recopilaron los datos. También da la licencia de cada fuente.',
		mapTitle: 'El mapa',
		mapChanges:
			'Learn Maps dibuja el mapa de nuevo en una sola proyección y no muestra la Antártida. También separa algunos territorios del país en el que los dibuja la fuente. Learn Maps mide las superficies en este mapa.',
		borders:
			'Una frontera en el mapa muestra quién controla la tierra, no quién tiene derecho a ella. Por eso, el mapa muestra Crimea en Rusia, los Altos del Golán en Israel y la mayor parte del Sáhara Occidental en Marruecos.',
		countries:
			'Los 197 países son los 193 Estados miembros de las Naciones Unidas, sus 2 Estados observadores, Taiwán y Kosovo. Taiwán es un país en el mapa del mundo, así que el mapa de las provincias de China no lo incluye.',
		usaTitle: 'Estados Unidos',
		usaMap:
			'El mapa de los estados muestra Alaska y Hawái debajo del suroeste, como la mayoría de los mapas de Estados Unidos. Muestra Alaska más pequeña que los otros estados. Las 4 regiones son las del Census Bureau.',
		physicalTitle: 'Tierra y agua',
		physical:
			'Learn Maps conserva cerca de 100 de los elementos geográficos más conocidos. Simplifica sus contornos y los dibuja de nuevo en la proyección del mapa.',
		flagsTitle: 'Banderas',
		figuresTitle: 'Los datos',
		downloaded: (count) => ({
			before: `Learn Maps descargó los ${num(count)} datos de `,
			between:
				'. Our World in Data los recopila de las organizaciones de la lista de abajo y comparte su propio trabajo con la licencia ',
			after: '.'
		}),
		downloadedOn: (count, date) => ({
			before: `Learn Maps descargó los ${num(count)} datos de `,
			between: ` el ${date}. Our World in Data los recopila de las organizaciones de la lista de abajo y comparte su propio trabajo con la licencia `,
			after: '.'
		}),
		credit: {
			some: (cite) => ({ before: `${cite}, con procesamiento de `, after: '' }),
			minor: (cite) => ({ before: `${cite}, con procesamiento menor de `, after: '' }),
			major: (cite) => ({ before: `${cite}, con procesamiento mayor de `, after: '' })
		},
		firstTitle: 'Quién publicó primero los datos',
		first:
			'Our World in Data da una lista de todos los trabajos que un gráfico usó alguna vez. La lista de abajo tiene solo los trabajos de los que vienen los datos de este sitio. Todos estos datos son de 2010 o posteriores.',
		protectedLand: (owner) =>
			`El porcentaje de tierra que está protegida viene de los datos de ${owner}. Nadie puede usar estos datos con fines comerciales sin el permiso de ${owner}.`,
		landFigures: (count) =>
			plural(count, {
				one: `El sitio muestra ${num(count)} dato.`,
				other: `El sitio muestra ${num(count)} datos.`
			}),
		landFiguresOn: (date) => `Learn Maps los descargó el ${date}.`,
		cited: (cite) => stop(cite),
		citedYear: (cite, year) => `${cite}, ${year}.`,
		changesTitle: 'Qué cambia Learn Maps',
		changes:
			'Learn Maps conserva el dato más reciente de cada lugar y lo redondea. Pone los lugares en orden y los divide en 5 tonos. Las organizaciones que publicaron los datos no comprobaron ni aprobaron el resultado. Cada error del resultado es un error de Learn Maps.'
	},

	shared: {
		title: (correct, total, game) =>
			`¿Puedes conseguir una puntuación mejor que ${num(correct)} de ${num(total)} en “${game}”?`,
		heading: (correct, total) =>
			`¿Puedes conseguir una puntuación mejor que ${num(correct)} de ${num(total)}?`,
		line: (name, correct, total, time) =>
			`La puntuación de ${name} fue ${num(correct)} de ${num(total)} en ${time}. Juega la misma ronda.`,
		lineFriend: (correct, total, time) =>
			`La puntuación de un amigo fue ${num(correct)} de ${num(total)} en ${time}. Juega la misma ronda.`,
		kicker: (game) => `Reto · ${game}`,
		friend: 'Un amigo',
		score: (name, correct, total) => `${name} · ${num(correct)} de ${num(total)}`,
		inTime: (time) => `en ${time}, al primer intento`,
		same: (blurb, total) =>
			`${blurb} Recibes las mismas ${num(total)} preguntas. No necesitas una cuenta.`,
		play: 'Jugar la ronda',
		allGames: 'Ver todos los juegos',
		aboutSite:
			'Learn Maps es un mapa del mundo gratis para aprender. Muestra cada país con su bandera, su capital y sus datos. También tiene lecciones y juegos.',
		countryIn: (continent) => `${continent} · país`,
		territoryIn: (continent) => `${continent} · territorio`,
		placeLine: (capital) =>
			`Capital: ${stop(capital)} Su bandera, sus vecinos y sus datos están en el mapa.`,
		openOnMap: 'Abrir en el mapa'
	},

	errors: {
		failed: 'No funcionó. Inténtalo de nuevo.',
		offline: 'No hay conexión. Inténtalo de nuevo cuando tengas conexión.',
		signedOut: 'Tu sesión está cerrada. Inicia sesión. Después, inténtalo de nuevo.',
		tooMany: 'Hubo demasiadas solicitudes. Inténtalo de nuevo dentro de poco.',
		name: 'Elige otro nombre.',
		locked: (animal, how) =>
			`Este animal está bloqueado: ${animal}. Para desbloquearlo: ${lowerFirst(how)}.`
	}
};
