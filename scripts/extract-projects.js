// Simple PDF ingestion to extract a Projects section and create src/data/projects.ts
// Assumes headings like "Projects" and blank-line separated entries.
import fs from 'fs'
import path from 'path'
import pdf from 'pdf-parse'

const ROOT = process.cwd()
const PDF_PATH = path.join(ROOT, 'public', 'resume.pdf')
const OUT_PATH = path.join(ROOT, 'src', 'data', 'projects.ts')

function toSlug(title) {
  return title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')
}

function parseProjectsSection(text) {
  const normalized = text.replace(/\r/g, '')
  const lines = normalized.split('\n')
  const startIdx = lines.findIndex(l => /^\s*projects\s*$/i.test(l))
  if (startIdx === -1) return []
  let endIdx = lines.length
  for (let i = startIdx + 1; i < lines.length; i++) {
    if (/^\s*[A-Z][A-Za-z\s/&+-]{2,}\s*$/.test(lines[i]) && !/^\s*projects\s*$/i.test(lines[i])) {
      endIdx = i
      break
    }
  }
  const section = lines.slice(startIdx + 1, endIdx).join('\n').trim()
  const blocks = section.split(/\n\s*\n/).map(b => b.trim()).filter(Boolean)
  const projects = []
  for (const block of blocks) {
    const firstLine = block.split('\n')[0] || ''
    const titleMatch = firstLine.match(/^(.+?)(?:\s*[–-]\s*|:\s*|\(|$)/)
    const title = titleMatch ? titleMatch[1].trim() : firstLine.trim()
    if (!title) continue
    // Extract tech tags from parentheses like (React, TS) or lines like Tech: ...
    const tech = Array.from(new Set([
      ...[...block.matchAll(/\(([^)]+)\)/g)].flatMap(m => m[1].split(/,|\/|•|·/).map(s => s.trim())),
      ...([...(block.match(/(?:Tech|Stack)\s*:\s*(.+)/i) || [])].slice(1).flatMap(s => s.split(/,|\/|•|·/).map(x => x.trim())))
    ].filter(Boolean)))
    // Description: take block minus first line and trim
    const description = block.split('\n').slice(1).join(' ').replace(/\s+/g, ' ').trim()
    projects.push({ title, description, tech })
  }
  return projects
}

async function main() {
  if (!fs.existsSync(PDF_PATH)) {
    console.error('resume.pdf not found at public/resume.pdf')
    process.exit(1)
  }
  const dataBuffer = fs.readFileSync(PDF_PATH)
  const parsed = await pdf(dataBuffer)
  const projects = parseProjectsSection(parsed.text)
  if (!projects.length) {
    console.warn('No projects detected. Writing placeholder file instead.')
  }
  const entries = (projects.length ? projects : [
    { title: 'Portfolio', description: 'Personal portfolio site.', tech: ['React', 'TypeScript'] }
  ]).map(p => ({
    slug: toSlug(p.title),
    title: p.title,
    description: p.description,
    tech: p.tech.filter(Boolean)
  }))

  const out = `export type Project = {\n  slug: string\n  title: string\n  description: string\n  tech: string[]\n  link?: string\n  repo?: string\n}\n\nexport const projects: Project[] = ${JSON.stringify(entries, null, 2)}\n`
  fs.mkdirSync(path.dirname(OUT_PATH), { recursive: true })
  fs.writeFileSync(OUT_PATH, out)
  console.log(`Wrote ${entries.length} project(s) to src/data/projects.ts`)
}

main().catch(err => {
  console.error(err)
  process.exit(1)
})


