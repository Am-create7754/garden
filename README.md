# Greenhaven Landscaping & Lawn Care — demo website

A premium, conversion-focused website for a residential lawn-care and landscaping company in Columbus, Ohio.
**Greenhaven is a fictional demonstration brand.** All contact details, reviews and ratings are placeholders.

Built with React 19, Vite, Tailwind CSS v4, Framer Motion, Lucide and React Router (JavaScript only).

## Run it

```bash
npm install
npm run dev      # local dev server
npm run build    # production build in dist/
npm run preview  # serve the production build
```

## Editing business information

Everything lives in **`src/data/businessData.js`**: name, phone/SMS numbers, email, hours, social links,
trust-bar items, Google rating, services, before/after projects, service areas, testimonials and form options.
The page `<title>`, meta description, Open Graph tags and the LocalBusiness JSON-LD are generated from the same
file at build time (see `vite.config.js`).

## Must replace before launch

| Item | Where | Why |
| --- | --- | --- |
| Phone, SMS number, email | `business` | `(614) 555-0123` and `.example` email are reserved placeholders |
| Insurance / trust claims | `trustItems` | Only set `confirmed: true` for claims the business can back up. "No Long-Term Contracts" is hidden until confirmed |
| Google rating | `googleRating` | Shows a labelled placeholder while `value`/`count` are `null` |
| Testimonials | `testimonials` | Sample text, clearly labelled as not real. Replace with genuine reviews (with permission) |
| Before & after pairs | `projects` | "After" photos are real stock; "before" images are **digital simulations** of the same photo. Add real project pairs and set `simulated: false` |
| Service areas | `serviceAreas` | Demo list — confirm coverage |
| Estimate form | `src/components/EstimateForm.jsx` → `onSubmit` | Submission is **simulated**. Wire it to a form service, CRM or serverless endpoint |
| Site URL & social links | `business.siteUrl`, `business.social` | Used in canonical/OG tags and structured data |

## Media

Photos are from Unsplash and the hero video is from Pexels (credits at `/credits`). Images are pre-sized WebP
(`*-sm` 820w and `*-lg` 1800w) in `public/images`. The hero video (`public/media/hero-mowing.mp4`, 1280p, ~4 MB)
streams only on landscape screens ≥768px, and never when the visitor has data-saver or reduced motion on;
phones and portrait tablets get a still photo instead.

## Structure

```
src/
  components/   Navbar, Hero, TrustBar, Services, BeforeAfter, WhyChooseUs, Process,
                ServiceAreas, Testimonials, EstimateForm, PhotoCTA, Footer, BackToTop,
                MobileActionBar, NavAnchor, ui/
  context/      EstimateContext (lets any button jump to the form with a service/area pre-selected)
  data/         businessData.js
  lib/          scroll helper
  pages/        Home, Credits, NotFound
```
