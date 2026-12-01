// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import { Card } from "../../../interfaces"
import Set from "../SV2D"

const card: Card = {
	set: Set,

	name: {
		ja: "サワロ"
	},

	illustrator: "nagimiso",
	category: "Trainer",

	effect: {
		ja: "自分のポケモンを2匹まで選び、HPをそれぞれ「50」回復する。"
	},

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 707700,
				tcgplayer: 565952,
			},
		},
	],

	trainerType: "Supporter"
}

export default card