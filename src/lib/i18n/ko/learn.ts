import { list, num } from '../format.ts';
import type { Messages } from '../index.ts';
import { seat, unitSeat } from './atlas.ts';
import { join } from './particles.ts';

/** A year with no mark between the thousands: "2011". */
const year = (y: number) => num(y, { useGrouping: false });

/** The countries that a rank is among: "아프리카 54개국 중", "세계 195개국 중". */
const among = (of: number, continent: string | null) => `${continent ?? '세계'} ${num(of)}개국 중`;

/** How much of a lesson the visitor saw. The items can be countries or states: 곳 fits both. */
const seenOf = (seen: number, total: number) => `${num(total)}곳 중 ${num(seen)}곳 학습`;

export const learn: Messages['learn'] = {
	common: {
		title: '배우기',
		noScores: '배우기 · 점수 없음',
		back: '‹ 이전',
		next: '다음 ›',
		finish: '마치기 ›',
		anotherLesson: '다른 레슨',
		backToLearn: '‹ 배우기',
		lastLesson: '마지막으로 본 레슨',
		continueWith: (name) => `이어서 하기: ${name}`,
		seen: seenOf,
		seenChoose: (seen, total) => `${seenOf(seen, total)} · 하나를 고르면 그곳으로 이동합니다`,
		capital: '수도',
		neighbours: '이웃한 곳',
		neighbourList: (names) => list(names),
		more: (name) => `${name} 더 알아보기 ›`
	},

	topics: {
		places: {
			name: '위치',
			about: '각 나라의 위치, 수도, 이웃 나라·지역을 배웁니다.'
		},
		population: {
			name: '인구',
			about: '각 나라에 사는 사람의 수와 인구 밀도를 배웁니다.'
		},
		size: {
			name: '크기',
			about: '각 나라가 얼마나 큰지, 토지 중 숲이나 농지가 얼마나 되는지 배웁니다.'
		},
		income: {
			name: '1인당 생산액',
			about:
				'각 나라에서 생산한 모든 것의 가치를 1인당 금액으로 배웁니다. 사람들이 얼마나 오래 살고 학교에 얼마나 오래 다니는지도 배웁니다.'
		},
		climate: {
			name: '기후',
			about: '한 해 동안 각 나라가 얼마나 따뜻했는지, 비와 눈이 얼마나 내렸는지 배웁니다.'
		}
	},

	theWorld: '세계',

	standing: {
		highest: (of, continent) => `${among(of, continent)} 가장 높음`,
		jointHighest: (of, continent) => `${among(of, continent)} 공동으로 가장 높음`,
		lowest: (of, continent) => `${among(of, continent)} 가장 낮음`,
		nth: (place, of, continent) => `${among(of, continent)} ${num(place)}번째로 높음`,
		jointNth: (place, of, continent) => `${among(of, continent)} 공동 ${num(place)}번째로 높음`
	},

	index: {
		heading: '무엇을 배우고 싶나요?',
		topic: '주제',
		oneAtATime: '레슨은 나라를 하나씩 보여 줍니다.',
		inOrder: '레슨은 수치가 가장 큰 나라부터 순서대로 보여 줍니다.',
		whichContinent: '어느 대륙인가요?',
		worldOrContinent: '세계 또는 대륙',
		lands: '한 나라 자세히',
		landProgress: (tagline, seen, total) => `${tagline} · ${seenOf(seen, total)}`
	},

	lesson: {
		title: (continent) => `${continent} 배우기`,
		at: (continent, n, total) => `${continent} 배우기 · ${num(n)}/${num(total)}`,
		done: (continent) => `${continent} 배우기 · 완료`,
		sawAll: (n) => `${num(n)}곳을 모두 보았습니다`,
		doneAbout: (continent) =>
			`이 레슨은 ${continent}에 있는 모든 나라·지역의 위치, 수도, 이웃한 곳을 보여 주었습니다. 얼마나 기억하는지 게임으로 확인하세요.`,
		status: '지위',
		ownName: '스스로 쓰는 이름',
		noLandBorders: '육지 국경 없음',
		listLabel: (continent) => `${continent}의 나라·지역`,
		quiz: (continent) => `${continent} 퀴즈 시작`
	},

	topic: {
		title: (topic, where) => `${topic}: ${where}`,
		kicker: (where, topic) => `${where} · ${topic}`,
		kickerAt: (where, topic, n, total) => `${where} · ${topic} · ${num(n)}/${num(total)}`,
		kickerDone: (where, topic) => `${where} · ${topic} · 완료`,
		sawAll: (n) => `${num(n)}개국을 모두 보았습니다`,
		sawTop: (n) => `상위 ${num(n)}개국을 보았습니다`,
		// The labels of the tables are complete: "인구가 많은 순".
		summary: (figure, continent, most) => `${continent ?? '세계'}의 ${figure}. ${most}입니다.`,
		regionOrder: (region, most) => `${region} · ${most}`,
		rankInWorld: (place, of) => `${among(of, null)} ${num(place)}위`,
		rankInContinent: (place, of, continent) => `${among(of, continent)} ${num(place)}위`,
		rankInBoth: (place, of, continent, worldPlace, worldOf) =>
			`${among(of, continent)} ${num(place)}위 · ${among(worldOf, null)} ${num(worldPlace)}위`,
		shareOf: (continent) => `${continent ?? '세계'}에서 차지하는 비율`,
		listLabel: (topic, continent) => `${continent ?? '세계'}의 나라 목록, ${topic} 순서`,
		figuresFor: (y) => `${year(y)}년 수치입니다.`,
		atlasLink: '지도책에서 모든 나라·지역과 출처 보기'
	},

	continueCard: {
		kicker: '이어서 배우기',
		figure: (topic, continent) => `${topic}: ${continent ?? '세계'}`,
		continueFigure: (topic, continent) => `이어서 하기: ${topic}, ${continent ?? '세계'}`,
		newHere: '이 사이트가 처음인가요?',
		learnContinent: '대륙 배우기',
		aboutLesson: '레슨은 대륙의 나라를 하나씩 보여 줍니다. 점수는 없습니다.'
	},

	land: {
		title: (the, count, many) => `${the}: ${num(count)}개 ${many}`,
		heading: (the) => the,
		chosen: (name) => `${join(name, '을/를')} 골랐습니다.`,
		seen: (seen, count, many) => `${num(count)}개 ${many} 중 ${num(seen)}개 학습`,
		intro: (tagline, one) =>
			`${tagline}입니다. 지도에서 ${join(one, '을/를')} 고르세요. 레슨을 시작하거나 게임을 할 수도 있습니다.`,
		learnUnits: (count, many) => `${num(count)}개 ${many} 배우기`,
		lessonWithCapitals: (one) =>
			`레슨은 ${join(one, '을/를')} 하나씩 보여 줍니다. 위치, ${seat(one)}, 이웃한 곳을 배웁니다.`,
		lessonNoCapitals: (one) =>
			`레슨은 ${join(one, '을/를')} 하나씩 보여 줍니다. 위치와 이웃한 곳을 배웁니다.`,
		byRegion: (many, label) => `${label}별 ${many}`,
		figures: (many) => `${many} 통계`,
		chooseFigure: '하나를 고르면 지도에 색이 칠해집니다',
		onTheMap: (unit) => `지도 표시 · ${unit}`,
		plainMap: '통계 없는 지도',
		games: '게임'
	},

	landLesson: {
		backTo: (name) => `‹ ${name}`,
		at: (many, n, total) => `${many} 배우기 · ${num(n)}/${num(total)}`,
		done: (many) => `${many} 배우기 · 완료`,
		sawAll: (n, many) => `${num(n)}개 ${join(many, '을/를')} 모두 보았습니다`,
		doneAbout: (many) => `${many} 레슨을 마쳤습니다. 얼마나 기억하는지 게임으로 확인하세요.`,
		backToLand: (the) => `${join(the, '으로/로')} 돌아가기`,
		largestCity: '최대 도시',
		// Every word of `unitSeat` ends in a vowel, but 이기도 is right after a consonant too.
		cityIsCapital: (city, land) => `${city}(${unitSeat(land)}이기도 함)`,
		type: '종류',
		languages: '언어',
		joinedIn: (y) => `${year(y)}년`,
		joinedInOrder: (y, order, count) => `${year(y)}년, ${num(count)}개 중 ${num(order)}번째`,
		noNeighbour: (one) => `이웃한 ${one} 없음`,
		listLabel: (many) => `${many} 목록`,
		quizUnits: (many) => `${many} 퀴즈 시작`,
		quizCapitals: (land) => `${unitSeat(land)} 퀴즈 시작`
	},

	scope: {
		all: (count) => `전체 ${num(count)}개`,
		every: (one) => `모든 ${one}`,
		count: (n, one) => `${num(n)}개 ${one}`,
		allNamed: (count, many) => `${num(count)}개 ${many} 전체`
	},

	map: {
		world: '세계 지도',
		country: '나라'
	}
};
