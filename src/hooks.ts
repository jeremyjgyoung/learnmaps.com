// Runs on the server and in the browser, before an address is matched to a page.

import type { Reroute } from '@sveltejs/kit/hooks';
import { split } from '#lib/i18n/locales.ts';

// A page has one file, whatever the language: /es/play is drawn by the page at /play.
// The address the visitor sees keeps its language, and the root layout reads it there.
export const reroute: Reroute = ({ url }) => split(url.pathname).path;
