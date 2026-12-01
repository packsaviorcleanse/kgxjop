// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { Card } from "../../../interfaces"
import Set from "../SV4s"

const card: Card = {
	set: Set,

	name: {
		id: "Golbat"
	},

	illustrator: "Eri Yamaki",
	category: "Pokemon",
	hp: 80,
	types: ["Darkness"],

	description: {
		id: "Golbat berjalan dengan cekatan menggunakan kakinya yang kecil. Pokémon ini mengendap mendekati mangsa yang sedang tidur, menusukkan taringnya, dan menyedot darah."
	},

	stage: "Stage1",

	attacks: [{
		name: {
			id: "Mengisap Darah"
		},

		effect: {
			id: "Pulihkan HP Pokémon ini sejumlah kerusakan yang diberikan kepada Pokémon Bertarung lawan."
		},

		damage: 30,
		cost: ["Colorless", "Colorless"]
	}],

	weaknesses: [{
		type: "Lightning",
		value: "×2"
	}],

	resistances: [{
		type: "Fighting",
		value: "-30"
	}],

	retreat: 1,
	regulationMark: "G"
}

export default card