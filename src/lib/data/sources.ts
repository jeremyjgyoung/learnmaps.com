// Who made the data the app shows, and the licence each shares it under. Checked against
// each publisher's own terms on 3 December 2026 (the works added on 23 December 2026:
// against the licence Our World in Data records for each); check again when `pnpm data`
// brings in a new edition. Keep this file free of imports: the build script loads layers.ts with Node.

/** The licences the data comes under, each with the page that sets it out. */
export const LICENCES = {
	'CC BY 4.0': 'https://creativecommons.org/licenses/by/4.0/',
	'CC BY 3.0 IGO': 'https://creativecommons.org/licenses/by/3.0/igo/',
	CC0: 'https://creativecommons.org/publicdomain/zero/1.0/',
	'Public domain': 'https://www.naturalearthdata.com/about/terms-of-use/',
	'US government work': 'https://www.usa.gov/government-copyright',
	'INEGI free use': 'https://www.inegi.org.mx/inegi/terminos.html',
	'Statistics Canada Open Licence': 'https://www.statcan.gc.ca/en/reference/licence',
	'Public Data License 1.0 (Japan)': 'https://www.stat.go.jp/english/info/riyou.html',
	'Free use (Brazil, Decree 8.777)':
		'https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2016/decreto/d8777.htm',
	'Public domain (Wikimedia Commons)':
		'https://commons.wikimedia.org/wiki/Category:SVG_flags_of_states_of_the_United_States',
	MIT: 'https://opensource.org/license/mit'
} as const;

export type Licence = keyof typeof LICENCES;

export type Source = {
	/** Who publishes it. */
	by: string;
	/** What it is called. */
	work: string;
	url: string;
	/** Absent when the app takes the figures from another publisher's edition: see `note`. */
	licence?: Licence;
	/** The words the publisher asks to be shown wherever its data is used. */
	notice?: string;
	/** What the app takes from it, when that is not the whole story. */
	note?: string;
};

