import { num, plural } from '../format.ts';
import type { Messages } from '../index.ts';
import { fem, the } from './learn.ts';

/** A count as a label: the forms for 0, 1, 2, 3 to 10, 11 to 99, 100 and more. */
type Counted = readonly [string, string, string, string, string, string];
const count = (n: number, [zero, one, two, few, many, other]: Counted) =>
	plural(n, {
		zero,
		one,
		two,
		few: `${num(n)} ${few}`,
		many: `${num(n)} ${many}`,
		other: `${num(n)} ${other}`
	});

const places = (n: number) =>
	count(n, ['لا أماكن', 'مكان واحد', 'مكانان', 'أماكن', 'مكانًا', 'مكان']);
const features = (n: number) =>
	count(n, [
		'لا معالم طبيعية',
		'معلم طبيعي واحد',
		'معلمان طبيعيان',
		'معالم طبيعية',
		'معلمًا طبيعيًا',
		'معلم طبيعي'
	]);

const startsWith = (first: string, letters: number, words: number) => {
	const size = count(letters, ['0 حرف', 'حرف واحد', 'حرفان', 'أحرف', 'حرفًا', 'حرف']);
	const inWords = count(words, ['0 كلمة', 'كلمة واحدة', 'كلمتان', 'كلمات', 'كلمة', 'كلمة']);
	return words > 1
		? `يبدأ الاسم بـ«${first}». في الاسم ${size} و${inWords}.`
		: `يبدأ الاسم بـ«${first}». في الاسم ${size}.`;
};

