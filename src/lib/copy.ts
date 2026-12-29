// Sharing is copying: the address goes on the clipboard, ready to paste anywhere. The
// device's own share sheet is kept for a browser that will not let a page copy.

/** What came of a go at sharing. Closing the share sheet is not a failure. */
export type Sent = 'copied' | 'shared' | 'closed' | 'failed';

/** Copies the words, or opens the share sheet with `sheet` where they cannot be copied. */
export async function copyOrShare(words: string, sheet: ShareData): Promise<Sent> {
	try {
		await navigator.clipboard.writeText(words);
		return 'copied';
	} catch {
		// No clipboard here (an old browser, or a page not served securely): try the sheet.
	}
	if (!navigator.share) return 'failed';
	try {
		await navigator.share(sheet);
		return 'shared';
	} catch (error) {
		return (error as Error).name === 'AbortError' ? 'closed' : 'failed';
	}
}
