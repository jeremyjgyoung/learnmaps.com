// Fetches the flag of each state from Wikimedia Commons and writes it as a small picture
// in static/state-flags/<id>.webp. Run with `pnpm usa:flags`.
//
// The drawings on Commons are exact but heavy: a state seal can run to half a megabyte,
// and the 50 flags to eight. A card shows a flag a few dozen pixels wide, so each is
// drawn once at WIDTH pixels, which is sharp on any screen at the sizes the app uses.
// Unlike the countries' flags these keep their own shapes: Ohio's is a pennant.
import { mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import { STATES } from '../src/lib/data/states.ts';

const API = 'https://commons.wikimedia.org/w/api.php';
const WIDTH = 480;
// The licences a flag may come under with nothing asked in return. Anything else stops
// the script: someone must read the terms and credit the flag on the Sources page.
const FREE = ['Public domain', 'CC0', 'Copyrighted free use'];
// The states whose flag file is not simply "Flag of <name>.svg".
const FILES: Record<string, string> = { Georgia: 'Flag of Georgia (U.S. state).svg' };

const headers = { 'User-Agent': 'learn-maps-build' };
const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const out = join(root, 'static/state-flags');

type Page = {
	title: string;
	imageinfo?: {
		url: string;
		extmetadata?: { LicenseShortName?: { value: string } };
	}[];
};

/** Where each file is kept and the licence it is under, by the title asked for. */
async function look(titles: string[]): Promise<Map<string, { url: string; licence: string }>> {
	const query = new URLSearchParams({
		action: 'query',
		format: 'json',
		prop: 'imageinfo',
		iiprop: 'url|extmetadata',
		iiextmetadatafilter: 'LicenseShortName',
		redirects: '1',
		titles: titles.map((t) => `File:${t}`).join('|')
	});
	const response = await fetch(`${API}?${query}`, { headers });
	if (!response.ok) throw new Error(`Commons: ${response.status} ${response.statusText}`);
	const { query: found } = (await response.json()) as {
		query: { redirects?: { from: string; to: string }[]; pages: Record<string, Page> };
	};
	// A file that has moved answers under its new title.
	const moved = new Map((found.redirects ?? []).map((r) => [r.to, r.from]));
	const files = new Map<string, { url: string; licence: string }>();
	for (const page of Object.values(found.pages)) {
		const info = page.imageinfo?.[0];
		if (!info) throw new Error(`Commons has no ${page.title}`);
		files.set((moved.get(page.title) ?? page.title).replace(/^File:/, ''), {
			url: info.url,
			licence: info.extmetadata?.LicenseShortName?.value ?? 'unknown'
		});
	}
	return files;
}

const wait = (seconds: number) => new Promise((done) => setTimeout(done, seconds * 1000));

/** One file, fetched slowly: Commons turns away a caller that asks for many at once. */
async function download(url: string, what: string): Promise<Buffer> {
	for (let attempt = 1; ; attempt++) {
		await wait(1);
		const response = await fetch(url, { headers });
		if (response.ok) return Buffer.from(await response.arrayBuffer());
		if (response.status !== 429 || attempt === 5) {
			throw new Error(`${what}: ${response.status} ${response.statusText}`);
		}
		// Asked to slow down: wait as long as it says, or longer each time.
		await wait(Number(response.headers.get('retry-after')) || attempt * 20);
	}
}

const titleOf = (name: string) => FILES[name] ?? `Flag of ${name}.svg`;

const files = new Map<string, { url: string; licence: string }>();
// The API answers for 50 titles at most in one go; half that keeps the address short.
for (let i = 0; i < STATES.length; i += 25) {
	const found = await look(STATES.slice(i, i + 25).map((s) => titleOf(s.name)));
	for (const [title, file] of found) files.set(title, file);
}

const unfree = STATES.flatMap((s) => {
	const licence = files.get(titleOf(s.name))?.licence ?? 'missing';
	return FREE.includes(licence) ? [] : [`${s.name}: ${licence}`];
});
if (unfree.length) throw new Error(`Flags not free to use as they are: ${unfree.join(', ')}`);

// Start empty, so a flag that is dropped loses its file too.
rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });

const sizes: Record<string, [width: number, height: number]> = {};
let bytes = 0;

for (const state of STATES) {
	const { url } = files.get(titleOf(state.name))!;
	const drawing = await download(url, state.name);

	// Draw at twice the width and scale down: the fine lines of a seal come out smoother.
	// A drawing says how big it is at 72 dots to the inch, and they differ a hundredfold.
	const { width } = await sharp(drawing).metadata();
	const density = Math.max(8, Math.min(2400, (72 * 2 * WIDTH) / width));
	const { data, info } = await sharp(drawing, { density })
		.resize({ width: WIDTH })
		.webp({ quality: 80, effort: 6 })
		.toBuffer({ resolveWithObject: true });

	writeFileSync(join(out, `${state.id}.webp`), data);
	sizes[state.id] = [info.width, info.height];
	bytes += data.length;
}

writeFileSync(
	join(root, 'src/lib/data/generated/lands/usa/flags.json'),
	JSON.stringify(sizes, null, '\t') + '\n'
);
console.log(`${STATES.length} flags, ${Math.round(bytes / 1024)} kB`);
