// One-off helper: copies Latin-subset woff2 files and OFL licences from @fontsource/* into public/fonts/.
// The copied files are committed, so a normal build does not need to run this.
// Usage: node scripts/copy-fonts.mjs
import { copyFileSync, existsSync, mkdirSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const dest = resolve(root, 'public/fonts')

// [package id, output name, [[weight, style], ...]]
const families = [
  ['cormorant-garamond', 'CormorantGaramond', [[400, 'normal'], [500, 'normal'], [600, 'normal'], [400, 'italic'], [500, 'italic']]],
  ['inter', 'Inter', [[400, 'normal'], [500, 'normal'], [600, 'normal']]],
  ['cinzel', 'Cinzel', [[500, 'normal'], [600, 'normal']]],
  ['eb-garamond', 'EBGaramond', [[400, 'normal'], [500, 'normal'], [400, 'italic'], [500, 'italic']]],
  ['special-elite', 'SpecialElite', [[400, 'normal']]],
  ['im-fell-english-sc', 'IMFellEnglishSC', [[400, 'normal']]],
  ['petit-formal-script', 'PetitFormalScript', [[400, 'normal']]],
  ['pinyon-script', 'PinyonScript', [[400, 'normal']]],
  ['cedarville-cursive', 'CedarvilleCursive', [[400, 'normal']]],
  ['reenie-beanie', 'ReenieBeanie', [[400, 'normal']]],
  ['caveat', 'Caveat', [[500, 'normal']]],
]

mkdirSync(dest, { recursive: true })

let copied = 0
for (const [id, name, variants] of families) {
  const pkg = resolve(root, 'node_modules/@fontsource', id)
  if (!existsSync(pkg)) {
    console.warn('copy-fonts: package not found, skipping ' + id)
    continue
  }
  for (const [weight, style] of variants) {
    const suffix = style === 'italic' ? `${weight}-italic` : `${weight}`
    const from = resolve(pkg, 'files', `${id}-latin-${weight}-${style}.woff2`)
    if (!existsSync(from)) {
      console.warn('copy-fonts: missing ' + from)
      continue
    }
    copyFileSync(from, resolve(dest, `${name}-${suffix}.woff2`))
    copied++
  }
  const licence = resolve(pkg, 'LICENSE')
  // Special Elite is Apache 2.0 licensed; every other family here is SIL OFL 1.1.
  const licenceName = id === 'special-elite' ? `${name}-LICENSE-Apache-2.0.txt` : `${name}-OFL.txt`
  if (existsSync(licence)) copyFileSync(licence, resolve(dest, licenceName))
}
console.log(`copy-fonts: copied ${copied} font files to public/fonts`)
