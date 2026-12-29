import { list, num } from '../format.ts';
import type { Messages } from '../index.ts';
import { atlas } from './atlas.ts';
import { join } from './particles.ts';

type Games = Messages['games'];

const levelInLine = {
	easy: '쉬움',
	medium: '보통',
	hard: '어려움',
	all: '전체 난이도'
};

const common: Games['common'] = {
	quit: '그만하기',
	changeGame: '게임 설정 바꾸기',
	preparing: '잠시 기다리세요. 오늘의 게임을 준비하고 있습니다.',
	showAnswer: '정답 보기',
	answerIs: (name) => `정답은 ${name}입니다.`,

	howHard: '난이도',
	levels: { easy: '쉬움', medium: '보통', hard: '어려움', all: '전체' },
	placesOfLevel: {
		easy: '가장 크고 가장 잘 알려진 나라',
		medium: '중간 크기의 나라',
		hard: '작은 나라',
		all: '모든 나라·지역'
	},

	whichFigures: '통계 종류',
	allFigures: (count) => `전체 ${num(count)}개`,
	allFiguresDetail: '모든 분야의 통계',
	groupExamples: (names) => `예를 들어 ${list(names)}`,

	title: (where, level) => `${where}, ${levelInLine[level]}`,
	done: (game, title) => `${game} · ${title} · 완료`,
	doneBare: (game) => `${game} · 완료`,

	progress: {
		pair: (n, total, title) => `쌍 ${num(n)}/${num(total)} · ${title}`,
		map: (n, total, where) => `지도 ${num(n)}/${num(total)} · ${where}`,
		place: (n, total, title) => `나라·지역 ${num(n)}/${num(total)} · ${title}`,
		route: (n, total, title) => `경로 ${num(n)}/${num(total)} · ${title}`,
		set: (n, total, title) => `세트 ${num(n)}/${num(total)} · ${title}`
	},

	start: {
		pairs: (n) => `시작: ${num(n)}쌍`,
		maps: (n) => `시작: 지도 ${num(n)}개`,
		places: (n) => `시작: ${num(n)}곳`,
		routes: (n) => `시작: 경로 ${num(n)}개`,
		sets: (n) => `시작: 세트 ${num(n)}개`
	},
	noPlaces: '이 설정에 맞는 나라·지역이 없습니다',

	howMany: {
		pairs: '쌍 개수',
		maps: '지도 개수',
		places: '나라·지역 수',
		routes: '경로 개수'
	},

	summary: (places, level) => `${places} · ${levelInLine[level]}`,

	guessesLeft: (n) => `기회가 ${num(n)}번 남았습니다.`,
	lastGuess: '마지막 기회입니다.'
};

const higher: Games['higher'] = {
	about:
		'나라·지역 두 곳과 인구나 숲 같은 통계 하나가 나옵니다. 수치가 더 큰 나라·지역을 고르세요.',
	gaps: { easy: '차이가 큼', medium: '차이가 작음', hard: '차이가 아주 작음' },
	figureNote: (name, about) => `${name}. ${about}`,
	correct: (more, less) =>
		`정답입니다. ${more.name}: ${more.figure}. ${less.name}: ${less.figure}.`,
	notCorrect: (more, less) =>
		`정답이 아닙니다. ${more.name}: ${more.figure}. ${less.name}: ${less.figure}.`,
	summaryAll: (places, count, level) =>
		`${places} · 모든 통계 ${num(count)}개 · ${levelInLine[level]}`,
	summaryGroup: (places, group, level) => `${places} · 통계: ${group} · ${levelInLine[level]}`
};

const whichFigure: Games['whichFigure'] = {
	about:
		'지도의 색은 강수량이나 중위 연령 같은 통계 하나를 나타냅니다. 지도에는 통계의 이름이 나오지 않습니다. 이름 4개 중에서 그 통계를 고르세요. 각 지도에는 세계 또는 대륙 한 곳이 나옵니다.',
	ask: '이 지도는 무엇을 나타내나요?',
	darker: '색이 진할수록 수치가 큽니다.',
	correct: (name, about) => `정답입니다. 이 지도는 ${join(name, '을/를')} 나타냅니다. ${about}`,
	notCorrect: (name) =>
		`정답이 아닙니다. 이 지도가 나타내는 통계는 ${join(name, '이/가')} 아닙니다.`,
	summaryAll: (count) => `모든 통계 ${num(count)}개 · 세계와 각 대륙`,
	summaryGroup: (group) => `통계: ${group} · 세계와 각 대륙`
};

