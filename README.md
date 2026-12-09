<div align="center">

<img src="web/icon.png" width="110" alt="Gonagamuwa Stores logo" />

# GONAGAMUWA STORES
###  ගෝනගමුව ස්ටෝර්ස් · BLUE GLASS EDITION

<img src="https://readme-typing-svg.demolab.com?font=Inter&weight=600&size=19&pause=1400&color=3B82F6&center=true&vCenter=true&width=650&lines=Modern+Tea+Collection+Management;Offline+Business+Management;Designed+for+Everyday+Operations" alt="Modern tea collection management" />

![Version](https://img.shields.io/badge/Version-5.3.2-2563EB?style=for-the-badge)
![Platform](https://img.shields.io/badge/Platform-Windows-0078D4?style=for-the-badge&logo=windows)
![Offline](https://img.shields.io/badge/Mode-Offline-1E40AF?style=for-the-badge)
![Language](https://img.shields.io/badge/UI-Sinhala-60A5FA?style=for-the-badge)

**A modern desktop management system for Sri Lankan tea collection businesses.**

[Features](#features) · [Installation](#installation) · [Development](#development) · [Data Safety](#data-safety)

[![Releases](https://img.shields.io/badge/Windows-View_Releases-2563EB?style=for-the-badge&logo=github)](https://github.com/methuuum/gonagamuwa-stores-app-v5/releases)

</div>

---

## Overview

Gonagamuwa Stores brings daily tea leaf collection, supplier accounts, shop credit, deductions and monthly billing into one Sinhala-language Windows desktop application. It is designed for local business operations without a mandatory cloud service, with records stored in a local SQLite database.

## Features

| Module | Capabilities |
| :--- | :--- |
| Dashboard | Daily and monthly summaries, charts, quick actions and recent activity |
| Supplier management | Search, edit, pagination and welfare membership filtering |
| Tea records | Daily weight entries and monthly supplier totals |
| Shop credit | Credit records, repayments and outstanding balances |
| Deductions | Additional supplier deductions for monthly settlement |
| Monthly billing | Bill preparation, confirmation and printable reports |
| Reports | Monthly tea sheets, confirmed bills and print/PDF output |
| Blank tea sheets | A3 landscape, 50 suppliers per page, blank weight fields for handwriting |
| Settings | Light/dark themes, zoom, manual backup and restore |

## Blue Glass Edition · v5.1.0

- Premium blue glass-inspired interface with the original top navigation layout.
- Animated dashboard cards and monthly tea collection charts.
- Compact top-right notifications with a two-second display duration.
- Notification center with session-based history.
- Matching live date and clock pills, plus icon-only notification and settings controls.
- Refined tables, search controls, dialogs and light/dark themes.
- Equal-width daily columns and wider total, deducted weight and net weight columns on blank tea sheets.

## Technology Stack

<div align="center">

![Tauri](https://img.shields.io/badge/Tauri_2-0F172A?style=for-the-badge&logo=tauri&logoColor=FFC131)
![Rust](https://img.shields.io/badge/Rust-0F172A?style=for-the-badge&logo=rust)
![SQLite](https://img.shields.io/badge/SQLite-0F172A?style=for-the-badge&logo=sqlite&logoColor=60A5FA)
![JavaScript](https://img.shields.io/badge/JavaScript-0F172A?style=for-the-badge&logo=javascript)
![HTML5](https://img.shields.io/badge/HTML5-0F172A?style=for-the-badge&logo=html5)
![CSS3](https://img.shields.io/badge/CSS3-0F172A?style=for-the-badge&logo=css3&logoColor=60A5FA)
![GitHub Actions](https://img.shields.io/badge/GitHub_Actions-0F172A?style=for-the-badge&logo=githubactions)

</div>

```mermaid
flowchart LR
    A[Windows desktop UI] --> B[Tauri bridge]
    B --> C[Rust backend]
    C --> D[(Local SQLite)]
    A --> E[Print and PDF]
    C --> F[JSON backup and restore]
```

## Installation

1. Back up your existing business data before updating.
2. Open the repository's [Releases](https://github.com/methuuum/gonagamuwa-stores-app-v5/releases) page.
3. Download the Windows NSIS `.exe` installer from a published release, when available.
4. Install over the existing v5 installation without deleting its application data.
5. Verify supplier records, balances, billing and print previews before using the update for live transactions.

The Windows app uses SQLite and does not require Firebase. The separate Chrome test edition is for development/testing and is not a replacement for the production desktop database.

## Development

Requirements: Windows, Node.js 22+, Rust stable, WebView2 and the Windows C++ build tools required by Tauri.

```bash
npm install
npm run desktop
```

Run the bridge test and build the Windows installer:

```bash
node test_bridge.cjs
npm run build:windows
```

Installer output: `src-tauri/target/release/bundle/nsis/`.

### GitHub Actions

Open **Actions → Build Tauri Windows EXE → Run workflow** to create a Windows installer artifact. Pushing a version tag such as `v5.3.2` also triggers the build and publishes the Windows installer for this version after a successful build.

## Project Structure

```text
.
├── .github/workflows/     # Windows build and release automation
├── src-tauri/             # Rust backend and Tauri configuration
├── web/                   # Sinhala UI, styles and application logic
├── package.json           # Dependencies and build scripts
├── test_bridge.cjs        # Bridge tests
└── README.md
```

## Data Safety

> [!IMPORTANT]
> Export a verified JSON backup before updating or restoring. Keep a separate copy outside the application data folder. Do not delete the existing SQLite database.

The application retains the Tauri identifier `lk.gonagamuwa.stores` for v5 data-location compatibility. Backup is manual; automatic cloud backup is not included. Validate the installer and database upgrade on non-production data before relying on it.

## Release History

| Version | Edition |
| :--- | :--- |
| v5.3.2 | Unified Shop Credit Update — full deductions on bills, combined carry-forward, Seettu installments 1–36 and automatic transfer of unpaid deductions to shop credit |
| v5.3.1 | Seettu and Report List Update — conditional Seettu deductions, compact A4 ledger lists and clearer Super Leaf display |
| v5.3.0 | Super Leaf Edition — separate leaf grades and prices, mixed daily records, decimal weight deduction and improved keyboard navigation |
| v5.2.2 | Keyboard Navigation Update — arrow-key cell navigation, Enter/Shift+Enter save and move, automatic scrolling and supplier page navigation |
| v5.2.1 | Print Font Update — larger, clearer A3 blank sheet text, automatic supplier name fitting and unchanged cell size / page layout |
| v5.2.0 | Inline Sheet Edition — in-cell tea editing, row/column highlighting, zero/clear support, confirmed-month tea edits and cleaner Sinhala A3 blank sheets |
| v5.1.0 | Blue Glass Edition — interface and reporting improvements |
| v5.0.0 | Windows Offline Edition — Tauri and SQLite |

See [Releases](https://github.com/methuuum/gonagamuwa-stores-app-v5/releases) for published builds. Windows build and upgrade verification remain required for v5.3.2.

---

<div align="center">

### Designed for local businesses. Built for everyday work.

**Developed by Methuuum**

[![GitHub](https://img.shields.io/badge/GitHub-methuuum-181717?style=for-the-badge&logo=github)](https://github.com/methuuum)

Gonagamuwa Stores · Sri Lanka 🇱🇰

</div>
