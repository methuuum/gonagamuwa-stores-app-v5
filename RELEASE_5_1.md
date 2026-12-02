# v5.1.0 — Blue Glass Edition

Upload the contents of this archive to the existing v5 repository root, including .github and src-tauri. Commit to main. Create tag v5.1.0 on that commit. The workflow builds the NSIS installer and attaches it to a draft release. Review and publish only after testing. Manual workflow runs produce an artifact only.

Back up existing data before installing. Install over v5.0.0 without uninstalling; the Tauri identifier and SQLite backend are unchanged. Verify existing records, bill calculations, A3 blank sheet and backup/restore. Windows installer build and upgrade testing are not performed in this environment.
