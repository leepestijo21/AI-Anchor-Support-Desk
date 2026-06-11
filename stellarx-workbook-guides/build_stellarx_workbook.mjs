import fs from "node:fs/promises";
import path from "node:path";
import { SpreadsheetFile, Workbook } from "@oai/artifact-tool";

const outputDir = path.resolve("outputs", "stellarx_hackathon_application_guide");
const outputPath = path.join(outputDir, "StellarX_Hackathon_Application_Guide_v2.xlsx");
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

const personalDetails = [
  ["Full Name", "Pixeeee"],
  ["Email", "kimdanez21@gmail.com"],
  ["Phone Number", "Mobile: 09661603362"],
  ["Country", "Philippines"],
  ["Province / State", "Quezon"],
  ["City", "Lucena City"],
  ["Gender", "Male"],
  ["I Am A", "Student"],
  ["Telegram Handle", "@pixeeeofficial"],
  ["GitHub", "https://github.com/Pixeeee"],
  ["Twitter / X", "https://x.com/pixeee_official"],
  ["LinkedIn", "https://www.linkedin.com/in/da%C3%B1ez-kim-7bb036310/"],
  ["Discord ID", "pixeee."],
  ["Additional Info", ""],
];

const answerGuide = [
  ["Project Name*", "Use the exact project name from the tracker."],
  [
    "Describe your idea*",
    "[Project Name] is a Stellar-powered application focused on fast, low-cost, transparent digital transactions for real users in the Philippines. It uses blockchain records and wallet/payment flows to make the process easier to verify and easier to trust.",
  ],
  [
    "What problem it solves*",
    "It solves the lack of transparent, affordable, and easy-to-track financial or record workflows. Users often rely on manual processes, screenshots, paper records, or middlemen. The project gives them a clear digital workflow with verifiable activity.",
  ],
  [
    "Who is your main target customer",
    "Students, small businesses, community groups, local users, and organizations in the Philippines that need simple digital payments, records, identity, aid, loans, logistics, or marketplace workflows.",
  ],
  ["What stage is your project*", "Prototype / early build"],
  [
    "If started building, show what you have built so far",
    "Paste the GitHub repository link from the tracker.",
  ],
  [
    "How do you plan to use Stellar tech stack in this project*",
    "I plan to use Stellar for fast and low-cost value transfer, transparent transaction history, wallet-based user flows, and on-chain records where appropriate. The project can use Stellar accounts, payments, assets, and Soroban smart contracts depending on the final feature scope.",
  ],
  ["Do you have team members? *", "No"],
  ["Referral Code - optional", ""],
];

function applicationGuide(project, repo) {
  return [
    `Apply here: ${applicationLink}`,
    `Project Name: ${project}`,
    `GitHub link: ${repo}`,
    "Use Form Answer Guide for the long answers.",
    "Use Clone and Push Guide if you need to copy this project to your own GitHub.",
    "After submitting, set Completed to Yes.",
  ].join("\n");
}

function setColumnWidths(sheet, widths) {
  widths.forEach(([range, width]) => {
    sheet.getRange(range).format.columnWidthPx = width;
  });
}

