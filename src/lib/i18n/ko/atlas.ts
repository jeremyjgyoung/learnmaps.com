import { list, num } from '../format.ts';
import type { Messages } from '../index.ts';
import { join } from './particles.ts';

/** What a seat of government is called, by the name of its place or by a land's noun. */
export const seat = (place: string) => {
	const name = place.replace(/\([^)]*\)$/, '');
	if (name === '홋카이도') return '도청 소재지';
	if (name === '도도부현') return '도도부현청 소재지';
	if (/현$/.test(name)) return '현청 소재지';
	if (/^성·|성$/.test(name)) return '성도';
	if (/^(자치)?주·|주$/.test(name)) return '주도';
	if (/(자치구|연방구|직할지)$/.test(name)) return '행정 중심지';
	return '수도';
};

/** The word for the seats of a whole land. China and India have two sorts of seat each. */
export const unitSeat = (land: string) =>
	land === 'japan'
		? '도도부현청 소재지'
		: land === 'india' || land === 'china'
			? '행정 중심지'
			: '주도';

/** A year with no mark between the thousands: "2011". */
const year = (y: number) => num(y, { useGrouping: false });

/** An angle with one digit after the decimal mark: "10.7". */
const tenths = (n: number) => num(n, { minimumFractionDigits: 1, maximumFractionDigits: 1 });

/** A latitude in full degrees: "북위 60°", "남위 30°". */
const parallel = (degrees: number) => `${degrees > 0 ? '북위' : '남위'} ${num(Math.abs(degrees))}°`;

/** Where a country is: "적도", "북위 60°". */
const where = (lat: number | null) => (lat === null ? '적도' : parallel(lat));

/** How many times too large the Mercator map draws a country, or its true size. */
const drawnAt = (times: number | null) =>
	times === null
		? '이 나라가 실제 크기로 그려집니다.'
		: `이 나라가 실제 크기의 ${tenths(times)}배로 그려집니다.`;

/** A total that is shown as the size of each place. `whole` is the total. */
const drawnBy = (whole: string) =>
	`각 나라·지역을 ${whole}에서 차지하는 비율만큼의 크기로 그린 지도입니다.`;

/** More than half of the total, or exactly half of it. */
const half = (more: boolean) => (more ? '전체의 절반을 넘습니다' : '전체의 절반이 됩니다');

const together = (whole: string) => `목록에 있는 곳을 모두 합하면 ${whole}입니다.`;

