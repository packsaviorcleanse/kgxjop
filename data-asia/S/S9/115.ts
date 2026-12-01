// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import { Card } from "../../../interfaces"
import Set from "../S9"

const card: Card = {
	set: Set,

	name: {
		ja: "チェレンの気くばり"
	},

	illustrator: "Ryuta Fuse",
	category: "Trainer",

	effect: {
		ja: "ダメカンがのっている自分のポケモンを1匹選び、そのポケモンと、ついているすべてのカードを、手札にもどす。"
	},

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 606280,
				tcgplayer: 569743,
			},
		},
	],

	trainerType: "Supporter"
}

export default card