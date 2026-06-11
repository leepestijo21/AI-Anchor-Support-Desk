import fs from "node:fs/promises";
import path from "node:path";
import { SpreadsheetFile, Workbook } from "@oai/artifact-tool";

const outputDir = path.resolve("outputs", "stellarx_hackathon_application_guide");
const outputPath = path.join(outputDir, "StellarX_Hackathon_Application_Guide_v3.xlsx");
const applicationLink = "https://app.switchx.pro/camp/stellarx-philippines";

const projects = [
  ["PortClear-Ledger", "https://github.com/Pixeeee/PortClear-Ledger.git"],
  ["TiwalaMarket-ID", "https://github.com/Pixeeee/TiwalaMarket-ID.git"],
  ["SulongLoan", "https://github.com/Pixeeee/SulongLoan.git"],
  ["ReliefRoute-Ledger", "https://github.com/Pixeeee/ReliefRoute-Ledger.git"],
  ["BayanWallet-Lite", "https://github.com/Pixeeee/BayanWallet-Lite.git"],
  ["BidsOnChain", "https://github.com/Pixeeee/BidsOnChain.git"],
  ["MediTrace-PH", "https://github.com/Pixeeee/MediTrace-PH.git"],
  ["PadalaNet", "https://github.com/Pixeeee/PadalaNet.git"],
  ["TituloChain", "https://github.com/Pixeeee/TituloChain.git"],
  ["AyudaDisbursementPlatform", "https://github.com/Pixeeee/AyudaDisbursementPlatform.git"],
];

function setColumnWidths(sheet, widths) {
  widths.forEach(([range, width]) => {
    sheet.getRange(range).format.columnWidthPx = width;
  });
}

function styleHeader(range) {
  range.format = {
    fill: "#111827",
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

const guideText = [
  `STELLARX APPLICATION LINK`,
  applicationLink,
  "",
  "USE THIS GUIDE ONCE FOR ALL PROJECTS",
  "1. Pick one project from the Project column.",
  "2. Copy its repository link from the REPOSITORIES column.",
  "3. Open the StellarX application link above.",
  "4. Fill the profile/details section using these details:",
  "   Full Name: Pixeeee",
  "   Email: kimdanez21@gmail.com",
  "   Phone Number: 09661603362",
  "   Country: Philippines",
  "   Province / State: Quezon",
  "   City: Lucena City",
  "   Gender: Male",
  "   I Am A: Student",
  "   Telegram: @pixeeeofficial",
  "   GitHub: https://github.com/Pixeeee",
  "   Twitter / X: https://x.com/pixeee_official",
  "   LinkedIn: https://www.linkedin.com/in/da%C3%B1ez-kim-7bb036310/",
  "   Discord ID: pixeee.",
  "",
  "APPLICATION ANSWER GUIDE",
  "Project Name*: use the exact project name from the table.",
  "Describe your idea*: [Project Name] is a Stellar-powered application focused on fast, low-cost, transparent digital transactions for real users in the Philippines.",
  "What problem it solves*: It removes manual, hard-to-track workflows by giving users a clear digital process with verifiable blockchain records.",
  "Main target customer: students, small businesses, community groups, local users, and organizations in the Philippines.",
  "Stage: Prototype / early build.",
  "If already started building: paste the GitHub repository link from the table.",
  "How to use Stellar tech stack: use Stellar for fast low-cost transfers, transparent transaction history, wallet-based user flows, assets, and Soroban smart contracts where needed.",
  "Team members: No.",
  "Referral Code: optional / leave blank.",
  "",
  "HOW TO CLONE PROPERLY",
  "1. Install Git first: https://git-scm.com/downloads",
  "2. Open Terminal, PowerShell, Command Prompt, or VS Code Terminal.",
  "3. Copy the repo URL from the REPOSITORIES column.",
  "4. Run: git clone <repository-url>",
  "5. Run: cd <project-folder>",
  "6. Open README.md and follow the project install/run commands.",
  "",
  "HOW TO PUSH TO YOUR OWN GITHUB",
  "1. Create a new empty repository in your own GitHub account.",
  "2. In the cloned project folder, run:",
  "   git remote -v",
  "3. Change the remote to your own repo:",
  "   git remote set-url origin https://github.com/<your-username>/<your-repo>.git",
  "4. Make sure the branch is main:",
  "   git branch -M main",
  "5. Push to your own GitHub:",
  "   git push -u origin main",
  "6. Use your own GitHub repo link in the application after pushing.",
  "",
  "COMPLETED COLUMN",
  "Choose Yes after submitting. The project row turns yellow automatically.",
].join("\n");

const workbook = Workbook.create();
const sheet = workbook.worksheets.add("Application Guide");
sheet.showGridLines = false;

sheet.getRange("A1:F1").values = [[
  "APPLICATION LINK AND GUIDE",
  "Project",
  "REPOSITORIES",
  "Email",
  "Name",
  "Completed",
]];
styleHeader(sheet.getRange("A1:F1"));
sheet.getRange("A1:F1").format.rowHeightPx = 32;

sheet.getRange("A2:A46").merge();
sheet.getRange("A2").values = [[guideText]];
sheet.getRange("A2").format = {
  fill: "#F8FAFC",
  font: { color: "#111827", size: 10 },
  verticalAlignment: "top",
  horizontalAlignment: "left",
  wrapText: true,
  borders: { preset: "all", style: "medium", color: "#94A3B8" },
};

const rows = projects.map(([project, repo]) => [project, repo, "", "", "No"]);
while (rows.length < 30) {
  rows.push(["", "", "", "", "No"]);
}
while (rows.length < 45) {
  rows.push(["", "", "", "", "No"]);
}
sheet.getRange("B2:F46").values = rows;
styleBody(sheet.getRange("B2:F46"));
sheet.getRange("B2:C11").format.font = { color: "#0563C1", underline: true };
sheet.getRange("F2:F46").dataValidation = {
  rule: { type: "list", values: ["Yes", "No"] },
  prompt: { title: "Completed?", message: "Choose Yes after submitting this application." },
};
sheet.getRange("B2:F46").conditionalFormats.addCustom('=$F2="Yes"', {
  fill: "#FEF08A",
  font: { color: "#111827" },
});

sheet.freezePanes.freezeRows(1);
setColumnWidths(sheet, [
  ["A:A", 585],
  ["B:B", 230],
  ["C:C", 455],
  ["D:D", 210],
  ["E:E", 180],
  ["F:F", 120],
]);
sheet.getRange("A2:A46").format.rowHeightPx = 28;
sheet.getRange("B2:F46").format.rowHeightPx = 26;
sheet.tables.add("B1:F46", true, "ApplicationTracker");

const check = await workbook.inspect({
  kind: "table",
  range: "Application Guide!A1:F12",
  include: "values,formulas",
  tableMaxRows: 12,
  tableMaxCols: 6,
  maxChars: 3000,
});
console.log(check.ndjson);

const errors = await workbook.inspect({
  kind: "match",
  searchTerm: "#REF!|#DIV/0!|#VALUE!|#NAME\\?|#N/A",
  options: { useRegex: true, maxResults: 50 },
  summary: "formula error scan",
  maxChars: 1000,
});
console.log(errors.ndjson);

await fs.mkdir(outputDir, { recursive: true });
const preview = await workbook.render({ sheetName: "Application Guide", autoCrop: "all", scale: 1, format: "png" });
await fs.writeFile(path.join(outputDir, "Application_Guide_v3.png"), new Uint8Array(await preview.arrayBuffer()));

const output = await SpreadsheetFile.exportXlsx(workbook);
await output.save(outputPath);
console.log(outputPath);
