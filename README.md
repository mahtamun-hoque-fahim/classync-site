# ClasSync site

![License](https://img.shields.io/github/license/mahtamun-hoque-fahim/classync-site?style=flat-square&color=009688)
![Stars](https://img.shields.io/github/stars/mahtamun-hoque-fahim/classync-site?style=flat-square)

The landing page for [ClasSync](https://github.com/mahtamun-hoque-fahim/clasSync): a weekly class routine for Android and the web, with a silent lock-screen alert before each class.

Next.js 16 (App Router, `output: "export"`), React 19, hand-written CSS, Google Sans, `lucide-react`. No server: `npm run build` writes static files to `out/`, which any static host can serve.

```powershell
npm install
```

```powershell
npm run dev
```

```powershell
npm run build
```

## Keeping it current

- New release: update `VERSION` and `APK_SIZE` in `lib/site.ts`. The download link points at the release asset `ClasSync-v<VERSION>.apk`.
- New state glyphs: copy the SVG from the app repo's `assets/icons/` into `public/glyphs/`.
- When the site gets a domain, set `NEXT_PUBLIC_SITE_URL` at build time so social previews use absolute URLs.

## Design

Layout borrowed from the [Prep Time site](https://github.com/mahtamun-hoque-fahim/prep-time-site): white ground, a gray band, a deep teal band, a dark band, a pill header, and blur-fade reveals on scroll (`components/ScrollFx.tsx`). The accent is the app's default teal swatch `#009688`; the orbs and glows in `public/` are blue art turned teal with a CSS `hue-rotate`.

There are no screenshots. The app's screens are drawn in CSS in `components/Screens.tsx` - the Now card, today's list, the lock-screen alert, the home-screen widget, the exam routine and the web dashboard - following `home_page.dart`, `AlertActivity.kt` and `ClassWidgetProvider.kt`. The Now card sizes its type in `cqw` of itself, so it scales wherever it sits.
