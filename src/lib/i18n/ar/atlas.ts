import { list, num, plural } from '../format.ts';
import type { Messages } from '../index.ts';
import { the, theAll } from './learn.ts';

const year = (y: number) => num(y, { useGrouping: false });

const tenths = (n: number) => num(n, { minimumFractionDigits: 1, maximumFractionDigits: 1 });

/** "60° شمالًا" */
const parallel = (degrees: number) =>
	`${num(Math.abs(degrees))}° ${degrees > 0 ? 'شمالًا' : 'جنوبًا'}`;

const NTH = ['', '', 'ثاني', 'ثالث', 'رابع', 'خامس', 'سادس', 'سابع', 'ثامن', 'تاسع', 'عاشر'];

/** Countries and places after "من" or a verb: "من 3 أماكن", "من مكانين". */
const countries = (n: number) =>
	plural(n, {
		zero: '0 دولة',
		one: 'دولة واحدة',
		two: 'دولتين',
		few: `${num(n)} دول`,
		many: `${num(n)} دولة`,
		other: `${num(n)} دولة`
	});
const places = (n: number) =>
	plural(n, {
		zero: '0 مكان',
		one: 'مكان واحد',
		two: 'مكانين',
		few: `${num(n)} أماكن`,
		many: `${num(n)} مكانًا`,
		other: `${num(n)} مكان`
	});

const half = (more: boolean) => (more ? 'أكثر من نصف الإجمالي' : 'نصف الإجمالي');
const together = (whole: string) => `مجموع كل الأماكن في القائمة: ${whole}.`;

/** How big the map draws a country. A product is right for every number: 1.1, 2.0, 11.5. */
const drawnAt = (times: number | null) =>
	times === null
		? 'ترسمها الخريطة بحجمها الحقيقي.'
		: `ترسمها الخريطة بحجم يساوي حجمها الحقيقي مضروبًا في ${tenths(times)}.`;
const onLine = (lat: number | null) =>
	lat === null ? 'على خط الاستواء' : `عند خط العرض ${parallel(lat)}`;

const share = (of: string) => `ترسم الخريطة كل مكان بحجم يناسب حصته من ${of}.`;

/** How often a pattern holds: 3 is the most regular. */
const often = (n: 1 | 2 | 3) =>
	n === 3 ? 'في كل الحالات تقريبًا' : n === 2 ? 'في العادة' : 'في أكثر من نصف الحالات';

const eachLine = (times: 10 | 100) =>
	`يساوي كل خط ${times === 100 ? 'مئة ضعف' : 'عشرة أضعاف'} الخط الذي قبله.`;

