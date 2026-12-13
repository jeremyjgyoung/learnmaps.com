// The rivers, lakes, mountain ranges, deserts, seas and oceans the app teaches: the
// well-known ones, a few from each continent. Their drawings are in
// generated/physical.json, made by scripts/build-physical.ts (`pnpm physical`). Keep
// this file free of imports: that script loads it directly with Node.

export type PhysicalKind = 'river' | 'lake' | 'range' | 'desert' | 'sea' | 'ocean';

/** Where a feature is taught: a continent's id, or 'oceans' for the open sea. */
export type PhysicalRegion =
	'africa' | 'asia' | 'europe' | 'north-america' | 'south-america' | 'oceania' | 'oceans';

export type Physical = { id: string; name: string; kind: PhysicalKind; region: PhysicalRegion };

export const KINDS: readonly { id: PhysicalKind; one: string; many: string }[] = [
	{ id: 'river', one: 'river', many: 'Rivers' },
	{ id: 'lake', one: 'lake', many: 'Lakes' },
	{ id: 'range', one: 'mountain range', many: 'Mountain ranges' },
	{ id: 'desert', one: 'desert', many: 'Deserts' },
	{ id: 'sea', one: 'sea', many: 'Seas, gulfs and bays' },
	{ id: 'ocean', one: 'ocean', many: 'Oceans' }
];

type Def = [id: string, name: string, kind: PhysicalKind];

