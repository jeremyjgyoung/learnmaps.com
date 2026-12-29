import { list, num } from '../format.ts';
import type { Messages } from '../index.ts';
import { seat } from './atlas.ts';
import { join } from './particles.ts';

/** A score, written the same way everywhere: "3/5". */
const outOf = (right: number, total: number) => `${num(right)}/${num(total)}`;

/** The same score in a sentence: "5문제 중 3문제". */
const outOfQuestions = (right: number, total: number) => `${num(total)}문제 중 ${num(right)}문제`;

/** The score of a round, as a label with no full stop: "첫 시도 정답 3/5". */
const firstTry = (right: number, total: number) => `첫 시도 정답 ${outOf(right, total)}`;

/** The same, as a sentence. */
const firstTrySentence = (right: number, total: number) =>
	`${outOfQuestions(right, total)}를 첫 시도에 맞혔습니다.`;

/** How long the streak is, as a sentence. */
const streakIs = (days: number) => `연속 기록은 ${num(days)}일입니다.`;

const games = (n: number) => `게임 ${num(n)}개`;

/** A number of what Review asks about, with the counter of its kind. */
const amount = {
	place: (n: number) => `${num(n)}곳`,
	capital: (n: number) => `${num(n)}곳`,
	flag: (n: number) => `${num(n)}개`
};

// Review asks about countries and about the units of a land, so the words fit both.
const counted = {
	place: (n: number) => `위치 ${amount.place(n)}`,
	capital: (n: number) => `수도·주도 ${amount.capital(n)}`,
	flag: (n: number) => `국기 ${amount.flag(n)}`
};

type Due = readonly { skill: keyof typeof counted; n: number }[];

/** "위치 3곳, 수도·주도 2곳" */
const dueList = (due: Due) => list(due.map((d) => counted[d.skill](d.n)));

/** Added to the feedback when the map starts to show where the answer is. */
const withOutline = (feedback: string, outline: boolean) =>
	outline ? `${feedback} 깜박이는 윤곽을 찾으세요.` : feedback;

/** A score and a time: "친구는 0:52 만에 5문제 중 3문제를 맞혔습니다." */
const friendGot = (name: string, right: number, total: number, time: string) =>
	`${join(name || '친구', '은/는')} ${time} 만에 ${outOfQuestions(right, total)}를 맞혔습니다.`;

