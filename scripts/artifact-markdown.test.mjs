// Samples of the Markdown artifact's pure rules (node step 912-7; tool `artifact-markdown`): which addresses a link or a picture may keep,
// where a picture is loaded from, how a `media:` reference is read. The tool's TypeScript is transpiled by the project's `typescript` into
// a temporary folder and imported (the same way as scripts/thread-timeline.test.mjs). Exit code 1 on any miss.
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs"
import { tmpdir } from "node:os"
import { join } from "node:path"
import { pathToFileURL } from "node:url"
import ts from "typescript"

const dir = mkdtempSync(join(tmpdir(), "artifact-markdown-"))
const src = readFileSync(new URL("../_tools/artifact-markdown/types/artifact-markdown.ts", import.meta.url), "utf8")
const file = join(dir, "artifact-markdown.mjs")
writeFileSync(file, ts.transpileModule(src, { compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 } }).outputText)
const { headingsOf, keepUrl, mediaIdOf, pictureSrc, MEDIA } = await import(pathToFileURL(file).href) // a bare path is refused on Windows
rmSync(dir, { recursive: true, force: true })

let failed = 0
const check = (name, ok, got) => { if (ok) console.log(`ok - ${name}`); else { failed++; console.log(`not ok - ${name}\n  got: ${JSON.stringify(got)}`) } }
const ID = "4ffd39ec-ec01-463e-8194-22d086a67ad0"
const door = (id) => `/ru/tg/api/artifact?media=${id}`

check("a media: reference is read", mediaIdOf(`${MEDIA}${ID}`) === ID, mediaIdOf(`${MEDIA}${ID}`))
check("a media: reference with a path inside is not an id", mediaIdOf("media:../../etc/passwd") === null, mediaIdOf("media:../../etc/passwd"))
check("a bare id is not a media: reference", mediaIdOf(ID) === null, mediaIdOf(ID))
check("keepUrl keeps media:, https, mail, phone, own paths and anchors",
  [`media:${ID}`, "https://example.com/a?b=1", "mailto:a@b.c", "tel:+34600000000", "/ru/tg/projects", "#part"].every((u) => keepUrl(u) === u),
  [`media:${ID}`, "https://example.com/a?b=1", "mailto:a@b.c", "tel:+34600000000", "/ru/tg/projects", "#part"].map(keepUrl))
// the negative control: what must open nothing
const bad = ["javascript:alert(1)", "JAVASCRIPT:alert(1)", " javascript:alert(1)", "data:text/html;base64,PHNjcmlwdD4=", "file:///etc/passwd", "//evil.example/x", "vbscript:x"]
check("keepUrl empties javascript:, data:, file:, protocol-relative and vbscript:", bad.every((u) => keepUrl(u) === ""), bad.map(keepUrl))
check("a media: picture is drawn from the element's door", pictureSrc(`media:${ID}`, door) === door(ID), pictureSrc(`media:${ID}`, door))
check("a media: picture without a door shows its words", pictureSrc(`media:${ID}`) === null, pictureSrc(`media:${ID}`))
check("an own path is drawn as it is", pictureSrc("/images/a.png", door) === "/images/a.png", pictureSrc("/images/a.png", door))
check("a picture of another site is never loaded", [
  "https://tracker.example/pixel.png", "http://x.example/a.jpg", "//cdn.example/a.png", "data:image/png;base64,AAAA",
].every((u) => pictureSrc(u, door) === null), ["https://tracker.example/pixel.png"].map((u) => pictureSrc(u, door)))

// 1.1.0 (node step 975): the headings of an article — one list for the contents and for the text's own addresses
const heads = (body) => headingsOf(body).map((h) => `${h.level}:${h.id}:${h.line}`)
check("sections are ##, their parts ###, each with its line and its address", JSON.stringify(heads("Вступление\n\n## Что купить\n\n- a\n\n### Уголки\n\n## Порядок работы ##")) === JSON.stringify(["2:что-купить:3", "3:уголки:7", "2:порядок-работы:9"]), heads("Вступление\n\n## Что купить\n\n- a\n\n### Уголки\n\n## Порядок работы ##"))
check("the body is read trimmed, as it is drawn", headingsOf("\n\n  \n## A")[0]?.line === 1, headingsOf("\n\n  \n## A"))
check("a body with # sections counts from them; a fourth level is not in the contents", JSON.stringify(heads("# One\n## Two\n### Three")) === JSON.stringify(["2:one:1", "3:two:2"]), heads("# One\n## Two\n### Three"))
check("two headings of the same words get two addresses; a heading of signs alone gets one too", JSON.stringify(heads("## Итог\n## Итог\n## !!!")) === JSON.stringify(["2:итог:1", "2:итог-2:2", "2:section:3"]), heads("## Итог\n## Итог\n## !!!"))
check("the words are without Markdown", headingsOf("## **Цена** и [срок](https://a.b/c) `x`")[0]?.text === "Цена и срок x", headingsOf("## **Цена** и [срок](https://a.b/c) `x`"))
// negative controls: what only looks like a heading
check("a line inside a code listing is no heading, the listing ends where it ends", JSON.stringify(heads("```sh\n## not a heading\n```\n## Real\n~~~\n# no\n```\n# no\n~~~")) === JSON.stringify(["2:real:4"]), heads("```sh\n## not a heading\n```\n## Real\n~~~\n# no\n```\n# no\n~~~"))
check("#tag and an empty ## are no headings; an empty body has none", headingsOf("#тег\n##\n##   ").length === 0 && headingsOf("").length === 0, headingsOf("#тег\n##\n##   "))

console.log(failed ? `\n${failed} sample(s) failed` : "\nall samples of the Markdown artifact pass")
process.exit(failed ? 1 : 0)
