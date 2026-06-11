# StellarX Workbook Guides

Workbook and prompt-generation project for StellarX hackathon/application materials.

## Structure

- `build_stellarx_workbook.mjs` - builds the v2 application guide workbook.
- `build_stellarx_workbook_v3.mjs` - builds the v3 application guide workbook.
- `build_duplicate_aware_prompts_workbook.mjs` - builds a duplicate-aware prompt workbook.
- `build_stellarx_duplicate_aware_projects_workbook.mjs` - builds the 60-project duplicate-aware workbook and SwitchX guide.
- `stellarx_duplicate_aware_codex_prompts.md` - source prompt list.
- `outputs/` - generated spreadsheets and preview images.

## Commands

```bash
npm run build:application-guide
npm run build:application-guide-v3
npm run build:duplicate-prompts
npm run build:duplicate-projects
```

These scripts use `@oai/artifact-tool`, which is available in the Codex document/spreadsheet artifact runtime.

