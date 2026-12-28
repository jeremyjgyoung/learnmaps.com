// Fetching the files the build scripts read. Every one is a file anyone can download
// without a key; the scripts say who they are with a plain name and nothing else.

const headers = { 'User-Agent': 'learn-maps-build' };

/** A file, or null when the publisher has none at that address. */
export async function get(url: string): Promise<Response | null> {
	const response = await fetch(url, { headers });
	if (response.status === 404) return null;
	if (!response.ok) throw new Error(`${url}: ${response.status} ${response.statusText}`);
	return response;
}

export async function text(url: string): Promise<string> {
	const response = await get(url);
	if (!response) throw new Error(`${url}: not found`);
	return response.text();
}

export async function bytes(url: string): Promise<Buffer> {
	const response = await get(url);
	if (!response) throw new Error(`${url}: not found`);
	return Buffer.from(await response.arrayBuffer());
}

/** A zip archive, which some publishers answer a wrong address with a web page instead of. */
export async function archive(url: string): Promise<Buffer> {
	const found = await bytes(url);
	if (found.readUInt32LE(0) !== 0x04034b50) throw new Error(`${url}: not a zip archive`);
	return found;
}
