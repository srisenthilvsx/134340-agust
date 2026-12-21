# 134340 | A Little Universe for Agust

A static, mobile-friendly Christmas gift website.

## Add your personal assets

Place these files inside the `assets` folder:

- `agust-christmas.mp4` — your generated Christmas video
- `background-music.mp3` — only a recording you are authorised to use
- `suga-bg.jpg` — a SUGA image you have permission to use
- `video-poster.jpg` — optional thumbnail image for the video

The website still opens without these files, but the SUGA-inspired image area and video player will show their fallback designs until you add the assets.

## Edit the letter

Open `index.html` and find the section:

`<div class="letter-body" id="letterText" ...>`

Replace the sample paragraphs with your own note. The visitor can also edit the note in the browser and save that version on their own device. Browser-local edits do not change the public website for other visitors.

## Preview locally

Double-click `index.html` to preview the site. For best results, use a local development server (for example, VS Code Live Server).

## Publish

Upload the complete folder contents to a GitHub repository and enable GitHub Pages from Settings → Pages → Deploy from a branch → `main` → `/ (root)`.

The public URL will look like:
`https://YOUR-USERNAME.github.io/YOUR-REPOSITORY/`

Anyone with the link can view a public GitHub Pages site. Do not include private information.

## Music and image rights

Music and artist photographs may be copyrighted. Use only media you have permission to publish. A static site cannot bypass copyright or platform restrictions.