export const naming: Messages['naming'] = {
	kicker: (game, choices) => `${game} · ${choices.join('، ')}`,
	kickerResults: (game, choices) => `${game} · ${choices.join('، ')} · اكتمل`,
	summary: (where, choices) => [where, ...choices].join(' · '),
	changeGame: 'غيّر اللعبة',
	clock: (minutes, seconds) => `${num(minutes)}:${num(seconds, { minimumIntegerDigits: 2 })}`,

	setup: {
		about:
			'اكتب اسم كل مكان حتى تمتلئ الخريطة. اختر مكانًا على الخريطة، ثم اكتب اسمه. تغيّر الاختيارات أدناه ترتيب الأماكن، وما تكتبه، وما ينهي الجولة.',
		start: (n) => `ابدأ: ${places(n)}`,
		noPlaces: 'لا أماكن لهذا الاختيار',

		order: 'ترتيب الأماكن',
		orders: {
			pick: {
				name: 'أنت تختار',
				detail: 'اختر مكانًا على الخريطة، ثم اكتب اسمه.'
			},
			any: {
				name: 'أي ترتيب',
				detail: 'اكتب الأسماء بأي ترتيب. تلوّن الخريطة كل مكان عندما تكتب اسمه.'
			},
			next: {
				name: 'واحد بعد آخر',
				detail: 'تظلّل الخريطة مكانًا واحدًا، ثم المكان التالي.'
			},
			chain: {
				name: 'الجيران',
				detail: 'يمكنك أن تختار جيران الأماكن المكتملة فقط. وتأتي الجزر في النهاية.'
			},
			flag: {
				name: 'حسب العلم',
				detail: 'تعرض اللعبة علمًا. عندما تسمّي مكانه، تلوّن الخريطة هذا المكان.'
			}
		},

		what: 'ماذا تكتب',
		whats: {
			country: { name: 'الأسماء', detail: 'اكتب اسم كل مكان.' },
			capital: { name: 'العواصم', detail: 'اكتب عاصمة كل مكان.' }
		},

		which: 'كم مكانًا',
		all: 'كل الأماكن',
		allDetail: places,
		missed: 'ما فاتك في الجولة السابقة',
		missedDetail: (n) =>
			`الأماكن هنا التي لم تسمِّها من المحاولة الأولى في الجولة السابقة: ${num(n)}.`,
		missedNone: 'لم يفتك أي مكان هنا.',

		typing: 'طريقة الكتابة',
		typings: {
			list: {
				name: 'مع قائمة',
				detail: 'اختر من قائمة الأسماء التي تطابق الأحرف التي تكتبها.'
			},
			free: {
				name: 'بلا قائمة',
				detail: 'لا توجد قائمة. تقبل اللعبة الاسم الطويل إذا كان فيه حرف واحد أو حرفان غير صحيحين.'
			}
		},

		ends: 'ما ينهي الجولة',
		endings: {
			none: {
				name: 'بلا حد',
				detail: 'العب حتى تمتلئ الخريطة، أو حتى تخرج من الجولة.'
			},
			clock: {
				name: 'مع وقت محدد',
				detail: (time, n) =>
					plural(n, {
						one: `لديك ${time} لهذا المكان.`,
						two: `لديك ${time} لهذين المكانين.`,
						other: `لديك ${time} لهذه الأماكن الـ${num(n)}.`
					})
			},
			lives: {
				name: (n) => count(n, ['لا فرص', 'فرصة واحدة', 'فرصتان', 'فرص', 'فرصة', 'فرصة']),
				detail: (n) =>
					plural(n, {
						one: 'تنتهي الجولة بعد اسم واحد غير صحيح.',
						two: 'تنتهي الجولة بعد اسمين غير صحيحين.',
						few: `تنتهي الجولة بعد ${num(n)} أسماء غير صحيحة.`,
						many: `تنتهي الجولة بعد ${num(n)} اسمًا غير صحيح.`,
						other: `تنتهي الجولة بعد ${num(n)} اسم غير صحيح.`
					}),
				notWithAnyOrder: (order) => `غير متاح مع «${order}».`
			}
		}
	},

	play: {
		quit: 'خروج',

		everyCountry: 'سمِّ كل دولة',
		everyPlace: 'سمِّ كل مكان',
		everyCapital: 'سمِّ كل عاصمة',
		choosePlace: 'اختر مكانًا، ثم اكتب اسمه.',
		whichCountry: 'ما هذه الدولة؟',
		whichPlace: 'ما هذا المكان؟',
		capitalOf: (place) => `ما عاصمة ${place}؟`,
		flagCountry: 'لأي دولة هذا العلم؟',
		flagPlace: 'لأي مكان هذا العلم؟',
		flagCapital: 'ما عاصمة المكان الذي له هذا العلم؟',
		flagAlt: 'العلم المطلوب تسميته',

		anyOrder: 'اكتب الأسماء بأي ترتيب. تلوّن الخريطة كل مكان عندما تكتب اسمه.',
		neighboursOpen: (n) =>
			plural(n, {
				one: 'يمكنك أن تختار مكانًا واحدًا. هذا المكان من جيران مكان مكتمل.',
				two: 'يمكنك أن تختار من مكانين. هذان المكانان من جيران الأماكن المكتملة.',
				few: `يمكنك أن تختار من ${num(n)} أماكن. هذه الأماكن من جيران الأماكن المكتملة.`,
				many: `يمكنك أن تختار من ${num(n)} مكانًا. هذه الأماكن من جيران الأماكن المكتملة.`,
				other: `يمكنك أن تختار من ${num(n)} مكان. هذه الأماكن من جيران الأماكن المكتملة.`
			}),
		placesRemain: (n) =>
			n === 1 ? 'بقي مكان واحد.' : `الأماكن المتبقية: ${num(n)}. ابدأ بأي مكان.`,

		typeCountry: 'اكتب اسم دولة',
		typePlace: 'اكتب اسم مكان',
		typeCapital: 'اكتب اسم عاصمة',

		correct: (name) => `صحيح. الإجابة هي ${name}.`,
		correctCapital: (capital, place) => `صحيح. ${capital} هي عاصمة ${place}.`,
		notCorrect: (given) => `غير صحيح. الإجابة ليست ${given}. حاول مرة أخرى.`,
		notCorrectTyped: (typed) => `غير صحيح. الإجابة ليست «${typed}». حاول مرة أخرى.`,
		answerIs: (name) => `الإجابة هي ${name}.`,
		capitalIs: (capital, place) => `عاصمة ${place} هي ${capital}.`,
		alreadyDone: (name) => `هذا الاسم مكتمل من قبل: ${name}.`,
		capitalAlreadyDone: (capital, place) =>
			`هذه العاصمة مكتملة من قبل: ${capital}، عاصمة ${place}.`,
		notInRound: (typed) => `لا يوجد الاسم «${typed}» في هذه الجولة.`,

		firstLetter: 'عرض الحرف الأول',
		showAnswer: 'عرض الإجابة',

		named: (n, total) => `سمّيت ${num(n)} من ${num(total)}`,
		shown: (n) => `عرضت اللعبة: ${num(n)}`,
		timeLeft: (time) => `الوقت المتبقي: ${time}`,
		livesLeft: (n) => `الفرص المتبقية: ${num(n)}`
	},

	hints: {
		shown: startsWith,
		heard: (first, letters, words) => `تلميح. ${startsWith(first, letters, words)}`
	},

	map: {
		capitals: 'العواصم',
		places: 'الأماكن',
		shown: 'عرضته اللعبة',
		withHelp: 'سمّيته بمساعدة',
		named: 'سمّيته',
		chosen: 'اخترته'
	},

	results: {
		titles: {
			perfect: 'جولة كاملة الصواب',
			complete: 'اكتملت الخريطة',
			quit: 'توقفت الجولة',
			time: 'انتهى الوقت',
			lives: 'لا فرص متبقية'
		},
		heard: {
			perfect: (named, total) => `جولة كاملة الصواب. سمّيت ${num(named)} من ${num(total)}.`,
			complete: (named, total) => `اكتملت الخريطة. سمّيت ${num(named)} من ${num(total)}.`,
			quit: (named, total) => `توقفت الجولة. سمّيت ${num(named)} من ${num(total)}.`,
			time: (named, total) => `انتهى الوقت. سمّيت ${num(named)} من ${num(total)}.`,
			lives: (named, total) => `لا فرص متبقية. سمّيت ${num(named)} من ${num(total)}.`
		},
		ring: 'سمّيتها',
		firstTry: 'من المحاولة الأولى',
		outOf: (n, total) => `${num(n)} من ${num(total)}`,
		time: 'الوقت',
		notNamed: (n) => `لم تسمِّها: ${num(n)}`,
		outlined: (n) =>
			plural(n, {
				one: 'تعرض الخريطة شكله الخارجي. ضع مؤشر الفأرة على الشكل لترى الاسم.',
				other: 'تعرض الخريطة أشكالها الخارجية. ضع مؤشر الفأرة على أي شكل لترى الاسم.'
			}),
		helped: (n) => `بتلميح، أو بعد اسم غير صحيح، أو عرضتها اللعبة: ${num(n)}`,
		capitalAndPlace: (capital, place) => `${capital}، ${place}`,
		playMissed: (n) => `العب ما فاتك: ${num(n)}`,
		playAgain: 'العب مرة أخرى'
	},

	landAndWater: {
		about:
			'ابحث على الخريطة عن معلم طبيعي من اسمه، أو سمِّ المعلم الطبيعي المظلّل. يمكنك أيضًا أن تكتب اسم كل معلم طبيعي. تعرض الخريطة أيضًا المعالم الأخرى من النوع نفسه، ولذلك تختار النهر الصحيح من بين الأنهار القريبة منه.',
		startFeatures: (n) => `ابدأ: ${features(n)}`,
		startQuestions: (n) =>
			`ابدأ: ${count(n, ['لا أسئلة', 'سؤال واحد', 'سؤالان', 'أسئلة', 'سؤالًا', 'سؤال'])}`,

		where: 'أين',
		everywhere: 'كل مكان',
		what: 'ماذا',
		everything: 'الكل',
		features,
		noFeatures: 'لا معالم طبيعية هنا',
		howMany: 'عدد الأسئلة',

		mode: 'طريقة الإجابة',
		modes: {
			find: {
				name: 'ابحث عنه',
				detail: 'تعطيك اللعبة اسم معلم طبيعي. اختر هذا المعلم على الخريطة.'
			},
			name: {
				name: 'سمِّه',
				detail: 'تظلّل الخريطة معلمًا طبيعيًا. اختر اسمه.'
			},
			all: {
				// The name of the game "name-them-all".
				name: 'سمِّها كلها',
				detail: 'اختر معلمًا طبيعيًا، ثم اكتب اسمه. تابع حتى يصبح لكل معلم طبيعي اسمه.'
			}
		},

		question: (n, total, choices) => `السؤال ${num(n)} من ${num(total)} · ${choices.join('، ')}`,
		findHeading: (name) => `أين ${name}؟`,
		findLead: (kind) =>
			`اختر الإجابة على الخريطة. في لوحة المفاتيح، اضغط Tab للتنقل وEnter للاختيار. النوع: ${kind}.`,
		nameHeading: (kind) => `ما ${the(kind)} ${fem(kind) ? 'المظلّلة' : 'المظلّل'}؟`,
		whichKind: (kind) => `ما ${fem(kind) ? 'هذه' : 'هذا'} ${the(kind)}؟`,
		chooseFeature: 'اختر معلمًا طبيعيًا، ثم اكتب اسمه.',
		featuresRemain: (n) =>
			n === 1
				? 'بقي معلم طبيعي واحد.'
				: `المعالم الطبيعية المتبقية: ${num(n)}. ابدأ بأي معلم طبيعي.`,
		typeName: 'اكتب الاسم',

		findNotCorrect: (chosen) => `غير صحيح. اخترت ${chosen}. حاول مرة أخرى.`,
		findShown: (chosen, target) =>
			`غير صحيح. اخترت ${chosen}. تظلّل الخريطة الآن الإجابة الصحيحة: ${target}.`,

		highlighted: (n) =>
			plural(n, {
				one: 'تظلّل الخريطة هذا المعلم الطبيعي.',
				two: 'تظلّل الخريطة هذين المعلمين الطبيعيين.',
				other: 'تظلّل الخريطة هذه المعالم الطبيعية.'
			}),
		highlightedAndNamed: (n) =>
			plural(n, {
				one: 'تظلّل الخريطة هذا المعلم الطبيعي وتعرض اسمه.',
				two: 'تظلّل الخريطة هذين المعلمين الطبيعيين وتعرض اسميهما.',
				other: 'تظلّل الخريطة هذه المعالم الطبيعية وتعرض أسماءها.'
			}),

		preparing: 'يجهّز الموقع لعبة اليوم.'
	}
};