const answerIsTo: Games['hot']['answerIsTo'] = {
	north: '정답은 북쪽에 있습니다.',
	'north-east': '정답은 북동쪽에 있습니다.',
	east: '정답은 동쪽에 있습니다.',
	'south-east': '정답은 남동쪽에 있습니다.',
	south: '정답은 남쪽에 있습니다.',
	'south-west': '정답은 남서쪽에 있습니다.',
	west: '정답은 서쪽에 있습니다.',
	'north-west': '정답은 북서쪽에 있습니다.'
};

const hot: Games['hot'] = {
	about: (guesses) =>
		`나라·지역 한 곳이 숨어 있습니다. 어디인지 맞히세요. 정답이 아니면 정답까지의 거리와 정답이 있는 방향이 나옵니다. 지도에서 내 답의 색은 그 거리를 나타냅니다. 기회는 ${num(guesses)}번입니다.`,
	ask: '숨은 곳을 찾으세요.',
	foundFirst: (name) => `정답입니다. ${name}입니다. 첫 시도에 찾았습니다.`,
	found: (name, guesses) => `정답입니다. ${name}입니다. ${num(guesses)}번 만에 찾았습니다.`,
	answerIsTo,
	clueAway: (name, km, direction) =>
		`${join(name, '은/는')} 정답에서 ${num(km)}km 떨어져 있습니다. ${answerIsTo[direction]}`,
	clueNeighbour: (name, direction) =>
		`${join(name, '은/는')} 정답과 이웃해 있습니다. ${answerIsTo[direction]}`,
	guesses: '내 답',
	tileAway: (km, direction) => `정답에서 ${num(km)}km 떨어져 있습니다. ${answerIsTo[direction]}`,
	tileNeighbour: (direction) => `정답과 이웃해 있습니다. ${answerIsTo[direction]}`,
	keyTitle: '정답까지의 거리',
	over: (km) => `${num(km)}km 넘음`,
	between: (from, to) => `${num(from)}~${num(to)}km`,
	under: (km) => `${num(km)}km 미만`,
	mapAway: (km) => `${num(km)}km`,
	mapNeighbour: '정답과 이웃한 곳'
};

const routesInLine = {
	short: '짧은 경로',
	medium: '보통 경로',
	long: '긴 경로'
};

const route: Games['route'] = {
	about:
		'국경을 맞대지 않은 두 나라가 나옵니다. 그 사이에 있는 나라의 이름을 맞히세요. 각 나라는 다음 나라와 이웃해야 합니다. 되도록 적은 수의 나라로 이으세요. 나라 이름은 아무 순서로나 답할 수 있습니다.',
	howFar: '두 나라 사이의 거리',
	lengths: { short: '짧음', medium: '보통', long: '김' },
	between: (fewest, most) => `두 나라 사이에 ${num(fewest)}~${num(most)}개국`,
	title: (where, length) => `${where}, ${routesInLine[length]}`,
	summary: (places, length) => `${places} · ${routesInLine[length]}`,
	ends: (from, to) => `${from}에서 ${to}까지`,
	instruction: (least) =>
		`두 나라 사이에 있는 나라의 이름을 맞히세요. 각 나라는 다음 나라와 이웃해야 합니다. 가장 짧은 경로는 ${num(least)}개국을 지납니다.`,
	given: '내가 답한 나라',
	showRoute: '경로 보기',
	joinedShortest: (names) =>
		`정답입니다. 경로는 ${list(names)}입니다. 이보다 짧은 경로는 없습니다.`,
	joinedLonger: (names, least) =>
		`경로가 이어졌습니다: ${list(names)}. 필요한 나라는 ${num(least)}개국뿐입니다.`,
	connected: (name) => `${join(name, '은/는')} 경로에 이어져 있습니다.`,
	notConnected: (name) => `${join(name, '은/는')} 지금 경로에 이어져 있지 않습니다.`,
	oneRoute: (names) => `가능한 경로 중 하나: ${list(names)}.`,
	askedForRoute: '경로를 보았습니다.',
	notNecessary: (names) => `필요하지 않은 나라: ${list(names)}.`,
	longer: '내 경로는 가장 짧은 경로보다 길었습니다.',
	keyTitle: '경로',
	keyNotConnected: '이어지지 않음',
	keyConnected: '이어짐',
	keyEnds: '출발과 도착'
};

const sortByInLine = { area: '면적순', population: '인구순' };

