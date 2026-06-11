import fs from "node:fs/promises";
import path from "node:path";
import { SpreadsheetFile, Workbook } from "@oai/artifact-tool";

const sourcePath = path.resolve("stellarx_duplicate_aware_codex_prompts.md");
const outputDir = path.resolve("outputs", "stellarx_duplicate_aware_prompts");
const outputPath = path.join(outputDir, "StellarX_Duplicate_Aware_Project_Prompts.xlsx");

const markdown = await fs.readFile(sourcePath, "utf8");

const entries = [];
const sectionRegex = /## (\d+)\. ([^\n]+)\n\n```text\n([\s\S]*?)```/g;
let match;
while ((match = sectionRegex.exec(markdown)) !== null) {
  const number = Number(match[1]);
  const project = match[2].trim();
  const prompt = match[3].trim();
  const track = prompt.match(/Track:\s*(.+)/)?.[1]?.trim() ?? "";
  const productType = prompt.match(/Product type:\s*(.+)/)?.[1]?.trim() ?? "";
  const duplicateNote = prompt.match(/Avoid[^\n]+/)?.[0]?.trim()
    ?? prompt.match(/This is not[^\n]+/)?.[0]?.trim()
    ?? "Checked against open issue list; scoped to avoid close duplicates.";
  entries.push({ number, project, track, productType, duplicateNote, prompt });
}

if (entries.length !== 30) {
  throw new Error(`Expected 30 project prompts, found ${entries.length}`);
}

function setColumnWidths(sheet, widths) {
  widths.forEach(([range, width]) => {
    sheet.getRange(range).format.columnWidthPx = width;
  });
}

function styleTitle(range, fill = "#0F172A") {
  range.format = {
    fill,
    font: { bold: true, color: "#FFFFFF", size: 16 },
    horizontalAlignment: "left",
    verticalAlignment: "middle",
  };
}

function styleHeader(range, fill = "#111827") {
  range.format = {
    fill,
    font: { bold: true, color: "#FFFFFF" },
    horizontalAlignment: "center",
    verticalAlignment: "middle",
    wrapText: true,
    borders: { preset: "all", style: "thin", color: "#CBD5E1" },
  };
}

function styleBody(range) {
  range.format = {
    verticalAlignment: "top",
    wrapText: true,
    borders: { preset: "all", style: "thin", color: "#E5E7EB" },
  };
}

const workbook = Workbook.create();

const tracker = workbook.worksheets.add("Project Tracker");
tracker.showGridLines = false;

tracker.getRange("A1:H1").merge();
tracker.getRange("A1").values = [["StellarX Duplicate-Aware Project Prompt Tracker"]];
styleTitle(tracker.getRange("A1:H1"));
tracker.getRange("A1:H1").format.rowHeightPx = 34;

tracker.getRange("A2").values = [["Your GitHub username"]];
tracker.getRange("B2").values = [[""]];
tracker.getRange("C2:H2").merge();
tracker.getRange("C2").values = [["Type a GitHub username in B2. Rows where Assigned GitHub Username matches B2 turn yellow."]];
tracker.getRange("A2:H2").format = {
  fill: "#F8FAFC",
  font: { bold: true, color: "#111827" },
  verticalAlignment: "middle",
  borders: { preset: "all", style: "thin", color: "#CBD5E1" },
};
tracker.getRange("B2").format = {
  fill: "#FEF3C7",
  font: { bold: true, color: "#111827" },
  borders: { preset: "all", style: "medium", color: "#F59E0B" },
};

tracker.getRange("A4:H4").values = [[
  "#",
  "Project",
  "Track",
  "Product Type",
  "Duplicate-Aware Scope Note",
  "Assigned GitHub Username",
  "Claim Match",
  "Full Prompt",
]];
styleHeader(tracker.getRange("A4:H4"));
tracker.getRange("A4:H4").format.rowHeightPx = 36;

const trackerRows = entries.map((entry) => [
  entry.number,
  entry.project,
  entry.track,
  entry.productType,
  entry.duplicateNote,
  "",
  "",
  entry.prompt,
]);

tracker.getRange("A5:H34").values = trackerRows;
styleBody(tracker.getRange("A5:H34"));
tracker.getRange("A5:A34").format.horizontalAlignment = "center";
tracker.getRange("F5:F34").format.fill = "#F8FAFC";
tracker.getRange("F5:F34").format.font = { bold: true, color: "#334155" };
tracker.getRange("G5:G34").format.horizontalAlignment = "center";
tracker.getRange("H5:H34").format.font = { color: "#0F172A", size: 9 };

