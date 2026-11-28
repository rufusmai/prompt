# Prompt - CSS Framework based on Bootstrap 5

Homepage: [https://prompt.rufusmaiwald.de/](https://prompt.rufusmaiwald.de/)

Prompt aims to improve the default look of Bootstrap buttons & inputs
and makes it look more modern.
Additionally new sections like headers are added with own components.

The whole project will get updated with new designs and components over time.

Prompt 3 is built on Bootstrap 5.3. For Bootstrap 4, use Prompt 2 (`prompt-css@2`).

## Get via package manager

NPM: `npm install prompt-css bootstrap`
Yarn: `yarn add prompt-css bootstrap`
Composer: `composer require rufusmaiwald/prompt`

Bootstrap is a peer dependency: Prompt compiles Bootstrap's styles with its own theme, so your project provides Bootstrap 5.3.

## Usage

### Compiled CSS

Use `dist/prompt.css` (or `dist/prompt.min.css`) instead of Bootstrap's stylesheet.
`dist/prompt_dark.css` is the dark theme.

```html
<link rel="stylesheet" href="node_modules/prompt-css/dist/prompt.min.css">
```

Bootstrap's JavaScript works as usual.

### Sass

Import Prompt instead of Bootstrap. Variables defined before the import override Prompt's and Bootstrap's defaults,
and entries in `$theme-colors` are added to Prompt's theme colors.

```scss
$theme-colors: (
  "brand": #146a28
);
$enable-rfs: false;

@import "prompt-css/scss/prompt"; // or prompt-css/scss/prompt_dark
```

Your Sass compiler needs to resolve imports from `node_modules` (Vite, webpack's sass-loader and `sass --load-path=node_modules` do).
Bootstrap 5 still uses `@import`, so silence Sass's `import` deprecation warning if needed.

## Direct Download

Download the full GitHub repository and use `dist/prompt.css` as the compiled stylesheet.

[Download](https://github.com/rufusmai/prompt/archive/master.zip)

## Development

```bash
npm install
npm run build       # compile dist/
npm run dev         # documentation with live reload on http://localhost:9000
npm run build-docs  # build the documentation into docs_dist/
npm run lint
```