export const atlas: Messages['atlas'] = {
	common: {
		atlas: '지도책',
		inAtlas: (page) => `${page} — 지도책`,
		countries: '나라',
		riversAndMountains: '강과 산',
		world: '세계',
		country: '나라',
		territory: '지역',
		noData: '자료 없음',
		clear: '고른 곳 지우기',
		selected: (name) => `${join(name, '을/를')} 골랐습니다.`,
		sources: '출처와 라이선스',
		twoFigures: '두 가지 통계',
		trueSize: '실제 크기',
		projections: '도법',
		test: (game) => `실력 확인하기: ${game}`,
		mapWait: '지도를 불러오고 있습니다.',
		mapFailed: '지도를 불러오지 못했습니다. 페이지를 새로 고치세요.'
	},

	loading: {
		figures: '통계를 불러오고 있습니다.',
		figuresFailed: '통계를 불러오지 못했습니다. 페이지를 새로 고치세요.',
		description: '설명을 불러오고 있습니다.',
		descriptionFailed: '설명을 불러오지 못했습니다. 페이지를 새로 고치세요.',
		capitals: '수도를 불러오고 있습니다.',
		capitalsFailed: '수도를 불러오지 못했습니다. 페이지를 새로 고치세요.',
		water: '강과 바다를 불러오고 있습니다.',
		waterFailed: '강과 바다를 불러오지 못했습니다. 페이지를 새로 고치세요.'
	},

	numbers: {
		ordinal: (n) => `${num(n)}번째`,
		percent: (n) => `${n}%`,
		under: (figure) => `${figure} 미만`,
		inYear: (figure, y) => `${figure}(${year(y)}년)`,
		// No space after a digit, one space after 만 and 억: "3,000톤", "80.9억 명".
		withUnit: (figure, unit) => `${figure}${/\d$/.test(figure) ? '' : ' '}${unit}`,
		ofTotal: (share) => `전체의 ${share}`,
		yearLabel: (y) => `${year(y)}년`,
		yearsLabel: (from, to) => `${year(from)}~${year(to)}년`,
		coords: (lat, lon) =>
			`${lat >= 0 ? '북위' : '남위'} ${tenths(Math.abs(lat))}° ${lon >= 0 ? '동경' : '서경'} ${tenths(Math.abs(lon))}°`,
		latitude: (degrees) => parallel(degrees),

		keyUnder: (limit) => `${limit} 미만`,
		keyRange: (from, to) => `${from}~${to}`,
		keyOver: (limit) => `${limit} 이상`,

		// With no word for what is counted, the places can be countries or the units of a
		// land: 곳 is right for both.
		rank: (place, of, joint, among) =>
			`${num(of)}${among === 'countries' ? '개국' : '곳'} 중 ${joint ? '공동 ' : ''}${num(place)}위`,
		standout: (end, place, joint) => {
			const which = end === 'top' ? '높음' : '낮음';
			if (place === 1) return `${joint ? '공동으로 ' : ''}가장 ${which}`;
			return `${joint ? '공동 ' : ''}${num(place)}번째로 ${which}`;
		},
		standoutInWorld: (standout, of) => `${num(of)}곳 중 ${standout}`,
		standoutInContinent: (standout, of, continent) => `${continent} ${num(of)}곳 중 ${standout}`,
		standoutInRegion: (standout, of, region) => `${region} ${num(of)}곳 중 ${standout}`,
		standoutInLand: (standout, of, land) => `${land} ${num(of)}곳 중 ${standout}`,

		middle: (figure) => `중앙값은 ${figure}입니다.`,
		middleHalves: (figure) =>
			`중앙값은 ${figure}입니다. 절반은 중앙값보다 크고, 절반은 중앙값보다 작습니다.`,

		onlyHolder: (name, whole) => `목록에는 ${name}만 있습니다. 수치는 ${whole}입니다.`,
		holderOne: (name, more, whole) => `${name}만으로 ${half(more)}. ${together(whole)}`,
		holdersFew: (names, more, whole) =>
			`${join(list(names), '을/를')} 합하면 ${half(more)}. ${together(whole)}`,
		holdersMany: (count, more, whole) =>
			`상위 ${num(count)}곳을 합하면 ${half(more)}. ${together(whole)}`,

		missing: (names) => `${join(list(names), '은/는')} 수치가 없습니다.`,
		noCrop: (count, among) =>
			`나머지 ${num(count)}${among === 'countries' ? '개국' : '곳'}은 생산 기록이 없습니다. 지도에서는 이곳에 색을 칠하지 않습니다.`,

		yearsOne: (y) => `${year(y)}년 수치입니다.`,
		yearsSpan: (from, to) => `${year(from)}년부터 ${year(to)}년까지의 수치입니다.`,
		yearsMostLast: (from, to) =>
			`${year(from)}년부터 ${year(to)}년까지의 수치입니다. 대부분 ${year(to)}년 수치입니다.`,
		yearsMostFrom: (from, to, most) =>
			`${year(from)}년부터 ${year(to)}년까지의 수치입니다. 대부분 ${year(most)}년 이후의 수치입니다.`,
		cardYear: (y) => `대부분 ${year(y)}년 수치입니다. 다른 해의 수치에는 연도가 표시되어 있습니다.`,
		cardYears: (from, to) =>
			`대부분 ${year(from)}년부터 ${year(to)}년까지의 수치입니다. 다른 해의 수치에는 연도가 표시되어 있습니다.`
	},

	compass: {
		north: '북쪽',
		northEast: '북동쪽',
		east: '동쪽',
		southEast: '남동쪽',
		south: '남쪽',
		southWest: '남서쪽',
		west: '서쪽',
		northWest: '북서쪽'
	},

	home: {
		title: '세계 탐험',
		seen: (seen, total) => `나라·지역 ${num(total)}곳 중 ${num(seen)}곳 학습`,
		heading: '알아볼 나라를 고르세요',
		intro: '세계를 배우는 지도입니다. 대륙별 레슨과 게임, 통계 지도책이 있습니다.',
		find: '찾기',
		startHere: '또는 여기서 시작하기',
		waterCount: (find, oceans) => `찾을 지형 ${num(find)}곳 · 대양 ${num(oceans)}곳`,
		waterHint: '지도에서 강, 호수, 산맥, 사막, 바다를 고르면 이름이 나옵니다.',
		theOceans: '대양'
	},

	find: {
		placeholder: '나라 이름 입력',
		show: '목록 열기',
		hide: '목록 닫기',
		list: '나라·지역',
		none: '일치하는 나라·지역 없음'
	},

	card: {
		share: (name) => `${name} 공유`,
		capital: '수도',
		continent: '대륙',
		status: '지위',
		ownName: '스스로 쓰는 이름',
		about: (name) => `${name} 소개`,
		suppliedBy: (source) => `${join(source, '이/가')} 통계를 제공합니다.`,
		rankOne: '1위의 수치가 가장 큽니다.',
		line: '각 수치 아래의 선은 가장 작은 수치와 가장 큰 수치 사이의 위치를 나타냅니다.',
		// The card of a state uses this too, so it does not say 국경.
		neighbours: (count) => `이웃한 곳: ${num(count)}곳`,
		learn: (continent) => `${continent} 배우기`,
		quiz: (continent) => `${continent} 퀴즈 시작`,
		notInLesson: '이곳은 레슨에 없습니다. 이웃 나라·지역을 고르거나 세계로 돌아가세요.',

		standsOut: '눈에 띄는 통계',
		allFigures: '모든 통계',
		chooseOne: '하나를 고르면 지도에 표시됩니다',
		similar: '가장 비슷한 곳',
		byRank: '양쪽 모두 수치가 있는 통계의 순위로 비교'
	},

	unit: {
		all: (many) => `모든 ${many}`,
		kind: (kind) => kind,
		capital: unitSeat,
		capitalAndCity: (land) => `${unitSeat(land)}·최대 도시`,
		city: '최대 도시',
		joined: (order, count) => `${num(count)}개 중 ${num(order)}번째`,
		languages: '함께 쓰는 언어',
		peak: '최고 지점',
		height: (peak, metres) => `${peak}, ${metres}m`,
		figuresFrom: (who) => `수치의 출처는 ${who}입니다.`,
		rankOne: (count, many) => `${num(count)}개 ${many} 중 1위의 수치가 가장 큽니다.`,
		plainMap: '통계 없는 지도',
		learn: (many) => `여기서부터 ${many} 배우기`,
		quiz: (many) => `${many} 퀴즈 시작`
	},

	showing: {
		label: '지도 표시',
		menu: '지도에 표시할 내용',
		places: '나라와 지형',
		tools: '도구'
	},

	legend: {
		scale: '색이 옅을수록 수치가 작고, 색이 짙을수록 수치가 큽니다.',
		less: '작음',
		more: '큼',
		notStarted: '시작 전',
		seen: '학습 중',
		known: '아는 곳',
		selected: '고른 곳'
	},

	figure: {
		share: '이 지도 공유',
		anchor: (name) =>
			`${join(name, '은/는')} 면적에 비해 수치가 가장 큽니다. 이곳의 크기는 그대로이고, 다른 곳은 작아집니다.`,
		allFigures: '모든 통계',
		where: '범위',
		withTerritories: '지역 포함',
		inOrder: (count, territories, continent, unit) =>
			`${continent === null ? '' : `${continent} `}${num(count)}${territories ? '곳' : '개국'}, 순서대로 · ${unit}`,
		// The labels of the tables are complete: "인구가 많은 순".
		first: (end) => end,
		ranges: '범위별 개수',
		holders: '가장 많은 곳',
		have: (count, total) => `지도에 있는 ${num(total)}곳 중 ${num(count)}곳에 수치가 있습니다.`,
		compare: '다른 통계와 비교',
		source: '출처',
		allSources: '모든 출처와 라이선스'
	},

	totals: {
		people: {
			name: '인구',
			resize: '인구에 맞추어 지도 변형',
			drawn: drawnBy('전체 인구')
		},
		'city-people': {
			name: '도시에 사는 사람',
			resize: '도시에 사는 사람에 맞추어 지도 변형',
			drawn: drawnBy('도시에 사는 사람 전체')
		},
		'forest-area': {
			name: '숲',
			resize: '숲에 맞추어 지도 변형',
			drawn: drawnBy('전체 숲')
		},
		'farmland-area': {
			name: '농지',
			resize: '농지에 맞추어 지도 변형',
			drawn: drawnBy('전체 농지')
		},
		'protected-area': {
			name: '육지 보호 구역',
			resize: '육지 보호 구역에 맞추어 지도 변형',
			drawn: drawnBy('전체 육지 보호 구역')
		},
		earnings: {
			name: '총생산액',
			resize: '총생산액에 맞추어 지도 변형',
			drawn: drawnBy('한 해 동안 세계에서 생산한 모든 것의 가치')
		},
		'co2-total': {
			name: 'CO₂ 배출량',
			resize: 'CO₂ 배출량에 맞추어 지도 변형',
			drawn: drawnBy('전체 CO₂ 배출량')
		},
		'fish-catch': {
			name: '수산물',
			resize: '수산물에 맞추어 지도 변형',
			drawn: drawnBy('잡거나 기른 전체 수산물')
		},
		'coffee-crop': {
			name: '커피',
			resize: '커피에 맞추어 지도 변형',
			drawn: drawnBy('전체 커피 수확량')
		},
		'cocoa-crop': {
			name: '카카오',
			resize: '카카오에 맞추어 지도 변형',
			drawn: drawnBy('전체 카카오 수확량')
		},
		'rice-crop': {
			name: '쌀',
			resize: '쌀에 맞추어 지도 변형',
			drawn: drawnBy('전체 쌀 수확량')
		},
		'wheat-crop': {
			name: '밀',
			resize: '밀에 맞추어 지도 변형',
			drawn: drawnBy('전체 밀 수확량')
		},
		'banana-crop': {
			name: '바나나',
			resize: '바나나에 맞추어 지도 변형',
			drawn: drawnBy('전체 바나나 수확량')
		},
		'sugar-cane-crop': {
			name: '사탕수수',
			resize: '사탕수수에 맞추어 지도 변형',
			drawn: drawnBy('전체 사탕수수 수확량')
		},
		'palm-oil-crop': {
			name: '팜유',
			resize: '팜유에 맞추어 지도 변형',
			drawn: drawnBy('전체 팜유 생산량')
		}
	},

	compare: {
		heading: '두 가지 통계 비교',
		intro:
			'점 하나가 나라 하나입니다. 가로축에 놓을 통계와 세로축에 놓을 통계를 하나씩 고르세요. 그런 다음 한쪽 수치가 큰 나라가 다른 쪽 수치도 큰지 보세요.',
		up: '세로축',
		across: '가로축',
		swap: '두 통계 서로 바꾸기',
		chart: (up, across, pattern) =>
			`${join(up, '과/와')} ${join(across, '을/를')} 비교한 그래프입니다. ${pattern}`,
		highlight: '대륙 강조 표시',
		shows: (count, continent) =>
			`${continent === null ? '' : `${continent} `}${num(count)}개국에서 알 수 있는 점`,
		caution: '이것은 경향이며 원인이 아닙니다. 다른 요인이 두 수치를 모두 바꿀 수 있습니다.',

		tooFew: '두 수치가 모두 있는 곳이 너무 적어서 경향을 알 수 없습니다.',
		same: '이 모든 곳에서 한쪽 수치가 같으므로 경향이 없습니다.',
		little: '한쪽 수치가 커도 다른 쪽 수치에 대해서는 알 수 있는 것이 거의 없습니다.',
		more: (often) =>
			often === 3
				? '한쪽 수치가 큰 곳은 거의 항상 다른 쪽 수치도 큽니다.'
				: often === 2
					? '한쪽 수치가 큰 곳은 대체로 다른 쪽 수치도 큽니다.'
					: '한쪽 수치가 큰 곳은 절반이 넘는 경우에 다른 쪽 수치도 큽니다.',
		less: (often) =>
			often === 3
				? '한쪽 수치가 큰 곳은 거의 항상 다른 쪽 수치가 작습니다.'
				: often === 2
					? '한쪽 수치가 큰 곳은 대체로 다른 쪽 수치가 작습니다.'
					: '한쪽 수치가 큰 곳은 절반이 넘는 경우에 다른 쪽 수치가 작습니다.',

		linesBoth: (times) => `두 축 모두 각 선은 바로 앞 선의 ${num(times)}배입니다.`,
		linesAcross: (times) => `가로축의 각 선은 바로 앞 선의 ${num(times)}배입니다.`,
		linesUp: (times) => `세로축의 각 선은 바로 앞 선의 ${num(times)}배입니다.`,
		hidden: (count) => `${num(count)}개국은 한쪽 수치가 0이므로 표시되지 않습니다.`,
		sentences: (sentences) => sentences.join(' ')
	},

	trueSize: {
		heading: '실제 크기는 얼마나 되나요?',
		intro:
			'이 지도는 메르카토르 도법을 씁니다. 이 도법은 좁은 곳의 모양을 정확하게 유지합니다. 하지만 적도에서 먼 땅일수록 더 크게 늘입니다. 위도 60°에서는 땅을 실제 크기의 4배로 그립니다. 나라를 고르세요. 그런 다음 북쪽이나 남쪽으로 끌면서 크기가 변하는 모습을 보세요.',
		area: (area) => `실제 면적은 ${area}입니다. 위치를 바꾸어도 면적은 변하지 않습니다.`,
		atHome: (lat, times) => `실제 위치인 ${where(lat)}에서는 ${drawnAt(times)}`,
		moved: (lat, times) => `${where(lat)}에서는 ${drawnAt(times)}`,
		note: '이 값은 나라의 한가운데를 잰 것입니다. 지도는 나라의 먼 가장자리를 더 크게 늘입니다.',
		toEquator: '적도로 옮기기',
		back: '원래 위치로 옮기기',
		orChoose: '또는 지도에서 나라를 고르세요.',
		map: '메르카토르 도법으로 그린 세계 지도입니다. 나라를 고르세요.',
		piece: (name) => `${name}. 다른 위도로 끌거나, 화살표 키를 눌러 옮기세요.`,
		equator: '적도'
	},

	projections: {
		heading: '둥근 세계를 평평한 지도에',
		intro:
			'둥근 세계는 어딘가를 늘여야만 평평하게 만들 수 있습니다. 각 도법은 어떤 것은 정확하게 유지하고, 다른 것은 바꿉니다. 도법을 하나씩 골라서 땅이 움직이는 모습을 보세요.',
		group: '도법',
		keeps: '정확하게 유지하는 것:',
		stretches: '늘이는 것:',
		circles: '크기가 같은 원',
		circlesNote:
			'각 원은 같은 면적의 땅을 덮습니다. 지도가 땅을 늘이는 곳에서는 원이 커지거나 둥근 모양을 잃습니다.',
		globe: '지구본에 그린 세계입니다. 지구본을 끌거나 화살표 키를 눌러 돌리세요.',
		flat: '평평한 지도에 그린 세계',
		kinds: {
			mercator: {
				name: '메르카토르 도법',
				short: '항해에 쓰는 지도',
				keeps:
					'각도를 정확하게 유지합니다. 그래서 좁은 곳은 모양이 그대로이고, 나침반의 한 방위로 가는 항로는 직선이 됩니다.',
				stretches:
					'적도에서 먼 땅을 늘이며, 극에 가까울수록 더 크게 늘입니다. 극은 나타낼 수 없습니다. 그린란드가 아프리카만큼 커 보이지만, 아프리카가 14배 큽니다.'
			},
			'equal-earth': {
				name: '이퀄 어스 도법',
				short: '모든 면적이 정확함',
				keeps:
					'각 나라·지역의 면적을 정확하게 유지합니다. 그래서 지도의 모든 부분에서 크기를 비교할 수 있습니다.',
				stretches:
					'모양을 바꿉니다. 지도의 가장자리 가까이에서는 모양이 더 납작해지고 기울어집니다.'
			},
			'natural-earth': {
				name: '내추럴 어스 도법',
				short: '이 사이트의 지도',
				keeps:
					'완전히 정확하게 유지하는 것은 없습니다. 모든 것을 조금씩 바꾸어서 세계 전체가 거의 정확하게 보입니다.',
				stretches: '면적과 모양을 늘이지만, 조금만 늘입니다. 극 가까이에서는 더 늘입니다.'
			},
			globe: {
				name: '지구본',
				short: '아무것도 늘이지 않음',
				keeps: '면적, 모양, 거리, 방향을 모두 정확하게 유지합니다. 진짜 지구본도 같습니다.',
				stretches:
					'아무것도 늘이지 않습니다. 하지만 한 번에 세계의 절반만 보이고, 가장자리는 옆에서 보게 됩니다. 지구본을 끌어서 돌리세요.'
			}
		}
	}
};