function styleTitle(range, fill = "#0F172A") {
  range.format = {
    fill,
    font: { bold: true, color: "#FFFFFF", size: 14 },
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

const tracker = workbook.worksheets.add("Application Tracker");
tracker.showGridLines = false;
tracker.getRange("A1:F1").values = [[
  "APPLICATION LINK AND GUIDE",
  "Project",
  "REPOSITORIES",
  "Email",
  "Name",
  "Completed",
]];
styleHeader(tracker.getRange("A1:F1"));
tracker.getRange("A1:F1").format.rowHeightPx = 30;

const trackerRows = projects.map(([project, repo]) => [
  applicationGuide(project, repo),
  project,
  repo,
  "",
  "",
  "No",
]);
while (trackerRows.length < 30) {
  trackerRows.push(["", "", "", "", "", "No"]);
}
tracker.getRange("A2:F31").values = trackerRows;
styleBody(tracker.getRange("A2:F31"));
tracker.getRange("A2:A11").format.rowHeightPx = 108;
tracker.getRange("B2:C11").format.font = { color: "#0563C1", underline: true };
tracker.getRange("F2:F31").dataValidation = {
  rule: { type: "list", values: ["Yes", "No"] },
  prompt: { title: "Completed?", message: "Choose Yes when the application has been sent." },
};
tracker.getRange("A2:F31").conditionalFormats.addCustom('=$F2="Yes"', {
  fill: "#FEF08A",
  font: { color: "#111827" },
});
tracker.freezePanes.freezeRows(1);
setColumnWidths(tracker, [
  ["A:A", 480],
  ["B:B", 230],
  ["C:C", 455],
  ["D:D", 210],
  ["E:E", 180],
  ["F:F", 120],
]);
tracker.tables.add("A1:F31", true, "ApplicationTracker");

const guide = workbook.worksheets.add("Form Answer Guide");
guide.showGridLines = false;
guide.getRange("A1:D1").merge();
guide.getRange("A1").values = [["StellarX Hackathon Application Guide"]];
styleTitle(guide.getRange("A1:D1"));
guide.getRange("A1:D1").format.rowHeightPx = 34;

guide.getRange("A3:B3").values = [["Your Details", "Use these in the application profile/details section"]];
styleHeader(guide.getRange("A3:B3"), "#1F2937");
guide.getRange(`B4:B${3 + personalDetails.length}`).format.numberFormat = "@";
guide.getRange(`A4:B${3 + personalDetails.length}`).values = personalDetails;
styleBody(guide.getRange(`A4:B${3 + personalDetails.length}`));

const answerStart = 21;
guide.getRange(`A${answerStart}:B${answerStart}`).values = [["Application Field", "Recommended Answer / Guide"]];
styleHeader(guide.getRange(`A${answerStart}:B${answerStart}`), "#1F2937");
guide.getRange(`A${answerStart + 1}:B${answerStart + answerGuide.length}`).values = answerGuide;
styleBody(guide.getRange(`A${answerStart + 1}:B${answerStart + answerGuide.length}`));

guide.getRange("D3").values = [["Application Link + How to use"]];
styleHeader(guide.getRange("D3"), "#0F766E");
guide.getRange("D4:D12").values = [
  [`Application: ${applicationLink}`],
  ["1. Pick one project from Application Tracker."],
  ["2. Open the application link."],
  ["3. Fill profile/details using the Your Details section."],
  ["4. Replace [Project Name] with the exact project name."],
  ["5. Paste the GitHub repo link in the build/prototype question."],
  ["6. Use the recommended long answers on this sheet."],
  ["7. After sending, choose Yes in Completed."],
  ["8. The tracker row will turn yellow automatically."],
];
styleBody(guide.getRange("D4:D12"));
setColumnWidths(guide, [
  ["A:A", 220],
  ["B:B", 620],
  ["C:C", 28],
  ["D:D", 360],
]);
guide.getRange("B4:B35").format.wrapText = true;
guide.freezePanes.freezeRows(3);

const clone = workbook.worksheets.add("Clone and Push Guide");
clone.showGridLines = false;
clone.getRange("A1:F1").merge();
clone.getRange("A1").values = [["How to Clone a Project and Push It to Your Own GitHub"]];
styleTitle(clone.getRange("A1:F1"));
clone.getRange("A1:F1").format.rowHeightPx = 34;

clone.getRange("A3:B12").values = [
  ["Requirement", "Install Git and create/log in to your GitHub account."],
  ["Step 1", "Copy a repository URL from Application Tracker."],
  ["Step 2", "Open Terminal, Command Prompt, PowerShell, or VS Code Terminal."],
  ["Step 3", "Run: git clone <source-repository-url>"],
  ["Step 4", "Run: cd <project-folder>"],
  ["Step 5", "Create a new empty repository on your own GitHub account."],
  ["Step 6", "Run: git remote set-url origin https://github.com/<your-username>/<your-repo>.git"],
  ["Step 7", "Run: git branch -M main"],
  ["Step 8", "Run: git push -u origin main"],
  ["Application", "Paste your own GitHub repository link in the application if you pushed the project to your account."],
];
styleBody(clone.getRange("A3:B12"));
clone.getRange("A14:F14").values = [["Project", "Source Repository", "Clone Command", "Open Folder Command", "Set Your GitHub Remote", "Push Command"]];
styleHeader(clone.getRange("A14:F14"), "#1F2937");
clone.getRange("A15:F24").values = projects.map(([project, repo]) => [
  project,
  repo,
  `git clone ${repo}`,
  `cd ${project}`,
  `git remote set-url origin https://github.com/<your-username>/${project}.git`,
  "git branch -M main; git push -u origin main",
]);
styleBody(clone.getRange("A15:F24"));
clone.getRange("B15:C24").format.font = { color: "#0563C1" };
setColumnWidths(clone, [
  ["A:A", 245],
  ["B:B", 460],
  ["C:C", 535],
  ["D:D", 220],
  ["E:E", 530],
  ["F:F", 300],
]);
clone.freezePanes.freezeRows(14);
clone.tables.add("A14:F24", true, "CloneCommands");

const verify = await workbook.inspect({
  kind: "table",
  range: "Application Tracker!A1:F12",
  include: "values,formulas",
  tableMaxRows: 12,
  tableMaxCols: 6,
  maxChars: 3000,
});
console.log(verify.ndjson);

const errors = await workbook.inspect({
  kind: "match",
  searchTerm: "#REF!|#DIV/0!|#VALUE!|#NAME\\?|#N/A",
  options: { useRegex: true, maxResults: 50 },
  summary: "formula error scan",
  maxChars: 1000,
});
console.log(errors.ndjson);

await fs.mkdir(outputDir, { recursive: true });
for (const sheetName of ["Application Tracker", "Form Answer Guide", "Clone and Push Guide"]) {
  const preview = await workbook.render({ sheetName, autoCrop: "all", scale: 1, format: "png" });
  await fs.writeFile(
    path.join(outputDir, `${sheetName.replaceAll(" ", "_")}.png`),
    new Uint8Array(await preview.arrayBuffer()),
  );
}

const output = await SpreadsheetFile.exportXlsx(workbook);
await output.save(outputPath);
console.log(outputPath);
