// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { SupportedLanguages } from '../../../interfaces'
import { FileFunction } from '../compilerInterfaces'
import { getSeries, serieToSerieSingle } from '../utils/serieUtil'

const fn: FileFunction = async (lang: SupportedLanguages) => {
	const common = await getSeries(lang)
	return await Promise.all(common.map((val) => serieToSerieSingle(val, lang)))
}

export default fn
