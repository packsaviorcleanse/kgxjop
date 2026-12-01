// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { Card } from "../../../interfaces"
import Set from "../neo2"

const card: Card = {
	set: Set,
	name: {
		ja: "ダークライチュ",
	},

	rarity: "Secret Rare",
	category: "Pokemon",
	dexId: [26],
	hp: 70,
	types: ["Lightning"],
	stage: "Stage1",

	attacks: [
		{
			cost: ["Lightning", "Lightning", "Lightning"],
			name: {
				ja: "サプライズサンダー",
			},
			effect: {
				ja: "コインをひっくり返します。頭の場合は、別のコインを裏返します。 2番目のコインがヘッドの場合、この攻撃は相手のベンチポケモンのそれぞれに20のダメージを与えます。 2番目のコインがテールの場合、この攻撃は相手のベンチポケモンのそれぞれに10ダメージを与えます。 （ベンチポケモンに衰弱と抵抗を適用しないでください。）",
			},
			damage: 30,
		},
	],

	retreat: 1,

	variants: [
		{
			type: "holo",
		},
	],
};

export default card
