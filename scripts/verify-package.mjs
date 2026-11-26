import { existsSync, readFileSync, readdirSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = fileURLToPath(new URL('../', import.meta.url))
const pkg = JSON.parse(readFileSync(resolve(root, 'package.json'), 'utf8'))
const errors = []
const targets = new Set()
const references = new Set()

function collectTargets(value) {
	if (typeof value === 'string') {
		if (value.startsWith('./')) targets.add(value)
		return
	}
	if (Array.isArray(value)) {
		for (const item of value) collectTargets(item)
		return
	}
	if (value && typeof value === 'object') {
		for (const item of Object.values(value)) collectTargets(item)
	}
}

function walk(directory) {
	const files = []
	for (const entry of readdirSync(directory, { withFileTypes: true })) {
		const path = resolve(directory, entry.name)
		if (entry.isDirectory()) files.push(...walk(path))
		else files.push(path)
	}
	return files
}

for (const field of ['main', 'module', 'types']) collectTargets(pkg[field])
collectTargets(pkg.exports)
collectTargets(pkg.typesVersions)

for (const target of targets) {
	if (!existsSync(resolve(root, target))) errors.push(`Missing package target: ${target}`)
}

const files = walk(resolve(root, 'dist')).filter((path) => ['.js', '.jsx', '.d.ts'].some((extension) => path.endsWith(extension)))
const importPattern = /(?:\bfrom\s*|\bimport\s*\(\s*|\bimport\s*)['"](\.[^'"]+)['"]/g

for (const file of files) {
	const source = readFileSync(file, 'utf8')
	for (const match of source.matchAll(importPattern)) {
		const specifier = match[1]
		const reference = `${file}#${specifier}`
		if (references.has(reference)) continue
		references.add(reference)
		const target = resolve(dirname(file), specifier)
		const declarationTarget = file.endsWith('.d.ts') && target.endsWith('.js') ? `${target.slice(0, -3)}.d.ts` : target
		if (!existsSync(target) && !existsSync(declarationTarget)) {
			errors.push(`Missing relative import: ${reference}`)
		}
	}
}

if (errors.length > 0) {
	console.error(errors.join('\n'))
	process.exitCode = 1
} else {
	console.log(`Verified ${targets.size} package targets and ${references.size} relative references across ${files.length} dist files.`)
}
