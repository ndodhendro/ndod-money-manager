import { cpSync, existsSync, readdirSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const brand = (process.env.VITE_APP_BRAND || 'ndod').trim()
const from = join(root, 'brands', brand)

if (!existsSync(from)) {
  console.error(
    `Unknown VITE_APP_BRAND "${brand}". Add the icon set at brands/${brand}/.`,
  )
  process.exit(1)
}

const publicDir = join(root, 'public')
for (const name of readdirSync(from)) {
  cpSync(join(from, name), join(publicDir, name))
}