export const round: Messages['round'] = {
	settingUp: '라운드를 준비하고 있습니다…',

	score: {
		firstTry,
		ring: outOf,
		ringCaption: '첫 시도 정답',
		ringLabel: (value, total, caption) => `${num(total)}곳 중 ${num(value)}곳 ${caption}`
	},

	play: {
		seeResults: '결과 보기',
		next: '다음',
		progress: (answered, total, right) =>
			`${outOfQuestions(answered, total)}에 답했습니다. ${firstTrySentence(right, answered)}`
	},

	results: {
		complete: '라운드 완료',
		perfect: '모두 정답',
		accuracy: '정답률',
		percent: (share) => num(share, { style: 'percent', maximumFractionDigits: 0 }),
		time: '시간',
		missed: '다시 볼 문제',
		chose: (names) => `${join(list(names), '을/를')} 골랐습니다.`,
		askedForAnswer: '정답을 보았습니다.',
		notFirstTry: '첫 시도에 맞히지 못했습니다.',
		replayMissed: (n) => `오답 ${num(n)}문제만 다시 하기`,
		again: '다시 하기'
	},

	setup: {
		games: '게임',
		change: '라운드 설정',
		kept: '선택은 그대로 저장됩니다.',
		where: '범위',
		everywhere: '세계 전체',
		places: (n) => `${num(n)}곳`,
		whichPlaces: '포함할 곳',
		countriesOnly: '나라만',
		countriesOnlyDetail: '유엔 회원국, 유엔 옵서버 국가, 대만, 코소보',
		withTerritories: '지역 포함',
		addsSuchAs: (n, examples) => `${list(examples)} 등 지역 ${num(n)}곳을 더합니다.`,
		adds: (n, names) => `지역 ${num(n)}곳을 더합니다: ${list(names)}.`,
		noTerritories: '이 범위에는 지역이 없습니다.',
		length: (n) => num(n),
		all: '전체',
		detail: (detail) => `: ${detail}`
	},

	after: {
		playLeaderboardRound: '순위전 하기',
		countsForLeaderboard: '점수가 순위표에 반영됩니다.',
		leaderboardRound: '순위전',
		score: (right, total, time) => `${time} 만에 ${outOfQuestions(right, total)}를 맞혔습니다.`,
		sendToFriend: '친구에게 링크를 보내세요. 친구에게도 같은 문제가 나옵니다.',
		challengeFriend: '친구에게 도전 보내기',
		anotherLeaderboardRound: '순위전 한 번 더 하기',
		challenge: '도전',
		friendScore: friendGot,
		yourScore: (right, total, time) =>
			`나는 ${time} 만에 ${outOfQuestions(right, total)}를 맞혔습니다.`,
		youWin: '이겼습니다.',
		theyWin: '이번에는 친구가 이겼습니다.',
		tie: '비겼습니다.',
		sendScoreBack: '친구에게 내 점수 보내기',
		shareWords: (right, total, game) =>
			`Learn Maps의 ‘${game}’에서 내 점수는 ${outOf(right, total)}입니다. 더 높은 점수를 받을 수 있나요?`,
		todayKept: '오늘의 점수가 순위표에 있습니다.',
		bestThisWeek: '이번 주 최고 점수입니다.',
		seeLeaderboard: '순위표 보기',
		firstTryCounts: '오늘의 첫 시도만 반영됩니다.',
		notBest: '이번 주 최고 점수가 아닙니다. 이전 점수가 순위표에 그대로 남습니다.',
		notSent: '이 점수를 순위표에 보내지 못했습니다.',
		signIn: '로그인하고 점수를 순위표에 올리기'
	},

	daily: {
		kicker: (day) => `오늘의 게임 · ${num(day)}회`,
		streak: streakIs,
		tomorrow: (game) => `내일의 게임은 ‘${game}’입니다.`,
		share: '공유',
		linkCopied: '링크를 복사했습니다. 원하는 곳에 붙여 넣으세요.',
		resultCopied: '결과를 복사했습니다.',
		notCopied: '이 브라우저에서는 결과를 복사할 수 없습니다.',
		done: (right, total, days) =>
			`완료했습니다. ${firstTrySentence(right, total)} ${streakIs(days)}`,
		continueStreak: (about, days) => `${about} ${num(days)}일 연속 기록을 이어 가세요.`,
		result: (o) =>
			[
				`Learn Maps · ${num(o.day)}회 · ${o.game}`,
				`${o.squares} ${firstTry(o.right, o.total)}`,
				`연속 기록: ${num(o.streak)}일`
			].join('\n'),
		today: '오늘',
		todayDone: '오늘 · 완료'
	},

	share: {
		button: '공유',
		copied: '링크를 복사했습니다.',
		notCopied: '이 브라우저에서는 링크를 복사할 수 없습니다.',

		cards: {
			site: {
				kicker: (n) => `지도책 · 레슨 · ${games(n)}`,
				title: '지도로 배우는 세계',
				line: '각 나라의 국기, 수도, 통계를 보고 실력을 확인하세요.'
			},
			play: {
				kicker: (n) => `플레이 · ${games(n)}`,
				title: '게임 고르기',
				line: '국기, 수도, 국경, 모양 게임과 날마다 새로운 게임이 있습니다.'
			},
			pages: {
				learn: {
					kicker: '배우기',
					title: '나라 배우기',
					line: '대륙을 하나씩, 나라를 하나씩 배웁니다.'
				},
				review: {
					kicker: '플레이',
					title: '복습',
					line: '맞히지 못한 문제는 익힐 때까지 다시 나옵니다.'
				},
				leaderboard: {
					kicker: '플레이',
					title: '순위표',
					line: '오늘의 게임, 가장 긴 연속 기록, 각 게임의 최고 라운드입니다.'
				},
				compare: {
					kicker: '지도책',
					title: '두 가지 통계',
					line: '점 하나가 나라 하나입니다. 두 가지 통계로 점의 위치를 정합니다.'
				},
				trueSize: {
					kicker: '지도책',
					title: '실제 크기',
					line: '나라를 북쪽이나 남쪽으로 끌어서 얼마나 늘어나는지 보세요.'
				},
				projections: {
					kicker: '지도책',
					title: '도법',
					line: '같은 세계를 그리는 4가지 방법과, 각 방법에서 늘어나는 부분을 보세요.'
				},
				sources: {
					kicker: 'Learn Maps',
					title: '출처와 라이선스',
					line: '지도와 통계의 출처입니다.'
				},
				privacy: {
					kicker: 'Learn Maps',
					title: '개인정보 보호',
					line: '이 사이트가 저장하는 정보와 삭제하는 방법입니다.'
				},
				terms: {
					kicker: 'Learn Maps',
					title: '이용약관',
					line: '쉬운 말로 쓴 이 사이트의 이용 조건입니다.'
				}
			},
			atlasKicker: (group) => `지도책 · ${group}`,
			learnKicker: (n) => `배우기 · ${num(n)}개국`,
			learnLine: '나라를 하나씩 보고 실력을 확인하세요.',
			quizKicker: (quiz, n) => `${quiz} · ${num(n)}개국`,
			quizLine: '지도에서 각 나라를 찾거나, 강조 표시된 나라의 이름을 맞히세요.',
			gameKicker: (group) => `플레이 · ${group}`,
			landLearnKicker: (count, many) => `배우기 · ${num(count)}개 ${many}`,
			landLearnTitle: (many, the) => `${the}의 ${many}`,
			landLearnLine: (many) => `${join(many, '을/를')} 하나씩 보세요.`,
			landLine: (tagline) => `${tagline}입니다.`,
			countryKicker: (continent) => `${continent} · 나라`,
			territoryKicker: (continent) => `${continent} · 지역`,
			placeLine: (capital) =>
				`${capital ? `수도: ${capital}. ` : ''}국기, 이웃한 곳, 통계가 지도에 있습니다.`,
			scoreKicker: (game) => `${game || 'Learn Maps'} · 도전`,
			scoreTitle: (right, total) => `${join(outOf(right, total), '을/를')} 넘을 수 있나요?`,
			scoreTitleAt: (right, total, game) =>
				`${game ? `‘${game}’` : 'Learn Maps'}에서 ${outOf(right, total)}보다 높은 점수를 받을 수 있나요?`,
			scoreLine: (name, right, total, time) =>
				`${name || '친구'}의 점수: ${outOf(right, total)}, 시간: ${time}. 같은 문제로 게임을 하세요.`,
			scoreLinePlay: (name, right, total, time) =>
				`${friendGot(name, right, total, time)} 같은 라운드로 게임을 하세요.`
		}
	},

	review: {
		title: '복습',
		count: counted,
		link: (due) => `다시 볼 문제: ${dueList(due)}`,
		dueToday: (due) => `오늘 다시 볼 문제: ${dueList(due)}`,
		nothingDue: '오늘 다시 볼 문제가 없습니다',
		loading: '오늘 다시 나올 문제를 찾고 있습니다…',
		how: (gaps) =>
			'게임에서 첫 시도에 맞히지 못한 문제는 다음 날 복습에서 다시 나옵니다. ' +
			`첫 시도에 맞힐 때마다 더 나중에 다시 나옵니다. 간격은 차례로 ${list(gaps.map((g) => `${num(g)}일`))}입니다. ` +
			'그 뒤에는 아는 문제가 됩니다.',
		start: (skill, n, total) =>
			n < total
				? `시작: ${counted[skill](total)} 중 ${amount[skill](n)}`
				: `시작: ${counted[skill](n)}`,
		playGame: '게임 하기',
		later: '나중에 다시 나올 문제',
		tomorrow: (n) => `내일 ${num(n)}문제`,
		// The page counts 7 days from today here, and not the days of a calendar week.
		thisWeek: (n) => `일주일 안에 ${num(n)}문제`,
		afterThisWeek: (n) => `일주일이 지난 뒤 ${num(n)}문제`,
		doneKicker: '복습 · 완료',
		backToPlay: '플레이로 돌아가기',
		progress: (n, total) => `복습 · ${outOf(n, total)}`,
		quit: '그만하기',
		find: (name) => `${join(name, '을/를')} 찾으세요`,
		findHow: (one) =>
			`지도에서 ${join(one, '을/를')} 고르세요. 키보드로는 Tab 키를 눌러 이동하고, Enter 키를 눌러 고르세요.`,
		capitalOf: (name) => `${name}의 ${join(seat(name), '은/는')} 어디인가요?`,
		// Review asks about the flags of countries and territories only.
		whoseFlag: '어느 곳의 국기인가요?',
		flagAlt: '이름을 맞힐 국기',
		whichHighlighted: (one) => `강조 표시된 ${join(one, '은/는')} 어디인가요?`,

		feedback: {
			capital: (city, name) => `정답입니다. ${join(city, '은/는')} ${name}의 ${seat(name)}입니다.`,
			flag: (name) => `정답입니다. ${name}의 국기입니다.`,
			placeWithCapital: (name, capital) => `정답입니다. ${name}입니다. ${seat(name)}: ${capital}.`,
			place: (name) => `정답입니다. ${name}입니다.`,
			notThat: (name) => `${join(name, '은/는')} 정답이 아닙니다. 다시 답해 보세요.`,
			close: (chosen, target, outline) =>
				withOutline(
					`아깝습니다. 그곳은 ${chosen}입니다. ${join(target, '은/는')} 바로 이웃한 곳입니다.`,
					outline
				),
			notCorrect: (chosen, outline) =>
				withOutline(`정답이 아닙니다. 그곳은 ${chosen}입니다.`, outline)
		}
	},

	playPage: {
		title: '플레이',
		games,
		leaderboard: '순위표',
		heading: '게임을 고르세요',
		again: '다시 하기',
		land: (count, many, n) => `${num(count)}개 ${many} · ${games(n)}`
	},

	motion: {
		label: '움직임',
		levels: { smooth: '부드럽게', slow: '아주 느리게', off: '끄기' }
	},

	picker: {
		world: '세계',
		seen: (seen, total) => `${num(total)}곳 중 ${num(seen)}곳 학습`,
		topSeen: (top, seen, total) => `상위 ${num(top)}개국 · ${num(total)}곳 중 ${num(seen)}곳 학습`
	},

	related: {
		heading: '게임으로 확인하기'
	}
};
