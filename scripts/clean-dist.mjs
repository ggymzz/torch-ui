import { mkdirSync, readdirSync, rmSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'

const distDirectory = fileURLToPath(new URL('../dist/', import.meta.url))
mkdirSync(distDirectory, { recursive: true })

for (const entry of readdirSync(distDirectory)) {
	if (entry === 'styles') continue
	rmSync(join(distDirectory, entry), { recursive: true, force: true })
}
