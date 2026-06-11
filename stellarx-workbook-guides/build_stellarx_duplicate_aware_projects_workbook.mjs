import fs from "node:fs/promises";
import path from "node:path";
import { SpreadsheetFile, Workbook } from "@oai/artifact-tool";

const outputDir = path.resolve("outputs", "stellarx_duplicate_aware_projects");
const outputPath = path.join(outputDir, "StellarX_Duplicate_Aware_60_Project_Prompts_and_SwitchX_Guide.xlsx");
const sourceMarkdown = path.resolve("stellarx_duplicate_aware_codex_prompts.md");

const markdown = await fs.readFile(sourceMarkdown, "utf8");
const blocks = [...markdown.matchAll(/##\s+(\d+)\.\s+([^\n]+)\n\n```text\n([\s\S]*?)\n```/g)];

const trackMap = {
  "Track 1 - Remittance & Cross-Border Payments": "Remittance",
  "Track 2 - Financial Inclusion & Everyday Payments": "Financial Inclusion",
  "Track 3 - DeFi, Stablecoins & Real-World Assets": "DeFi / RWA",
  "Track 4 - AI-Powered Stellar Apps": "AI",
  "Track 5 - Social Impact": "Social Impact",
  "Track 6 - Open Innovation": "Open Innovation",
};

const primitiveById = {
  1: "Memos + payment history",
  2: "Horizon health + sample payment",
  3: "Memos + payments",
  4: "Claimable balances",
  5: "Oracle estimate + payments",
  6: "Claimable balances / micropayments",
  7: "Multi-operation payments",
  8: "Refund payments + Horizon history",
  9: "Sponsored reserves",
  10: "Memos + settlement payments",
  11: "Soroban invoice contract",
  12: "Classic asset issuer transparency",
  13: "Classic assets + trustlines",
  14: "Classic assets + batch payouts",
  15: "AMM pool analytics",
  16: "AI + sample payment",
  17: "AI + memo safety",
  18: "AI + trustline analysis",
  19: "AI + Soroban debugging",
  20: "AI + Horizon tx lookup",
  21: "Soroban trigger contract",
  22: "Soroban hash records",
  23: "Memos + Horizon ledger",
  24: "Soroban forward contract",
  25: "Soroban credentials + payments",
  26: "Soroban RPC / TTL",
  27: "Claimable balances",
  28: "SEP-31 sandbox flow",
  29: "Soroban raffle contract",
  30: "Muxed accounts",
  31: "SEP-10 wallet login",
  32: "Horizon account checks",
  33: "Payment requests + memos",
  34: "Horizon reconciliation",
  35: "Trustline cleanup",
  36: "Regulated asset operations",
  37: "Multi-signature payments",
  38: "Fee-bump transactions",
  39: "Account merge safety",
  40: "Sponsored trustlines",
  41: "Soroban registry records",
  42: "Soroban event indexing",
  43: "Warranty ownership records",
  44: "Soroban service escrow",
  45: "Soroban milestone escrow",
  46: "Refundable deposits",
  47: "Soroban bid-bond escrow",
  48: "Document hash verification",
  49: "Credential hash registry",
  50: "Milestone stipend release",
  51: "Settlement payments",
  52: "Multi-operation royalty payouts",
  53: "Payment memo crediting",
  54: "Horizon eligibility checks",
  55: "Treasury monitoring",
  56: "Cancellation proof records",
  57: "Horizon tax export",
  58: "Soroban deployment checklist",
  59: "Asset issuer migration",
  60: "Submission QA checklist",
};

function extractLine(prompt, label) {
  const match = prompt.match(new RegExp(`^${label}:\\s*(.+)$`, "m"));
  return match ? match[1].trim() : "";
}

function extractSummary(prompt) {
  const lines = prompt.split(/\r?\n/).map((line) => line.trim()).filter(Boolean);
  const buildLine = lines.find((line) => line.startsWith("Build "));
  return buildLine || lines.find((line) => line.includes("Build an app")) || "";
}

function extractPrimitive(prompt) {
  const lower = prompt.toLowerCase();
  if (lower.includes("claimable balance")) return "Claimable balances";
  if (lower.includes("soroban")) return "Soroban contract";
  if (lower.includes("trustline")) return "Trustlines / classic assets";
  if (lower.includes("multi-operation")) return "Multi-operation payments";
  if (lower.includes("horizon")) return "Horizon history / ledger data";
  if (lower.includes("memo")) return "Memos + payments";
  if (lower.includes("multiplexed")) return "Muxed accounts";
  return "Stellar payments";
}

const projects = blocks.map((block) => {
  const id = Number(block[1]);
  const title = block[2].trim();
  const prompt = block[3].trim();
  const track = extractLine(prompt, "Track");
  return {
    id,
    title,
    track,
    shortTrack: trackMap[track] || track,
    productType: extractLine(prompt, "Product type"),
    wallet: extractLine(prompt, "Wallet pattern"),
    primitive: primitiveById[id] || extractPrimitive(prompt),
    summary: extractSummary(prompt),
    prompt,
  };
});

if (projects.length !== 60) {
  throw new Error(`Expected 60 project prompts, found ${projects.length}`);
}

const projectStartRow = 6;
const projectEndRow = projectStartRow + projects.length - 1;
const promptEndRow = 1 + projects.length;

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

function stylePanel(range) {
  range.format = {
    fill: "#F8FAFC",
    font: { color: "#111827" },
    verticalAlignment: "middle",
    wrapText: true,
    borders: { preset: "all", style: "thin", color: "#CBD5E1" },
  };
}

const workbook = Workbook.create();

const projectSheet = workbook.worksheets.add("Projects");
projectSheet.showGridLines = false;

projectSheet.getRange("A1:O1").merge();
projectSheet.getRange("A1").values = [["StellarX Duplicate-Aware 60 Project Prompt Tracker"]];
projectSheet.getRange("A1").format = {
  fill: "#0F172A",
  font: { bold: true, color: "#FFFFFF", size: 16 },
  horizontalAlignment: "center",
  verticalAlignment: "middle",
};
projectSheet.getRange("A1").format.rowHeightPx = 34;

projectSheet.getRange("A2:C3").merge();
projectSheet.getRange("A2").values = [["How to use: type your GitHub username in H2. Then put the same username in the Builder GitHub Username column for the project you will make. Matching rows turn yellow automatically."]];
stylePanel(projectSheet.getRange("A2:C3"));

projectSheet.getRange("G2").values = [["Your GitHub Username"]];
projectSheet.getRange("H2").values = [[""]];
projectSheet.getRange("G2:H2").format = {
  fill: "#DBEAFE",
  font: { bold: true, color: "#1E3A8A" },
  borders: { preset: "all", style: "thin", color: "#93C5FD" },
  horizontalAlignment: "center",
};
projectSheet.getRange("H2").format = {
  fill: "#FEF3C7",
  font: { bold: true, color: "#92400E" },
  borders: { preset: "all", style: "medium", color: "#F59E0B" },
};

projectSheet.getRange("K2").values = [["Yellow row = assigned to username in H2"]];
projectSheet.getRange("K2:O2").merge();
projectSheet.getRange("K2").format = {
  fill: "#FEF08A",
  font: { bold: true, color: "#713F12" },
  horizontalAlignment: "center",
  borders: { preset: "all", style: "thin", color: "#CA8A04" },
};

const headers = [
  "ID",
  "Project",
  "Track",
  "Product Type",
  "Core Stellar Primitive",
  "Idea Summary",
  "Builder GitHub Username",
  "Repo Name",
  "Repo URL",
  "Status",
  "GitHub PR Link",
  "Issue Link",
  "Pitch Deck Link",
  "Prompt Sheet Row",
  "Notes",
];
projectSheet.getRange("A5:O5").values = [headers];
styleHeader(projectSheet.getRange("A5:O5"));
projectSheet.getRange("A5:O5").format.rowHeightPx = 34;

const rows = projects.map((project, index) => [
  project.id,
  project.title,
  project.shortTrack,
  project.productType,
  project.primitive,
  project.summary,
  "",
  "",
  `=IF(AND($G${index + 6}<>"",$H${index + 6}<>""),"https://github.com/"&$G${index + 6}&"/"&$H${index + 6},"")`,
  "Available",
  "",
  "",
  "",
  index + 2,
  "",
]);
projectSheet.getRange(`A${projectStartRow}:O${projectEndRow}`).values = rows;
styleBody(projectSheet.getRange(`A${projectStartRow}:O${projectEndRow}`));
projectSheet.getRange(`A${projectStartRow}:O${projectEndRow}`).format.rowHeightPx = 58;
projectSheet.getRange(`A${projectStartRow}:A${projectEndRow}`).format.horizontalAlignment = "center";
projectSheet.getRange(`J${projectStartRow}:N${projectEndRow}`).format.horizontalAlignment = "center";
projectSheet.getRange(`I${projectStartRow}:M${projectEndRow}`).format.font = { color: "#0563C1", underline: true };
projectSheet.getRange(`J${projectStartRow}:J${projectEndRow}`).dataValidation = {
  rule: { type: "list", values: ["Available", "Building", "Repo Created", "PR Created", "Issue Submitted", "Submitted", "Paused"] },
  prompt: { title: "Project Status", message: "Choose the current status for this project." },
};
projectSheet.getRange(`A${projectStartRow}:O${projectEndRow}`).conditionalFormats.addCustom('=$J6="Submitted"', {
  fill: "#DCFCE7",
  font: { color: "#14532D" },
});
projectSheet.getRange(`A${projectStartRow}:O${projectEndRow}`).conditionalFormats.addCustom('=AND($H$2<>"",$G6=$H$2)', {
  fill: "#FEF08A",
  font: { color: "#111827" },
});
projectSheet.tables.add(`A5:O${projectEndRow}`, true, "ProjectTracker");
projectSheet.freezePanes.freezeRows(5);
setColumnWidths(projectSheet, [
  ["A:A", 48],
  ["B:B", 245],
  ["C:C", 155],
  ["D:D", 220],
  ["E:E", 165],
  ["F:F", 430],
  ["G:G", 190],
  ["H:H", 190],
  ["I:I", 260],
  ["J:J", 105],
  ["K:K", 230],
  ["L:L", 260],
  ["M:M", 230],
  ["N:N", 105],
  ["O:O", 250],
]);

const promptSheet = workbook.worksheets.add("Full Prompts");
promptSheet.showGridLines = false;
promptSheet.getRange("A1:F1").values = [[
  "ID",
  "Project",
  "Track",
  "Core Stellar Primitive",
  "Copy-Paste Codex Prompt",
  "Duplicate Check Note",
]];
styleHeader(promptSheet.getRange("A1:F1"));
promptSheet.getRange("A1:F1").format.rowHeightPx = 34;
promptSheet.getRange(`A2:F${promptEndRow}`).values = projects.map((project) => [
  project.id,
  project.title,
  project.shortTrack,
  project.primitive,
  project.prompt,
  "Checked against open issues on 2026-06-11 and selected to avoid close duplicates.",
]);
styleBody(promptSheet.getRange(`A2:F${promptEndRow}`));
promptSheet.getRange(`A2:F${promptEndRow}`).format.rowHeightPx = 210;
promptSheet.getRange(`A2:A${promptEndRow}`).format.horizontalAlignment = "center";
promptSheet.tables.add(`A1:F${promptEndRow}`, true, "FullPromptTable");
promptSheet.freezePanes.freezeRows(1);
setColumnWidths(promptSheet, [
  ["A:A", 48],
  ["B:B", 245],
  ["C:C", 155],
  ["D:D", 170],
  ["E:E", 760],
  ["F:F", 240],
]);

const guideSheet = workbook.worksheets.add("Repo Push Guide");
guideSheet.showGridLines = false;
guideSheet.getRange("A1:D1").merge();
guideSheet.getRange("A1").values = [["GitHub Repository Creation and Push Guide"]];
guideSheet.getRange("A1").format = {
  fill: "#0F172A",
  font: { bold: true, color: "#FFFFFF", size: 15 },
  horizontalAlignment: "center",
  verticalAlignment: "middle",
};
guideSheet.getRange("A1").format.rowHeightPx = 34;

const guideRows = [
  ["Step", "Action", "Command / URL", "Notes"],
  ["1", "Pick a project", "Projects sheet", "Enter your GitHub username in H2 and in the selected row's Builder GitHub Username cell."],
  ["2", "Create repo on GitHub", "https://github.com/new", "Use the Repo Name from the tracker or a short kebab-case version of the project name. Keep it public if required by the workshop."],
  ["3", "Open terminal in your local project folder", "PowerShell, VS Code Terminal, or Git Bash", "Run commands from the root folder containing package.json or README.md."],
  ["4", "Initialize git if needed", "git init", "Skip if the project is already a git repo."],
  ["5", "Check current files", "git status", "Review changes before committing."],
  ["6", "Stage files", "git add .", "Do not add secrets such as .env.local if it contains private keys."],
  ["7", "Commit work", "git commit -m \"Initial StellarX project build\"", "Use a clear commit message."],
  ["8", "Set branch name", "git branch -M main", "GitHub expects main for most new repos."],
  ["9", "Connect remote", "git remote add origin https://github.com/<your-username>/<repo-name>.git", "If origin exists, use: git remote set-url origin https://github.com/<your-username>/<repo-name>.git"],
  ["10", "Push to GitHub", "git push -u origin main", "After pushing, paste the GitHub repo URL into the Projects sheet."],
  ["11", "Update README", "README.md", "Include problem, user flow, Stellar primitives used, setup, network, contract IDs/asset issuers, limitations, license, and novelty note."],
  ["12", "Submission checklist", "Workshop issue template", "Use the repo URL, live app URL if any, network details, team info, and novelty note."],
];
guideSheet.getRange("A3:D15").values = guideRows;
styleHeader(guideSheet.getRange("A3:D3"));
styleBody(guideSheet.getRange("A4:D15"));
guideSheet.getRange("A4:A15").format.horizontalAlignment = "center";
guideSheet.getRange("A3:D15").format.rowHeightPx = 54;
guideSheet.tables.add("A3:D15", true, "RepoPushGuide");
setColumnWidths(guideSheet, [
  ["A:A", 60],
  ["B:B", 220],
  ["C:C", 520],
  ["D:D", 430],
]);

const checklist = [
  ["README Requirement", "What to include"],
  ["Project name", "Exact title from the tracker."],
  ["Problem", "Specific user pain in the Philippines or target community."],
  ["Core flow", "One working demo flow, not a broad wishlist."],
  ["How it uses Stellar", "Payments, memos, claimable balances, trustlines, custom assets, Soroban, Horizon, RPC, or Freighter."],
  ["Network", "Testnet, Horizon URL, RPC URL, and contract IDs if any."],
  ["Setup", "Install, env vars, run commands, deploy contract steps if needed."],
  ["Limitations", "What is mocked, testnet-only, or future work."],
  ["Novelty note", "Why it is not a duplicate and what makes it useful."],
];
guideSheet.getRange("A18:B26").values = checklist;
styleHeader(guideSheet.getRange("A18:B18"));
styleBody(guideSheet.getRange("A19:B26"));
guideSheet.getRange("A18:B26").format.rowHeightPx = 42;
guideSheet.tables.add("A18:B26", true, "ReadmeChecklist");

const switchSheet = workbook.worksheets.add("SwitchX Guide");
switchSheet.showGridLines = false;
switchSheet.getRange("A1:F1").merge();
switchSheet.getRange("A1").values = [["SwitchX Hackathon Application Guide"]];
switchSheet.getRange("A1").format = {
  fill: "#0F172A",
  font: { bold: true, color: "#FFFFFF", size: 15 },
  horizontalAlignment: "center",
  verticalAlignment: "middle",
};
switchSheet.getRange("A1").format.rowHeightPx = 34;

switchSheet.getRange("A3:F3").merge();
switchSheet.getRange("A3").values = [["Step 1: Complete your SwitchX profile first at https://app.switchx.pro/dashboard/profile"]];
switchSheet.getRange("A3").format = {
  fill: "#DBEAFE",
  font: { bold: true, color: "#1E3A8A" },
  borders: { preset: "all", style: "thin", color: "#93C5FD" },
  wrapText: true,
};

const profileRows = [
  ["Profile Field", "Suggested Input", "Required?", "Notes"],
  ["Display Name", "Pixeeee", "Yes", "Use the name you want visible to organizers."],
  ["Email", "kimdanez21@gmail.com", "Private", "The screenshot shows this as private."],
  ["Phone", "09661603362", "Yes", "Use the active phone number connected to you."],
  ["Country", "Philippines", "Yes", "Country cannot be changed once set."],
  ["Province / State", "Quezon", "Yes", "Select Quezon."],
  ["City", "Lucena City", "Yes", "Use Lucena City."],
  ["Gender", "Male", "Yes", "Select the correct option for your profile."],
  ["I am a", "Student", "Yes", "Select Student."],
  ["Telegram ID", "@pixeeeofficial", "Yes", "Include @ if the field accepts it."],
  ["GitHub", "https://github.com/Pixeeee", "Recommended", "Use the GitHub account that owns the repo."],
  ["Twitter / X", "https://x.com/pixeee_official", "Optional", "Use if available."],
  ["LinkedIn", "https://www.linkedin.com/in/da%C3%B1ez-kim-7bb036310/", "Optional", "Use if available."],
  ["Discord ID", "pixeee.", "Optional", "Use exact Discord username."],
];
switchSheet.getRange("A5:D18").values = profileRows;
styleHeader(switchSheet.getRange("A5:D5"));
styleBody(switchSheet.getRange("A6:D18"));
switchSheet.getRange("A5:D18").format.rowHeightPx = 42;
switchSheet.tables.add("A5:D18", true, "SwitchProfileFields");

switchSheet.getRange("A21:F21").merge();
switchSheet.getRange("A21").values = [["Step 2: Apply for the hackathon at https://app.switchx.pro/dashboard/applications, then submit the project details below."]];
switchSheet.getRange("A21").format = {
  fill: "#FEF3C7",
  font: { bold: true, color: "#92400E" },
  borders: { preset: "all", style: "thin", color: "#F59E0B" },
  wrapText: true,
};

const projectDetailRows = [
  ["SwitchX Field", "What to enter", "Copy-ready guidance"],
  ["Project Name*", "Use the exact Project title from the Projects sheet.", "Example: OFW Remittance Receipt Reconciliation"],
  ["Describe your idea*", "Summarize what the app does and how the user flow works.", "[Project Name] is a Stellar testnet application that helps [target user] complete [main workflow] with verifiable, low-cost Stellar transactions. The MVP focuses on one working demo flow: connect wallet, preview the action, sign, submit, poll finality, and show the transaction result."],
  ["What problem it solves*", "Explain the real pain point.", "Many users still rely on manual records, screenshots, cash handling, or trusted middlemen. This project reduces friction by using Stellar for transparent settlement, verifiable records, and faster confirmation on testnet."],
  ["Who is your main target customer", "Name a specific user group.", "Use the target user from the prompt, such as OFWs, cooperatives, small merchants, clinics, schools, developers, NGOs, or local organizations in the Philippines."],
  ["What stage is your project*", "Pick the closest option in SwitchX.", "Prototype / early build"],
  ["If already started building, show what you have built so far", "Paste your GitHub repository URL.", "Use the Repo URL generated in the Projects sheet after you enter Builder GitHub Username and Repo Name."],
  ["How do you plan to use Stellar tech stack in this project*", "Mention exact Stellar primitives.", "This project uses Stellar testnet, Freighter wallet signing, Horizon for balances/history, and @stellar/stellar-sdk v14. If Soroban is used, contract calls are simulated, assembled, signed, submitted, and polled until SUCCESS. Transactions are never treated as successful until finality polling confirms them."],
  ["Team Members", "Choose Solo or Have team.", "Select Solo if only you are building it. Select Have team if you have teammates and add their details."],
  ["Stage Submission", "Submit online requirements.", "Prepare: 1. GitHub PR link, 2. Pitch deck link/file, 3. GitHub issue link created in github.com/shashis132/stellarX-workshop/issues."],
  ["GitHub PR*", "Paste the PR URL to the workshop repo.", "Create a PR to the required repo after adding your submission file or following the workshop instructions."],
  ["Submit Project", "Paste the issue link.", "Create an issue in https://github.com/shashis132/stellarX-workshop/issues using the required project template, then paste that issue link."],
];
switchSheet.getRange("A23:C34").values = projectDetailRows;
styleHeader(switchSheet.getRange("A23:C23"));
styleBody(switchSheet.getRange("A24:C34"));
switchSheet.getRange("A23:C34").format.rowHeightPx = 68;
switchSheet.tables.add("A23:C34", true, "SwitchProjectFields");

const submissionRows = [
  ["Order", "Task", "Link / Output", "Done?"],
  ["1", "Pick one project and enter your GitHub username in Projects!H2 plus the selected project row.", "Projects sheet", ""],
  ["2", "Create a new GitHub repository for that project.", "https://github.com/new", ""],
  ["3", "Push your project code to GitHub.", "Use Repo Push Guide sheet", ""],
  ["4", "Prepare README with problem, flow, Stellar usage, setup, network, contract IDs, limitations, and novelty note.", "README.md", ""],
  ["5", "Create an issue in the StellarX workshop repo.", "https://github.com/shashis132/stellarX-workshop/issues", ""],
  ["6", "Create the required PR to the workshop repo and copy the PR link.", "GitHub PR URL", ""],
  ["7", "Prepare a pitch deck about your project and team.", "PDF, PPTX, or share link", ""],
  ["8", "Open SwitchX applications page and submit all project details.", "https://app.switchx.pro/dashboard/applications", ""],
  ["9", "Paste PR link, pitch deck, and issue link into the Projects sheet.", "Projects columns K to M", ""],
  ["10", "Set Status to Submitted after final submission.", "Projects column J", ""],
];
switchSheet.getRange("A37:D47").values = submissionRows;
styleHeader(switchSheet.getRange("A37:D37"));
styleBody(switchSheet.getRange("A38:D47"));
switchSheet.getRange("A37:D47").format.rowHeightPx = 48;
switchSheet.getRange("D38:D47").dataValidation = {
  rule: { type: "list", values: ["Yes", "No"] },
  prompt: { title: "Done?", message: "Choose Yes after completing this task." },
};
switchSheet.getRange("A37:D47").conditionalFormats.addCustom('=$D38="Yes"', {
  fill: "#DCFCE7",
  font: { color: "#14532D" },
});
switchSheet.tables.add("A37:D47", true, "SwitchSubmissionChecklist");

setColumnWidths(switchSheet, [
  ["A:A", 210],
  ["B:B", 280],
  ["C:C", 680],
  ["D:D", 110],
  ["E:E", 120],
  ["F:F", 120],
]);
switchSheet.freezePanes.freezeRows(3);

const check = await workbook.inspect({
  kind: "table",
  range: "Projects!A1:O12",
  include: "values,formulas",
  tableMaxRows: 12,
  tableMaxCols: 15,
  maxChars: 3000,
});
console.log(check.ndjson);

const errors = await workbook.inspect({
  kind: "match",
  searchTerm: "#REF!|#DIV/0!|#VALUE!|#NAME\\?|#N/A",
  options: { useRegex: true, maxResults: 100 },
  summary: "final formula error scan",
  maxChars: 1000,
});
console.log(errors.ndjson);

await fs.mkdir(outputDir, { recursive: true });
const projectPreview = await workbook.render({ sheetName: "Projects", autoCrop: "all", scale: 1, format: "png" });
await fs.writeFile(path.join(outputDir, "Projects_preview.png"), new Uint8Array(await projectPreview.arrayBuffer()));
const promptsPreview = await workbook.render({ sheetName: "Full Prompts", range: "A1:F8", scale: 1, format: "png" });
await fs.writeFile(path.join(outputDir, "Full_Prompts_preview.png"), new Uint8Array(await promptsPreview.arrayBuffer()));
const guidePreview = await workbook.render({ sheetName: "Repo Push Guide", autoCrop: "all", scale: 1, format: "png" });
await fs.writeFile(path.join(outputDir, "Repo_Push_Guide_preview.png"), new Uint8Array(await guidePreview.arrayBuffer()));
const switchPreview = await workbook.render({ sheetName: "SwitchX Guide", autoCrop: "all", scale: 1, format: "png" });
await fs.writeFile(path.join(outputDir, "SwitchX_Guide_preview.png"), new Uint8Array(await switchPreview.arrayBuffer()));

const output = await SpreadsheetFile.exportXlsx(workbook);
await output.save(outputPath);
console.log(outputPath);
