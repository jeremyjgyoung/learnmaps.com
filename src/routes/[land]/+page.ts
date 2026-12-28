import { LANDS } from '#lib/data/lands/index.ts';

// Every land has this page.
export const entries = () => LANDS.map((l) => ({ land: l.id }));
