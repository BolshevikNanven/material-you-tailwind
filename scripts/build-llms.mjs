// Generates the docs AI assistants read, after `shadcn build` has written public/r:
// - public/llms.txt: setup, conventions and an index of every component with its aliases
// - public/llms-full.txt: the same plus every component's docs with example code
// - public/components/<name>.md: one component's docs as plain markdown
// It also prepends a header comment to each component in public/r, so an assistant working in a project that
// installed the component can learn what it is, what it is also called and which siblings to use instead.
import { mkdir, readFile, readdir, rm, writeFile } from 'node:fs/promises'
import ts from 'typescript'

const site = 'https://material.nanven.cn'
const registry = JSON.parse(await readFile('registry.json', 'utf8'))
const components = registry.items.filter(item => item.type === 'registry:ui')
const guide = (await readFile('src/content/llms.md', 'utf8')).trim()

const mdxSources = new Map(
    await Promise.all(
        components.map(async item => [item.name, await readFile(`src/content/components/${item.name}.mdx`, 'utf8')]),
    ),
)

// Demo components shown in the docs, by exported name, so previews can be replaced with their code.
const demos = new Map()
for (const file of await readdir('src/demos')) {
    const code = await readFile(`src/demos/${file}`, 'utf8')
    for (const [, name] of code.matchAll(/^export function (\w+)/gm)) demos.set(name, code.trim())
}

function demoCode(name, component) {
    const code = demos.get(name)
    if (!code) throw new Error(`Missing demo ${name} used in ${component}.mdx`)
    return '```tsx\n' + code + '\n```'
}

function relatedLines(item) {
    return Object.entries(item.meta.related).map(([slug, when]) => {
        const target = components.find(other => other.name === slug)
        return `- ${target.title} (\`${slug}\`): ${when}`
    })
}

function componentMarkdown(item) {
    let body = mdxSources.get(item.name).replace(/^---\n[\s\S]*?\n---\n/, '')
    // The CLI command is all an assistant needs; the manual section embeds the whole source file.
    body = body.replace(
        /## Installation\n[\s\S]*?(?=\n## )/,
        `## Installation\n\n\`\`\`bash\nnpx shadcn@latest add @material-you/${item.name}\n\`\`\`\n`,
    )
    // The preview above Installation is the overview example; the others sit under their own example headings.
    body = body.replace(/^\s*<ComponentPreview>/, '## Example\n\n<ComponentPreview>')
    body = body.replace(/<ComponentPreview>\s*<(\w+) \/>\s*<\/ComponentPreview>/g, (_, name) => demoCode(name, item.name))
    const leftover = body
        .replace(/```[\s\S]*?```/g, '')
        .replace(/`[^`\n]*`/g, '')
        .match(/<[A-Z]\w*[\s>/]/)
    if (leftover) throw new Error(`Unhandled MDX element ${leftover[0]} in ${item.name}.mdx`)
    const { summary, aliases, exports } = item.meta
    const lines = [`# ${item.title}`, '', summary, '']
    if (aliases.length) lines.push(`Also known as: ${aliases.join(', ')}.`, '')
    lines.push(`Import: \`import { ${exports.join(', ')} } from '@/components/ui/${item.name}'\``, '')
    lines.push(body.trim(), '')
    const related = relatedLines(item)
    if (related.length) lines.push('## Related components', '', 'Use one of these instead when:', '', ...related, '')
    return lines.join('\n')
}

function header(item) {
    const { summary, aliases } = item.meta
    const lines = [`${item.title}, from Material You Tailwind.`, '', summary]
    if (aliases.length) lines.push(`Also known as: ${aliases.join(', ')}.`)
    const related = relatedLines(item)
    if (related.length) {
        lines.push('', 'Use instead when (add with `npx shadcn@latest add @material-you/<name>`):', ...related)
    }
    lines.push('', `Docs and examples: ${site}/components/${item.name}.md`, `All components: ${site}/llms.txt`)
    return '/**\n' + lines.map(line => (line ? ` * ${line}` : ' *')).join('\n') + '\n */\n'
}

// Name lookup across libraries: every alias and title points to the component that covers it.
function aliasTable() {
    const rows = components.flatMap(item => [item.title, ...item.meta.aliases].map(name => [name, item]))
    rows.sort(([a], [b]) => a.localeCompare(b))
    return [
        '| Looking for | Use | Add with |',
        '| :--- | :--- | :--- |',
        ...rows.map(([name, item]) => `| ${name} | ${item.title} | \`@material-you/${item.name}\` |`),
    ].join('\n')
}

function index(item) {
    const { summary, aliases } = item.meta
    const alias = aliases.length ? ` Also known as: ${aliases.join(', ')}.` : ''
    return `- [${item.title}](${site}/components/${item.name}.md) (\`${item.name}\`): ${summary}${alias}`
}

const intro = ['# Material You Tailwind', '', guide, '', '## Find a component by name', '', aliasTable(), '']
const llms = [
    ...intro,
    '## Components',
    '',
    'Each link is the component docs as markdown: usage, example code, props and related components.',
    '',
    ...components.map(index),
    '',
    `The full docs of every component in one file: ${site}/llms-full.txt`,
    '',
].join('\n')

const pages = components.map(item => [item, componentMarkdown(item)])
// Nest each component one level under the guide, leaving code blocks untouched.
function demote(md) {
    let fenced = false
    return md
        .split('\n')
        .map(line => {
            if (line.startsWith('```')) fenced = !fenced
            return !fenced && /^#+ /.test(line) ? '#' + line : line
        })
        .join('\n')
}

const full = [...intro, ...pages.map(([, md]) => demote(md))].join('\n')

await rm('public/components', { recursive: true, force: true })
await mkdir('public/components')
await Promise.all([
    writeFile('public/llms.txt', llms),
    writeFile('public/llms-full.txt', full),
    ...pages.map(([item, md]) => writeFile(`public/components/${item.name}.md`, md)),
    ...components.map(async item => {
        const path = `public/r/${item.name}.json`
        const json = JSON.parse(await readFile(path, 'utf8'))
        const file = json.files[0]
        // The shadcn CLI drops comments that come before the first statement, so the header goes after the imports.
        const source = ts.createSourceFile(file.path, file.content, ts.ScriptTarget.Latest, false, ts.ScriptKind.TSX)
        const imports = source.statements.filter(ts.isImportDeclaration)
        const at = imports.length ? imports.at(-1).end : 0
        const rest = file.content.slice(at).replace(/^\n+/, '')
        file.content = file.content.slice(0, at) + '\n\n' + header(item) + rest
        await writeFile(path, JSON.stringify(json, null, 2))
    }),
])
