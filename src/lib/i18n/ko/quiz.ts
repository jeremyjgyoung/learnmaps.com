import { list, num } from '../format.ts';
import type { Messages } from '../index.ts';
import { seat } from './atlas.ts';
import { join } from './particles.ts';

/** The end of what a screen reader is told about a highlighted place. */
const neighbours = (n: number) =>
	n === 0 ? '이웃한 곳이 없습니다.' : `이웃한 곳이 ${num(n)}곳 있습니다.`;

/** How to choose on the map with a keyboard. */
const withKeyboard = '키보드로는 Tab 키를 눌러 이동하고, Enter 키를 눌러 고르세요.';

export const quiz: Messages['quiz'] = {
	noun: {
		country: '나라',
		territory: '지역',
		place: '나라·지역'
	},

	setup: {
		where: '범위',
		questionType: '문제 종류',
		howToAnswer: '답하는 방법',
		level: '난이도',
		questionCount: '문제 수',
		shapeCount: '모양 개수',
		pieceCount: '조각 개수',
		startQuestions: (count) => `시작: ${num(count)}문제`,
		startShapes: (count) => `시작: 모양 ${num(count)}개`,
		noShapes: '이 설정에 맞는 모양이 없습니다',
		startPieces: (count) => `시작: 조각 ${num(count)}개`,
		summary: (where, choice) => `${where} · ${choice}`,
		summaryWithLevel: (where, level, mode) => `${where} · ${level} · ${mode}`
	},

	play: {
		question: (n, total, where) => `문제 ${num(n)}/${num(total)} · ${where}`,
		whereAndChoice: (where, choice) => `${where}, ${choice}`,
		complete: (game, where) => `${game} · ${where} · 완료`,
		quit: '그만하기',
		changeGame: '게임 설정 바꾸기',
		showAnswer: '정답 보기',
		preparingToday: '오늘의 게임을 준비하고 있습니다.',
		learnUnits: (many) => `${many} 배우기`
	},

	find: {
		title: (game, where) => `${game}: ${where}`,
		about:
			'지도에서 각 나라를 찾거나, 강조 표시된 나라의 이름을 맞힙니다. 맞히지 못한 나라는 복습에서 다시 나옵니다.',
		aboutLand: (one, land) =>
			`${land} 지도에서 각 ${join(one, '을/를')} 찾거나, 강조 표시된 ${one}의 이름을 맞힙니다. 맞히지 못한 ${join(one, '은/는')} 복습에서 다시 나옵니다.`,
		types: {
			find: '지도에서 찾기',
			name: '나라 이름 맞히기',
			mix: '혼합'
		},
		nameUnit: (one) => `${one} 이름 맞히기`,
		findDetail: (example) =>
			`예를 들어 “${join(example, '을/를')} 찾으세요”라는 문제가 나옵니다. 지도에서 그 나라를 고르세요.`,
		findDetailLand: (example, one) =>
			`예를 들어 “${join(example, '을/를')} 찾으세요”라는 문제가 나옵니다. 지도에서 그 ${join(one, '을/를')} 고르세요.`,
		nameDetail: '나라 한 곳이 강조 표시됩니다. 그 이름을 고르세요.',
		nameDetailLand: (one) => `${one} 한 곳이 강조 표시됩니다. 그 이름을 고르세요.`,
		mixDetail: '두 종류의 문제가 번갈아 나옵니다.',
		findPlace: (name) => `${join(name, '을/를')} 찾으세요`,
		chooseOnMap: `지도에서 나라를 고르세요. ${withKeyboard}`,
		chooseOnMapLand: (one) => `지도에서 ${join(one, '을/를')} 고르세요. ${withKeyboard}`,
		whichHighlighted: '강조 표시된 나라는 어디인가요?',
		whichHighlightedLand: (one) => `강조 표시된 ${join(one, '은/는')} 어디인가요?`,
		correct: (name, capital) => `정답입니다. ${name}입니다. ${seat(name)}: ${capital}.`,
		correctNoCapital: (name) => `정답입니다. ${name}입니다.`,
		notCorrectName: (name) => `${join(name, '은/는')} 정답이 아닙니다. 다시 답해 보세요.`,
		notCorrect: (chosen) => `정답이 아닙니다. 그곳은 ${chosen}입니다.`,
		notCorrectShown: (chosen) =>
			`정답이 아닙니다. 그곳은 ${chosen}입니다. 깜박이는 윤곽을 찾으세요.`,
		close: (chosen, target) =>
			`아깝습니다. 그곳은 ${chosen}입니다. ${join(target, '은/는')} 바로 이웃한 곳입니다.`,
		closeShown: (chosen, target) =>
			`아깝습니다. 그곳은 ${chosen}입니다. ${join(target, '은/는')} 바로 이웃한 곳입니다. 깜박이는 윤곽을 찾으세요.`,
		learnContinent: (continent) => `${continent} 배우기`,
		changeQuiz: '퀴즈 설정 바꾸기',
		preparing: '퀴즈를 준비하고 있습니다.'
	},

	shapes: {
		about:
			'주변 지도 없이 윤곽 하나만 나옵니다. 실제 크기는 나오지 않습니다. 이름을 맞히세요. 그다음 지도에 그 위치가 표시됩니다.',
		aboutLand: (one) =>
			`주변 지도 없이 ${one} 한 곳의 윤곽만 나옵니다. 실제 크기는 나오지 않습니다. 이름을 맞히세요. 그다음 지도에 그 위치가 표시됩니다.`,
		modes: {
			type: '이름 입력하기',
			pick: '4개 중에서 고르기'
		},
		modeDetails: {
			type: '오답을 낼 때마다 힌트가 나옵니다.',
			pick: '더 쉽습니다. 이름 4개 중 하나가 정답입니다.'
		},
		levels: {
			easy: '쉬움',
			medium: '보통',
			hard: '어려움',
			all: '전체'
		},
		levelDetails: {
			easy: '가장 큰 나라와 대부분의 사람이 아는 모양입니다.',
			medium: '중간 크기의 나라와 알아보기 쉬운 모양입니다.',
			hard: '작은 나라와 알아보기 어려운 모양입니다.',
			all: '모든 모양입니다.'
		},
		allLevels: '전체 난이도',
		shape: (n, total, where) => `모양 ${num(n)}/${num(total)} · ${where}`,
		whichCountry: '이곳은 어느 나라인가요?',
		whichPlace: '이곳은 어디인가요?',
		whichUnit: (one) => `이곳은 어느 ${one}인가요?`,
		lastGuess: '마지막 기회',
		guessesLeft: (n) => `기회 ${num(n)}번 남음`,
		wrongGuesses: '오답',
		hints: '힌트',
		correct: (name, capital) => `정답입니다. ${name}입니다. ${seat(name)}: ${capital}.`,
		correctNoCapital: (name) => `정답입니다. ${name}입니다.`,
		answer: (name, capital) => `정답은 ${name}입니다. ${seat(name)}: ${capital}.`,
		answerNoCapital: (name) => `정답은 ${name}입니다.`,
		notCorrect: (name) => `${join(name, '은/는')} 정답이 아닙니다.`,
		close: (name) =>
			`아깝습니다. ${join(name, '은/는')} 정답이 아닙니다. 하지만 정답과 이웃해 있습니다.`,
		hintContinent: '대륙',
		hintStatus: '지위',
		hintRegion: '권역',
		hintNeighbours: '이웃한 곳',
		hintCapital: '수도',
		noNeighbours: '이웃한 곳 없음',
		noOtherUnit: (one) => `이웃한 ${one} 없음`,
		neighbours: (names) => list(names),
		neighboursAndMore: (names, more) => `${names.join(', ')} 외 ${num(more)}곳`
	},

	capitals: {
		about:
			'이 게임에는 3가지 모드가 있습니다. 나라의 수도를 맞히거나, 수도를 보고 나라를 맞히거나, 지도에서 수도에 핀을 꽂습니다. 맞히지 못한 수도는 복습에서 다시 나옵니다.',
		aboutLand: (one) =>
			`이 게임에는 3가지 모드가 있습니다. ${one}의 ${join(seat(one), '을/를')} 맞히거나, ${join(seat(one), '을/를')} 보고 ${join(one, '을/를')} 맞히거나, 지도에서 ${seat(one)}에 핀을 꽂습니다. 맞히지 못한 ${join(seat(one), '은/는')} 복습에서 다시 나옵니다.`,
		modes: {
			capital: '수도 맞히기',
			country: '나라 이름 맞히기',
			pin: '수도에 핀 꽂기'
		},
		modesLand: (one) => ({
			capital: `${seat(one)} 맞히기`,
			pin: `${seat(one)}에 핀 꽂기`
		}),
		nameUnit: (one) => `${one} 이름 맞히기`,
		capitalDetail: '나라 한 곳이 강조 표시됩니다. 그 수도를 고르세요.',
		capitalDetailLand: (one) =>
			`${one} 한 곳이 강조 표시됩니다. 그 ${join(seat(one), '을/를')} 고르세요.`,
		countryDetail: '문제에 수도가 나옵니다. 그 나라를 고르세요.',
		countryDetailLand: (one) =>
			`문제에 ${join(seat(one), '이/가')} 나옵니다. 그 ${join(one, '을/를')} 고르세요.`,
		pinDetail: (km) => `지도에서 수도로부터 ${num(km)}km 이내에 핀을 꽂으세요.`,
		pinDetailLand: (km, one) =>
			`지도에서 ${join(seat(one), '으로/로')}부터 ${num(km)}km 이내에 핀을 꽂으세요.`,
		whatCapital: (place) => `${place}의 ${join(seat(place), '은/는')} 어디인가요?`,
		whichCountry: (city) => `${join(city, '은/는')} 어느 나라의 수도인가요?`,
		whichUnit: (city, one) => `${join(city, '은/는')} 어느 ${one}의 ${seat(one)}인가요?`,
		whereIs: (city) => `${join(city, '은/는')} 어디에 있나요?`,
		pinHelp: (place, km) =>
			`${place}의 ${seat(place)}입니다. 지도에 ${place}의 윤곽이 표시됩니다. 지도에서 ${seat(place)}의 위치를 고르세요. ${num(km)}km 이내에 핀을 꽂으면 정답입니다. 이 모드에는 마우스나 터치스크린이 필요합니다.`,
		correct: (city, place) => `정답입니다. ${join(city, '은/는')} ${place}의 ${seat(place)}입니다.`,
		notCorrect: (choice) => `${join(choice, '은/는')} 정답이 아닙니다. 다시 답해 보세요.`,
		pinCorrect: (distance, city) => `정답입니다. 핀은 ${city}에서 ${distance} 떨어져 있습니다.`,
		pinNotCorrect: (distance, city) =>
			`정답이 아닙니다. 핀은 ${city}에서 ${distance} 떨어져 있습니다.`,
		km: (km) => `${num(km)}km`,
		shown: (city) => `지도에 ${city}의 위치가 표시됩니다.`,
		cityAndPlace: (city, place) => `${city}, ${place}`,
		youChose: (names) => `${join(list(names), '을/를')} 골랐습니다.`,
		askedForAnswer: '정답을 보았습니다.',
		pinTooFar: '핀이 너무 멀리 있었습니다.'
	},

	flags: {
		about:
			'이 게임에는 두 가지 모드가 있습니다. 국기를 보고 나라 이름을 맞히거나, 나라를 보고 국기 4개 중에서 그 나라의 국기를 고릅니다. 나머지 국기는 이웃한 곳의 국기이므로, 비슷해 보이는 것도 있습니다. 맞히지 못한 국기는 복습에서 다시 나옵니다.',
		modes: {
			flag: '나라 이름 맞히기',
			country: '국기 고르기'
		},
		modeDetails: {
			flag: '국기가 나옵니다. 그 나라를 고르세요.',
			country: '나라 한 곳이 강조 표시됩니다. 그 국기를 고르세요.'
		},
		// The round can have territories too.
		whoseFlag: '어느 곳의 국기인가요?',
		whichFlag: (place) => `${place}의 국기는 어느 것인가요?`,
		flagToName: '이름을 맞힐 국기',
		flagNumber: (n) => `국기 ${num(n)}`,
		flagOf: (place) => `${place}의 국기`,
		correct: (place) => `정답입니다. ${place}의 국기입니다.`,
		notCorrectName: (name) => `${join(name, '은/는')} 정답이 아닙니다. 다시 답해 보세요.`,
		notCorrectFlag: (place) =>
			`정답이 아닙니다. 고른 국기는 ${place}의 국기입니다. 다시 답해 보세요.`
	},

	jigsaw: {
		about:
			'판에는 나라가 하나도 놓이지 않은 대륙이 나옵니다. 나라는 실제 크기로 하나씩 나옵니다. 각 나라를 제자리로 끌어다 놓으세요. 너무 작아서 끌 수 없는 나라는 나오지 않습니다.',
		aboutLand: (land, many) =>
			`판에는 ${join(many, '이/가')} 하나도 놓이지 않은 ${land} 지도가 나옵니다. ${join(many, '은/는')} 지도에서의 실제 크기로 하나씩 나옵니다. 하나씩 제자리로 끌어다 놓으세요.`,
		levels: {
			easy: '쉬움',
			hard: '어려움'
		},
		// Both serve the countries and the lands: 경계 is right for both.
		levelDetails: {
			easy: '판에 경계가 표시됩니다.',
			hard: '판은 경계가 없는 하나의 모양입니다.'
		},
		piece: (n, total, where) => `조각 ${num(n)}/${num(total)} · ${where}`,
		whereGoes: (name) => `${name}의 제자리는 어디인가요?`,
		whereGo: (name) => `${name}의 제자리는 어디인가요?`,
		how: '조각을 판의 제자리로 끌어다 놓으세요. 키보드로는 화살표 키를 눌러 조각을 움직이고, Enter 키를 눌러 놓으세요.',
		putForMe: '조각을 제자리에 놓기',
		board: '지도 퍼즐 판',
		loosePiece: (name) =>
			`${name}, 아직 제자리에 없는 조각입니다. 제자리로 끌어다 놓으세요. 키보드로는 화살표 키를 눌러 움직이고, Enter 키를 눌러 놓으세요.`,
		loading: '판을 준비하고 있습니다.',
		failed: '판을 불러오지 못했습니다. 페이지를 새로 고치세요.',
		correct: (name) => `정답입니다. ${join(name, '이/가')} 제자리에 놓였습니다.`,
		notCorrect: '정답이 아닙니다. 다시 놓아 보세요.',
		notCorrectOutlined: '정답이 아닙니다. 윤곽이 제자리를 나타냅니다.',
		positionOf: (name) => `이곳이 ${name}의 제자리입니다.`,
		putForYou: '게임이 조각을 제자리에 놓았습니다.',
		notFirstTry: '첫 시도에 맞히지 못했습니다.',
		towards: {
			north: '제자리는 조각의 북쪽에 있습니다.',
			'north-east': '제자리는 조각의 북동쪽에 있습니다.',
			east: '제자리는 조각의 동쪽에 있습니다.',
			'south-east': '제자리는 조각의 남동쪽에 있습니다.',
			south: '제자리는 조각의 남쪽에 있습니다.',
			'south-west': '제자리는 조각의 남서쪽에 있습니다.',
			west: '제자리는 조각의 서쪽에 있습니다.',
			'north-west': '제자리는 조각의 북서쪽에 있습니다.'
		}
	},

	map: {
		zoomIn: '확대',
		zoomOut: '축소',
		reset: '원래대로',
		loading: '지도를 그리고 있습니다.',
		failed: '지도를 불러오지 못했습니다. 페이지를 새로 고치세요.',
		noData: '자료 없음',
		nameAndFigure: (name, figure) => `${name} · ${figure}`,
		nameAndFigureHeard: (name, figure) => `${name}, ${figure}`,
		aUnit: (one) => one,
		aFeature: '지형',
		outlineToName: (one) => `이름을 맞힐 ${one}의 윤곽`,
		outlineLoading: '윤곽을 그리고 있습니다.',
		outlineFailed: '윤곽을 불러오지 못했습니다. 페이지를 새로 고치세요.'
	},

	guessBox: {
		typeCountry: '나라 이름 입력',
		typeUnit: (one) => `${one} 이름 입력`,
		yourGuess: '내 답',
		yourAnswer: '내 답',
		guessLabel: (one) => `내 답: ${one} 이름`,
		matches: '일치하는 이름',
		noMatch: '일치하는 이름이 없습니다.',
		matchCount: (count) =>
			count === 0 ? '일치하는 이름이 없습니다.' : `일치하는 이름이 ${num(count)}개 있습니다.`
	},

	spoken: {
		seconds: (s) => `${num(s)}초`,
		minutes: (min) => `${num(min)}분`,
		minutesSeconds: (min, s) => `${num(min)}분 ${num(s)}초`,
		timeLeft: (time) => `${time} 남음`,
		secondsLeft: (s) => `${num(s)}초 남았습니다.`,
		outOf: (correct, total) => `${num(total)}문제 중 ${num(correct)}문제`,
		firstTry: (correct, total) => `${num(total)}문제 중 ${num(correct)}문제를 첫 시도에 맞힘`,
		roundOver: (heading, correct, total) =>
			`${heading}. ${num(total)}문제 중 ${num(correct)}문제를 첫 시도에 맞혔습니다.`,
		namingOver: (heading, named, total) =>
			`${heading}. ${num(total)}곳 중 ${num(named)}곳을 맞혔습니다.`,
		unnamedInRegion: (region, one, n, total) =>
			`${region}: 서쪽에서 ${num(n)}번째 ${one}, 모두 ${num(total)}곳`,
		unnamed: (one, n, total) => `서쪽에서 ${num(n)}번째 ${one}, 모두 ${num(total)}곳`,
		unnamedInRegionPulses: (region, one, n, total) =>
			`${region}: 서쪽에서 ${num(n)}번째 ${one}, 모두 ${num(total)}곳. 이 ${one}의 윤곽이 깜박입니다.`,
		unnamedPulses: (one, n, total) =>
			`서쪽에서 ${num(n)}번째 ${one}, 모두 ${num(total)}곳. 이 ${one}의 윤곽이 깜박입니다.`,
		highlightedInRegion: (one, region, count) =>
			`강조 표시된 ${join(one, '이/가')} 있는 권역: ${region}. ${neighbours(count)}`,
		highlighted: (one, count) => `강조 표시된 ${one}입니다. ${neighbours(count)}`,
		namedFeature: (name, kind) => `${name}, ${kind}`,
		highlightedFeatureInRegion: (kind, region) =>
			`강조 표시된 ${join(kind, '이/가')} 있는 권역: ${region}.`,
		highlightedFeature: (kind, n, total) =>
			`강조 표시된 ${join(kind, '은/는')} ${num(total)}곳 중 서쪽에서 ${num(n)}번째입니다.`,
		mapChoosePlace: (title, one) => `${title}. ${join(one, '을/를')} 고르세요.`,
		mapChooseFeature: (title) => `${title}. 지형을 고르세요.`,
		mapChoosePosition: (title) => `${title}. 마우스나 터치스크린으로 위치를 고르세요.`,
		hint: (label, value) => `힌트. ${label}: ${value}.`,
		hintAndGuesses: (label, value, left) =>
			`힌트. ${label}: ${value}. 기회가 ${num(left)}번 남았습니다.`,
		letterHint: (hint) => `힌트. ${hint}.`,
		guessesLeft: (left) => `기회가 ${num(left)}번 남았습니다.`,
		livesLeft: (left) => `목숨이 ${num(left)}개 남았습니다.`,
		sortPieceOut: (name) => `${name}, 아직 순서에 없음`,
		sortPieceAt: (name, position) => `${name}, ${num(position)}번째`,
		boardToday: (count) => `오늘의 순위표: 플레이어 ${num(count)}명.`,
		boardStreaks: (count) => `연속 기록 순위표: 플레이어 ${num(count)}명.`,
		boardWeek: (game, count) => `‘${game}’ 이번 주 순위표: 플레이어 ${num(count)}명.`,
		boardAllTime: (game, count) => `‘${game}’ 전체 기간 순위표: 플레이어 ${num(count)}명.`,
		rowStreak: (rank, name, streak) => `${num(rank)}위: ${name}. 연속 기록: ${num(streak)}일.`,
		rowStreakMine: (rank, name, streak) =>
			`${num(rank)}위: ${name}(나). 연속 기록: ${num(streak)}일.`,
		rowScore: (rank, name, correct, total) =>
			`${num(rank)}위: ${name}. 점수: ${num(total)}문제 중 ${num(correct)}문제.`,
		rowScoreMine: (rank, name, correct, total) =>
			`${num(rank)}위: ${name}(나). 점수: ${num(total)}문제 중 ${num(correct)}문제.`,
		rowTimed: (rank, name, correct, total, time) =>
			`${num(rank)}위: ${name}. 점수: ${num(total)}문제 중 ${num(correct)}문제. 시간: ${time}.`,
		rowTimedMine: (rank, name, correct, total, time) =>
			`${num(rank)}위: ${name}(나). 점수: ${num(total)}문제 중 ${num(correct)}문제. 시간: ${time}.`
	}
};
