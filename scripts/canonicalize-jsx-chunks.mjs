import { createHash } from 'node:crypto'
import { readFileSync, readdirSync, renameSync, writeFileSync } from 'node:fs'
import { dirname, relative, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const chunkDirectory = fileURLToPath(new URL('../dist/chunk/', import.meta.url))
const chunkFiles = readdirSync(chunkDirectory)
	.filter((name) => name.endsWith('.jsx'))
	.map((name) => resolve(chunkDirectory, name))
	.sort()
const chunks = new Map(chunkFiles.map((file) => [file, readFileSync(file, 'utf8')]))
const importPattern = /(['"])(\.{1,2}\/[^'"]+)\1/g

function digest(value) {
	return createHash('sha256').update(value).digest('hex')
}

function rewriteImports(content, file, replacement) {
	return content.replace(importPattern, (match, quote, specifier) => {
		const target = resolve(dirname(file), specifier)
		if (!chunks.has(target)) return match
		return `${quote}${replacement(target)}${quote}`
	})
}

// esbuild includes source paths in preserved-JSX chunk hashes on Windows.
const baseHashes = new Map()
for (const [file, content] of chunks) {
	baseHashes.set(file, digest(rewriteImports(content, file, () => '#')))
}

const canonicalHashes = new Map()

function hashChunk(file, visiting = new Set()) {
	if (canonicalHashes.has(file)) return canonicalHashes.get(file)
	if (visiting.has(file)) return `cycle:${baseHashes.get(file)}`
	const ancestors = new Set(visiting)
	ancestors.add(file)
	const hash = digest(
		rewriteImports(chunks.get(file), file, (target) => `#${hashChunk(target, ancestors)}`)
	)
	canonicalHashes.set(file, hash)
	return hash
}

const names = new Map()
const destinations = new Map()
for (const file of chunkFiles) {
	const hash = hashChunk(file)
	const destination = resolve(chunkDirectory, `${hash.slice(0, 16).toUpperCase()}.jsx`)
	const previous = destinations.get(destination)
	if (previous) {
		throw new Error(`JSX chunk hash collision: ${previous} and ${file} -> ${destination}`)
	}
	destinations.set(destination, file)
	names.set(file, destination)
}

const temporaryFiles = new Map()
for (const file of chunkFiles) {
	const temporary = `${file}.canonical-tmp`
	renameSync(file, temporary)
	temporaryFiles.set(file, temporary)
}

const jsxFiles = readdirSync(fileURLToPath(new URL('../dist/', import.meta.url)), { recursive: true })
	.filter((name) => name.toString().endsWith('.jsx') || name.toString().endsWith('.jsx.canonical-tmp'))
	.map((name) => resolve(fileURLToPath(new URL('../dist/', import.meta.url)), name.toString()))

for (const file of jsxFiles) {
	const current = temporaryFiles.get(file) ?? file
	const content = readFileSync(current, 'utf8')
	const rewritten = content.replace(importPattern, (match, quote, specifier) => {
		const target = resolve(dirname(current), specifier)
		const renamed = names.get(target)
		if (!renamed) return match
		const path = relative(dirname(current), renamed).replaceAll('\\', '/')
		return `${quote}${path.startsWith('.') ? path : `./${path}`}${quote}`
	})
	writeFileSync(current, rewritten)
}

for (const [file, temporary] of temporaryFiles) {
	renameSync(temporary, names.get(file))
}

console.log(`Canonicalized ${chunkFiles.length} JSX chunks.`)
