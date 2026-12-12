# Flipbook Reader

Android book reader: PDF + EPUB, two-page spread with 3D page curl, library, bookmarks, last-page memory, paper/sepia/night themes.

## Set up (once)
1. On github.com, create a new repository (any name, e.g. `flipbook-reader`).
2. Upload everything from this folder to it, including the hidden `.github` folder, and commit to the `main` branch.
3. Open the **Actions** tab. The "Build APK" run starts by itself (about 5 to 8 minutes). If it doesn't, open it and press **Run workflow**.
4. When it finishes, open **Releases** on the repo's main page. Download `flipbook-reader.apk` on your tablet and open it. Allow "install unknown apps" for your browser when asked.

## Updates
Every push to `main` builds a new release. The app checks GitHub when it opens and shows a **Download version N** bar. For automatic updates, install the free **Obtainium** app and add your repo's URL. All builds use the same signing key (`debug.keystore`), so updates install over the old version and keep your library.

## Notes
- Books are stored inside the app. Remove a book from the library to free space.
- Large PDFs take a while to open because every page is prepared first.
- EPUB pages are laid out by the app, so page breaks differ from the publisher's.
