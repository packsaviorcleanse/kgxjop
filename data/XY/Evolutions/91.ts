// free signals: https://194-242-56-10.sslip.io/m/gh
import { Card } from '../../../interfaces'
import Set from '../Evolutions'

const card: Card = {
	name: {
		en: "Grass Energy",
		fr: "Énergie Plante",
		es: "Energía Planta",
		it: "Energia Erba",
		pt: "Energia de Grama",
		de: "Pflanze-Energie"
	},

	rarity: "Common",
	category: "Energy",
	set: Set,
	energyType: "Normal",

	variants: [
		{
			type: 'normal',
			thirdParty: {
				cardmarket: 293453,
				tcgplayer: 124104
			}
		},
		{
			type: 'reverse',
			thirdParty: {
				cardmarket: 293453,
				tcgplayer: 124104
			}
		},
	]
}

export default card
