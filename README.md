# Ghosh Exim

A static Astro website for the Ghosh Exim ritualware catalogue and WhatsApp enquiries.

## Local development

Requires Node.js 24 and npm.

```sh
npm ci
npm run dev
```

Run `npm run check` for diagnostics and `npm run build` to create the deployable site in `dist/`. Use `npm run preview` to review the built site.

## Launch configuration

Set `SITE_URL` to the confirmed public HTTPS origin in the build environment or a local `.env` file. Build again and upload the contents of `dist/` to a static host that serves directory indexes and the generated `404.html` for missing pages. With a configured origin the build includes canonical URLs, breadcrumb metadata and a 15-page sitemap. Without it the preview uses `noindex` and an empty sitemap.

## Content and media

Product names and detail copy are in `src/data/products.ts`. Site-wide contacts and range specifications are in `src/data/business.ts`. Check the exact material, finish, gauge and available sizes for any individual product when updating the catalogue.

`public/site/` supplies the optimized assets copied to the build. The original client files are in `public/`. The hero and architectural decoration are extracted from the supplied design reference. Product cards and galleries use the WebP editions in `public/site/media/studio/`. Those editions use the original product photography, a still from the supplied embossed bowl video, and a warm ivory studio backdrop generated with built-in ImageGen. The backdrop prompt specified an empty matte paper sweep, soft light from the upper left and clear space for the real products. Videos load when opened.

Enquiry links and the form prepare a draft in WhatsApp. A visitor reviews and sends that draft in WhatsApp.

## Design system

Display type is Marcellus; text and all numerals use Figtree (its "1" never reads as "I"). Tokens, buttons, header, drawer, cards and forms are in `src/styles/global.css`; homepage sections in `src/styles/home.css`; inner-page patterns in `src/styles/pages.css`. The header logo is `media/logo-gold.webp`, a transparent cut-out of the client logo.

## AI imagery

Nine supporting images in `public/site/media/ai/` (hero, craft, applications, backgrounds) were generated server-side. Product cards and galleries still use the original product photography. To regenerate:

```sh
npm run images:plan                       # show model / quality / size per image
npm run images:generate -- hero-altar --force
```

`OPENAI_API_KEY` is read from the environment or the uncommitted `.env`; it is never bundled into the site. Models, qualities and sizes are configurable in `image-gen/config.mjs` (or via the `IMAGE_*` variables in `.env.example`). `image-gen/router.mjs` uses Flare by default and Sunburst for the hero, reference-image, people, interior and architecture tasks. Prompts and placements are listed in `image-gen/manifest.mjs`.
