// Who is signed in on this browser, and the calls that change it: sign in, sign out,
// save the profile, delete the account.
//
// The browser loads no auth library. The server says who is signed in (GET /api/account),
// and signing in is a trip to Google and back, started by one plain request.
//
// A browser nobody has signed in from never asks: a mark kept here says whether anyone
// may be signed in, and without it the answer is taken to be "signed out". On a build
// with no accounts (`__ACCOUNTS__`, vite.config.ts) nothing here sends anything at all.
import type { AccountAnswer, AccountUser, Profile, ProfileChange } from '#lib/account.ts';
import { CHARACTER } from '#lib/data/characters.ts';
import { m } from '#lib/i18n/index.ts';
import { nameFault } from '#lib/names.ts';
import { howTo } from '#lib/unlocks.ts';

export type AccountStatus =
	/** Not asked yet. */
	| 'unknown'
	/** This site has no accounts: progress is kept in this browser only. */
	| 'off'
	/** Accounts exist but Google sign-in is not set up. */
	| 'no-sign-in'
	| 'signed-out'
	| 'signed-in'
	/** The request failed: offline, most likely. */
	| 'unreachable';

/** Set when a sign-in starts, kept while someone is signed in, gone once they are not. */
const MARK = 'learn-maps:account';

function marked(): boolean {
	try {
		return localStorage.getItem(MARK) !== null;
	} catch {
		// Storage that cannot be read: ask, since asking is the only way to know.
		return true;
	}
}

function mark(on: boolean) {
	try {
		if (on) localStorage.setItem(MARK, '1');
		else localStorage.removeItem(MARK);
	} catch {
		// Without storage the next visit simply asks again.
	}
}

/** `message` is in the language of the page, ready to show. */
type Outcome = { ok: true } | { ok: false; message: string };

/**
 * Why the server would not save a profile. The server says why in English, so that is
 * not shown: the page works it out again from what it sent. The form sends nothing else
 * the server refuses, so a name that passes here means an animal that is still locked.
 */
function refusal(change: ProfileChange): string {
	if (nameFault(change.name)) return m.account.errors.name;
	const animal = CHARACTER[change.character];
	if (!animal || animal.unlock.by === 'start') return m.account.errors.failed;
	return m.account.errors.locked(animal.name, howTo(animal));
}

class Account {
	status = $state<AccountStatus>('unknown');
	user = $state<AccountUser | null>(null);
	profile = $state<Profile | null>(null);

	#asking: Promise<void> | null = null;

	/** Whether this build has accounts at all. */
	readonly exist: boolean = __ACCOUNTS__;

	get signedIn(): boolean {
		return this.status === 'signed-in';
	}

	/** Once per visit, from the layout. Asks the server only if someone may be signed in. */
	wake() {
		if (this.status !== 'unknown') return;
		if (!this.exist) this.status = 'off';
		else if (marked()) void this.refresh();
		else this.status = 'signed-out';
	}

	/** Ask the server who is signed in. Calls made while one is in flight share it. */
	refresh(): Promise<void> {
		if (!this.exist) {
			this.status = 'off';
			return Promise.resolve();
		}
		this.#asking ??= fetch('/api/account', { headers: { accept: 'application/json' } })
			.then(async (response) => {
				if (!response.ok) throw new Error(`account answered ${response.status}`);
				const { accounts, user, profile } = (await response.json()) as AccountAnswer;
				if (accounts !== 'on') {
					this.status = accounts;
					this.user = this.profile = null;
					return;
				}
				mark(user !== null);
				this.user = user;
				this.profile = user ? profile : null;
				this.status = user ? 'signed-in' : 'signed-out';
			})
			.catch(() => {
				this.status = 'unreachable';
			})
			.finally(() => {
				this.#asking = null;
			});
		return this.#asking;
	}

	/**
	 * Go to Google to sign in, and come back to `returnTo` (a path on this site). Makes
	 * the account on first use. A trip that fails comes back to the account page.
	 */
	async signIn(returnTo: string): Promise<Outcome> {
		try {
			const response = await fetch('/api/auth/sign-in/social', {
				method: 'POST',
				headers: { 'content-type': 'application/json' },
				body: JSON.stringify({
					provider: 'google',
					callbackURL: returnTo,
					errorCallbackURL: '/account',
					// Answer with Google's address instead of a redirect fetch cannot follow.
					disableRedirect: true
				})
			});
			if (!response.ok) return { ok: false, message: m.account.errors.failed };
			const { url } = (await response.json()) as { url?: string };
			if (!url) return { ok: false, message: m.account.errors.failed };
			// Coming back, this browser has to ask who is signed in.
			mark(true);
			location.assign(url);
			return { ok: true };
		} catch {
			return { ok: false, message: m.account.errors.offline };
		}
	}

	/** Sign out. Everything already saved in this browser stays. */
	async signOut(): Promise<void> {
		await fetch('/api/auth/sign-out', {
			method: 'POST',
			headers: { 'content-type': 'application/json' },
			body: '{}'
		}).catch(() => {});
		await this.refresh();
	}

	/** Save how the person appears on the leaderboards, and whether they do. */
	async saveProfile(change: ProfileChange): Promise<Outcome> {
		try {
			const response = await fetch('/api/profile', {
				method: 'PUT',
				headers: { 'content-type': 'application/json' },
				body: JSON.stringify(change)
			});
			if (response.status === 401) {
				await this.refresh();
				return { ok: false, message: m.account.errors.signedOut };
			}
			if (response.status === 429) return { ok: false, message: m.account.errors.tooMany };
			if (response.status === 400) return { ok: false, message: refusal(change) };
			if (!response.ok) return { ok: false, message: m.account.errors.failed };
			this.profile = ((await response.json()) as { profile: Profile }).profile;
			return { ok: true };
		} catch {
			return { ok: false, message: m.account.errors.offline };
		}
	}

	/**
	 * Delete the signed-in account and everything the server holds for it. Progress kept
	 * in this browser stays where it is.
	 */
	async remove(): Promise<Outcome> {
		try {
			const response = await fetch('/api/account', { method: 'DELETE' });
			if (!response.ok) return { ok: false, message: m.account.errors.failed };
		} catch {
			return { ok: false, message: m.account.errors.offline };
		}
		await this.refresh();
		return { ok: true };
	}
}

export const account = new Account();
