// Brazil's map: its 26 states and the Federal District, from Natural Earth.
import { geoConicEqualArea } from 'd3-geo';
import type { LandBuild } from './types.ts';

export const BUILD: LandBuild = {
	countries: ['BR'],
	unitOf: ({ iso_3166_2 }) => iso_3166_2.slice(3),
	// The equal-area conic projection IBGE measures the country in, with its two standard
	// parallels and its middle meridian.
	projection: () => geoConicEqualArea().parallels([-2, -22]).rotate([54, 0]),
	// Fernando de Noronha, Trindade and the other islands far out in the Atlantic are left off.
	far: 300,
	capitals: {
		AC: [-67.81, -9.97], // Rio Branco
		AM: [-60.02, -3.12], // Manaus
		RR: [-60.67, 2.82], // Boa Vista
		RO: [-63.9, -8.76], // Porto Velho
		PA: [-48.5, -1.46], // Belém
		AP: [-51.07, 0.03], // Macapá
		TO: [-48.33, -10.18], // Palmas
		MA: [-44.3, -2.53], // São Luís
		PI: [-42.8, -5.09], // Teresina
		CE: [-38.54, -3.73], // Fortaleza
		RN: [-35.21, -5.79], // Natal
		PB: [-34.86, -7.12], // João Pessoa
		PE: [-34.88, -8.05], // Recife
		AL: [-35.74, -9.67], // Maceió
		SE: [-37.07, -10.91], // Aracaju
		BA: [-38.5, -12.97], // Salvador
		MT: [-56.1, -15.6], // Cuiabá
		MS: [-54.62, -20.44], // Campo Grande
		GO: [-49.25, -16.68], // Goiânia
		DF: [-47.88, -15.79], // Brasília
		MG: [-43.94, -19.92], // Belo Horizonte
		ES: [-40.34, -20.32], // Vitória
		RJ: [-43.2, -22.91], // Rio de Janeiro
		SP: [-46.63, -23.55], // São Paulo
		PR: [-49.27, -25.43], // Curitiba
		SC: [-48.55, -27.59], // Florianópolis
		RS: [-51.23, -30.03] // Porto Alegre
	},
	flags: {
		AC: 'Bandeira do Acre.svg',
		AM: 'Bandeira do Amazonas.svg',
		RR: 'Bandeira de Roraima.svg',
		RO: 'Bandeira de Rondônia.svg',
		PA: 'Bandeira do Pará.svg',
		AP: 'Bandeira do Amapá.svg',
		TO: 'Bandeira do Tocantins.svg',
		MA: 'Bandeira do Maranhão.svg',
		PI: 'Bandeira do Piauí.svg',
		CE: 'Bandeira do Ceará.svg',
		RN: 'Bandeira do Rio Grande do Norte.svg',
		PB: 'Bandeira da Paraíba.svg',
		PE: 'Bandeira de Pernambuco.svg',
		AL: 'Bandeira de Alagoas.svg',
		SE: 'Bandeira de Sergipe.svg',
		BA: 'Bandeira da Bahia.svg',
		MT: 'Bandeira de Mato Grosso.svg',
		MS: 'Bandeira de Mato Grosso do Sul.svg',
		GO: 'Flag of Goiás.svg',
		DF: 'Bandeira do Distrito Federal (Brasil).svg',
		MG: 'Bandeira de Minas Gerais.svg',
		ES: 'Bandeira do Espírito Santo.svg',
		RJ: 'Bandeira do estado do Rio de Janeiro.svg',
		SP: 'Bandeira do estado de São Paulo.svg',
		PR: 'Bandeira do Paraná.svg',
		SC: 'Bandeira de Santa Catarina.svg',
		RS: 'Bandeira do Rio Grande do Sul.svg'
	}
};