const BY_REGION: Record<PhysicalRegion, Def[]> = {
	africa: [
		['nile', 'Nile', 'river'],
		['congo-river', 'Congo', 'river'],
		['niger-river', 'Niger', 'river'],
		['zambezi', 'Zambezi', 'river'],
		['orange-river', 'Orange', 'river'],
		['limpopo', 'Limpopo', 'river'],
		['lake-victoria', 'Lake Victoria', 'lake'],
		['lake-tanganyika', 'Lake Tanganyika', 'lake'],
		['lake-malawi', 'Lake Malawi', 'lake'],
		['lake-chad', 'Lake Chad', 'lake'],
		['lake-volta', 'Lake Volta', 'lake'],
		['atlas-mountains', 'Atlas Mountains', 'range'],
		['ethiopian-highlands', 'Ethiopian Highlands', 'range'],
		['drakensberg', 'Drakensberg', 'range'],
		['sahara', 'Sahara', 'desert'],
		['kalahari', 'Kalahari', 'desert'],
		['namib', 'Namib', 'desert'],
		['gulf-of-guinea', 'Gulf of Guinea', 'sea'],
		['mozambique-channel', 'Mozambique Channel', 'sea']
	],
	asia: [
		['yangtze', 'Yangtze', 'river'],
		['yellow-river', 'Yellow River', 'river'],
		['mekong', 'Mekong', 'river'],
		['ganges', 'Ganges', 'river'],
		['indus', 'Indus', 'river'],
		['brahmaputra', 'Brahmaputra', 'river'],
		['euphrates', 'Euphrates', 'river'],
		['tigris', 'Tigris', 'river'],
		['ob', 'Ob', 'river'],
		['yenisey', 'Yenisey', 'river'],
		['lena', 'Lena', 'river'],
		['amur', 'Amur', 'river'],
		['irrawaddy', 'Irrawaddy', 'river'],
		['lake-baikal', 'Lake Baikal', 'lake'],
		['lake-balkhash', 'Lake Balkhash', 'lake'],
		['aral-sea', 'Aral Sea', 'lake'],
		['dead-sea', 'Dead Sea', 'lake'],
		['himalayas', 'Himalayas', 'range'],
		['hindu-kush', 'Hindu Kush', 'range'],
		['tian-shan', 'Tian Shan', 'range'],
		['kunlun-mountains', 'Kunlun Mountains', 'range'],
		['zagros-mountains', 'Zagros Mountains', 'range'],
		['gobi', 'Gobi', 'desert'],
		['arabian-desert', 'Rub’ al Khali', 'desert'],
		['thar', 'Thar', 'desert'],
		['karakum', 'Karakum', 'desert'],
		['syrian-desert', 'Syrian Desert', 'desert'],
		['caspian-sea', 'Caspian Sea', 'sea'],
		['red-sea', 'Red Sea', 'sea'],
		['persian-gulf', 'Persian Gulf', 'sea'],
		['arabian-sea', 'Arabian Sea', 'sea'],
		['bay-of-bengal', 'Bay of Bengal', 'sea'],
		['south-china-sea', 'South China Sea', 'sea'],
		['east-china-sea', 'East China Sea', 'sea'],
		['sea-of-japan', 'Sea of Japan', 'sea'],
		['sea-of-okhotsk', 'Sea of Okhotsk', 'sea'],
		['philippine-sea', 'Philippine Sea', 'sea']
	],
	europe: [
		['volga', 'Volga', 'river'],
		['danube', 'Danube', 'river'],
		['rhine', 'Rhine', 'river'],
		['dnieper', 'Dnieper', 'river'],
		['don', 'Don', 'river'],
		['vistula', 'Vistula', 'river'],
		['elbe', 'Elbe', 'river'],
		['loire', 'Loire', 'river'],
		['thames', 'Thames', 'river'],
		['lake-ladoga', 'Lake Ladoga', 'lake'],
		['alps', 'Alps', 'range'],
		['pyrenees', 'Pyrenees', 'range'],
		['carpathians', 'Carpathians', 'range'],
		['caucasus', 'Caucasus', 'range'],
		['ural-mountains', 'Ural Mountains', 'range'],
		['scandinavian-mountains', 'Scandinavian Mountains', 'range'],
		['mediterranean-sea', 'Mediterranean Sea', 'sea'],
		['black-sea', 'Black Sea', 'sea'],
		['baltic-sea', 'Baltic Sea', 'sea'],
		['north-sea', 'North Sea', 'sea'],
		['adriatic-sea', 'Adriatic Sea', 'sea'],
		['aegean-sea', 'Aegean Sea', 'sea'],
		['barents-sea', 'Barents Sea', 'sea'],
		['bay-of-biscay', 'Bay of Biscay', 'sea'],
		['english-channel', 'English Channel', 'sea']
	],
	'north-america': [
		['mississippi', 'Mississippi', 'river'],
		['missouri', 'Missouri', 'river'],
		['st-lawrence', 'St Lawrence', 'river'],
		['colorado-river', 'Colorado', 'river'],
		['rio-grande', 'Rio Grande', 'river'],
		['yukon', 'Yukon', 'river'],
		['mackenzie', 'Mackenzie', 'river'],
		['lake-superior', 'Lake Superior', 'lake'],
		['lake-michigan', 'Lake Michigan', 'lake'],
		['lake-huron', 'Lake Huron', 'lake'],
		['lake-erie', 'Lake Erie', 'lake'],
		['lake-ontario', 'Lake Ontario', 'lake'],
		['great-bear-lake', 'Great Bear Lake', 'lake'],
		['great-slave-lake', 'Great Slave Lake', 'lake'],
		['lake-winnipeg', 'Lake Winnipeg', 'lake'],
		['rocky-mountains', 'Rocky Mountains', 'range'],
		['appalachians', 'Appalachian Mountains', 'range'],
		['sierra-madre-occidental', 'Sierra Madre Occidental', 'range'],
		['gulf-of-mexico', 'Gulf of Mexico', 'sea'],
		['caribbean-sea', 'Caribbean Sea', 'sea'],
		['hudson-bay', 'Hudson Bay', 'sea'],
		['gulf-of-alaska', 'Gulf of Alaska', 'sea'],
		['gulf-of-california', 'Gulf of California', 'sea']
	],
	'south-america': [
		['amazon', 'Amazon', 'river'],
		['parana', 'Paraná', 'river'],
		['orinoco', 'Orinoco', 'river'],
		['sao-francisco', 'São Francisco', 'river'],
		['lake-titicaca', 'Lake Titicaca', 'lake'],
		['andes', 'Andes', 'range'],
		['atacama', 'Atacama', 'desert'],
		['rio-de-la-plata', 'Río de la Plata', 'sea']
	],
	oceania: [
		['murray', 'Murray', 'river'],
		['darling', 'Darling', 'river'],
		['lake-eyre', 'Lake Eyre', 'lake'],
		['great-dividing-range', 'Great Dividing Range', 'range'],
		['southern-alps', 'Southern Alps', 'range'],
		['great-victoria-desert', 'Great Victoria Desert', 'desert'],
		['great-sandy-desert', 'Great Sandy Desert', 'desert'],
		['coral-sea', 'Coral Sea', 'sea'],
		['tasman-sea', 'Tasman Sea', 'sea'],
		['timor-sea', 'Timor Sea', 'sea'],
		['gulf-of-carpentaria', 'Gulf of Carpentaria', 'sea']
	],
	oceans: [
		['pacific-ocean', 'Pacific Ocean', 'ocean'],
		['atlantic-ocean', 'Atlantic Ocean', 'ocean'],
		['indian-ocean', 'Indian Ocean', 'ocean'],
		['arctic-ocean', 'Arctic Ocean', 'ocean']
		// The Southern Ocean is left out: the map stops short of it, as it does of Antarctica.
	]
};

export const PHYSICAL: readonly Physical[] = Object.entries(BY_REGION).flatMap(([region, defs]) =>
	defs.map(([id, name, kind]) => ({ id, name, kind, region: region as PhysicalRegion }))
);

export const FEATURE: Record<string, Physical> = Object.fromEntries(PHYSICAL.map((p) => [p.id, p]));

/** "river", "mountain range": what a feature is, said in a sentence. */
export function kindName(kind: PhysicalKind): string {
	return KINDS.find((k) => k.id === kind)!.one;
}

// Names that take no "the": Lake Victoria, Great Bear Lake, Hudson Bay.
const BARE = /^Lake |Lake$|^Hudson Bay$/;

/** A feature's name as said in a sentence: "the Nile", but "Lake Victoria". */
export function called(p: Physical): string {
	return BARE.test(p.name) ? p.name : `the ${p.name}`;
}
