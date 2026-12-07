Receipt Dashboard PWA (V7)

Upload index.html, manifest.webmanifest, sw.js, icon-192.png and icon-512.png to the same HTTPS site directory (e.g. GitHub Pages). Do not upload receipts, credentials, tokens or emails.db.
On iPhone: open the HTTPS URL in Safari, Share > Add to Home Screen; launch from the icon, import Receipts.zip once from Files/iCloud Drive. The installed app may have its own storage separate from Safari, so import inside the installed app.
ZIP and calculated amounts are saved in IndexedDB on the device. Clear local copy deletes the archive record. Keep the original ZIP as backup; iOS may reclaim storage.
Offline: after an online visit, the app shell is cached. PDF.js and resources are cached as requested; uncached fonts/maps may require internet. Use original PDF links as fallback. No Gmail or Python required.
