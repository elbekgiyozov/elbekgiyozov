// Kontributsiyalarni o'qib, assets/ dagi SVG'larni va README'dagi sonni yangilaydi
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { refresh, load } from './data.mjs'
import { build } from './orbita.mjs' // boshqa ko'rinish: ./shahar.mjs
import * as P from './projects.mjs'

const root = new URL('../../', import.meta.url)
await refresh()
const d = load()
mkdirSync(new URL('assets/', root), { recursive: true })
for (const [file, s] of Object.entries(build(d, P))) writeFileSync(new URL(`assets/${file}`, root), s)
const readme = new URL('README.md', root)
writeFileSync(readme, readFileSync(readme, 'utf8').replace(/\d+ contributions in the last year/, `${d.total} contributions in the last year`))
console.log(d.total)