for (let row = 5; row <= 34; row += 1) {
  tracker.getRange(`G${row}`).values = [[`=IF(AND(TRIM($B$2)<>"",LOWER(TRIM($F${row}))=LOWER(TRIM($B$2))),"YES","")`]];
}

tracker.getRange("A5:H34").conditionalFormats.addCustom('=AND(TRIM($B$2)<>"",LOWER(TRIM($F5))=LOWER(TRIM($B$2)))', {
  fill: "#FEF08A",
  font: { color: "#111827" },
});

tracker.freezePanes.freezeRows(4);
setColumnWidths(tracker, [
  ["A:A", 45],
  ["B:B", 230],
  ["C:C", 245],
  ["D:D", 210],
  ["E:E", 360],
  ["F:F", 230],
  ["G:G", 105],
  ["H:H", 520],
]);
tracker.getRange("A5:H34").format.rowHeightPx = 118;
tracker.tables.add("A4:H34", true, "ProjectPromptTracker");

const prompts = workbook.worksheets.add("Full Prompts");
prompts.showGridLines = false;
prompts.getRange("A1:D1").merge();
prompts.getRange("A1").values = [["Full Codex Prompts"]];
styleTitle(prompts.getRange("A1:D1"));
prompts.getRange("A3:D3").values = [["#", "Project", "Track", "Prompt"]];
styleHeader(prompts.getRange("A3:D3"));

const promptRows = entries.map((entry) => [
  entry.number,
  entry.project,
  entry.track,
  entry.prompt,
]);
prompts.getRange("A4:D33").values = promptRows;
styleBody(prompts.getRange("A4:D33"));
prompts.getRange("A4:A33").format.horizontalAlignment = "center";
prompts.getRange("D4:D33").format.font = { size: 9, color: "#111827" };
prompts.freezePanes.freezeRows(3);
setColumnWidths(prompts, [
  ["A:A", 45],
  ["B:B", 260],
  ["C:C", 280],
  ["D:D", 780],
]);
prompts.getRange("A4:D33").format.rowHeightPx = 185;
prompts.tables.add("A3:D33", true, "FullPrompts");

const guide = workbook.worksheets.add("How To Use");
guide.showGridLines = false;
guide.getRange("A1:D1").merge();
guide.getRange("A1").values = [["How To Use This Workbook"]];
styleTitle(guide.getRange("A1:D1"));
guide.getRange("A3:B11").values = [
  ["Step", "Instruction"],
  ["1", "Open the Project Tracker sheet."],
  ["2", "Type your GitHub username in cell B2."],
  ["3", "Put a GitHub username in Assigned GitHub Username for any project row."],
  ["4", "If the assigned username matches B2, the row turns yellow."],
  ["5", "Copy the Full Prompt cell into Codex to start the selected project."],
  ["6", "Use the Full Prompts sheet if you prefer larger prompt cells."],
  ["7", "Keep the scope tight: one working testnet flow is better than many unfinished features."],
  ["8", "Before posting, check the GitHub issues again in case new duplicates were submitted."],
];
styleHeader(guide.getRange("A3:B3"));
styleBody(guide.getRange("A4:B11"));
setColumnWidths(guide, [
  ["A:A", 80],
  ["B:B", 720],
]);
guide.getRange("A4:B11").format.rowHeightPx = 32;

const check = await workbook.inspect({
  kind: "table",
  range: "Project Tracker!A1:H10",
  include: "values,formulas",
  tableMaxRows: 10,
  tableMaxCols: 8,
  maxChars: 4000,
});
console.log(check.ndjson);

const errors = await workbook.inspect({
  kind: "match",
  searchTerm: "#REF!|#DIV/0!|#VALUE!|#NAME\\?|#N/A",
  options: { useRegex: true, maxResults: 100 },
  summary: "formula error scan",
  maxChars: 2000,
});
console.log(errors.ndjson);

await fs.mkdir(outputDir, { recursive: true });

for (const sheetName of ["Project Tracker", "Full Prompts", "How To Use"]) {
  const preview = await workbook.render({ sheetName, autoCrop: "all", scale: 1, format: "png" });
  await fs.writeFile(path.join(outputDir, `${sheetName.replaceAll(" ", "_")}.png`), new Uint8Array(await preview.arrayBuffer()));
}

const output = await SpreadsheetFile.exportXlsx(workbook);
await output.save(outputPath);
console.log(outputPath);
