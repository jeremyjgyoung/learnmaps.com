// Where the figures of Italy's regions come from: Eurostat's regional statistics, which
// anyone can read without a key. Its regions of the second level are Italy's regions,
// but for one: it counts Trentino-Alto Adige as two, the provinces of Bolzano and Trento.
// Where the region's figure follows exactly from the two provinces' (a sum, or a share of
// a sum), it is worked out (../eurostat.ts). Where it does not, the region has no figure.
import { regionalFigures } from '../eurostat.ts';
import type { Fetch } from './types.ts';

// Eurostat's regions (NUTS level 2) by the unit's code.
const REGIONS: Record<string, readonly string[]> = {
	'21': ['ITC1'],
	'23': ['ITC2'],
	'42': ['ITC3'],
	'25': ['ITC4'],
	'32': ['ITH1', 'ITH2'],
	'34': ['ITH3'],
	'36': ['ITH4'],
	'45': ['ITH5'],
	'52': ['ITI1'],
	'55': ['ITI2'],
	'57': ['ITI3'],
	'62': ['ITI4'],
	'65': ['ITF1'],
	'67': ['ITF2'],
	'72': ['ITF3'],
	'75': ['ITF4'],
	'77': ['ITF5'],
	'78': ['ITF6'],
	'82': ['ITG1'],
	'88': ['ITG2']
};

export const figures: Fetch = (units) => regionalFigures(units, REGIONS);
