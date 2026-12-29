import { num, plural } from '../format.ts';
import type { Messages } from '../index.ts';

const outOf = (n: number, total: number) => `${num(n)} sur ${num(total)}`;

export const account: Messages['account'] = {
	common: {
		profile: 'Votre profil',
		signIn: 'Se connecter',
		signOut: 'Se déconnecter',
		leaderboard: 'Classement',
		notNow: 'Pas maintenant',
		number: (n) => num(n)
	},

	button: {
		label: (name) => `Votre profil\u00a0: ${name}`
	},

	page: {
		kicker: 'Compte',
		offTitle: 'Les comptes ne sont pas encore disponibles',
		offText:
			'Il n’y a pas encore de comptes sur ce site. Le site enregistre votre progression dans ce navigateur, comme il l’a toujours fait.',
		backToMap: 'Revenir à la carte',
		checking: 'Le site vérifie la connexion à votre compte…',
		noConnection: 'Pas de connexion',
		unreachable:
			'Le site ne peut pas se connecter à votre compte. Votre progression est en sécurité dans ce navigateur.',
		tryAgain: 'Réessayer',
		signedInAs: (email) => `Connexion\u00a0: ${email}`,
		saveFailed:
			'Cette fois, le site n’a pas pu enregistrer votre progression. Il réessaie automatiquement.',
		savedAt: (time) => `Le site a enregistré votre progression dans votre compte à ${time}.`,
		saving: 'Le site enregistre votre progression dans votre compte…',
		onBoard: 'Au classement',
		onBoardYes: 'Le classement montre votre nom, votre image et vos scores.',
		onBoardNo: 'Non. Les autres personnes ne voient ni votre nom ni vos scores.',
		save: 'Enregistrer',
		saved: 'Enregistré.',
		seeLeaderboard: 'Voir le classement',
		deleteTitle: 'Supprimer votre compte',
		deleteText:
			'Cette action supprime votre connexion, votre profil, tous vos scores et la copie de votre progression dans votre compte. Vous ne pouvez pas l’annuler. La progression dans ce navigateur reste dans ce navigateur.',
		deleteAsk: 'Voulez-vous tout supprimer définitivement\u00a0?',
		deleteYes: 'Oui, supprimer',
		deleteNo: 'Garder',
		deleteButton: 'Supprimer le compte…',
		free: 'Gratuit · facultatif',
		saveTitle: 'Enregistrez votre progression',
		saveText:
			'Connectez-vous pour garder ce que vous avez appris sur tous vos appareils. Si vous voulez, vous pouvez aussi mettre vos scores au classement. Aucune partie du site ne demande un compte.',
		places: 'Lieux',
		inReview: 'Dans Révision',
		streak: 'Série',
		holds:
			'Voici la progression qui est maintenant dans ce navigateur. Quand vous vous connectez, elle va dans votre compte.',
		signInFailed: 'La connexion ne s’est pas terminée. Réessayez.',
		withGoogle: 'Continuer avec Google',
		keeps:
			'Quand vous vous connectez, le site garde votre nom Google, votre adresse email, votre image et votre progression.',
		whatIsKept: 'Ce que le site garde et comment le supprimer',
		terms: 'Conditions'
	},

	profile: {
		nameLabel: 'Nom au classement',
		nameNote: 'Utilisez un prénom ou un surnom. Les autres personnes le voient.',
		name: {
			short: (n) =>
				plural(n, {
					one: `Utilisez au moins ${num(n)} caractère.`,
					other: `Utilisez au moins ${num(n)} caractères.`
				}),
			long: (n) =>
				plural(n, {
					one: `Utilisez au maximum ${num(n)} caractère.`,
					other: `Utilisez au maximum ${num(n)} caractères.`
				}),
			letters: 'Utilisez seulement des lettres, des chiffres et des espaces.',
			empty: 'Utilisez au moins 1 lettre ou 1 chiffre.',
			rude: 'Choisissez un autre nom.'
		},
		picture: 'Image',
		animal: 'Animal',
		photo: 'Photo',
		fromGoogle: 'De Google',
		learntMeans:
			'Un lieu est appris quand vous avez, pour ce lieu, autant de bonnes réponses que de mauvaises réponses, ou plus.'
	},

	join: {
		kicker: 'Connexion réussie · votre progression est enregistrée',
		title: 'Rejoindre le classement\u00a0?',
		text: 'Si vous rejoignez le classement, il montre votre score au jeu du jour, votre série et vos meilleures parties classées. Il les montre avec ce nom et cette image. Il ne montre rien d’autre sur vous.',
		yes: 'Rejoindre le classement',
		change: {
			before: 'Vous pouvez changer cela à tout moment dans ',
			link: 'Votre profil',
			after: '.'
		}
	},

	animals: {
		yours: (n, total) => `Vos animaux · ${outOf(n, total)}`,
		locked: (n) => `Verrouillés · ${num(n)} à débloquer`,
		titled: (animal, home) => `${animal}, ${home}`,
		from: (animal, home) => `${animal}, pays\u00a0: ${home}`,
		lockedLabel: (animal) => `${animal}, animal verrouillé`,
		heading: (animal, home) => `${animal} · ${home}.`,
		how: {
			start: 'Débloqué dès le début',
			// The name of the country comes with no article, so it stands after a colon.
			learn: (home) => `Apprendre ce pays\u00a0: ${home}`,
			play: {
				places: 'Terminer un jeu sur la position des lieux',
				looks: 'Terminer un jeu sur les formes ou les drapeaux',
				capitals: 'Terminer un jeu sur les capitales',
				figures: 'Terminer un jeu sur les chiffres',
				lands: 'Terminer un jeu sur les parties d’un seul pays'
			},
			daily: 'Jouer au jeu du jour',
			streak: (n) =>
				plural(n, {
					one: `Jouer au jeu du jour pendant ${num(n)} jour`,
					other: `Jouer au jeu du jour ${num(n)} jours de suite`
				}),
			perfect: (n) =>
				`Avoir seulement de bonnes réponses au premier essai dans une partie de ${num(n)} questions ou plus`,
			review: 'Terminer une partie de Révision',
			night: 'Terminer une partie la nuit',
			december: 'Terminer une partie en décembre',
			known: (n) =>
				plural(n, { one: `Apprendre ${num(n)} lieu`, other: `Apprendre ${num(n)} lieux` })
		},
		why: {
			start: 'Cet animal est débloqué dès le début.',
			learn: (home) => `Vous avez appris ce pays\u00a0: ${home}.`,
			play: {
				places: 'Vous avez terminé un jeu sur la position des lieux.',
				looks: 'Vous avez terminé un jeu sur les formes ou les drapeaux.',
				capitals: 'Vous avez terminé un jeu sur les capitales.',
				figures: 'Vous avez terminé un jeu sur les chiffres.',
				lands: 'Vous avez terminé un jeu sur les parties d’un seul pays.'
			},
			daily: 'Vous avez joué au jeu du jour.',
			streak: (n) =>
				plural(n, {
					one: `Vous avez joué au jeu du jour pendant ${num(n)} jour.`,
					other: `Vous avez joué au jeu du jour ${num(n)} jours de suite.`
				}),
			perfect: 'Dans une partie, vous avez eu seulement de bonnes réponses au premier essai.',
			review: 'Vous avez terminé une partie de Révision.',
			night: 'Vous avez terminé une partie la nuit.',
			december: 'Vous avez terminé une partie en décembre.',
			known: (n) =>
				plural(n, {
					one: `Vous avez appris ${num(n)} lieu.`,
					other: `Vous avez appris ${num(n)} lieux.`
				})
		},
		unlocked: 'Animal débloqué',
		unlockedMore: (n) =>
			plural(n, {
				one: `Animal débloqué · encore ${num(n)} à voir`,
				other: `Animal débloqué · encore ${num(n)} à voir`
			}),
		use: (animal) => `Utiliser comme image\u00a0: ${animal}`,
		next: 'Animal suivant',
		continue: 'Continuer',
		signInToUse: {
			before: '',
			link: 'Connectez-vous',
			after: ' pour l’utiliser comme image au classement.'
		},
		seeAll: 'Voir tous vos animaux'
	},

	leaderboard: {
		title: 'Classement',
		kicker: 'Jouer · classement',
		shareTitle: 'Classement de Learn Maps',
		share: 'Partager',
		off: 'Ce site n’a pas encore de classement. Le site garde vos scores et votre série dans ce navigateur.',
		chooseGame: 'Choisir un jeu',
		whichBoard: 'Quel classement',
		tabs: { today: 'Aujourd’hui', streaks: 'Séries', game: 'Jeux' },
		// The name of one game ends with a question mark: it takes no full stop.
		dayGame: (day, game) => `Jour ${num(day)} · ${game}${game.endsWith('?') ? '' : '.'}`,
		sameRound: 'Tous les joueurs reçoivent la même partie. Votre premier essai compte.',
		playToday: 'Jouer au jeu du jour',
		streaksNote:
			'Une série est le nombre de jours de suite où un joueur a joué au jeu du jour. Ce classement montre seulement les séries qui continuent maintenant.',
		game: 'Jeu',
		whichScores: 'Quels scores',
		thisWeek: 'Cette semaine',
		allTime: 'Depuis le début',
		playRound: 'Jouer une partie classée',
		loading: 'Le classement se charge…',
		failed: 'Le site n’a pas pu charger le classement. Vérifiez votre connexion. Puis réessayez.',
		empty: 'Personne n’est encore dans ce classement. Prenez la première place.',
		rank: (n) => num(n),
		you: (name) => `${name} (vous)`,
		score: (correct, total) => `${num(correct)}/${num(total)}`,
		days: (n) => plural(n, { one: `${num(n)} jour`, other: `${num(n)} jours` }),
		players: (n) =>
			plural(n, {
				one: `${num(n)} joueur est dans ce classement.`,
				other: `${num(n)} joueurs sont dans ce classement.`
			}),
		signInNote: {
			before: '',
			link: 'Connectez-vous',
			after: ' pour enregistrer votre progression et pour mettre vos scores ici.'
		},
		notOn: 'Vous n’êtes pas au classement, donc les autres personnes ne voient pas vos scores.',
		joinIt: 'Rejoindre le classement',
		rules:
			'L’ordre dépend du nombre de bonnes réponses au premier essai, puis du temps. Le navigateur de chaque joueur envoie les scores de ce joueur.'
	},

	policy: {
		contact: 'Contact\u00a0:',
		mayUpdate:
			'Nous pouvons mettre cette page à jour. La date en haut est la date de la dernière version.'
	},

	privacy: {
		title: 'Confidentialité',
		intro: (date) =>
			`Cette page vous dit ce que Learn Maps recueille, comment nous l’utilisons et comment le supprimer. Dernière mise à jour\u00a0: ${date}.`,
		collectTitle: 'Ce que nous recueillons',
		collect: {
			browser:
				'Si vous n’avez pas de compte, le site enregistre votre progression et vos réglages dans votre navigateur, sur votre appareil.',
			google:
				'Quand vous vous connectez avec Google, nous recevons votre nom, votre adresse email et votre image de profil.',
			progress:
				'Si vous avez un compte, nous enregistrons aussi votre progression et vos scores au jeu du jour et dans les parties classées. Nous les enregistrons pour que vous puissiez les utiliser sur plusieurs appareils.',
			board:
				'Si vous rejoignez le classement, nous enregistrons le nom et l’image que vous choisissez pour le classement.',
			technical:
				'Nous enregistrons des données techniques de base et des données d’utilisation, par exemple l’adresse IP, le navigateur et les pages que vous consultez.'
		},
		useTitle: 'Comment nous l’utilisons',
		use: 'Nous l’utilisons pour faire fonctionner votre compte, pour garder la même progression sur vos appareils, pour montrer le classement et pour améliorer le site. Nous ne vendons pas vos informations personnelles. Des prestataires qui nous aident à faire fonctionner le site les traitent pour nous.',
		board:
			'Vous êtes au classement seulement si vous le choisissez. Alors, les autres personnes voient le nom et l’image que vous avez choisis, et vos scores.',
		challenge:
			'Quand vous partagez un lien de défi, le lien lui-même contient le score, ainsi que le nom et l’animal que vous avez utilisés. Chaque personne qui a le lien peut les lire.',
		cookies:
			'Le site utilise des cookies et le stockage de votre navigateur, par exemple pour garder votre connexion et pour enregistrer votre progression.',
		choicesTitle: 'Vos choix',
		choices: {
			before: 'La page ',
			link: 'Votre profil',
			after:
				' a un bouton «\u00a0Supprimer le compte\u00a0». Il supprime votre compte, vos scores et votre progression synchronisée de notre base de données. Vous pouvez aussi quitter le classement sur cette page. Pour supprimer les données qu’un navigateur a enregistrées, effacez les données de ce site dans ce navigateur.'
		}
	},

	terms: {
		title: 'Conditions',
		intro: (date) =>
			`Cette page donne les conditions d’utilisation de Learn Maps. Dernière mise à jour\u00a0: ${date}.`,
		usingTitle: 'Utilisation du site',
		about:
			'Learn Maps est un site gratuit où vous apprenez les pays du monde. Il a des leçons et des jeux. Le compte est facultatif. Si vous utilisez le site, vous acceptez ces conditions.',
		doNot:
			'N’essayez pas de casser le site ni de le surcharger. N’essayez pas d’accéder au compte d’une autre personne. N’essayez pas de recueillir en grande quantité les noms et les scores des autres personnes.',
		accountsTitle: 'Les comptes et le classement',
		yours: {
			before: 'Vous vous connectez avec Google. Le compte est seulement à vous. La page ',
			link: 'Confidentialité',
			after: ' vous dit ce que nous enregistrons et comment le supprimer.'
		},
		board:
			'Vous choisissez si vous rejoignez le classement. Envoyez seulement les scores des parties que vous avez jouées vous-même. Nous pouvons masquer un nom ou un score, ou supprimer un compte.',
		dataTitle: 'Les cartes et les chiffres',
		data: {
			before: 'Ils viennent des sources de la page ',
			link: 'Sources et licences',
			after:
				'. Chaque source a sa propre licence. Le site sert à apprendre. Il peut contenir des erreurs ou ne pas être à jour. Donc, ne comptez pas sur lui pour un voyage, pour la navigation ou pour des démarches officielles. Le site montre les frontières et les noms comme ces sources les donnent.'
		},
		asIsTitle: 'En l’état',
		asIs: 'Nous fournissons le site en l’état, sans garantie. Le site peut changer, peut être indisponible pendant un certain temps ou peut fermer. Vous pouvez perdre la progression et les scores enregistrés.'
	},

	sources: {
		title: 'Sources',
		heading: 'Les sources des données',
		intro:
			'Learn Maps ne recueille pas de données lui-même. Cette page cite les personnes qui ont recueilli les données. Elle donne aussi la licence de chaque source.',
		mapTitle: 'La carte',
		mapChanges:
			'Learn Maps redessine la carte dans une seule projection et ne montre pas l’Antarctique. Il sépare aussi certains territoires du pays avec lequel la source les dessine. Learn Maps mesure les superficies sur cette carte.',
		borders:
			'Une frontière sur la carte montre qui contrôle les terres, et non qui y a droit. Donc, la carte montre la Crimée en Russie, le plateau du Golan en Israël et la plus grande partie du Sahara occidental au Maroc.',
		countries:
			'Les 197 pays sont les 193 États membres de l’ONU, ses 2 États observateurs, Taïwan et le Kosovo. Taïwan est un pays sur la carte du monde, donc la carte des provinces de Chine ne le contient pas.',
		usaTitle: 'Les États-Unis',
		usaMap:
			'La carte des États montre l’Alaska et Hawaï au-dessous du sud-ouest, comme la plupart des cartes des États-Unis. Elle montre l’Alaska plus petit que les autres États. Les 4 régions sont celles du Census Bureau.',
		physicalTitle: 'Terres et eaux',
		physical:
			'Learn Maps garde environ 100 des éléments géographiques les plus connus. Il simplifie leurs contours et les redessine dans la projection de la carte.',
		flagsTitle: 'Drapeaux',
		figuresTitle: 'Les chiffres',
		downloaded: (count) => ({
			before: `Learn Maps a téléchargé les ${num(count)} chiffres depuis `,
			between:
				'. Our World in Data les recueille auprès des éditeurs ci-dessous et partage son propre travail sous la licence ',
			after: '.'
		}),
		downloadedOn: (count, date) => ({
			before: `Learn Maps a téléchargé les ${num(count)} chiffres depuis `,
			between: ` le ${date}. Our World in Data les recueille auprès des éditeurs ci-dessous et partage son propre travail sous la licence `,
			after: '.'
		}),
		credit: {
			some: (cite) => ({ before: `${cite} – traitement par `, after: '' }),
			minor: (cite) => ({ before: `${cite} – traitement mineur par `, after: '' }),
			major: (cite) => ({ before: `${cite} – traitement majeur par `, after: '' })
		},
		firstTitle: 'Les premiers éditeurs des chiffres',
		first:
			'Our World in Data donne la liste de tous les travaux qu’un graphique a utilisés à un moment ou à un autre. La liste ci-dessous a seulement les travaux d’où viennent les chiffres de ce site. Tous ces chiffres datent de 2010 ou d’après.',
		protectedLand: (owner) =>
			`La part des terres protégées vient des données de ${owner}. Personne ne peut utiliser ces données à des fins commerciales sans l’autorisation de ${owner}.`,
		landFigures: (count) =>
			plural(count, {
				one: `Le site montre ${num(count)} chiffre.`,
				other: `Le site montre ${num(count)} chiffres.`
			}),
		landFiguresOn: (date) => `Learn Maps les a téléchargés le ${date}.`,
		cited: (cite) => `${cite}.`,
		citedYear: (cite, year) => `${cite}, ${year}.`,
		changesTitle: 'Ce que Learn Maps change',
		changes:
			'Learn Maps garde le chiffre le plus récent pour chaque lieu et l’arrondit. Il classe les lieux et les répartit en 5 nuances. Les éditeurs n’ont ni vérifié ni approuvé le résultat. Chaque erreur dans le résultat est une erreur de Learn Maps.'
	},

	shared: {
		title: (correct, total, game) =>
			`Pouvez-vous avoir un meilleur score que ${outOf(correct, total)} au jeu «\u00a0${game}\u00a0»\u00a0?`,
		heading: (correct, total) =>
			`Pouvez-vous avoir un meilleur score que ${outOf(correct, total)}\u00a0?`,
		line: (name, correct, total, time) =>
			`${name} a eu un score de ${outOf(correct, total)} en ${time}. Jouez la même partie.`,
		lineFriend: (correct, total, time) =>
			`Un ami a eu un score de ${outOf(correct, total)} en ${time}. Jouez la même partie.`,
		kicker: (game) => `Défi · ${game}`,
		friend: 'Un ami',
		score: (name, correct, total) => `${name} · ${outOf(correct, total)}`,
		inTime: (time) => `en ${time}, au premier essai`,
		same: (blurb, total) =>
			plural(total, {
				one: `${blurb} Vous recevez la même question. Vous n’avez pas besoin d’un compte.`,
				other: `${blurb} Vous recevez les mêmes ${num(total)} questions. Vous n’avez pas besoin d’un compte.`
			}),
		play: 'Jouer la partie',
		allGames: 'Voir tous les jeux',
		aboutSite:
			'Learn Maps est une carte du monde gratuite pour apprendre. Elle montre chaque pays avec son drapeau, sa capitale et ses chiffres. Le site a aussi des leçons et des jeux.',
		countryIn: (continent) => `${continent} · pays`,
		territoryIn: (continent) => `${continent} · territoire`,
		placeLine: (capital) =>
			`Capitale\u00a0: ${capital}. Son drapeau, ses voisins et ses chiffres sont sur la carte.`,
		openOnMap: 'Ouvrir sur la carte'
	},

	errors: {
		failed: 'Cela n’a pas fonctionné. Réessayez.',
		offline: 'Il n’y a pas de connexion. Réessayez quand vous serez en ligne.',
		signedOut: 'Votre compte est déconnecté. Connectez-vous. Puis réessayez.',
		tooMany: 'Il y a eu trop de demandes. Réessayez dans un moment.',
		name: 'Choisissez un autre nom.',
		locked: (animal, how) =>
			`Cet animal est verrouillé\u00a0: ${animal}. Pour le débloquer\u00a0: «\u00a0${how}\u00a0».`
	}
};
