# Project Rules — Edukasaun Timor Interactive Student Book
- Build using vanilla HTML, CSS, and JavaScript (no external frameworks or build steps).
- Use a Service Worker **Network-First** (online-first) strategy so updates load cleanly while online and lessons stay available offline.
- Keep the UI clean, responsive, mobile-first, and accessible for students and teachers with low tech literacy.
- Brand styling: match the Edukasaun Timor logo dark blue (`#12254A`) and clean high-contrast typography.
- Goal: convert student book PDF chapters into responsive web pages with inline embedded audio players matching the Edukasaun Timor English Audio nomenclature (`K7-PP-LL-AA`, `K8-PP-LL-AA`).
- Master audio catalog Google Sheet: **Edukasaun Timor - Audio Catalog** (`Catalog` tab, Spreadsheet ID: `1AczTe4SpRe2UElNRzdBcA999QlJiXf_e-YvO9Fgu3t4`, URL: `https://docs.google.com/spreadsheets/d/1AczTe4SpRe2UElNRzdBcA999QlJiXf_e-YvO9Fgu3t4/edit`).
- When starting or resuming development work on this project, automatically ensure a local dev server (`python -m http.server 8001` or similar open port) is running in the background.
