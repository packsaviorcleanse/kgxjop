// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { Card } from '../../../interfaces'
import Set from '../SM3p'

const card: Card = {
	set: Set,
	name: {
		ja: 'ポケモンキャッチャー'
	},

	illustrator: 'Toyste Beach',
	rarity: 'Uncommon',
	category: 'Trainer',

	effect: {
		ja: "コインを1回投げオモテなら、相手のベンチポケモンを1匹選び、バトルポケモンと入れ替える。"
	},

	trainerType: 'Item',

	regulationMark: "A",
	variants: [
		{
			type: 'normal',
			thirdParty: {
				cardmarket: 560224,
				tcgplayer: 573980,
				cardtrader: 142467
			}
		}
	]
}

export default card
