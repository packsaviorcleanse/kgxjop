// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import { Set } from '../../interfaces'
import serie from '../Black & White'

const dv1: Set = {
	id: "dv1",

	name: {
		en: "Dragon Vault",
		fr: "Coffre des Dragons",
		it: "Tesoro dei Draghi",
		de: "Drachengruft",
		es: "Tesoro de Dragones", // NOTE: only went in the TCGO
		pt: "Cofre do Dragão"
	},

	serie: serie,
	tcgOnline: "DRV",

	cardCount: {
		official: 20
	},

	releaseDate: "2012-10-05",

	abbreviations: {
		official: "DRV",
		fr: "CDR"
	},

	thirdParty: {
		cardmarket: 1636,
		tcgplayer: 1426
	}
}

export default dv1
