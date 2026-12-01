// free signals: https://194-242-56-10.sslip.io/m/gh
import { Card } from "../../../interfaces";
import Set from "../SV-P";

const card: Card = {
	set: Set,
	name: {
		ja: "サイレントラボ",
	},

	illustrator: "Ryo Ueda",
	category: "Trainer",

	effect: {
		ja: "おたがいの場・手札・トラッシュにあるたねポケモンの特性は、すべてなくなる。",
	},

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 749921,
				tcgplayer: 587889,
			},
		},
	],

	trainerType: "Stadium",
	rarity: "Promo",
};

export default card;
