// How much the site moves, kept in this browser only. Until the learner chooses, it goes
// by what their device asks for: someone who has asked it for less motion gets none.
import { prefersReducedMotion } from 'svelte/motion';

/** The choices. Their names are with the words of the site: `m.round.motion.levels`. */
export const MOTIONS = ['smooth', 'slow', 'off'] as const;

export type MotionId = (typeof MOTIONS)[number];

const KEY = 'learn-maps:motion';
/** How many times longer everything takes when it is very slow. */
const SLOW = 8;

class Motion {
	#chosen = $state<MotionId | null>(null);
	#loaded = false;

	get level(): MotionId {
		return this.#chosen ?? (prefersReducedMotion.current ? 'off' : 'smooth');
	}

	/** What to multiply a movement's time by: 0 when there is to be no movement at all. */
	get scale(): number {
		return this.level === 'off' ? 0 : this.level === 'slow' ? SLOW : 1;
	}

	/** Read what was kept. Safe to call more than once. */
	load() {
		if (this.#loaded) return;
		this.#loaded = true;
		try {
			const saved = localStorage.getItem(KEY);
			if (MOTIONS.some((level) => level === saved)) this.#chosen = saved as MotionId;
		} catch {
			// Private mode: the device's own setting stands.
		}
	}

	choose(level: MotionId) {
		this.#loaded = true;
		this.#chosen = level;
		try {
			localStorage.setItem(KEY, level);
		} catch {
			// Storage full or unavailable: it is remembered for this visit only.
		}
	}
}

export const motion = new Motion();
