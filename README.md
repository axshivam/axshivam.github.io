# Shiv Sharma’s portfolio

[Home](https://axshivam.github.io/) · [Projects](https://axshivam.github.io/projects/) · [Competitive programming](https://axshivam.github.io/CP/cp.html)

GitHub Pages can serve the checked-in HTML, CSS, JavaScript, fonts and illustrations from the repository root. There are no runtime package dependencies.

## Preview and edit

Run these commands in the repository root with Node.js and Python 3 installed.

```sh
node _src/build.mjs
python3 -m http.server 8182 --bind 127.0.0.1
```

Open [localhost](http://127.0.0.1:8182/). Use an HTTP server so root-relative links and the form work.

- Edit page content in `_src/home.html`, `_src/projects.html` and `_src/competitive.html`. The shared header and footer live in `_src/layout.html`.
- Update the six pinned repositories in `_src/projects.mjs` when GitHub pins change. The first three appear on the homepage. Each repository has a matching illustration in `assets/projects/`.
- Edit navigation, metadata, skills and the email recipient in `_src/build.mjs`. Run `node _src/build.mjs` after editing any source file. Include the regenerated `index.html`, `projects/index.html` and `CP/cp.html` when publishing changes.
- Edit styles and browser behavior directly in `assets/style.css` and `assets/site.js`.
- Replace `Shiv_Sharma_Resume.pdf` to update both the view and download links. This PDF is public.