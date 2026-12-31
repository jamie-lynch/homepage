# Homepage

The front page of [jamielynch.co.uk](https://jamielynch.co.uk). It links to the projects on its subdomains.

![The homepage, with a panel each for Patch, Acht, Touchline and Pundit](site/preview.png)

It's plain HTML, CSS and a little JavaScript in `site/`, with no build step. To see it locally:

```sh
python3 -m http.server --directory site
```

Every push to `main` publishes `site/` to GitHub Pages.

## Adding a project

1. Add another `<a class="project">` to `site/index.html` with a picture, name, sentence and address.
2. Give it colours in `site/style.css`.
3. Replace `site/preview.png`, the 1200 by 630 image shown when the page is shared.

## Licence

[MIT](LICENSE). The fonts are under the SIL Open Font License, included beside them in `site/fonts/`.
