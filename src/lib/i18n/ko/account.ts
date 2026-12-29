import { num } from '../format.ts';
import type { Messages } from '../index.ts';
import { join } from './particles.ts';

export const account: Messages['account'] = {
	common: {
		profile: '내 프로필',
		signIn: '로그인',
		signOut: '로그아웃',
		leaderboard: '순위표',
		notNow: '나중에',
		number: (n) => num(n)
	},

	button: {
		label: (name) => `내 프로필: ${name}`
	},

	page: {
		kicker: '계정',
		offTitle: '아직 계정을 쓸 수 없습니다',
		offText:
			'이 사이트에는 아직 계정 기능이 없습니다. 학습 기록은 지금까지와 같이 이 브라우저에 저장됩니다.',
		backToMap: '지도로 돌아가기',
		checking: '로그인 상태를 확인하고 있습니다…',
		noConnection: '연결 없음',
		unreachable: '계정에 연결할 수 없습니다. 학습 기록은 이 브라우저에 안전하게 남아 있습니다.',
		tryAgain: '다시 시도',
		signedInAs: (email) => `${email} 계정으로 로그인함`,
		saveFailed: '이번에는 학습 기록을 저장하지 못했습니다. 자동으로 다시 시도합니다.',
		savedAt: (time) => `${time}에 학습 기록을 계정에 저장했습니다.`,
		saving: '학습 기록을 계정에 저장하고 있습니다…',
		onBoard: '순위표에 참가',
		onBoardYes: '순위표에 내 이름, 프로필 이미지, 점수가 나옵니다.',
		onBoardNo: '꺼짐. 다른 사람에게 내 이름과 점수가 보이지 않습니다.',
		save: '저장',
		saved: '저장했습니다.',
		seeLeaderboard: '순위표 보기',
		deleteTitle: '계정 삭제',
		deleteText:
			'로그인 정보, 프로필, 모든 점수, 계정에 있는 학습 기록 사본을 삭제합니다. 이 작업은 되돌릴 수 없습니다. 이 브라우저에 있는 학습 기록은 이 브라우저에 남습니다.',
		deleteAsk: '모두 영구적으로 삭제하고 싶나요?',
		deleteYes: '예, 삭제',
		deleteNo: '그대로 두기',
		deleteButton: '계정 삭제…',
		free: '무료 · 선택 사항',
		saveTitle: '학습 기록 저장',
		saveText:
			'로그인하면 배운 내용을 모든 기기에서 이어서 쓸 수 있습니다. 원하면 순위표에 점수를 올릴 수도 있습니다. 이 사이트의 모든 부분은 계정 없이 쓸 수 있습니다.',
		places: '나라·지역',
		inReview: '복습',
		streak: '연속 기록',
		holds: '지금 이 브라우저에 있는 학습 기록입니다. 로그인하면 계정에 들어갑니다.',
		signInFailed: '로그인이 끝나지 않았습니다. 다시 시도하세요.',
		withGoogle: 'Google로 계속하기',
		keeps:
			'로그인하면 이 사이트는 Google 이름, 이메일 주소, 프로필 이미지, 학습 기록을 보관합니다.',
		whatIsKept: '보관하는 정보와 삭제 방법',
		terms: '이용약관'
	},

	profile: {
		nameLabel: '순위표에 쓸 이름',
		nameNote: '성을 뺀 이름이나 별명을 쓰세요. 다른 사람에게 보입니다.',
		name: {
			short: (n) => `${num(n)}자 이상 쓰세요.`,
			long: (n) => `최대 ${num(n)}자까지 쓰세요.`,
			letters: '글자, 숫자, 띄어쓰기만 쓰세요.',
			empty: '글자나 숫자를 하나 이상 쓰세요.',
			rude: '다른 이름을 고르세요.'
		},
		picture: '프로필 이미지',
		animal: '동물',
		photo: '사진',
		fromGoogle: 'Google 사진',
		learntMeans: '어느 곳의 정답 수가 오답 수와 같거나 더 많으면 그곳을 익힌 것입니다.'
	},

	join: {
		kicker: '로그인됨 · 학습 기록 저장됨',
		title: '순위표에 참가하고 싶나요?',
		text: '참가하면 순위표에 오늘의 게임 점수, 연속 기록, 가장 좋은 순위전 결과가 나옵니다. 이 이름과 이 프로필 이미지가 함께 나옵니다. 나에 대한 다른 정보는 나오지 않습니다.',
		yes: '순위표에 참가하기',
		change: { before: '이 설정은 ', link: '내 프로필', after: '에서 언제든지 바꿀 수 있습니다.' }
	},

	animals: {
		yours: (n, total) => `내 동물 · ${num(n)}/${num(total)}`,
		locked: (n) => `잠김 · ${num(n)}마리 남음`,
		titled: (animal, home) => `${animal}, ${home}`,
		from: (animal, home) => `${animal}, ${home}의 동물`,
		lockedLabel: (animal) => `${animal}, 잠김`,
		heading: (animal, home) => `${animal} · ${home}.`,
		how: {
			start: '처음부터 열려 있음',
			learn: (home) => `${home} 익히기`,
			play: {
				places: '나라의 위치 게임 마치기',
				looks: '모양이나 국기 게임 마치기',
				capitals: '수도 게임 마치기',
				figures: '통계 게임 마치기',
				lands: '한 나라의 주나 성 등을 묻는 게임 마치기'
			},
			daily: '오늘의 게임 하기',
			streak: (n) => `오늘의 게임을 ${num(n)}일 연속으로 하기`,
			perfect: (n) => `${num(n)}문제 이상인 라운드에서 모든 문제를 첫 시도에 맞히기`,
			review: '복습 라운드 마치기',
			night: '밤에 라운드 마치기',
			december: '12월에 라운드 마치기',
			known: (n) => `${num(n)}곳 익히기`
		},
		why: {
			start: '처음부터 열려 있습니다.',
			learn: (home) => `${join(home, '을/를')} 익혔습니다.`,
			play: {
				places: '나라의 위치 게임을 마쳤습니다.',
				looks: '모양이나 국기 게임을 마쳤습니다.',
				capitals: '수도 게임을 마쳤습니다.',
				figures: '통계 게임을 마쳤습니다.',
				lands: '한 나라의 주나 성 등을 묻는 게임을 마쳤습니다.'
			},
			daily: '오늘의 게임을 했습니다.',
			streak: (n) => `오늘의 게임을 ${num(n)}일 연속으로 했습니다.`,
			perfect: '한 라운드의 모든 문제를 첫 시도에 맞혔습니다.',
			review: '복습 라운드를 마쳤습니다.',
			night: '밤에 라운드를 마쳤습니다.',
			december: '12월에 라운드를 마쳤습니다.',
			known: (n) => `${num(n)}곳을 익혔습니다.`
		},
		unlocked: '새 동물 잠금 해제',
		unlockedMore: (n) => `새 동물 잠금 해제 · ${num(n)}마리 더 있음`,
		use: (animal) => `${join(animal, '을/를')} 프로필 이미지로 쓰기`,
		next: '다음 동물',
		continue: '계속',
		signInToUse: {
			before: '',
			link: '로그인',
			after: '하면 순위표에서 프로필 이미지로 쓸 수 있습니다.'
		},
		seeAll: '내 동물 모두 보기'
	},

	leaderboard: {
		title: '순위표',
		kicker: '플레이 · 순위표',
		shareTitle: 'Learn Maps 순위표',
		share: '공유',
		off: '이 사이트에는 아직 순위표가 없습니다. 점수와 연속 기록은 이 브라우저에 보관됩니다.',
		chooseGame: '게임 고르기',
		whichBoard: '순위표 종류',
		tabs: { today: '오늘', streaks: '연속 기록', game: '게임' },
		// The name of a game can end in "?", so it stands in quotes and not before a full stop.
		dayGame: (day, game) => `${num(day)}회 게임은 ‘${game}’입니다.`,
		sameRound: '모든 플레이어에게 같은 라운드가 나옵니다. 첫 시도가 점수에 들어갑니다.',
		playToday: '오늘의 게임 하기',
		streaksNote:
			'연속 기록은 플레이어가 오늘의 게임을 연속으로 한 날의 수입니다. 이 순위표에는 지금 이어지고 있는 연속 기록만 나옵니다.',
		game: '게임',
		whichScores: '점수 기간',
		thisWeek: '이번 주',
		allTime: '전체 기간',
		playRound: '순위전 하기',
		loading: '순위표를 불러오고 있습니다…',
		failed: '순위표를 불러오지 못했습니다. 연결을 확인하세요. 그다음 다시 시도하세요.',
		empty: '이 순위표에는 아직 아무도 없습니다. 첫 번째 플레이어가 되세요.',
		rank: (n) => num(n),
		you: (name) => `${name}(나)`,
		score: (correct, total) => `${num(correct)}/${num(total)}`,
		days: (n) => `${num(n)}일`,
		players: (n) => `이 순위표에 플레이어 ${num(n)}명이 있습니다.`,
		signInNote: {
			before: '',
			link: '로그인',
			after: '하면 학습 기록을 저장하고 여기에 점수를 올릴 수 있습니다.'
		},
		notOn: '순위표에 참가하지 않았으므로 다른 사람에게 내 점수가 보이지 않습니다.',
		joinIt: '순위표에 참가하기',
		rules:
			'순위는 첫 시도에 맞힌 문제 수로 정하고, 그다음 시간으로 정합니다. 각 플레이어의 점수는 그 플레이어의 브라우저가 보냅니다.'
	},

	policy: {
		contact: '연락처:',
		mayUpdate: '운영자는 이 페이지를 바꿀 수 있습니다. 맨 위의 날짜는 최신 버전의 날짜입니다.'
	},

	privacy: {
		title: '개인정보 보호',
		intro: (date) =>
			`이 페이지는 Learn Maps가 수집하는 정보, 그 정보를 쓰는 방법, 삭제하는 방법을 설명합니다. 마지막 업데이트: ${date}.`,
		collectTitle: '수집하는 정보',
		collect: {
			browser: '계정이 없으면 학습 기록과 설정은 내 기기의 브라우저에 저장됩니다.',
			google: 'Google로 로그인하면 운영자는 이름, 이메일 주소, 프로필 이미지를 받습니다.',
			progress:
				'계정이 있으면 운영자는 학습 기록, 그리고 오늘의 게임과 순위전의 점수도 저장합니다. 여러 기기에서 쓸 수 있게 하려는 것입니다.',
			board: '순위표에 참가하면 운영자는 순위표에 쓰려고 고른 이름과 프로필 이미지를 저장합니다.',
			technical:
				'운영자는 기본적인 기술 데이터와 이용 데이터를 기록합니다. 예를 들어 IP 주소, 브라우저, 본 페이지입니다.'
		},
		useTitle: '정보를 쓰는 방법',
		use: '운영자는 이 정보를 계정을 운영하고, 여러 기기의 학습 기록을 같게 유지하고, 순위표를 보여 주고, 사이트를 개선하는 데 씁니다. 운영자는 개인정보를 팔지 않습니다. 사이트 운영을 돕는 서비스 제공 업체가 운영자를 위해 개인정보를 처리합니다.',
		board:
			'순위표에 참가하기로 한 경우에만 순위표에 나옵니다. 그러면 다른 사람에게 내가 고른 이름과 프로필 이미지, 그리고 점수가 보입니다.',
		challenge:
			'도전 링크를 공유하면 링크 자체에 점수, 그리고 내가 쓴 이름과 동물이 들어갑니다. 링크를 가진 사람은 누구나 그 내용을 읽을 수 있습니다.',
		cookies:
			'이 사이트는 쿠키와 브라우저의 저장 공간을 씁니다. 예를 들어 로그인 상태를 유지하고 학습 기록을 저장하는 데 씁니다.',
		choicesTitle: '내가 할 수 있는 선택',
		choices: {
			before: '',
			link: '내 프로필',
			after:
				'에는 ‘계정 삭제’ 버튼이 있습니다. 이 버튼은 계정, 점수, 동기화된 학습 기록을 운영자의 데이터베이스에서 삭제합니다. 그 페이지에서 순위표 참가를 그만둘 수도 있습니다. 브라우저가 저장한 데이터를 삭제하려면 그 브라우저에서 이 사이트의 데이터를 지우세요.'
		}
	},

	terms: {
		title: '이용약관',
		intro: (date) =>
			`이 페이지는 Learn Maps를 이용하는 조건을 설명합니다. 마지막 업데이트: ${date}.`,
		usingTitle: '사이트 이용',
		about:
			'Learn Maps는 세계의 나라를 배우는 무료 사이트입니다. 레슨과 게임이 있습니다. 계정은 선택 사항입니다. 이 사이트를 이용하면 이 약관에 동의하는 것입니다.',
		doNot:
			'사이트를 망가뜨리거나 사이트에 지나친 부하를 주려고 하지 마세요. 다른 사람의 계정에 접근하려고 하지 마세요. 다른 사람의 이름과 점수를 대량으로 수집하려고 하지 마세요.',
		accountsTitle: '계정과 순위표',
		yours: {
			before:
				'로그인에는 Google을 씁니다. 계정은 본인만의 것입니다. 운영자가 저장하는 정보와 삭제하는 방법은 ',
			link: '개인정보 보호',
			after: ' 페이지에 있습니다.'
		},
		board:
			'순위표 참가 여부는 직접 정합니다. 직접 한 라운드의 점수만 보내세요. 운영자는 이름이나 점수를 숨기거나 계정을 삭제할 수 있습니다.',
		dataTitle: '지도와 통계',
		data: {
			before: '지도와 통계는 ',
			link: '출처와 라이선스',
			after:
				' 페이지에 있는 출처에서 가져왔습니다. 각 출처에는 자체 라이선스가 있습니다. 이 사이트는 학습용입니다. 내용이 오래되었거나 정확하지 않을 수 있습니다. 따라서 여행, 길 찾기, 공적인 일에는 이 사이트에 의존하지 마세요. 국경과 이름은 그 출처에 나온 대로 표시합니다.'
		},
		asIsTitle: '있는 그대로 제공',
		asIs: '운영자는 이 사이트를 있는 그대로, 보증 없이 제공합니다. 사이트는 바뀌거나, 한동안 쓸 수 없거나, 종료될 수 있습니다. 저장된 학습 기록과 점수를 잃을 수 있습니다.'
	},

	sources: {
		title: '출처',
		heading: '자료의 출처',
		intro:
			'Learn Maps는 직접 자료를 모으지 않습니다. 이 페이지는 자료를 모은 사람들을 밝힙니다. 각 출처의 라이선스도 알려 줍니다.',
		mapTitle: '지도',
		mapChanges:
			'Learn Maps는 지도를 한 가지 도법으로 다시 그리며, 남극 대륙은 표시하지 않습니다. 또 출처의 지도에서 나라에 포함된 일부 지역을 그 나라와 나누어 표시합니다. 면적은 Learn Maps가 이 지도에서 잽니다.',
		borders:
			'지도의 국경은 누가 그 땅을 지배하는지를 나타내며, 누구에게 권리가 있는지를 나타내지 않습니다. 따라서 지도에서 크림반도는 러시아에, 골란고원은 이스라엘에, 서사하라의 대부분은 모로코에 들어 있습니다.',
		countries:
			'197개국은 유엔 회원국 193개국, 유엔 옵서버 국가 2개국, 대만, 코소보입니다. 대만은 세계 지도에서 하나의 나라이므로, 중국의 성을 나타낸 지도에는 들어 있지 않습니다.',
		usaTitle: '미국',
		usaMap:
			'주 지도에서는 대부분의 미국 지도와 같이 알래스카주와 하와이주가 남서부 아래에 있습니다. 알래스카주는 다른 주보다 작게 줄여서 표시합니다. 4개 권역은 Census Bureau의 구분입니다.',
		physicalTitle: '땅과 물',
		physical:
			'Learn Maps는 가장 잘 알려진 지형 약 100곳을 씁니다. 그 윤곽을 단순하게 만들고 지도의 도법으로 다시 그립니다.',
		flagsTitle: '국기',
		figuresTitle: '통계',
		downloaded: (count) => ({
			before: `Learn Maps는 통계 ${num(count)}개를 모두 `,
			between:
				'에서 내려받았습니다. Our World in Data는 아래의 발행 기관에서 통계를 모으며, 자체 작업물을 ',
			after: ' 라이선스로 공유합니다.'
		}),
		downloadedOn: (count, date) => ({
			before: `Learn Maps는 ${date}에 통계 ${num(count)}개를 모두 `,
			between:
				'에서 내려받았습니다. Our World in Data는 아래의 발행 기관에서 통계를 모으며, 자체 작업물을 ',
			after: ' 라이선스로 공유합니다.'
		}),
		credit: {
			some: (cite) => ({ before: `${cite} – 가공: `, after: '' }),
			minor: (cite) => ({ before: `${cite} – 소폭 가공: `, after: '' }),
			major: (cite) => ({ before: `${cite} – 대폭 가공: `, after: '' })
		},
		firstTitle: '통계를 처음 발행한 기관',
		first:
			'Our World in Data는 그래프에 한 번이라도 쓴 저작물을 모두 목록에 올립니다. 아래 목록에는 이 사이트의 통계가 나온 저작물만 있습니다. 이 수치는 모두 2010년 이후의 것입니다.',
		protectedLand: (owner) =>
			`토지 중 보호 구역의 비율은 ${owner}의 자료에서 나옵니다. ${owner}의 허가 없이는 누구도 이 자료를 상업적으로 쓸 수 없습니다.`,
		landFigures: (count) => `이 사이트에는 통계 ${num(count)}개가 있습니다.`,
		landFiguresOn: (date) => `Learn Maps는 ${date}에 이 통계를 내려받았습니다.`,
		cited: (cite) => `${cite}.`,
		citedYear: (cite, year) => `${cite}, ${year}년.`,
		changesTitle: 'Learn Maps가 바꾸는 것',
		changes:
			'Learn Maps는 각 나라·지역의 최신 수치를 쓰고 그 수치를 반올림합니다. 나라·지역에 순위를 매기고 5단계 색으로 나눕니다. 발행 기관은 그 결과를 확인하거나 승인하지 않았습니다. 결과에 있는 잘못은 모두 Learn Maps의 잘못입니다.'
	},

	shared: {
		title: (correct, total, game) =>
			`‘${game}’에서 ${num(correct)}/${num(total)}보다 높은 점수를 받을 수 있나요?`,
		heading: (correct, total) => `${num(correct)}/${num(total)}보다 높은 점수를 받을 수 있나요?`,
		line: (name, correct, total, time) =>
			`${name}의 점수는 ${num(correct)}/${num(total)}, 시간은 ${time}입니다. 같은 라운드로 게임을 하세요.`,
		lineFriend: (correct, total, time) =>
			`친구의 점수는 ${num(correct)}/${num(total)}, 시간은 ${time}입니다. 같은 라운드로 게임을 하세요.`,
		kicker: (game) => `도전 · ${game}`,
		friend: '친구',
		score: (name, correct, total) => `${name} · ${num(correct)}/${num(total)}`,
		inTime: (time) => `시간 ${time} · 첫 시도 정답 기준`,
		same: (blurb, total) => `${blurb} 같은 ${num(total)}문제가 나옵니다. 계정은 필요 없습니다.`,
		play: '라운드 시작',
		allGames: '모든 게임 보기',
		aboutSite:
			'Learn Maps는 학습용 무료 세계 지도입니다. 각 나라의 국기, 수도, 통계를 볼 수 있습니다. 레슨과 게임도 있습니다.',
		countryIn: (continent) => `${continent} · 나라`,
		territoryIn: (continent) => `${continent} · 지역`,
		placeLine: (capital) =>
			`수도: ${capital}. 국기, 이웃 나라·지역, 통계는 지도에서 볼 수 있습니다.`,
		openOnMap: '지도에서 열기'
	},

	errors: {
		failed: '처리하지 못했습니다. 다시 시도하세요.',
		offline: '연결이 없습니다. 온라인 상태가 되면 다시 시도하세요.',
		signedOut: '로그아웃되었습니다. 로그인하세요. 그다음 다시 시도하세요.',
		tooMany: '요청이 너무 많았습니다. 잠시 뒤에 다시 시도하세요.',
		name: '다른 이름을 고르세요.',
		locked: (animal, how) => `${join(animal, '은/는')} 잠겨 있습니다. 잠금 해제 방법: ${how}.`
	}
};
