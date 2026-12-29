// China's map: its provinces, autonomous regions and municipalities, with Hong Kong and
// Macau, from Natural Earth. The borders are the world map's: Taiwan is a country of its
// own there and is not drawn as a unit here.
import { geoConicConformal } from 'd3-geo';
import type { LandBuild } from './types.ts';

export const BUILD: LandBuild = {
	countries: ['CN', 'HK', 'MO'],
	unitOf: ({ iso_a2, iso_3166_2 }) => {
		// Hong Kong comes as its 18 districts and is joined into one; Macau comes whole.
		if (iso_a2 !== 'CN') return iso_a2;
		// The Paracel Islands are not a unit of their own.
		return iso_3166_2.includes('~') ? null : iso_3166_2.slice(3);
	},
	merged: true,
	projection: () => geoConicConformal().parallels([25, 47]).rotate([-105, 0]),
	// Near enough for Hainan and the islands along the coast.
	far: 300,
	smooth: 0.6,
	// The municipalities and the two special regions are cities: they have no capital.
	capitals: {
		HE: [114.51, 38.04], // Shijiazhuang
		SX: [112.55, 37.87], // Taiyuan
		NM: [111.75, 40.84], // Hohhot
		LN: [123.43, 41.8], // Shenyang
		JL: [125.32, 43.82], // Changchun
		HL: [126.64, 45.76], // Harbin
		JS: [118.8, 32.06], // Nanjing
		ZJ: [120.16, 30.27], // Hangzhou
		AH: [117.23, 31.82], // Hefei
		FJ: [119.3, 26.07], // Fuzhou
		JX: [115.86, 28.68], // Nanchang
		SD: [117.0, 36.65], // Jinan
		HA: [113.63, 34.75], // Zhengzhou
		HB: [114.31, 30.59], // Wuhan
		HN: [112.94, 28.23], // Changsha
		GD: [113.26, 23.13], // Guangzhou
		GX: [108.37, 22.82], // Nanning
		HI: [110.2, 20.04], // Haikou
		SC: [104.07, 30.57], // Chengdu
		GZ: [106.63, 26.65], // Guiyang
		YN: [102.83, 24.88], // Kunming
		XZ: [91.14, 29.65], // Lhasa
		SN: [108.94, 34.34], // Xi'an
		GS: [103.83, 36.06], // Lanzhou
		QH: [101.78, 36.62], // Xining
		NX: [106.23, 38.49], // Yinchuan
		XJ: [87.62, 43.83] // Urumqi
	},
	flags: { HK: 'Flag of Hong Kong.svg', MO: 'Flag of Macau.svg' }
};
