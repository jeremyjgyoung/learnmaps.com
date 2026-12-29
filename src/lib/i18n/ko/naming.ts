import { num } from '../format.ts';
import type { Messages } from '../index.ts';
import { join } from './particles.ts';

/** The hint for a name. A "letter" of a Korean name is a syllable: 글자. */
const startsWith = (first: string, letters: number, words: number) => {
	const start = `이름은 ${join(`‘${first}’`, '으로/로')} 시작합니다.`;
	return words > 1
		? `${start} 단어 ${num(words)}개, 모두 ${num(letters)}글자입니다.`
		: `${start} ${num(letters)}글자입니다.`;
};

/** What a screen reader is told about the score at the end. */
const youNamed = (named: number, total: number) =>
	`${num(total)}곳 중 ${num(named)}곳을 맞혔습니다.`;

export const naming: Messages['naming'] = {
	kicker: (game, choices) => `${game} · ${choices.join(', ')}`,
	kickerResults: (game, choices) => `${game} · ${choices.join(', ')} · 완료`,
	summary: (where, choices) => [where, ...choices].join(' · '),
	changeGame: '게임 설정 바꾸기',
	clock: (minutes, seconds) => `${num(minutes)}:${num(seconds, { minimumIntegerDigits: 2 })}`,

	setup: {
		about:
			'지도가 가득 찰 때까지 모든 나라·지역의 이름을 입력하세요. 지도에서 나라·지역을 고른 다음 그 이름을 입력하세요. 아래 설정으로 나라·지역의 순서, 입력할 내용, 라운드가 끝나는 조건을 바꿀 수 있습니다.',
		start: (n) => `시작: ${num(n)}곳`,
		noPlaces: '이 설정에 맞는 나라·지역이 없습니다',

		order: '나라·지역의 순서',
		orders: {
			pick: {
				name: '직접 고르기',
				detail: '지도에서 나라·지역을 고른 다음 그 이름을 입력하세요.'
			},
			any: {
				name: '순서 없이',
				detail: '이름을 아무 순서로나 입력하세요. 이름을 입력하면 지도에서 그곳에 색이 칠해집니다.'
			},
			next: {
				name: '한 곳씩',
				detail: '지도에 한 곳이 강조 표시되고, 그다음 곳이 이어서 표시됩니다.'
			},
			chain: {
				name: '이웃한 곳',
				detail: '완료한 곳과 이웃한 곳만 고를 수 있습니다. 섬은 마지막에 나옵니다.'
			},
			flag: {
				name: '국기 순서',
				detail: '국기가 나옵니다. 그곳의 이름을 맞히면 지도에서 그곳에 색이 칠해집니다.'
			}
		},

		what: '입력할 내용',
		whats: {
			country: { name: '이름', detail: '각 나라·지역의 이름을 입력하세요.' },
			capital: { name: '수도', detail: '각 나라·지역의 수도를 입력하세요.' }
		},

		which: '나라·지역 수',
		all: '전체',
		allDetail: (n) => `${num(n)}곳`,
		missed: '지난 라운드에서 놓친 곳',
		missedDetail: (n) =>
			`여기에 있는 나라·지역 중 지난 라운드에서 첫 시도에 맞히지 못한 ${num(n)}곳입니다.`,
		missedNone: '여기에는 놓친 곳이 없습니다.',

		typing: '입력 방법',
		typings: {
			list: {
				name: '목록 사용',
				detail: '입력한 글자와 일치하는 이름의 목록에서 고르세요.'
			},
			free: {
				name: '목록 없이',
				detail: '목록이 없습니다. 긴 이름은 한두 글자가 맞지 않아도 정답으로 인정합니다.'
			}
		},

		ends: '라운드가 끝나는 조건',
		endings: {
			none: {
				name: '제한 없음',
				detail: '지도가 가득 찰 때까지, 또는 라운드를 그만할 때까지 계속합니다.'
			},
			clock: {
				name: '시간제한 있음',
				detail: (time, n) => `이 ${num(n)}곳을 맞힐 시간은 ${time}입니다.`
			},
			lives: {
				name: (n) => `목숨 ${num(n)}개`,
				detail: (n) => `정답이 아닌 이름이 ${num(n)}개가 되면 라운드가 끝납니다.`,
				notWithAnyOrder: (order) => `‘${order}’에서는 쓸 수 없습니다.`
			}
		}
	},

	play: {
		quit: '그만하기',

		everyCountry: '모든 나라 이름 맞히기',
		everyPlace: '모든 나라·지역 이름 맞히기',
		everyCapital: '모든 수도 이름 맞히기',
		choosePlace: '나라·지역을 고른 다음 그 이름을 입력하세요.',
		whichCountry: '이곳은 어느 나라인가요?',
		whichPlace: '이곳은 어디인가요?',
		capitalOf: (place) => `${place}의 수도는 어디인가요?`,
		flagCountry: '어느 나라의 국기인가요?',
		flagPlace: '어느 곳의 국기인가요?',
		flagCapital: '이 국기를 쓰는 곳의 수도는 어디인가요?',
		flagAlt: '이름을 맞힐 국기',

		anyOrder: '이름을 아무 순서로나 입력하세요. 이름을 입력하면 지도에서 그곳에 색이 칠해집니다.',
		neighboursOpen: (n) => `${num(n)}곳을 고를 수 있습니다. 완료한 곳과 이웃한 곳입니다.`,
		placesRemain: (n) =>
			n === 1 ? `${num(n)}곳 남았습니다.` : `${num(n)}곳 남았습니다. 아무 곳에서나 시작하세요.`,

		typeCountry: '나라 이름 입력',
		typePlace: '나라·지역 이름 입력',
		typeCapital: '수도 이름 입력',

		correct: (name) => `정답입니다. ${name}입니다.`,
		correctCapital: (capital, place) =>
			`정답입니다. ${join(capital, '은/는')} ${place}의 수도입니다.`,
		notCorrect: (given) =>
			`정답이 아닙니다. 정답은 ${join(given, '이/가')} 아닙니다. 다시 답해 보세요.`,
		notCorrectTyped: (typed) =>
			`정답이 아닙니다. 정답은 ${join(`“${typed}”`, '이/가')} 아닙니다. 다시 답해 보세요.`,
		answerIs: (name) => `정답은 ${name}입니다.`,
		capitalIs: (capital, place) => `${place}의 수도는 ${capital}입니다.`,
		alreadyDone: (name) => `${join(name, '은/는')} 이미 완료한 곳입니다.`,
		capitalAlreadyDone: (capital, place) =>
			`${place}의 수도 ${join(capital, '은/는')} 이미 완료한 곳입니다.`,
		notInRound: (typed) => `${join(`“${typed}”`, '은/는')} 이 라운드에 없는 이름입니다.`,

		firstLetter: '첫 글자 보기',
		showAnswer: '정답 보기',

		named: (n, total) => `${num(total)}곳 중 ${num(n)}곳 맞힘`,
		shown: (n) => `${num(n)}곳 정답 봄`,
		timeLeft: (time) => `${time} 남음`,
		livesLeft: (n) => `목숨 ${num(n)}개 남음`
	},

	hints: {
		shown: startsWith,
		heard: (first, letters, words) => `힌트. ${startsWith(first, letters, words)}`
	},

	map: {
		capitals: '수도',
		places: '나라·지역',
		shown: '정답 봄',
		withHelp: '도움 받음',
		named: '맞힘',
		chosen: '고른 곳'
	},

	results: {
		titles: {
			perfect: '모두 정답',
			complete: '지도 완료',
			quit: '라운드 중단',
			time: '시간 종료',
			lives: '남은 목숨 없음'
		},
		heard: {
			perfect: (named, total) => `모두 정답입니다. ${youNamed(named, total)}`,
			complete: (named, total) => `지도를 완료했습니다. ${youNamed(named, total)}`,
			quit: (named, total) => `라운드를 중단했습니다. ${youNamed(named, total)}`,
			time: (named, total) => `남은 시간이 없습니다. ${youNamed(named, total)}`,
			lives: (named, total) => `남은 목숨이 없습니다. ${youNamed(named, total)}`
		},
		ring: '맞힘',
		firstTry: '첫 시도 정답',
		outOf: (n, total) => `${num(n)}/${num(total)}`,
		time: '시간',
		notNamed: (n) => `맞히지 못한 곳: ${num(n)}곳`,
		outlined: () => '지도에 윤곽이 표시됩니다. 윤곽 위에 포인터를 놓으면 이름이 나옵니다.',
		helped: (n) => `힌트를 보았거나, 오답 뒤에 맞혔거나, 정답을 본 곳: ${num(n)}곳`,
		capitalAndPlace: (capital, place) => `${capital}, ${place}`,
		playMissed: (n) => `놓친 ${num(n)}곳 다시 하기`,
		playAgain: '다시 하기'
	},

	landAndWater: {
		about:
			'이름을 보고 지도에서 지형을 찾거나, 강조 표시된 지형의 이름을 맞힙니다. 모든 지형의 이름을 입력할 수도 있습니다. 지도에는 같은 종류의 다른 지형도 나오므로, 가까이 있는 여러 강 중에서 정답인 강을 고릅니다.',
		startFeatures: (n) => `시작: ${num(n)}곳`,
		startQuestions: (n) => `시작: ${num(n)}문제`,

		where: '범위',
		everywhere: '세계 전체',
		what: '지형 종류',
		everything: '모든 지형',
		features: (n) => `${num(n)}곳`,
		noFeatures: '여기에는 지형 없음',
		howMany: '문제 수',

		mode: '답하는 방법',
		modes: {
			find: {
				name: '찾기',
				detail: '지형의 이름이 나옵니다. 지도에서 그 지형을 고르세요.'
			},
			name: {
				name: '이름 맞히기',
				detail: '지도에 지형 한 곳이 강조 표시됩니다. 그 이름을 고르세요.'
			},
			all: {
				name: '모두 맞히기',
				detail: '지형을 고른 다음 그 이름을 입력하세요. 모든 지형에 이름이 붙을 때까지 계속하세요.'
			}
		},

		question: (n, total, choices) => `문제 ${num(n)}/${num(total)} · ${choices.join(', ')}`,
		findHeading: (name) => `${join(name, '은/는')} 어디에 있나요?`,
		findLead: (kind) =>
			`종류: ${kind}. 지도에서 고르세요. 키보드로는 Tab 키를 눌러 이동하고, Enter 키를 눌러 고르세요.`,
		nameHeading: (kind) => `강조 표시된 ${kind}의 이름은 무엇인가요?`,
		whichKind: (kind) => `이 ${kind}의 이름은 무엇인가요?`,
		chooseFeature: '지형을 고른 다음 그 이름을 입력하세요.',
		featuresRemain: (n) =>
			n === 1
				? `지형 ${num(n)}곳이 남았습니다.`
				: `지형 ${num(n)}곳이 남았습니다. 아무 지형에서나 시작하세요.`,
		typeName: '이름 입력',

		findNotCorrect: (chosen) => `정답이 아닙니다. 그곳은 ${chosen}입니다. 다시 답해 보세요.`,
		findShown: (chosen, target) =>
			`정답이 아닙니다. 그곳은 ${chosen}입니다. 이제 지도에 ${join(target, '이/가')} 강조 표시됩니다.`,

		highlighted: () => '지도에 강조 표시됩니다.',
		highlightedAndNamed: () => '지도에 강조 표시되고 이름도 나옵니다.',

		preparing: '오늘의 게임을 준비하고 있습니다.'
	}
};
