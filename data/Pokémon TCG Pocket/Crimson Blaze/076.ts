// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { Card } from "../../../interfaces"
import Set from "../Crimson Blaze"

const card: Card = {
	set: Set,

	dexId: [3],

	name: {
		en: "Mega Venusaur ex"
	},

	illustrator: "PLANETA CG Works",
	rarity: "Two Star",
	category: "Pokemon",
	hp: 240,
	types: ["Grass"],

	evolveFrom: {
		en: "Ivysaur"
	},

	stage: "Stage2",
	suffix: "EX",

	attacks: [{
		name: {
			en: "Critical Bloom"
		},

		damage: 120,
		cost: ["Grass", "Grass", "Colorless", "Colorless"],

		effect: {
			en: "Your opponent's Active Pokémon is now Poisoned and Asleep."
		}
	}],

	weaknesses: [{
		type: "Fire",
		value: "+20"
	}],

	retreat: 4
}

export default card