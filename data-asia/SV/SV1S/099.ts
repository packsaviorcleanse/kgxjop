// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import { Card } from "../../../interfaces"
import Set from "../SV1S"

const card: Card = {
	set: Set,

	name: {
		ja: "博士の研究（オーリム博士）"
	},

	illustrator: "kirisAki",
	category: "Trainer",

	effect: {
		ja: "自分の手札をすべてトラッシュし、山札を7枚引く。"
	},

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 693065,
				tcgplayer: 567216,
			},
		},
	],

	trainerType: "Supporter"
}

export default card