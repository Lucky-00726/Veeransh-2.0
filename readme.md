# Veeransh 2.0 — NCC Annual Magazine Website
## Deshbandhu College

---

## 📁 REQUIRED Folder Structure

```
ncc-sentinel-magazine/
├── index.html
├── style.css
├── script.js
│
├── magazine/
│   └── magazine.pdf          ← Your full PDF here (for download button)
│
├── sounds/
│   └── pageturn.mp3          ← Your page-turn sound file here
│      (also works: pageturn.ogg or pageturn.wav — update index.html accordingly)
│
└── assets/
    └── images/
        ├── page-0001.jpg     ← Page 1  image
        ├── page-0002.jpg     ← Page 2  image
        ├── page-0003.jpg     ← Page 3  image
        │   ...
        └── page-0111.jpg     ← Page 111 image (your last page)
```

---

## 🖼️ EXPORTING YOUR PDF TO IMAGES

### Method 1 — Adobe Acrobat (best quality)
1. Open your PDF in Acrobat
2. File → Export To → Image → JPEG
3. Set resolution to 150–200 DPI (enough for screen, not too heavy)
4. Export → all pages will be saved as individual JPEGs

Then rename them:
- Windows (PowerShell):
  ```powershell
  $i=1; Get-ChildItem *.jpg | Rename-Item -NewName { "page-" + ($i++).ToString("D4") + ".jpg" }
  ```
- Mac/Linux (Terminal):
  ```bash
  i=1; for f in *.jpg; do mv "$f" "$(printf 'page-%04d.jpg' $i)"; ((i++)); done
  ```

### Method 2 — Free: ImageMagick (command line)
```bash
# Install ImageMagick first (https://imagemagick.org)
magick -density 150 magazine.pdf -quality 85 assets/images/page-%04d.jpg
# Note: ImageMagick starts at 0000, so rename page-0000.jpg → page-0001.jpg and shift all
```

### Method 3 — Free: Smallpdf / IlovePDF (online)
1. Go to https://smallpdf.com/pdf-to-jpg
2. Upload your PDF, convert, download ZIP
3. Rename files to page-0001.jpg, page-0002.jpg, etc.

---

## ⚙️ CONFIGURATION in script.js

Open `script.js` and find these two lines near the top of the flipbook section (~line 270):

```javascript
const TOTAL_PAGES = 111;                        // ← change to your actual page count
const IMAGE_PATH  = 'assets/images/page-{n}.jpg'; // ← change if your path/name differs
```

If your images are PNG instead of JPG:
```javascript
const IMAGE_PATH = 'assets/images/page-{n}.png';
```

If your images have a different naming pattern, e.g. `veeransh-0001.jpg`:
```javascript
const IMAGE_PATH = 'assets/images/veeransh-{n}.jpg';
```

---

## 🔊 SOUND FILE

Place your .mp3 file at: `sounds/pageturn.mp3`

If your file has a different name, edit `index.html`:
```html
<audio id="pageTurnSound" preload="auto">
  <source src="sounds/YOUR-FILENAME.mp3" type="audio/mpeg">
</audio>
```

---

## 🚀 RUNNING LOCALLY

**IMPORTANT:** You must use a local server — do NOT just double-click index.html.
Browsers block loading local image files directly (CORS policy).

### VS Code — Live Server (easiest)
1. Install the **Live Server** extension in VS Code
2. Right-click `index.html` → **Open with Live Server**
3. Opens at `http://127.0.0.1:5500`

### Python
```bash
cd ncc-sentinel-magazine
python -m http.server 8000
# Open: http://localhost:8000
```

---

## 🌐 GITHUB PAGES DEPLOYMENT

1. Push the entire folder to a GitHub repository
2. Settings → Pages → Source: `main` branch, root `/`
3. Your site is live at: `https://yourusername.github.io/repo-name`

**Note on image size:** 111 images × ~150KB each ≈ ~16MB total.
This is fine for GitHub Pages (limit is 1GB).
For faster loading, compress images using https://squoosh.app

---

## ✏️ CUSTOMISATION QUICK REFERENCE

| What to change | Where |
|---|---|
| Magazine name (VEERANSH 2.0) | Search in `index.html` |
| College name (Deshbandhu College) | Search in `index.html` |
| Total pages | `script.js` → `TOTAL_PAGES` |
| Image path/pattern | `script.js` → `IMAGE_PATH` |
| PDF download file | `index.html` → `href="magazine/magazine.pdf"` |
| Sound file | `sounds/pageturn.mp3` |
| Colors | `style.css` → `:root` variables |
| Events/Achievements/Gallery | Replace text & image `src` in `index.html` |

---

*Veeransh 2.0 — Deshbandhu College NCC Unit · 2025*