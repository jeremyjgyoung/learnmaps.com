// The list of pages handed to search engines. Built once, into a static file. Each page
// is listed in every language the site has, and each entry names the same page in the
// other languages, so that a search engine shows a reader the one in their language.
import { hasLanguage } from '#lib/i18n/index.ts';
import { hreflang, inLocale, LOCALES, SOURCE } from '#lib/i18n/locales.ts';
import { canonical } from '#lib/site.ts';
import { sitePaths } from '#lib/sitemap.ts';
import type { RequestHandler } from './$types';

export const prerender = true;

export const GET: RequestHandler = () => {
	const languages = LOCALES.filter((l) => hasLanguage(l.code));
	const urls = sitePaths()
		.flatMap((path) => {
			const others = [
				...languages.map(
					(l) =>
						`\t\t<xhtml:link rel="alternate" hreflang="${hreflang(l)}" href="${canonical(inLocale(path, l.code))}"/>`
				),
				`\t\t<xhtml:link rel="alternate" hreflang="x-default" href="${canonical(inLocale(path, SOURCE))}"/>`
			].join('\n');
			return languages.map(
				(l) => `\t<url>\n\t\t<loc>${canonical(inLocale(path, l.code))}</loc>\n${others}\n\t</url>`
			);
		})
		.join('\n');
	const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls}
</urlset>
`;
	return new Response(body, { headers: { 'Content-Type': 'application/xml' } });
};
