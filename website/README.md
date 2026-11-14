# Romain Ollivier — Interactive Portfolio

Bilingual static portfolio with an immersive tactical-computer introduction, skills radar, professional timeline, and Surf Analytics project. Built with HTML, CSS and JavaScript, without a backend.

## Structure

- `index.html`: semantic page structure and metadata
- `css/`: ordered stylesheets; existing visual cascade preserved
- `js/translations.js`: English and French copy
- `js/app.js`: page navigation, intro animation, interactions
- `assets/`: optimized imagery and favicon

## Local development

From the `website` directory, run `python3 -m http.server 8000` and open `http://localhost:8000/`.

## Hosting

For Cloudflare Pages, use the repository root directory with build output `website`, no build command. For GitHub Pages, use a workflow to deploy this `website/` folder. This does **not** require a Python server.

## Changes

The original Flask project at the repository root remains untouched. The approved English sentence “This is more than a résumé — it's the story behind the work.” is unchanged.
