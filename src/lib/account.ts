// What the account server says, shared by the server that writes it and the browser that
// reads it, so one cannot change without the other.

/**
 * off: no database, so no accounts at all.
 * no-sign-in: accounts exist, but Google sign-in is not set up.
 * on: someone can sign in.
 */
export type AccountsMode = 'off' | 'no-sign-in' | 'on';

export type Picture = 'photo' | 'character';

/** How someone appears on the leaderboards, and whether they do. */
export type Profile = {
	name: string;
	picture: Picture;
	character: string;
	onBoard: boolean;
	/** Whether they have answered "Join the leaderboard?". */
	asked: boolean;
};

export type AccountUser = {
	/** Not the account's own id: a short public one, the same as on the leaderboards. */
	id: string;
	email: string;
	/** The name Google gave. Empty when it gave none. */
	name: string;
	/** Their Google picture, when they have one. */
	image: string | null;
};

/** What GET /api/account answers. */
export type AccountAnswer = {
	accounts: AccountsMode;
	user: AccountUser | null;
	profile: Profile | null;
};

/** What PUT /api/profile takes. */
export type ProfileChange = Pick<Profile, 'name' | 'picture' | 'character' | 'onBoard'>;

/** One line of a leaderboard. */
export type BoardRow = {
	rank: number;
	/** The player's public id, so a browser can find its own line. */
	id: string;
	name: string;
	picture: Picture;
	character: string;
	image: string | null;
	/** Answers right first time, out of `total`, and how long the round took. */
	right?: number;
	total?: number;
	seconds?: number;
	/** Days in a row, on the streaks board. */
	streak?: number;
};

export type BoardKind = 'today' | 'streaks' | 'game';
export type BoardSpan = 'week' | 'all';

/** What GET /api/boards answers. */
export type BoardAnswer = {
	rows: BoardRow[];
	/** How many players are on this board in all. */
	players: number;
	/** The asker's own line, when they are signed in, on the board and have a score. */
	me: BoardRow | null;
};

/** What POST /api/scores takes. */
export type ScoreSent = {
	kind: 'daily' | 'ranked';
	game: string;
	/** The day played, for a daily round: "2026-12-28" in the player's own time. */
	day?: string;
	right: number;
	total: number;
	seconds: number;
};

/** What POST /api/scores answers. */
export type ScoreAnswer = {
	/** Whether this score is now the one on the board: a first go, or a new best. */
	kept: boolean;
	/** Days in a row, after a daily round. */
	streak?: number;
};
