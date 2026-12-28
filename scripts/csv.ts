// Reading a CSV file: fields may be quoted, and a quoted field may hold commas and line breaks.

/** The rows of a CSV file, each a list of its fields. */
export function parse(csv: string): string[][] {
	const rows: string[][] = [];
	let row: string[] = [];
	let field = '';
	let quoted = false;
	for (let i = 0; i < csv.length; i++) {
		const c = csv[i];
		if (quoted) {
			if (c !== '"') field += c;
			else if (csv[i + 1] === '"') field += csv[i++];
			else quoted = false;
		} else if (c === '"') quoted = true;
		else if (c === ',') {
			row.push(field);
			field = '';
		} else if (c === '\n') {
			row.push(field);
			rows.push(row);
			row = [];
			field = '';
		} else if (c !== '\r') field += c;
	}
	if (field || row.length) rows.push([...row, field]);
	return rows;
}
