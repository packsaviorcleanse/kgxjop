// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { Card } from "../../../interfaces"
import Set from "../E1"

const card: Card = {
	set: Set,
	name: {
		ja: "アーボック",
	},

	rarity: "Holo Rare",
	category: "Pokemon",
	dexId: [24],
	hp: 70,
	types: ["Grass"],
	stage: "Stage1",

	attacks: [
		{
			cost: ["Grass"],
			name: {
				ja: "毒スプレー",
			},
			effect: {
				ja: "防御ポケモンは現在中毒になっています。",
			},
		},
		{
			cost: ["Colorless", "Colorless"],
			name: {
				ja: "毒反応",
			},
			effect: {
				ja: "防御ポケモンが毒されている場合、この攻撃は20ダメージに加えて20ダメージを与えます。",
			},
		},
	],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st edition"],
		},
		{
			type: "holo",
			subtype: "unlimited",
		},
	],
};

export default card
