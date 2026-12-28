// Where the figures of Spain's communities come from: Eurostat's regional statistics,
// which anyone can read without a key. Its regions of the second level are exactly the
// 17 autonomous communities and the two autonomous cities.
import { regionalFigures } from '../eurostat.ts';
import type { Fetch } from './types.ts';

// Eurostat's region (NUTS level 2) by the unit's code.
const REGIONS: Record<string, string> = {
	GA: 'ES11',
	AS: 'ES12',
	CB: 'ES13',
	PV: 'ES21',
	NC: 'ES22',
	RI: 'ES23',
	AR: 'ES24',
	MD: 'ES30',
	CL: 'ES41',
	CM: 'ES42',
	EX: 'ES43',
	CT: 'ES51',
	VC: 'ES52',
	IB: 'ES53',
	AN: 'ES61',
	MC: 'ES62',
	CE: 'ES63',
	ML: 'ES64',
	CN: 'ES70'
};

export const figures: Fetch = (units) =>
	regionalFigures(units, Object.fromEntries(units.map((u) => [u.code, [REGIONS[u.code]]])));
