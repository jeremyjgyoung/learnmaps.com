// Where a round is played, in words. Not in data/countries.ts: the scripts read that
// file too, and they have no messages.

import { continentName, isContinent } from '#lib/data/countries.ts';
import { m } from '#lib/i18n/index.ts';

/** What a round's "where" is called: a continent's name, or "Everywhere" for the world. */
export function scopeName(scope: string): string {
	return isContinent(scope) ? continentName(scope) : m.round.setup.everywhere;
}

/** A round's places in words, for the line that sums up its setup: "Europe · countries only". */
export function placesName(scope: string, territories: boolean): string {
	const { withTerritories, countriesOnly } = m.round.setup;
	return m.quiz.setup.summary(scopeName(scope), territories ? withTerritories : countriesOnly);
}
