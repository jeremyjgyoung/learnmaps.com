// Reading a zip archive: enough of the format for the archives the build scripts fetch
// (no encryption, no archives over 4 GB).
import { inflateRawSync } from 'node:zlib';

const END = 0x06054b50;
const ENTRY = 0x02014b50;

/** The files in a zip archive by name, each unpacked when it is asked for. */
export function unzip(zip: Buffer): Map<string, () => Buffer> {
	// The list of files is at the end, behind a comment of unknown length.
	let end = zip.length - 22;
	while (end >= 0 && zip.readUInt32LE(end) !== END) end--;
	if (end < 0) throw new Error('Not a zip archive');

	const files = new Map<string, () => Buffer>();
	let at = zip.readUInt32LE(end + 16);
	for (let i = zip.readUInt16LE(end + 10); i > 0; i--) {
		if (zip.readUInt32LE(at) !== ENTRY) throw new Error('Damaged zip archive');
		const method = zip.readUInt16LE(at + 10);
		const size = zip.readUInt32LE(at + 20);
		const nameLength = zip.readUInt16LE(at + 28);
		const local = zip.readUInt32LE(at + 42);
		const name = zip.toString('utf8', at + 46, at + 46 + nameLength);
		files.set(name, () => {
			// The file's own header repeats the name and may carry extra fields of its own.
			const start = local + 30 + zip.readUInt16LE(local + 26) + zip.readUInt16LE(local + 28);
			const packed = zip.subarray(start, start + size);
			if (method === 0) return packed;
			if (method === 8) return inflateRawSync(packed);
			throw new Error(`${name}: packed in a way this reader does not know (${method})`);
		});
		at += 46 + nameLength + zip.readUInt16LE(at + 30) + zip.readUInt16LE(at + 32);
	}
	return files;
}