export const SOURCES = {
	'natural-earth': {
		by: 'Natural Earth',
		work: 'Admin 0 – Countries, version 4.1.0',
		url: 'https://www.naturalearthdata.com',
		licence: 'Public domain',
		notice: 'Made with Natural Earth.',
		note: 'This gives the borders and coastlines. Learn Maps uses the copy in world-atlas by Mike Bostock (ISC licence).'
	},
	'natural-earth-places': {
		by: 'Natural Earth',
		work: 'Populated Places, version 5.1.2',
		url: 'https://www.naturalearthdata.com/downloads/10m-cultural-vectors/10m-populated-places/',
		licence: 'Public domain',
		notice: 'Made with Natural Earth.',
		note: 'This gives the position of each capital. It does not list the capitals of 18 small islands and territories. Learn Maps put those 18 capitals on the map manually, and also the new capital of Equatorial Guinea.'
	},
	'natural-earth-physical': {
		by: 'Natural Earth',
		work: 'Physical vectors at 1:50m, version 5.1.2',
		url: 'https://www.naturalearthdata.com/downloads/50m-physical-vectors/',
		licence: 'Public domain',
		notice: 'Made with Natural Earth.',
		note: 'This gives the rivers, lakes, mountain ranges, deserts and seas. Learn Maps put the names of the oceans on the map manually.'
	},
	'us-census': {
		by: 'United States Census Bureau',
		work: 'Cartographic Boundary Files: States, 2017 edition',
		url: 'https://www.census.gov/geographies/mapping-files/time-series/geo/carto-boundary-file.html',
		licence: 'US government work',
		note: 'This gives the borders of the 50 states. Learn Maps uses the copy in us-atlas by Mike Bostock (ISC licence). Learn Maps put the state capitals on the map manually.'
	},
	'us-popest': {
		by: 'United States Census Bureau',
		work: 'Population Estimates, Vintage 2026: state totals',
		url: 'https://www.census.gov/programs-surveys/popest.html',
		licence: 'US government work',
		note: 'This gives the number of people who live in each state, and the number at the 2020 Census.'
	},
	'us-gazetteer': {
		by: 'United States Census Bureau',
		work: 'Gazetteer Files: States, 2025',
		url: 'https://www.census.gov/geographies/reference-files/time-series/geo/gazetteer-files.html',
		licence: 'US government work',
		note: 'This gives the area of land and the area of water in each state.'
	},
	'us-acs': {
		by: 'United States Census Bureau',
		work: 'American Community Survey, 1-year estimates, 2025',
		url: 'https://www.census.gov/programs-surveys/acs',
		licence: 'US government work',
		note: 'This is a survey of a sample of households, so each figure is an estimate with a margin of error.'
	},
	'us-urban': {
		by: 'United States Census Bureau',
		work: '2020 Census Urban and Rural Classification',
		url: 'https://www.census.gov/programs-surveys/geography/guidance/geo-areas/urban-rural.html',
		licence: 'US government work'
	},
	'natural-earth-states': {
		by: 'Natural Earth',
		work: 'Admin 1 – States, Provinces, 1:10m, version 5.1.2',
		url: 'https://www.naturalearthdata.com/downloads/10m-cultural-vectors/10m-admin-1-states-provinces/',
		licence: 'Public domain',
		notice: 'Made with Natural Earth.',
		note: 'This gives the borders of the states and provinces of each country that has its own map, but not the United States. Learn Maps measures each area on these borders. Learn Maps put the capitals on the map manually.'
	},
	'inegi-census': {
		by: 'INEGI, the National Institute of Statistics and Geography of Mexico',
		work: 'Population and Housing Census 2020 and 2010: main results by locality (ITER)',
		url: 'https://www.inegi.org.mx/programas/ccpv/2020/',
		licence: 'INEGI free use',
		notice: 'Fuente: INEGI, Censo de Población y Vivienda 2020 y 2010.',
		note: 'This gives the number of people in each state of Mexico, their ages, where they were born, their schooling and their homes. Learn Maps calculates some figures from these counts. INEGI did not make those figures and does not endorse them.'
	},
	'inegi-gdp': {
		by: 'INEGI, the National Institute of Statistics and Geography of Mexico',
		work: 'System of National Accounts of Mexico: Gross Domestic Product by State, base 2018',
		url: 'https://www.inegi.org.mx/programas/pibent/2018/',
		licence: 'INEGI free use',
		notice: 'Fuente: INEGI, Producto Interno Bruto por Entidad Federativa.',
		note: 'This gives the size of the economy of each state at the prices of the year. The figure for the newest year is preliminary.'
	},
	'statcan-estimates': {
		by: 'Statistics Canada',
		work: 'Table 17-10-0005-01: Population estimates on July 1, by age and gender',
		url: 'https://www150.statcan.gc.ca/t1/tbl1/en/tv.action?pid=1710000501',
		licence: 'Statistics Canada Open Licence',
		notice:
			'Adapted from Statistics Canada, Table 17-10-0005-01, released 23 September 2026. This does not constitute an endorsement by Statistics Canada of this product.',
		note: 'This gives the number of people in each province and territory of Canada on 1 July of each year, and their ages.'
	},
	'statcan-census': {
		by: 'Statistics Canada',
		work: 'Census of Population 2021: Tables 98-10-0001-01, 98-10-0218-01, 98-10-0264-01, 98-10-0347-01 and 98-10-0386-01',
		url: 'https://www150.statcan.gc.ca/n1/en/type/data?sourcecode=3901',
		licence: 'Statistics Canada Open Licence',
		notice:
			'Adapted from Statistics Canada, Census of Population 2021, tables released 2022 and 2023. This does not constitute an endorsement by Statistics Canada of this product.',
		note: 'This gives the land area of each province and territory. It also gives the answers of the people in the census about their first language, where they were born, their Indigenous identity and their schooling.'
	},
	'statcan-accounts': {
		by: 'Statistics Canada',
		work: 'Table 36-10-0222-01: Gross domestic product, expenditure-based, provincial and territorial, annual',
		url: 'https://www150.statcan.gc.ca/t1/tbl1/en/tv.action?pid=3610022201',
		licence: 'Statistics Canada Open Licence',
		notice:
			'Adapted from Statistics Canada, Table 36-10-0222-01, released 5 November 2026. This does not constitute an endorsement by Statistics Canada of this product.',
		note: 'This gives the size of the economy of each province and territory at the prices of the year.'
	},
	'statcan-life': {
		by: 'Statistics Canada',
		work: 'Table 13-10-0988-01: Life expectancy, at birth and at age 65, by sex, three-year average, Canada, provinces, territories, health regions and peer groups',
		url: 'https://www150.statcan.gc.ca/t1/tbl1/en/tv.action?pid=1310098801',
		licence: 'Statistics Canada Open Licence',
		notice:
			'Adapted from Statistics Canada, Table 13-10-0988-01, released 30 October 2026. This does not constitute an endorsement by Statistics Canada of this product.',
		note: 'This gives the life expectancy of a baby born in each province and territory. Statistics Canada gives no figure for Yukon.'
	},
	'ibge-census': {
		by: 'IBGE, the Brazilian Institute of Geography and Statistics',
		work: 'Demographic Census 2022: SIDRA tables 4709, 4714, 6805, 9514, 9515, 9543, 9605 and 9923',
		url: 'https://sidra.ibge.gov.br/pesquisa/censo-demografico/demografico-2022/inicial',
		licence: 'Free use (Brazil, Decree 8.777)',
		notice: 'Fonte: IBGE, Censo Demográfico 2022.',
		note: 'This gives the number of people in each state of Brazil in 2022 and in 2010, the area of each state, and the ages, homes and schooling of its people.'
	},
	'ibge-estimates': {
		by: 'IBGE, the Brazilian Institute of Geography and Statistics',
		work: 'Population Estimates: SIDRA table 6579',
		url: 'https://sidra.ibge.gov.br/tabela/6579',
		licence: 'Free use (Brazil, Decree 8.777)',
		notice: 'Fonte: IBGE, Estimativas de População.',
		note: 'This gives the IBGE estimate of the number of people in each state on 1 July of each year.'
	},
	'ibge-accounts': {
		by: 'IBGE, the Brazilian Institute of Geography and Statistics',
		work: 'Gross Domestic Product of the Municipalities: SIDRA table 5938',
		url: 'https://sidra.ibge.gov.br/tabela/5938',
		licence: 'Free use (Brazil, Decree 8.777)',
		notice: 'Fonte: IBGE, Produto Interno Bruto dos Municípios.',
		note: 'This gives the size of the economy of each state at the prices of the year.'
	},
	'japan-yearbook': {
		by: 'Statistics Bureau of Japan, Ministry of Internal Affairs and Communications',
		work: 'Japan Statistical Yearbook 2027: tables 1-1, 1-2, 2-3, 2-7, 2-15, 2-17 and 3-10',
		url: 'https://www.stat.go.jp/english/data/nenkan/76nenkan/index.html',
		licence: 'Public Data License 1.0 (Japan)',
		notice:
			'Created by Learn Maps by editing the Japan Statistical Yearbook 2027 (Statistics Bureau, Ministry of Internal Affairs and Communications) (https://www.stat.go.jp/english/data/nenkan/76nenkan/index.html).',
		note: 'This gives figures about the people, land and economy of the 47 prefectures of Japan. The yearbook takes them from the census, the land survey, the records of births and the accounts of the prefectures.'
	},
	'eurostat-regions': {
		by: 'Eurostat, the statistics office of the European Union',
		work: 'Regional statistics by NUTS classification: datasets demo_r_d2jan, demo_r_pjanind2, demo_r_mlifexp, reg_area3, nama_10r_2gdp, nama_10r_2hhinc, lfst_r_lfu3rt, lfst_r_lfu3pers, lfst_r_lfp2act, edat_lfse_04 and isoc_r_iacc_h',
		url: 'https://ec.europa.eu/eurostat/web/regions/database',
		licence: 'CC BY 4.0',
		notice:
			'Source: Eurostat, the datasets named here. Learn Maps has rounded the figures and worked some out from them; Eurostat is not responsible for those.',
		note: 'This gives figures about the people, land, economy and quality of life of regions in the European Union. Learn Maps uses them for the states of Germany, the regions of Italy and the communities of Spain.'
	},
	'dwd-regional': {
		by: 'Deutscher Wetterdienst, the weather service of Germany',
		work: 'Regional averages for Germany: yearly air temperature, precipitation and sunshine duration',
		url: 'https://opendata.dwd.de/climate_environment/CDC/regional_averages_DE/annual/',
		licence: 'CC BY 4.0',
		notice: 'Based on data from Deutscher Wetterdienst, averaged over individual values.',
		note: 'This gives the average weather of each year for each state of Germany. Learn Maps calculates the average of the years 1991 to 2020.'
	},
	'bea-gdp': {
		by: 'United States Bureau of Economic Analysis',
		work: 'Gross Domestic Product by State',
		url: 'https://www.bea.gov/data/gdp/gdp-state',
		licence: 'US government work'
	},
	'noaa-climate': {
		by: 'NOAA National Centers for Environmental Information',
		work: 'Climate at a Glance: Statewide Time Series',
		url: 'https://www.ncei.noaa.gov/access/monitoring/climate-at-a-glance/statewide/time-series',
		licence: 'US government work',
		note: 'This gives the average temperature and precipitation of each year for each state. Learn Maps calculates the average of the last 30 years.'
	},
	'nchs-life': {
		by: 'National Center for Health Statistics',
		work: 'U.S. State Life Tables, 2021',
		url: 'https://www.cdc.gov/nchs/nvss/life-expectancy.htm',
		licence: 'US government work'
	},
	'usgs-elevations': {
		by: 'United States Geological Survey',
		work: 'Elevations and Distances in the United States',
		url: 'https://pubs.usgs.gov/gip/Elevations-Distances/elvadist.html',
		licence: 'US government work',
		note: 'This gives the highest point of each state. Learn Maps uses later surveys for Denali and a small number of other summits.'
	},
	'commons-state-flags': {
		by: 'Wikimedia Commons contributors',
		work: 'Flags of the states of the United States',
		url: 'https://commons.wikimedia.org/wiki/Flags_of_the_U.S._states',
		licence: 'Public domain (Wikimedia Commons)',
		note: 'This gives the flags of the 50 states, each in its own shape. Learn Maps draws them again as small pictures.'
	},
	'country-flag-icons': {
		by: 'Nikolay Kuchumov and contributors',
		work: 'country-flag-icons, version 1.6',
		url: 'https://gitlab.com/catamphetamine/country-flag-icons',
		licence: 'MIT',
		note: 'This gives the flags, drawn at 3:2. It has no flag for Somaliland or Northern Cyprus, so the flag games do not include these 2 places.'
	},
	wpp: {
		by: 'United Nations, Department of Economic and Social Affairs, Population Division',
		work: 'World Population Prospects 2024',
		url: 'https://population.un.org/wpp/',
		licence: 'CC BY 3.0 IGO'
	},
	wup: {
		by: 'United Nations, Department of Economic and Social Affairs, Population Division',
		work: 'World Urbanization Prospects: The 2025 Revision',
		url: 'https://population.un.org/wup/',
		licence: 'CC BY 3.0 IGO'
	},
	faostat: {
		by: 'Food and Agriculture Organization of the United Nations',
		work: 'FAOSTAT: Land Use',
		url: 'https://www.fao.org/faostat/en/#data/RL',
		licence: 'CC BY 4.0'
	},
	fra: {
		by: 'Food and Agriculture Organization of the United Nations',
		work: 'Global Forest Resources Assessment 2025',
		url: 'https://www.fao.org/forest-resources-assessment/en',
		licence: 'CC BY 4.0'
	},
	chen: {
		by: 'Yi-Ying Chen and others, Scientific Reports 9 (2019)',
		work: 'Reconstructing Taiwan’s land cover changes between 1904 and 2015 from historical maps and satellite images',
		url: 'https://www.nature.com/articles/s41598-019-40063-1',
		licence: 'CC BY 4.0',
		note: 'Learn Maps uses this for Taiwan only, because the FAO does not report on Taiwan.'
	},
	wdi: {
		by: 'World Bank',
		work: 'World Development Indicators',
		url: 'https://datacatalog.worldbank.org/search/dataset/0037712/World-Development-Indicators',
		licence: 'CC BY 4.0'
	},
	'protected-planet': {
		by: 'UNEP-WCMC and IUCN',
		work: 'Protected Planet: the World Database on Protected Areas and the World Database on Other Effective Area-based Conservation Measures',
		url: 'https://www.protectedplanet.net',
		note: 'The World Bank calculates the share of the land of each country and publishes it under its licence.'
	},
	'faostat-crops': {
		by: 'Food and Agriculture Organization of the United Nations',
		work: 'FAOSTAT: Crops and livestock products',
		url: 'https://www.fao.org/faostat/en/#data/QCL',
		licence: 'CC BY 4.0'
	},
	'faostat-food': {
		by: 'Food and Agriculture Organization of the United Nations',
		work: 'FAOSTAT: Food Balances',
		url: 'https://www.fao.org/faostat/en/#data/FBS',
		licence: 'CC BY 4.0'
	},
	'fao-sdg': {
		by: 'Food and Agriculture Organization of the United Nations',
		work: 'FAOSTAT: SDG Indicators',
		url: 'https://www.fao.org/faostat/en/#data/SDGB',
		licence: 'CC BY 4.0'
	},
	pip: {
		by: 'World Bank',
		work: 'Poverty and Inequality Platform',
		url: 'https://pip.worldbank.org',
		licence: 'CC0'
	},
	hdr: {
		by: 'United Nations Development Programme',
		work: 'Human Development Report',
		url: 'https://hdr.undp.org',
		licence: 'CC BY 3.0 IGO'
	},
	gcb: {
		by: 'Global Carbon Project',
		work: 'Global Carbon Budget',
		url: 'https://globalcarbonbudget.org',
		licence: 'CC BY 4.0'
	},
	satpm: {
		by: 'Atmospheric Composition Analysis Group, Washington University in St. Louis',
		work: 'SatPM: Global Annual PM2.5 Concentration, by country',
		url: 'https://www.satpm.org/v5-gl-06',
		licence: 'CC BY 4.0'
	},
	era5: {
		by: 'Copernicus Climate Change Service',
		work: 'ERA5 monthly averaged data on single levels from 1940 to present',
		url: 'https://doi.org/10.24381/cds.f17050d7',
		licence: 'CC BY 4.0',
		notice:
			'Contains modified Copernicus Climate Change Service information (2026). Neither the European Commission nor ECMWF is responsible for any use that may be made of the Copernicus information or data it contains.'
	}
} as const satisfies Record<string, Source>;

export type SourceId = keyof typeof SOURCES;

/** Our World in Data gathers the figures from the sources above; its own work is CC BY 4.0. */
export const OWID = {
	name: 'Our World in Data',
	url: 'https://ourworldindata.org',
	licence: 'CC BY 4.0'
} as const satisfies { name: string; url: string; licence: Licence };

/**
 * How much Our World in Data changed the figures. The pages say it in their own words
 * (i18n: account.sources.credit); these are the words it asks for, in English.
 */
export const PROCESSING = {
	some: 'processed by',
	minor: 'with minor processing by',
	major: 'with major processing by'
} as const;

export type Processing = keyof typeof PROCESSING;
