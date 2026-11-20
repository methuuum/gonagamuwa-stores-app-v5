# Gonagamuwa Stores 5.0 — Windows Offline Edition

Offline Windows tea collection, supplier account, shop-credit and monthly billing system built with **Tauri 2 + SQLite**. The UI is in Sinhala.

## Features

- Supplier management with search, edit, and pagination (50 suppliers per page). Editing a supplier retains the supplier's page.
- Tea leaf daily records, shop credit, additional deductions and monthly bills.
- Confirmed bills, reports, print/PDF output and A4 landscape two-copy printing (slightly larger text).
- Updated light/dark UI, settings zoom controls and confirmation dialogs for supported destructive record actions.
- Startup logo animation reading **Gonagamuwa Stores 5.0** (presentation-only; it does not authenticate or manage the database).
- PIN login using the original working v4 logic.
- **Manual JSON backup** with a Save As destination picker each time, and JSON restore with confirmation. No scheduled automatic backups.
- Local SQLite storage. The app does **not** require Firebase or Chrome localStorage.

## Important data safety

Before updating an existing working installation, use its Settings page to export a manual backup to a separate disk or USB drive. This release keeps the same Tauri application identifier (`lk.gonagamuwa.stores`) to retain the existing SQLite application-data location. **Do not delete the old app's data folder.** Test restore on non-production data before relying on it. An installer build does not prove runtime safety.

## Build Windows EXE with GitHub Actions

1. Unzip this project so that `package.json`, `web/`, `src-tauri/` and `.github/` are at the repository root.
2. Push it to a private GitHub repository, including the hidden `.github/workflows/build-apps.yml` file.
3. Open **Actions → Build Tauri Windows EXE → Run workflow** on the main branch.
4. On success, download the **Gonagamuwa-Stores-Tauri-Windows-EXE** artifact and extract the NSIS `.exe` installer.
5. Test PIN login, settings theme, supplier edit/pagination, zoom, manual backup/restore, and A4 two-copy print preview before production use.

### Optional version tags

Pushing a `v5.0.0` tag also triggers a build. The workflow stores the installer as an Actions artifact; it does not publish a GitHub Release automatically.

## Development

On Windows with Node.js 22+, Rust toolchain and WebView2 installed:

```sh
npm install
npm run desktop
npm run build:windows
```

`npm run build:windows` creates an NSIS installer under `src-tauri/target/release/bundle/nsis/`.

## Chrome testing versus Windows

The separately distributed Chrome Test ZIP uses a `browser-bridge.js` adapter and browser localStorage. **This final Windows project does not use that adapter.** It uses the original Tauri bridge to save data in SQLite. Do not copy the browser test adapter into the Windows project.

## Notes

Backup and restore can replace financial data: keep a verified backup before restoring. A Google Drive-synced folder may be selected in the Save As dialog, but online upload is managed by Google Drive for desktop, not by this app.
