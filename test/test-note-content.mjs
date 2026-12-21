import assert from "node:assert/strict";
import esbuild from "esbuild";

await esbuild.build({
	bundle: true,
	entryPoints: ["src/note-content.ts"],
	format: "esm",
	outfile: "test/.tmp-note-content-test.mjs",
	platform: "node",
	target: "node20"
});

const { prepareNoteContentForLark } = await import("./.tmp-note-content-test.mjs");

const file = { basename: "File Name Title" };

assert.equal(
	prepareNoteContentForLark(file, "# Markdown Title\n\nBody", "file-name"),
	"# File Name Title\n\n# Markdown Title\n\nBody"
);

assert.equal(
	prepareNoteContentForLark(file, "# Markdown Title\n\nBody", "first-heading"),
	"# Markdown Title\n\n# Markdown Title\n\nBody"
);

assert.equal(
	prepareNoteContentForLark(file, "Body", "file-name"),
	"# File Name Title\n\nBody"
);

assert.equal(
	prepareNoteContentForLark(file, "Body", "first-heading"),
	"# File Name Title\n\nBody"
);

const logo = '<img src="https://example.com/logo.png" height="32" style="vertical-align: middle;" />';
assert.equal(
	prepareNoteContentForLark(file, `# ${logo} Guide\n\nBody`, "file-name"),
	`# File Name Title\n\n# Guide\n\n${logo}\n\nBody`,
	"inline HTML images must be separated so the importer preserves the heading text"
);
assert.equal(
	prepareNoteContentForLark(file, `# ${logo} Guide\n\nBody`, "first-heading"),
	`# Guide\n\n# Guide\n\n${logo}\n\nBody`,
	"the document title must use the preserved heading text"
);
for (const fence of ["```html", "~~~html"]) {
	const example = `${fence}\n# ${logo} Guide\n${fence.slice(0, 3)}`;
	assert.equal(prepareNoteContentForLark(file, example, "file-name"), `# File Name Title\n\n${example}`, "code examples must remain literal");
}
const inlineImageExample = `# Use \`${logo}\` in HTML`;
assert.equal(prepareNoteContentForLark(file, inlineImageExample, 'file-name'), `# File Name Title\n\n${inlineImageExample}`, 'inline code must remain literal');

const htmlListTable = [
	"| 方案 | 做法 | 优点 |",
	"| --- | --- | --- |",
	"| **推荐** | <ul><li>查询 **模式**</li><li>[调用](https://example.com) 与 `OPT`</li></ul> | <ul><li>保留<br>换行</li></ul> |"
].join("\n");
const compatibleTable = [
	"| 方案 | 做法 | 优点 |",
	"| --- | --- | --- |",
	"| **推荐** | • 查询 **模式**<br>• [调用](https://example.com) 与 `OPT` | • 保留<br>换行 |"
].join("\n");
assert.equal(
	prepareNoteContentForLark(file, htmlListTable, "file-name"),
	`# File Name Title\n\n${compatibleTable}`
);
assert.equal(
	prepareNoteContentForLark(file, compatibleTable, "file-name"),
	`# File Name Title\n\n${compatibleTable}`
);
assert.equal(
	prepareNoteContentForLark(file, htmlListTable.replace(/\n/g, "\r\n") + "\r\n", "file-name"),
	`# File Name Title\n\n${compatibleTable}\n`
);

const unchangedTableListContent = [
	"",
	"<ul><li>表格外列表</li></ul>",
	"| 普通 | 表格 |\n| --- | --- |\n| A | B<br>C |",
	"| 代码 |\n| --- |\n| `<ul><li>字面量</li></ul>` |",
	"| 代码 |\n| --- |\n| ``<ul><li>`字面量`</li></ul>`` |",
	"| 嵌套 |\n| --- |\n| <ul><li>父<ul><li>子</li></ul></li></ul> |",
	"| 不完整 |\n| --- |\n| <ul><li>未闭合 |",
	"| 转义 |\n| --- |\n| \\<ul><li>字面量</li></ul> |",
	"    | 缩进代码 |\n    | --- |\n    | <ul><li>字面量</li></ul> |",
	...["```", "~~~", "````"].map((fence) => `${fence}md\n${htmlListTable}\n${fence}`)
];
for (const content of unchangedTableListContent) {
	assert.equal(prepareNoteContentForLark(file, content, "file-name"), `# File Name Title\n\n${content}`);
}

const longUnclosedTableList = `| 长列表 |\n| --- |\n| <ul>${"<li>item</li>".repeat(2000)} |`;
assert.equal(
	prepareNoteContentForLark(file, longUnclosedTableList, "file-name"),
	`# File Name Title\n\n${longUnclosedTableList}`
);

console.log("note content tests passed");
