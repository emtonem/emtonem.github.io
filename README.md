# Shugyla Aimyrzakyzy — Portfolio

Personal portfolio of Shugyla Aimyrzakyzy, a Robotics & Mechatronics student at Kazakh-British Technical University (Almaty, Kazakhstan). It shows my robotics projects (EVE, RailCam Robot), skills and education. Built with plain HTML, CSS and JavaScript and hosted on GitHub Pages.

**Live site:** https://emtonem.github.io

## Features
- Light/dark mode toggle (it remembers your choice)
- Typing animation, scroll-reveal animations, animated skill bars and counters
- Project cards you can filter by category
- Education timeline and achievements list
- Contact form that opens the visitor's email app
- Responsive layout for phones, tablets and desktops
- All content in one file (`data.js`)

## 1. Personalize it
Open **`data.js`** and replace the placeholders: your name, links, about text, skills, projects, timeline and achievements.
- Photo: put `me.jpg` in an `assets/` folder and set `photo: "assets/me.jpg"`.
- CV: put `cv.pdf` in `assets/` and set `cv: "assets/cv.pdf"`.

To preview it, double-click `index.html`.

## 2. Publish on GitHub Pages
1. Sign in to GitHub as **emtonem** and create a **new public repository** named exactly **`emtonem.github.io`**.
2. On the repository page, click **"uploading an existing file"**. Drag in `index.html`, `style.css`, `script.js`, `data.js`, `README.md` **and the whole `assets` folder** (it holds the RailCam images), then click **Commit changes**.
3. Go to **Settings → Pages**. Under *Build and deployment*, choose **Deploy from a branch**, set the branch to **main** and the folder to **/ (root)**, then click **Save**.
4. After 1–2 minutes your site is live at **https://emtonem.github.io**.

If you use Git on the command line instead:
```
git init
git add .
git commit -m "My portfolio"
git branch -M main
git remote add origin https://github.com/emtonem/emtonem.github.io.git
git push -u origin main
```
