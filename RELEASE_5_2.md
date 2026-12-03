# Gonagamuwa Stores v5.2.0 — Inline Sheet Edition

## What's new
- Enter or edit daily tea weights directly inside the monthly tea sheet.
- Highlight the selected supplier row and date column.
- Press Enter to save; Escape to cancel.
- Save an explicit zero or clear a cell to remove its daily entries.
- Edit tea records in previously confirmed months.
- Preserve previously confirmed financial bill snapshots and carried-forward debt; tea edits do not recalculate them.
- Simplified A3 landscape blank tea sheet: Sinhala month and year at top left, equal daily columns, wider final three weight columns, 50 suppliers per full page. Turn off print headers and footers if shown by the print engine.
- Retains Blue Glass UI, notifications, welfare filter and offline SQLite backend.

## Update and build
Back up existing data before installation. Upload the archive contents to the existing v5 repository root, including `.github`, `web` and `src-tauri`. Commit to `main`, then push tag `v5.2.0` on that commit. The existing GitHub Actions workflow builds the Windows NSIS installer and attaches it to a draft release. Test the installer before publishing the draft. Manual workflow dispatch produces a build artifact only.

The Tauri identifier and SQLite backend are unchanged. Windows build, upgrade and physical A3 print testing are not performed in this environment.

**Developed by Methuuum**
