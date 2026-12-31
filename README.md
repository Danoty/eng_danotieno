# DAN 360 Digital Identity · v7.0.0
## Publish to GitHub Pages
1. Extract this ZIP. Create/open your desired public GitHub repository.
2. Upload **all the extracted files, including .nojekyll**, directly into the repository root (not an extra enclosing folder). Commit.
3. Under repository Settings > Pages, choose Deploy from a branch, main (or your branch), / (root), and Save.
4. Open the Pages URL once deployed. No build step or login is required for visitors.
5. In the Android app, unlock the owner workspace and set the hosted HTTPS URL. The public website detects its own URL.
6. Optional: edit config.js siteUrl and complete Supabase setup using the separate source archive if you want remotely managed public entries and optional live AI. No secrets in config.js.
7. Public repository data is fetched only when requested from the public GitHub API; rate limits and connectivity may affect it.
8. On supported mobile browsers select Install app/Add to Home Screen. The PWA caches the bundled public portfolio and PDFs; live GitHub, online AI and cloud entries require internet.
9. For updated releases, change the CACHE version in sw.js before publishing. Publish complete file sets together; the update screen lets users apply a waiting worker.
10. SEO: metadata and Person structured data included. For a known URL, add an absolute canonical URL and sitemap if desired; indexing is not guaranteed.
## Privacy
The site intentionally includes the profile photo and business contact details in the public CV. Review the contents before uploading. Do not publish private evidence, identifiers or credentials, keys, or the Android project.
The website's public content is read-only by default. The optional backend needs configuration and administration; instructions are in the separate source archive.

The website includes the signed native APK, downloadable from Innovation > Website & updates > Get Android APK. This is manual installation, not Play Store distribution. APK signing identity matches version 6; review the requested Android install prompt before accepting.