const sort: Games['sort'] = {
	about: (count) =>
		`윤곽 ${num(count)}개가 나옵니다. 각 윤곽은 틀에 꽉 차게 그려집니다. 가장 작은 곳부터 가장 큰 곳까지 순서대로 윤곽을 고르세요. 그다음 순서를 확인하세요.`,
	sortBy: '정렬 기준',
	by: {
		area: {
			name: '면적',
			detail: '각 나라·지역의 면적',
			ask: '면적이 좁은 곳부터 넓은 곳까지'
		},
		population: {
			name: '인구',
			detail: '각 나라·지역에 사는 사람의 수',
			ask: '인구가 적은 곳부터 많은 곳까지'
		}
	},
	howManySets: (count) => `${num(count)}곳씩 묶은 세트 개수`,
	title: (where, by) => `${where}, ${sortByInLine[by]}`,
	summary: (places, by) => `${places} · ${sortByInLine[by]}`,
	instruction: (count) =>
		`${num(count)}곳을 순서대로 고르세요. 각 윤곽은 틀에 꽉 차게 그려집니다. 윤곽의 크기는 그곳의 크기를 나타내지 않습니다.`,
	outlineOf: (name) => `${name}의 윤곽`,
	position: (n) => `${num(n)}번째`,
	choose: '이곳 고르기',
	toChoose: (n) => `${num(n)}곳 더 고르기`,
	check: '순서 확인',
	allCorrect: (count) => `정답입니다. ${num(count)}곳의 순서가 모두 맞습니다.`,
	wrongPositions: (n) => `정답이 아닙니다. ${num(n)}곳의 순서가 맞지 않습니다.`,
	correctOrder: '올바른 순서',
	rank: (n, name) => `${num(n)}. ${name}`,
	figurePutAt: (figure, n) => `${figure}. 내 답은 ${num(n)}번째였습니다.`,
	places: (names) => list(names),
	missed: (names) => `순서가 맞지 않은 곳: ${list(names)}.`
};

// The Atlas has the same sentences, so they are taken from there.
const { totals } = atlas;

const drawn: Games['resized']['drawn'] = {
	people: totals.people.drawn,
	'city-people': totals['city-people'].drawn,
	'forest-area': totals['forest-area'].drawn,
	'farmland-area': totals['farmland-area'].drawn,
	'protected-area': totals['protected-area'].drawn,
	earnings: totals.earnings.drawn,
	'co2-total': totals['co2-total'].drawn,
	'fish-catch': totals['fish-catch'].drawn,
	'coffee-crop': totals['coffee-crop'].drawn,
	'cocoa-crop': totals['cocoa-crop'].drawn,
	'rice-crop': totals['rice-crop'].drawn,
	'wheat-crop': totals['wheat-crop'].drawn,
	'banana-crop': totals['banana-crop'].drawn,
	'sugar-cane-crop': totals['sugar-cane-crop'].drawn,
	'palm-oil-crop': totals['palm-oil-crop'].drawn
};

const resized: Games['resized'] = {
	about:
		'인구, 숲, 농지 같은 통계의 합계에서 각 나라가 차지하는 비율에 맞추어 나라의 크기를 바꾼 지도가 나옵니다. 면적에 비해 비율이 큰 나라는 계속 큽니다. 비율이 작은 나라는 작아집니다. 이름 4개 중에서 그 통계를 고르세요.',
	ask: '이 지도에서 나라의 크기는 무엇을 나타내나요?',
	note: '각 나라는 전체에서 차지하는 비율에 맞는 크기가 될 때까지 작아집니다.',
	drawn,
	correct: (total) => `정답입니다. ${drawn[total]}`,
	correctKept: (total, kept) =>
		`정답입니다. ${drawn[total]} ${join(kept, '은/는')} 원래 크기 그대로입니다.`,
	notCorrect: (name) => `정답이 아닙니다. 크기가 나타내는 통계는 ${join(name, '이/가')} 아닙니다.`,
	summary: (maps) => `지도 ${num(maps)}개 · 세계와 각 대륙`
};

/** The word before a latitude or a longitude. */
const side = { N: '북위', S: '남위', E: '동경', W: '서경' };

const north: Games['north'] = {
	about:
		'수도 두 곳과 방향 하나가 나옵니다. 그 방향으로 더 멀리 있는 수도를 고르세요. 답한 뒤에는 지도에 두 수도가 표시됩니다. 동쪽과 서쪽 문제에서는 두 수도가 항상 같은 대륙에 있습니다.',
	gaps: { easy: '멀리 떨어짐', medium: '더 가까움', hard: '몇 도 차이' },
	ask: {
		north: '더 북쪽에 있는 수도는 어디인가요?',
		south: '더 남쪽에 있는 수도는 어디인가요?',
		east: '더 동쪽에 있는 수도는 어디인가요?',
		west: '더 서쪽에 있는 수도는 어디인가요?'
	},
	capitalOf: (capital, country) => `${capital}, ${country}`,
	degrees: (value, letter) =>
		`${side[letter]} ${num(value, { minimumFractionDigits: 1, maximumFractionDigits: 1 })}°`,
	correct: (answer, other) =>
		`정답입니다. ${join(answer.capital, '은/는')} ${answer.degrees}에 있습니다. ${join(other.capital, '은/는')} ${other.degrees}에 있습니다.`,
	notCorrect: (answer, other) =>
		`정답이 아닙니다. ${join(answer.capital, '은/는')} ${answer.degrees}에 있습니다. ${join(other.capital, '은/는')} ${other.degrees}에 있습니다.`,
	pointLabel: (capital, degrees) => `${capital} ${degrees}`
};

