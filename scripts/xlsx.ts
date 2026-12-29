// Reading an Excel workbook (.xlsx): enough of the format for the tables the build
// scripts fetch. A workbook is a zip archive of XML: each sheet's cells, and one list of
// the texts they share.
import { unzip } from './zip.ts';

/** A row of a sheet: what each of its cells holds, by the cell's column ("A", "AB"). */
export type Row = Record<string, string>;

const unescape = (text: string) =>
	text
		.replace(/&lt;/g, '<')
		.replace(/&gt;/g, '>')
		.replace(/&quot;/g, '"')
		.replace(/&apos;/g, "'")
		.replace(/&#(\d+);/g, (_, code: string) => String.fromCodePoint(Number(code)))
		.replace(/&amp;/g, '&');

/** The text of one string: its runs joined, without the readings Japanese text carries. */
const plain = (xml: string) =>
	unescape(
		[...xml.replace(/<rPh[\s\S]*?<\/rPh>/g, '').matchAll(/<t[^>]*>([\s\S]*?)<\/t>/g)]
			.map((run) => run[1])
			.join('')
	);

/** The rows of a workbook's first sheet. An empty row is an empty record. */
export function firstSheet(workbook: Buffer): Row[] {
	const files = unzip(workbook);
	const read = (name: string) => files.get(name)?.().toString('utf8');
	const shared = [...(read('xl/sharedStrings.xml') ?? '').matchAll(/<si>([\s\S]*?)<\/si>/g)].map(
		(item) => plain(item[1])
	);
	const sheet = read('xl/worksheets/sheet1.xml');
	if (!sheet) throw new Error('A workbook with no first sheet');

	return [...sheet.matchAll(/<row [^>]*?(?:\/>|>([\s\S]*?)<\/row>)/g)].map((row) => {
		const cells: Row = {};
		const all = (row[1] ?? '').matchAll(/<c r="([A-Z]+)\d+"([^>]*?)(?:\/>|>([\s\S]*?)<\/c>)/g);
		for (const [, column, attributes, inner = ''] of all) {
			const value = /<v>([\s\S]*?)<\/v>/.exec(inner)?.[1];
			if (value === undefined) {
				// Text written into the cell itself.
				const own = plain(inner);
				if (own) cells[column] = own;
			} else {
				cells[column] = attributes.includes('t="s"') ? shared[Number(value)] : unescape(value);
			}
		}
		return cells;
	});
}
