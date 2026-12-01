// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import {Card} from "../../../interfaces"
import Set from "../PMCG2"

const card: Card = {
	set: Set,
	name: {
		ja: "ニャース",
	},

	illustrator: "Mitsuhiro Arita",
	rarity: "Common",
	category: "Pokemon",
	dexId: [52],
	hp: 50,
	types: ["Colorless"],
	stage: "Basic",

	attacks: [
		{
			cost: ["Colorless", "Colorless"],
			name: {
				ja: "給料日",
			},
			effect: {
				ja: "コインをひっくり返します。頭の場合は、カードを描きます。",
			},
			damage: 10,
		},
	],

	retreat: 1,

	variants : [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 576628
			},
		},
	],
};

export default card
