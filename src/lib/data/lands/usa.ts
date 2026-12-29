// The United States as a land: its 50 states (../states.ts) and their figures
// (../state-layers.ts), in the shape every land has.
import { STATE_GROUPS, STATE_LAYERS } from '../state-layers.ts';
import { STATES, US_REGIONS } from '../states.ts';
import type { LandTable } from './types.ts';

export const TABLE: LandTable = {
	id: 'usa',
	regions: US_REGIONS,
	units: STATES.map((s) => ({ ...s, askCapital: true, shapes: true, jigsaw: true })),
	example: 'Ohio',
	pinWithin: 100,
	regionLabel: 'Region',
	joinedLabel: 'Became a state',
	figuresFrom: 'the Census Bureau and other agencies of the United States',
	figuresTitle: 'The figures of the states of the United States',
	figuresIntro: 'The figures come from the agencies of the United States that publish them.',
	figuresLicence: 'Works of the national government are in the public domain.',
	figuresNote:
		'Learn Maps calculates 4 of them from the others. These are How crowded, Growth since 2020, Water and Output per person. Temperature and Rain and snow are averages of 30 years. Learn Maps wrote the descriptions of the states.',
	groups: STATE_GROUPS,
	layers: STATE_LAYERS
};