/** The middle of a place, in full degrees from the equator. */
const fromEquator = (degrees: number, way: string) =>
	`육지 국경이 없습니다. 중심은 적도에서 ${way}으로 ${num(degrees, { maximumFractionDigits: 0 })}° 떨어져 있습니다.`;

const mystery: Games['mystery'] = {
	about:
		'어느 나라·지역에 대한 단서가 하나씩 나옵니다. 단서는 크기, 가장 특이한 수치, 대륙, 이웃 나라·지역, 수도 순으로 나옵니다. 되도록 적은 단서로 그곳을 찾으세요. 오답을 내면 다음 단서가 나옵니다.',
	ask: '이곳은 어디인가요?',
	clues: '단서',
	clue: (n) => `단서 ${num(n)}`,
	hint: (more) =>
		`답을 입력하거나 지도에서 나라·지역을 고르세요. 단서가 ${num(more)}개 더 있습니다.`,
	lastClue: '마지막 단서였습니다.',
	allFigures: '이곳의 모든 통계',
	nextClue: '다음 단서 보기',
	found: (name, clues) => `정답입니다. ${name}입니다. 단서 ${num(clues)}개를 썼습니다.`,
	notCorrect: (name) =>
		`정답이 아닙니다. 정답은 ${join(name, '이/가')} 아닙니다. 다음 단서가 나왔습니다.`,
	youGuessed: (names) => `내 답: ${list(names)}.`,
	askedForAnswer: '정답을 보았습니다.',

	// A written population ends in 명 already (the `suffix` of the figure).
	sizeBoth: (people, area) => `인구는 ${people}, 면적은 호수를 포함해 ${area}입니다.`,
	sizePeople: (people) => `인구는 ${people}입니다.`,
	sizeArea: (area) => `면적은 호수를 포함해 ${area}입니다.`,
	northHalf: '세계의 북쪽 절반에 있습니다.',
	southHalf: '세계의 남쪽 절반에 있습니다.',
	figure: (clue) => {
		const first =
			clue.share === null
				? `${clue.name}: ${clue.figure}.`
				: `${clue.name}: ${clue.figure}, 전체의 ${clue.share}.`;
		const among = clue.countries ? `${num(clue.of)}개국` : `${num(clue.of)}곳`;
		const end = clue.end === 'top' ? '높습니다' : '낮습니다';
		const joint = clue.joint ? (clue.place === 1 ? '공동으로 ' : '공동 ') : '';
		const rank = clue.place === 1 ? '가장' : `${num(clue.place)}번째로`;
		return `${first} ${among} 중 ${joint}${rank} ${end}.`;
	},
	inContinent: (continent) => `${continent}에 있습니다.`,
	inContinentNoCoast: (continent) => `${continent}에 있습니다. 바다와 접하지 않습니다.`,
	inContinentIsland: (continent) => `${continent}에 있습니다. 사방이 바다입니다.`,
	oneNeighbour: (named) => `이웃 나라·지역은 한 곳뿐입니다: ${named}.`,
	oneNeighbourUnnamed: '이웃 나라·지역은 한 곳뿐입니다.',
	neighbours: (count, named) =>
		`이웃 나라·지역이 ${num(count)}곳 있습니다. 그중 하나는 ${named}입니다.`,
	neighboursUnnamed: (count) => `이웃 나라·지역이 ${num(count)}곳 있습니다.`,
	noNeighboursNorth: (degrees) => fromEquator(degrees, '북쪽'),
	noNeighboursSouth: (degrees) => fromEquator(degrees, '남쪽'),
	capital: (capital) => `수도는 ${capital}입니다.`,
	firstLetter: (letter, letters) =>
		`이름은 ${join(`‘${letter}’`, '으로/로')} 시작합니다. ${num(letters)}글자입니다.`
};

export const games: Games = {
	common,
	higher,
	whichFigure,
	hot,
	route,
	sort,
	resized,
	north,
	mystery
};
