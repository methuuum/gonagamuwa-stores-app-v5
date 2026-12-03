# Gonagamuwa Stores v5.2.1 — Print Font Update

## What's new
- Larger, clearer supplier names and IDs (11.5 pt), date numbers (10 pt), final weight headers (8.5 pt) and month/year heading (14 pt) on A3 blank tea sheets.
- Increased text weight and automatic font fitting for long supplier names.
- Retains existing table dimensions, equal-width daily columns, wider final three columns, A3 landscape layout and 50 suppliers per full page.
- All existing inline editing, Blue Glass UI, billing and offline SQLite features retained.

## Update and build
Back up your existing data. Upload the extracted archive contents to the existing v5 repository root, commit to main, and push tag `v5.2.1`. GitHub Actions builds a Windows NSIS installer and attaches it to a draft release. Manual workflow dispatch produces an artifact only. Test the installer before publishing.

The Tauri identifier and database backend are unchanged. Windows build, upgrade and physical print verification remain required.

**Developed by Methuuum** 🇱🇰
