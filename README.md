# D3 About Me Scrollytelling Template

This is a single-page, scroll-driven personal website built with:

- Semantic HTML
- Responsive CSS
- Vanilla JavaScript
- D3.js v7
- `IntersectionObserver` for scroll activation

## Run it

The fastest option is to open `index.html` in a browser.

For a local web server, run this command from the project folder:

```bash
python3 -m http.server 8000
```

Then open:

```text
http://localhost:8000
```

## Personalize it

Most content is stored near the top of `script.js` inside the `profile` object.

Edit:

- `name`
- `intro`
- `headlineStats`
- `timeline`
- `toolkit`

Each timeline entry includes a `visual` object.

Available visualization types:

- `bar`
- `skills`
- `donut`
- `numbers`
- `flow`

Example:

```js
{
  year: "2027",
  category: "Milestone",
  title: "Launched a new product",
  summary: "A short explanation of what happened.",
  details: [
    "A supporting accomplishment.",
    "Another supporting accomplishment."
  ],
  visual: {
    type: "bar",
    title: "Launch results",
    caption: "What the chart communicates.",
    data: [
      { label: "Users", value: 1200 },
      { label: "Teams", value: 8 }
    ],
    suffix: ""
  }
}
```

## Contact links

Update the four links in the `#contact` section of `index.html`.

## Colors and layout

Edit the CSS variables at the top of `styles.css`:

```css
:root {
  --background: #07111f;
  --surface: #0d1a2d;
  --text: #f3f7fc;
  --muted: #aab8ca;
  --accent: #69e2c4;
  --accent-2: #8cb4ff;
}
```

## Deployment

This is a static website, so it can be hosted on:

- GitHub Pages
- Netlify
- Vercel
- Cloudflare Pages
- Any basic web server

No build step is required.
