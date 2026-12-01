// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import { Card } from '../../../interfaces'
import Set from '../Mega Evolution Energy'

const card: Card = {
    name: {
        en: "Darkness Energy",
        fr: "Énergie Obscurité",
        es: "Energía Oscura",
        it: "Energia Oscurità",
        pt: "Energia de Escuridão",
        de: "Finsternis-Energie"
    },

    rarity: "Common",
    category: "Energy",
    set: Set,
    energyType: "Normal",

    variants: [
        {
            type: "normal",
            thirdParty: {
				cardmarket: 851014,
                tcgplayer: 656269
            }
        },
        {
            type: "reverse",
            thirdParty: {
				cardmarket: 851014,
                tcgplayer: 656269
            }
        }
    ],

}

export default card
