# Plan Your Events

A six-page static website for Plan Your Events, Kathmandu.

[Open the site](https://abhishekldev07.github.io/Event-planner/)

## Local development

Use Node.js 20 or later. No package installation is required.

- Run `npm run dev` to build the HTML and serve the site at [localhost](http://127.0.0.1:4176/Event-planner/).
- Edit the content in `src/content.js`, shared templates in `src/layout.js` and page layouts in `src/build.js`.
- CSS, browser JavaScript and optimized media are maintained directly under `docs/`.
- Run `npm run build` after template changes and commit the updated HTML alongside the source.

## Publishing

GitHub Pages serves `main` from `/docs`. Vercel can use the included configuration. Set `SITE_URL` to the full production URL with trailing slash when changing hosts so sharing links use the correct base.

## Enquiries and media

The contact form prepares a local draft for the visitor to copy into a direct message. It has no server, analytics or storage. The phone number is linked for voice calls.

Only the optimized public photographs, silent film edits, poster images and anonymous testimonial excerpts belong in the site. Keep private messages and the original source folder outside the repository. Font licenses are included beside the fonts.
