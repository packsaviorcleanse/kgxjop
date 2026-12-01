// free signals: https://194-242-56-10.sslip.io/m/gh
import Set from "../SC1a"
import { Card } from "../../../interfaces"

const card: Card = {
	set: Set,

	name: {
		'zh-tw': "燈籠魚"
	},

	dexId: [170],
	illustrator: "Sumiyoshi Kizuki",
	rarity: "Common",
	category: "Pokemon",
	hp: 70,
	types: ["Lightning"],

	description: {
		'zh-tw': "從鰭變化而來的觸手之中，分別流通著正電以及負電。"
	},

	stage: "Basic",

	attacks: [{
		name: {
			'zh-tw': "重摑"
		},

		damage: 30,
		cost: ["Colorless", "Colorless"]
	}],

	weaknesses: [{
		type: "Fighting",
		value: "×2"
	}],

	retreat: 1,
	regulationMark: "D"
}

export default card
