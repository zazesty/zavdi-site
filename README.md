# zavdi-site (`zavdi.net`)

Lean, minimalist static portfolio built with **Astro 5** and hosted on **Cloudflare Pages**.

## Local Development

```bash
npm install
npm run dev
```

Production build:

```bash
npm run build
npm run preview
```

## Updating Content & Photos

- Edit profile copy, links (`linkedin`, `email`), featured repositories, and machining entries in [`src/data/site.ts`](src/data/site.ts).
- Drop machining photos into `public/images/machining/`, then set `image: "/images/machining/<filename>"` and remove `isPlaceholder: true` on the matching entry in `src/data/site.ts`.

## Deploy (Cloudflare Pages)

1. Push this repo to `https://github.com/zazesty/zavdi-site`.
2. In Cloudflare Pages, connect the `zazesty/zavdi-site` repository:
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
3. Attach custom domains `zavdi.net` and `www.zavdi.net`.
