// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import { Card } from '../../../interfaces'
import Set from '../Expedition Base Set'

const card: Card = {
	name: {
		en: "Fighting Energy",
		fr: "Énergie Combat",
		de: "Kampfenergie"
	},

	illustrator: "Keiji Kinebuchi",
	rarity: "Common",
	category: "Energy",
	set: Set,
	stage: "Basic",
	energyType: "Normal",

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 85437,
				cardmarket: 275035
			},
		},
		{
			type: "reverse",
			thirdParty: {
				tcgplayer: 85437,
				cardmarket: 275035
			},
		},
	],
	types: [
		"Fighting"
	],
}

export default card
