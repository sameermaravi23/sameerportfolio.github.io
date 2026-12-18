# Sameer Maravi — Portfolio

A static website (HTML, CSS and plain JavaScript). There is no build step, so GitHub Pages can serve the files exactly as they are.

**Live address:** https://sameermaravi23.github.io/sameerportfolio.github.io/

---

## Put it on GitHub

### Option A: in the browser (no software needed)
1. Open your repository **sameermaravi23/sameerportfolio.github.io** on github.com.
2. Delete the old files: open each one, click the **⋯** menu, then **Delete file**, and commit. Or use **Code → Download ZIP** first to keep a backup.
3. Click **Add file → Upload files**.
4. Unzip `Sameer-Portfolio-Website.zip` on your computer. Open the folder, select **everything inside it** (`index.html`, `404.html`, `css`, `js`, `assets` and the rest) and drag it all onto the upload page.
   - Upload the *contents*, not the folder itself. `index.html` must sit at the top level of the repository.
   - Hidden files such as `.nojekyll` may not show up when you select files. If GitHub doesn't list it, create it yourself: **Add file → Create new file**, name it `.nojekyll`, leave it empty and commit.
5. Click **Commit changes**.
6. Go to **Settings → Pages**. Under *Build and deployment*, set **Source: Deploy from a branch**, **Branch: main** and **/ (root)**, then click **Save**.
7. Wait 1–2 minutes, then open the live address above. Press **Ctrl + F5** (or **Cmd + Shift + R** on a Mac) if you still see the old version.

### Option B: with Git
```bash
git clone https://github.com/sameermaravi23/sameerportfolio.github.io.git
cd sameerportfolio.github.io
git rm -r -q .                 # remove the old site
# copy everything from the unzipped folder into this one, including .nojekyll
git add -A
git commit -m "New portfolio design"
git push
```
Then check **Settings → Pages** as in step 6 above.

### Using a different repository name
If you put the site in a repository named `sameermaravi23.github.io`, the address becomes `https://sameermaravi23.github.io/`. In that case, update these three places:
- `index.html`: the `og:url`, `canonical` and `og:image` lines near the top
- `robots.txt` and `sitemap.xml`: the address
- `404.html`: change the "Back to the portfolio" link to `/`

---

## What's in the folder

| File / folder | What it does |
|---|---|
| `index.html` | The page itself |
| `css/style.css` | All styles. Colours and fonts are at the top. |
| `js/data.js` | **All your content**: projects, services, tools, experience, education, contact details |
| `js/main.js` | Filters, gallery, contact form, dark mode |
| `assets/resume/Sameer-Maravi-Resume.pdf` | Your résumé, opened by both **Download CV** buttons |
| `assets/img/projects/` | One folder of images per project |
| `assets/img/og.jpg` | The preview image shown when the link is shared on WhatsApp, LinkedIn and similar apps |
| `404.html` | Shown when someone opens a wrong address |
| `.nojekyll`, `robots.txt`, `sitemap.xml` | Tell GitHub Pages and search engines how to treat the site |

---

## Updating content

Everything you'll want to change is in `js/data.js`.

- **Résumé:** replace `assets/resume/Sameer-Maravi-Resume.pdf` with your new PDF, using the same file name.
- **Social links:** fill in `PROFILE.socials` (linkedin, behance, instagram, dribbble). Empty links stay hidden.
- **Add a project:** create a folder in `assets/img/projects/` with `cover.webp`, `01.webp`, `01-t.webp` (a small thumbnail), `02.webp`, `02-t.webp` and so on, then add one line to `PROJECTS`. `type` chooses the frame: `web` (browser), `app` (phones), `deck` (slide), `social` (post grid), `logo` (tile) or `ai` (image grid).
- **Live websites:** add `live: "https://…"` to a project for a **Live** label and a Visit link. Use a homepage screenshot as its `cover.webp`.
- **Tools:** edit `TOOLS`. Each tool's `group` decides whether it appears under *Design* or *Generative AI*.

The hero numbers (projects, screens, posts) are counted from `PROJECTS` automatically.

## Contact form
GitHub Pages can't send email. The form opens the visitor's email app or WhatsApp with their message already written, so nothing needs to be set up.
