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
	figuresIntro: 'were downloaded from the agencies of the United States that publish them',
	figuresLicence: 'Works of the national government are in the public domain.',
	figuresNote:
		'Learn Maps works out four of them from the others: how crowded a state is, its growth since 2020, the share of it that is water, and its output for each person. The temperature and the rain and snow are averages of 30 years. The descriptions of the states are its own.',
	groups: STATE_GROUPS,
	layers: STATE_LAYERS
};