export const atlas: Messages['atlas'] = {
	common: {
		atlas: 'الأطلس',
		inAtlas: (page) => `${page} — الأطلس`,
		countries: 'الدول',
		riversAndMountains: 'الأنهار والجبال',
		world: 'العالم',
		country: 'دولة',
		territory: 'إقليم',
		noData: 'لا توجد بيانات',
		clear: 'إلغاء التحديد',
		selected: (name) => `اخترت ${name}.`,
		sources: 'المصادر والتراخيص',
		twoFigures: 'مؤشران',
		trueSize: 'الحجم الحقيقي',
		projections: 'الإسقاطات',
		test: (game) => `اختبر معرفتك: ${game}`,
		mapWait: 'انتظر تحميل الخريطة.',
		mapFailed: 'لم تُحمَّل الخريطة. حمّل الصفحة مرة أخرى.'
	},

	loading: {
		figures: 'انتظر تحميل المؤشرات.',
		figuresFailed: 'لم تُحمَّل المؤشرات. حمّل الصفحة مرة أخرى.',
		description: 'انتظر تحميل النبذة.',
		descriptionFailed: 'لم تُحمَّل النبذة. حمّل الصفحة مرة أخرى.',
		capitals: 'انتظر تحميل العواصم.',
		capitalsFailed: 'لم تُحمَّل العواصم. حمّل الصفحة مرة أخرى.',
		water: 'انتظر تحميل الأنهار والبحار.',
		waterFailed: 'لم تُحمَّل الأنهار والبحار. حمّل الصفحة مرة أخرى.'
	},

	numbers: {
		ordinal: (n) => `المرتبة ${num(n)}`,
		percent: (n) => `${n}%`,
		under: (figure) => `أقل من ${figure}`,
		inYear: (figure, y) => `${figure} في عام ${year(y)}`,
		withUnit: (figure, unit) => `${figure} ${unit}`,
		ofTotal: (part) => `${part} من الإجمالي`,
		yearLabel: (y) => year(y),
		yearsLabel: (from, to) => `${year(from)}–${year(to)}`,
		coords: (lat, lon) =>
			`${tenths(Math.abs(lat))}° ${lat >= 0 ? 'ش' : 'ج'} ${tenths(Math.abs(lon))}° ${lon >= 0 ? 'ق' : 'غ'}`,
		latitude: (degrees) => parallel(degrees),

		keyUnder: (limit) => `أقل من ${limit}`,
		keyRange: (from, to) => `من ${from} إلى ${to}`,
		keyOver: (limit) => `${limit} فأكثر`,

		rank: (place, of, joint, among) => {
			const count =
				among === 'countries' ? countries(of) : among === 'places' ? places(of) : num(of);
			return `المرتبة ${num(place)}${joint ? ' بالتساوي' : ''} من ${count}`;
		},
		standout: (end, place, joint) => {
			const top = end === 'top';
			const which =
				place === 1
					? top
						? 'الأعلى'
						: 'الأدنى'
					: NTH[place]
						? `${NTH[place]} ${top ? 'أعلى' : 'أدنى'}`
						: `المرتبة ${num(place)} من ${top ? 'الأعلى' : 'الأدنى'}`;
			return joint ? `${which} بالتساوي` : which;
		},
		standoutInWorld: (standout, of) => `${standout} بين ${num(of)}`,
		standoutInContinent: (standout, of, continent) => `${standout} بين ${num(of)} في ${continent}`,
		standoutInRegion: (standout, of, region) => `${standout} بين ${num(of)} في ${region}`,
		standoutInLand: (standout, of, land) => `${standout} بين ${num(of)} في ${land}`,

		middle: (figure) => `المؤشر الأوسط هو ${figure}.`,
		middleHalves: (figure) => `المؤشر الأوسط هو ${figure}. نصف المؤشرات أعلى منه ونصفها أدنى منه.`,

		onlyHolder: (name, whole) => `المكان الوحيد في القائمة هو ${name}، وله ${whole}.`,
		holderOne: (name, more, whole) => `${half(more)} في مكان واحد: ${name}. ${together(whole)}`,
		holdersFew: (names, more, whole) =>
			`${half(more)} في ${names.length === 2 ? 'هذين المكانين' : 'هذه الأماكن'} معًا: ${list(names)}. ${together(whole)}`,
		holdersMany: (count, more, whole) =>
			`${half(more)} في أكبر ${places(count)} معًا. ${together(whole)}`,

		missing: (names) => `لا يوجد مؤشر عن ${list(names)}.`,
		noCrop: (count, among) =>
			among === 'countries'
				? plural(count, {
						one: 'لا يوجد إنتاج مسجّل في الدولة الأخرى. لا تلوّنها الخريطة.',
						two: 'لا يوجد إنتاج مسجّل في الدولتين الأخريين. لا تلوّنهما الخريطة.',
						other: `لا يوجد إنتاج مسجّل في الدول الـ${num(count)} الأخرى. لا تلوّنها الخريطة.`
					})
				: plural(count, {
						one: 'لا يوجد إنتاج مسجّل في المكان الآخر. لا تلوّنه الخريطة.',
						two: 'لا يوجد إنتاج مسجّل في المكانين الآخرين. لا تلوّنهما الخريطة.',
						other: `لا يوجد إنتاج مسجّل في الأماكن الـ${num(count)} الأخرى. لا تلوّنها الخريطة.`
					}),

		yearsOne: (y) => `المؤشرات لعام ${year(y)}.`,
		yearsSpan: (from, to) => `المؤشرات للأعوام من ${year(from)} إلى ${year(to)}.`,
		yearsMostLast: (from, to) =>
			`المؤشرات للأعوام من ${year(from)} إلى ${year(to)}. معظمها لعام ${year(to)}.`,
		yearsMostFrom: (from, to, most) =>
			`المؤشرات للأعوام من ${year(from)} إلى ${year(to)}. معظمها لعام ${year(most)} أو بعده.`,
		cardYear: (y) => `معظم المؤشرات لعام ${year(y)}. وإذا كان المؤشر لعام آخر، يظهر العام معه.`,
		cardYears: (from, to) =>
			`معظم المؤشرات للأعوام من ${year(from)} إلى ${year(to)}. وإذا كان المؤشر لعام آخر، يظهر العام معه.`
	},

	compass: {
		north: 'شمال',
		northEast: 'شمال شرق',
		east: 'شرق',
		southEast: 'جنوب شرق',
		south: 'جنوب',
		southWest: 'جنوب غرب',
		west: 'غرب',
		northWest: 'شمال غرب'
	},

	home: {
		title: 'استكشف العالم',
		seen: (seen, total) => `الدول والأقاليم التي شاهدتها: ${num(seen)} من ${num(total)}`,
		heading: 'اختر دولة لتتعرّف عليها',
		intro: 'هذه خريطة للعالم تتعلّم منها. فيها درس عن كل قارة، وألعاب، وأطلس للمؤشرات.',
		find: 'ابحث',
		startHere: 'أو ابدأ هنا',
		waterCount: (find, oceans) => {
			const features = plural(find, {
				one: 'معلم طبيعي واحد',
				two: 'معلمين طبيعيين',
				few: `${num(find)} معالم طبيعية`,
				many: `${num(find)} معلمًا طبيعيًا`,
				other: `${num(find)} معلم طبيعي`
			});
			const seas = plural(oceans, {
				one: 'محيط واحد',
				two: 'محيطان',
				few: `${num(oceans)} محيطات`,
				many: `${num(oceans)} محيطًا`,
				other: `${num(oceans)} محيط`
			});
			return `ابحث عن ${features} · ${seas}`;
		},
		waterHint: 'اختر نهرًا أو بحيرة أو سلسلة جبلية أو صحراء أو بحرًا على الخريطة لترى الاسم.',
		theOceans: 'المحيطات'
	},

	find: {
		placeholder: 'اكتب اسم دولة',
		show: 'عرض القائمة',
		hide: 'إخفاء القائمة',
		list: 'الأماكن',
		none: 'لا يوجد مكان مطابق'
	},

	card: {
		share: (name) => `مشاركة ${name}`,
		capital: 'العاصمة',
		continent: 'القارة',
		coast: 'الساحل',
		landlocked: 'لا يوجد. تحيط اليابسة بالمكان من كل الجهات.',
		status: 'الوضع',
		ownName: 'كما يسمّي نفسه',
		about: (name) => `نبذة عن ${name}`,
		suppliedBy: (source) => `يوفّر ${source} المؤشرات.`,
		rankOne: 'المرتبة 1 هي الأعلى.',
		line: 'يبيّن الخط تحت كل مؤشر موضعه بين أدنى مؤشر وأعلى مؤشر.',
		neighbours: (count) =>
			plural(count, {
				zero: 'لا حدود برية',
				one: 'له حدود مع جار واحد',
				two: 'له حدود مع جارين',
				few: `له حدود مع ${num(count)} جيران`,
				many: `له حدود مع ${num(count)} جارًا`,
				other: `له حدود مع ${num(count)} جار`
			}),
		noNeighbours: 'لا حدود برية',
		learn: (continent) => `تعرّف على ${continent}`,
		quiz: (continent) => `ابدأ اختبارًا عن ${continent}`,
		notInLesson: 'هذا المكان ليس في أي درس. اختر أحد جيرانه، أو عُد إلى العالم.',

		standsOut: 'أبرز مؤشراته',
		allFigures: 'كل مؤشراته',
		chooseOne: 'اختر مؤشرًا لتراه على الخريطة',
		similar: 'أكثر الأماكن شبهًا به',
		byRank: 'حسب المرتبة، في المؤشرات المتوفرة عن المكانين'
	},

	unit: {
		all: (many) => `كل ${the(many)}`,
		kind: (kind) => kind,
		capital: () => 'العاصمة',
		capitalAndCity: 'العاصمة وأكبر مدينة',
		city: 'أكبر مدينة',
		joined: (order, count) => `الترتيب ${num(order)} من ${num(count)}`,
		languages: 'لغات أخرى',
		peak: 'أعلى نقطة',
		height: (peak, metres) => `${peak}، ${metres} م`,
		figuresFrom: (who) => `المؤشرات من ${who}.`,
		rankOne: (count, many) => `المرتبة 1 هي الأعلى بين ${theAll(count, many)}.`,
		plainMap: 'خريطة بلا مؤشر',
		learn: (many) => `تعرّف على ${the(many)} من هنا`,
		quiz: (many) => `ابدأ اختبارًا عن ${the(many)}`
	},

	showing: {
		label: 'تعرض الخريطة',
		menu: 'ما تعرضه الخريطة',
		places: 'الأماكن',
		tools: 'الأدوات'
	},

	legend: {
		scale: 'اللون الأفتح يعني أقل. واللون الأغمق يعني أكثر.',
		less: 'أقل',
		more: 'أكثر',
		// The noun is "الدولة".
		notStarted: 'لم تبدأها',
		seen: 'شاهدتها',
		known: 'تعرفها',
		selected: 'محدّدة'
	},

	figure: {
		share: 'مشاركة هذه الخريطة',
		anchor: (name) =>
			`المكان الأعلى قياسًا إلى مساحته هو ${name}. يبقى حجمه كما هو، وتصغر الأماكن الأخرى.`,
		allFigures: 'كل مؤشراته',
		where: 'أين',
		withTerritories: 'مع الأقاليم',
		inOrder: (count, territories, continent, unit) => {
			const what = territories
				? plural(count, {
						zero: 'لا أماكن',
						one: 'مكان واحد',
						two: 'مكانان',
						few: `${num(count)} أماكن`,
						many: `${num(count)} مكانًا`,
						other: `${num(count)} مكان`
					})
				: plural(count, {
						zero: 'لا دول',
						one: 'دولة واحدة',
						two: 'دولتان',
						few: `${num(count)} دول`,
						many: `${num(count)} دولة`,
						other: `${num(count)} دولة`
					});
			return `${what}${continent === null ? '' : ` في ${continent}`} بالترتيب · ${unit}`;
		},
		first: (end) => `${end} أولًا`,
		ranges: 'عدد الأماكن في كل نطاق',
		holders: 'الأماكن ذات الحصة الأكبر',
		have: (count, total) => `الأماكن التي لها مؤشر على الخريطة: ${num(count)} من ${num(total)}.`,
		compare: 'قارن بمؤشر آخر',
		source: 'المصدر',
		allSources: 'كل المصادر والتراخيص'
	},

	totals: {
		people: {
			name: 'السكان',
			resize: 'غيّر الأحجام حسب السكان',
			drawn: share('السكان')
		},
		'city-people': {
			name: 'سكان المدن',
			resize: 'غيّر الأحجام حسب سكان المدن',
			drawn: share('السكان الذين يعيشون في المدن')
		},
		'forest-area': {
			name: 'الغابات',
			resize: 'غيّر الأحجام حسب الغابات',
			drawn: share('الغابات')
		},
		'farmland-area': {
			name: 'الأراضي الزراعية',
			resize: 'غيّر الأحجام حسب الأراضي الزراعية',
			drawn: share('الأراضي الزراعية')
		},
		'protected-area': {
			name: 'الأراضي المحمية',
			resize: 'غيّر الأحجام حسب الأراضي المحمية',
			drawn: share('الأراضي المحمية')
		},
		earnings: {
			name: 'الناتج الإجمالي',
			resize: 'غيّر الأحجام حسب الناتج الإجمالي',
			drawn: share('قيمة كل ما يُنتَج في العالم في سنة')
		},
		'co2-total': {
			name: 'انبعاثات CO₂',
			resize: 'غيّر الأحجام حسب انبعاثات CO₂',
			drawn: share('انبعاثات CO₂')
		},
		'fish-catch': {
			name: 'الأسماك والمأكولات البحرية',
			resize: 'غيّر الأحجام حسب الأسماك والمأكولات البحرية',
			drawn: share('الأسماك التي تُصاد وتُربّى')
		},
		'coffee-crop': {
			name: 'البن',
			resize: 'غيّر الأحجام حسب البن',
			drawn: share('البن المزروع')
		},
		'cocoa-crop': {
			name: 'الكاكاو',
			resize: 'غيّر الأحجام حسب الكاكاو',
			drawn: share('الكاكاو المزروع')
		},
		'rice-crop': {
			name: 'الأرز',
			resize: 'غيّر الأحجام حسب الأرز',
			drawn: share('الأرز المزروع')
		},
		'wheat-crop': {
			name: 'القمح',
			resize: 'غيّر الأحجام حسب القمح',
			drawn: share('القمح المزروع')
		},
		'banana-crop': {
			name: 'الموز',
			resize: 'غيّر الأحجام حسب الموز',
			drawn: share('الموز المزروع')
		},
		'sugar-cane-crop': {
			name: 'قصب السكر',
			resize: 'غيّر الأحجام حسب قصب السكر',
			drawn: share('قصب السكر المزروع')
		},
		'palm-oil-crop': {
			name: 'زيت النخيل',
			resize: 'غيّر الأحجام حسب زيت النخيل',
			drawn: share('زيت النخيل المُنتَج')
		}
	},

	compare: {
		heading: 'قارن بين مؤشرين',
		intro:
			'تمثّل كل نقطة دولة. اختر مؤشرًا من اليسار إلى اليمين ومؤشرًا من الأسفل إلى الأعلى. ثم انظر: هل الدول الأعلى في أحد المؤشرين أعلى أيضًا في الآخر؟',
		up: 'من الأسفل إلى الأعلى',
		across: 'من اليسار إلى اليمين',
		swap: 'تبديل المؤشرين',
		chart: (up, across, pattern) => `مقارنة بين ${up} و${across}. ${pattern}`,
		highlight: 'ظلّل قارة',
		shows: (count, continent) => {
			const where = continent === null ? '' : ` في ${continent}`;
			return plural(count, {
				one: `ما تبيّنه الدولة الواحدة${where}`,
				two: `ما تبيّنه الدولتان${where}`,
				other: `ما تبيّنه الدول الـ${num(count)}${where}`
			});
		},
		caution: 'هذا نمط وليس سببًا. يمكن لشيء آخر أن يغيّر المؤشرين معًا.',

		tooFew: 'الأماكن التي لها المؤشران معًا أقل من أن تبيّن نمطًا.',
		same: 'أحد المؤشرين متساوٍ في كل هذه الأماكن، ولذلك لا يوجد نمط.',
		little: 'لا يدل ارتفاع أحد المؤشرين على الكثير عن الآخر.',
		more: (n) => `الأماكن الأعلى في أحد المؤشرين تكون ${often(n)} أعلى في الآخر.`,
		less: (n) => `الأماكن الأعلى في أحد المؤشرين تكون ${often(n)} أدنى في الآخر.`,

		linesBoth: (times) => `في الاتجاهين، ${eachLine(times)}`,
		linesAcross: (times) => `من اليسار إلى اليمين، ${eachLine(times)}`,
		linesUp: (times) => `من الأسفل إلى الأعلى، ${eachLine(times)}`,
		hidden: (count) =>
			plural(count, {
				one: 'هناك دولة واحدة لا تظهر، لأن أحد مؤشريها صفر.',
				two: 'هناك دولتان لا تظهران، لأن أحد مؤشري كل منهما صفر.',
				few: `هناك ${num(count)} دول لا تظهر، لأن أحد مؤشري كل منها صفر.`,
				other: `هناك ${num(count)} دولة لا تظهر، لأن أحد مؤشري كل منها صفر.`
			}),
		sentences: (sentences) => sentences.join(' ')
	},

	trueSize: {
		heading: 'ما حجمها الحقيقي؟',
		intro:
			'تستخدم هذه الخريطة إسقاط مركاتور. يُبقي هذا الإسقاط أشكال المساحات الصغيرة صحيحة. لكنه يمدّد اليابسة أكثر كلما ابتعدت عن خط الاستواء. وعند خط العرض 60° يرسم اليابسة بحجم يساوي 4 أضعاف حجمها الحقيقي. اختر دولة. ثم اسحبها شمالًا أو جنوبًا وشاهد حجمها يتغير.',
		area: (area) => `مساحتها الحقيقية ${area}. لا يغيّرها الموضع الجديد.`,
		atHome: (lat, times) => `في موضعها الحقيقي، ${onLine(lat)}، ${drawnAt(times)}`,
		moved: (lat, times) => `${onLine(lat)}، ${drawnAt(times)}`,
		note: 'القياس لوسط الدولة. وتمدّد الخريطة أطرافها البعيدة أكثر.',
		toEquator: 'انقلها إلى خط الاستواء',
		back: 'أعدها إلى موضعها',
		orChoose: 'أو اختر دولة على الخريطة.',
		map: 'خريطة العالم بإسقاط مركاتور. اختر دولة.',
		piece: (name) => `${name}. اسحب هذه الدولة إلى خط عرض آخر، أو اضغط مفاتيح الأسهم لتحريكها.`,
		equator: 'خط الاستواء'
	},

	projections: {
		heading: 'العالم الكروي على خريطة مسطّحة',
		intro:
			'لا يمكنك أن تجعل العالم الكروي مسطّحًا إلا إذا مدّدت جزءًا منه. يُبقي كل إسقاط بعض الأشياء صحيحة ويغيّر أشياء أخرى. اختر كل إسقاط وشاهد اليابسة تتحرك.',
		group: 'الإسقاط',
		keeps: 'ما يبقى صحيحًا:',
		stretches: 'ما يتمدّد:',
		circles: 'دوائر متساوية الحجم',
		circlesNote:
			'تغطي كل دائرة المساحة نفسها من الأرض. وحيث تمدّد الخريطة اليابسة، تكبر الدوائر أو تفقد شكلها المستدير.',
		globe: 'العالم على كرة أرضية. اسحب الكرة أو اضغط مفاتيح الأسهم لتدويرها.',
		flat: 'العالم على خريطة مسطّحة',
		kinds: {
			mercator: {
				name: 'مركاتور',
				short: 'لتوجيه السفن',
				keeps:
					'يُبقي هذا الإسقاط الزوايا صحيحة. لذلك تحتفظ المساحات الصغيرة بأشكالها، ويكون المسار في اتجاه واحد من البوصلة خطًا مستقيمًا.',
				stretches:
					'يمدّد هذا الإسقاط اليابسة البعيدة عن خط الاستواء، ويمدّدها أكثر قرب القطبين. ولا يمكنه أن يعرض القطبين. تبدو غرينلاند كبيرة مثل أفريقيا، لكن أفريقيا أكبر منها 14 مرة.'
			},
			'equal-earth': {
				name: 'الأرض المتساوية',
				short: 'كل المساحات صحيحة',
				keeps:
					'يُبقي هذا الإسقاط مساحة كل مكان صحيحة. لذلك يمكنك أن تقارن بين الأحجام في كل أجزاء الخريطة.',
				stretches: 'يغيّر هذا الإسقاط الأشكال. فالأشكال قرب أطراف الخريطة مسطّحة أكثر ومائلة.'
			},
			'natural-earth': {
				name: 'الأرض الطبيعية',
				short: 'خريطة هذا الموقع',
				keeps:
					'لا يُبقي هذا الإسقاط أي شيء صحيحًا تمامًا. فهو يغيّر كل شيء بمقدار صغير، حتى يبدو العالم كله صحيحًا تقريبًا.',
				stretches:
					'يمدّد هذا الإسقاط المساحات والأشكال، لكن بمقدار صغير فقط. ويمدّدها أكثر قرب القطبين.'
			},
			globe: {
				name: 'الكرة الأرضية',
				short: 'لا تمدّد شيئًا',
				keeps:
					'تُبقي الكرة كل شيء صحيحًا: المساحات والأشكال والمسافات والاتجاهات. وكذلك تفعل الكرة الأرضية الحقيقية.',
				stretches:
					'لا تمدّد الكرة شيئًا. لكنها لا تعرض إلا نصف العالم في المرة الواحدة، وترى الأطراف من الجانب. اسحب الكرة لتدويرها.'
			}
		}
	}
};
