// free signals: https://194-242-56-10.sslip.io/m/gh
import { Card } from "../../../interfaces";
import Set from "../SM1M";

const card: Card = {
	set: Set,
	name: {
		ja: "ポケモンいれかえ",
	},

	illustrator: "",
	category: "Trainer",

	effect: {
		ja: "自分のバトルポケモンをベンチポケモンと入れ替える。",
	},

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 561673,
			},
		},
	],

	trainerType: "Item",
	rarity: "Secret Rare",
};

export default card;
