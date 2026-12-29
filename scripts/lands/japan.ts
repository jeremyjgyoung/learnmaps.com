// Japan's map: its 47 prefectures, from Natural Earth.
import { geoConicConformal } from 'd3-geo';
import type { LandBuild } from './types.ts';

const FLAGLESS = new Set([
	// Wikimedia Commons holds these two under terms the flags script does not take.
	'34', // Hiroshima
	'37' // Kagawa
]);

// The prefectures in the order of their codes, as Commons names their flags.
const NAMES =
	'Hokkaido Aomori Iwate Miyagi Akita Yamagata Fukushima Ibaraki Tochigi Gunma Saitama Chiba Tokyo Kanagawa Niigata Toyama Ishikawa Fukui Yamanashi Nagano Gifu Shizuoka Aichi Mie Shiga Kyoto Osaka Hyogo Nara Wakayama Tottori Shimane Okayama Hiroshima Yamaguchi Tokushima Kagawa Ehime Kochi Fukuoka Saga Nagasaki Kumamoto Oita Miyazaki Kagoshima Okinawa'.split(
		' '
	);

export const BUILD: LandBuild = {
	countries: ['JP'],
	unitOf: ({ iso_3166_2 }) => iso_3166_2.slice(3),
	projection: () => geoConicConformal().parallels([32, 42]).rotate([-137, 0]),
	// Near enough for Sado, Tsushima, the Goto and Oki islands and Yakushima. The far
	// chains are left off: the Ogasawara islands, the Amami islands, and the islands of
	// Okinawa beyond its main group.
	far: 200,
	// Only the capitals that do not have their prefecture's name: the others are not shown.
	capitals: {
		'01': [141.35, 43.06], // Sapporo
		'03': [141.15, 39.7], // Morioka
		'04': [140.87, 38.27], // Sendai
		'08': [140.45, 36.34], // Mito
		'09': [139.88, 36.57], // Utsunomiya
		'10': [139.06, 36.39], // Maebashi
		'14': [139.64, 35.45], // Yokohama
		'17': [136.63, 36.59], // Kanazawa
		'19': [138.57, 35.66], // Kofu
		'23': [136.91, 35.18], // Nagoya
		'24': [136.51, 34.73], // Tsu
		'25': [135.87, 35.0], // Otsu
		'28': [135.18, 34.69], // Kobe
		'32': [133.05, 35.47], // Matsue
		'37': [134.05, 34.34], // Takamatsu
		'38': [132.77, 33.84], // Matsuyama
		'47': [127.68, 26.21] // Naha
	},
	flags: Object.fromEntries(
		NAMES.map((name, i): [string, string] => [
			String(i + 1).padStart(2, '0'),
			name === 'Tokyo' ? 'Flag of Tokyo Metropolis.svg' : `Flag of ${name} Prefecture.svg`
		]).filter(([code]) => !FLAGLESS.has(code))
	),
	// Okinawa lies 650 km south-west of Kyushu: it is drawn in a corner of the sheet, as
	// maps of Japan draw it.
	insets: [{ units: ['47'], move: [190, -821] }]
};
