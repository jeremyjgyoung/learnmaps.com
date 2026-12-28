// Fetches the flag of each unit of a land from Wikimedia Commons and writes it as a small
// picture in static/state-flags/<unit>.webp. Run with `pnpm land:flags <id>`.
//
// The drawings on Commons are exact but heavy: a coat of arms can run to half a megabyte.
// A card shows a flag a few dozen pixels wide, so each is drawn once at WIDTH pixels,
// which is sharp on any screen at the sizes the app uses. The flags keep their own shapes.
// Which file is a unit's flag is in the land's build file (./lands/<id>.ts); a unit with
// none there has no flag.
import { mkdirSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import { landOf, outFolder } from './land-shapes.ts';

const API = 'https://commons.wikimedia.org/w/api.php';
const WIDTH = 480;
// The licences a flag may come under with nothing asked in return. Anything else stops
// the script: someone must read the terms and credit the flag on the Sources page.
const FREE = ['Public domain', 'CC0', 'Copyrighted free use'];

const headers = { 'User-Agent': 'learn-maps-build' };
const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const out = join(root, 'static/state-flags');

const id = process.argv[2];
if (!id) throw new Error('Which land? pnpm land:flags mexico');
const { info, table, build } = await landOf(id);
const flagged = table.units.flatMap((unit) => {
	const file = build.flags?.[unit.code];
	return file ? [{ unit, file }] : [];
});

type Page = {
	title: string;
	imageinfo?: {
		url: string;
		extmetadata?: { LicenseShortName?: { value: string } };
	}[];
};
type File = { url: string; licence: string };

/** Where each file is kept and the licence it is under, by the title asked for. */
async function look(titles: string[]): Promise<Map<string, File>> {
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
		query: {
			normalized?: { from: string; to: string }[];
			redirects?: { from: string; to: string }[];
			pages: Record<string, Page>;
		};
	};
	// A file that has moved, or whose title Commons writes another way, answers under
	// the new title.
	const asked = new Map<string, string>();
	for (const { from, to } of found.normalized ?? []) asked.set(to, from);
	for (const { from, to } of found.redirects ?? []) asked.set(to, asked.get(from) ?? from);
	const files = new Map<string, File>();
	for (const page of Object.values(found.pages)) {
		const picture = page.imageinfo?.[0];
		if (!picture) throw new Error(`Commons has no ${page.title}`);
		files.set((asked.get(page.title) ?? page.title).replace(/^File:/, ''), {
			url: picture.url,
			licence: picture.extmetadata?.LicenseShortName?.value ?? 'unknown'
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

const files = new Map<string, File>();
// The API answers for 50 titles at most in one go; half that keeps the address short.
for (let i = 0; i < flagged.length; i += 25) {
	const found = await look(flagged.slice(i, i + 25).map((f) => f.file));
	for (const [title, file] of found) files.set(title, file);
}

const unfree = flagged.flatMap(({ unit, file }) => {
	const licence = files.get(file)?.licence ?? 'missing';
	return FREE.includes(licence) ? [] : [`${unit.name}: ${licence}`];
});
if (unfree.length) throw new Error(`Flags not free to use as they are: ${unfree.join(', ')}`);

// Start without the land's old flags, so a flag that is dropped loses its file too.
mkdirSync(out, { recursive: true });
for (const file of readdirSync(out)) {
	if (file.startsWith(`${info.prefix}-`)) rmSync(join(out, file));
}

const sizes: Record<string, [width: number, height: number]> = {};
let bytes = 0;

for (const { unit, file } of flagged) {
	const drawing = await download(files.get(file)!.url, unit.name);

	// Draw at twice the width and scale down: the fine lines of a seal come out smoother.
	// A drawing says how big it is at 72 dots to the inch, and they differ a hundredfold.
	const { width } = await sharp(drawing).metadata();
	const density = Math.max(8, Math.min(2400, (72 * 2 * WIDTH) / width));
	const { data, info: drawn } = await sharp(drawing, { density })
		.resize({ width: WIDTH })
		.webp({ quality: 80, effort: 6 })
		.toBuffer({ resolveWithObject: true });

	writeFileSync(join(out, `${unit.id}.webp`), data);
	sizes[unit.id] = [drawn.width, drawn.height];
	bytes += data.length;
}

writeFileSync(join(outFolder(id), 'flags.json'), JSON.stringify(sizes, null, '\t') + '\n');
console.log(`${flagged.length} flags of ${id}, ${Math.round(bytes / 1024)} kB`);
