// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import { Card } from "../../../interfaces";
import Set from "../MC";

const card: Card = {
	set: Set,
	name: {
		ja: "コジョフー",
	},

	illustrator: "Keisin",
	category: "Pokemon",
	hp: 60,
	types: ["Fighting"],

	description: {
		ja: "流れるような 連続 攻撃を 繰り出して 敵を 圧倒する。 鋭い ツメで 敵を 切り裂く。",
	},

	stage: "Basic",

	attacks: [
		{
			name: { ja: "キック" },
			damage: 20,
			cost: ["Fighting"],
		},
	],

	weaknesses: [{ type: "Psychic", value: "x2" }],
	resistances: [],

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 863697,
			},
		},
	],

	retreat: 1,
	regulationMark: "I",
	rarity: "None",
	dexId: [619],
};

export default card;
