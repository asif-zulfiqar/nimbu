# Nimbu

The website of Nimbu, a studio that builds mobile apps for local businesses.
Built with Next.js 15 (App Router), React 19 and Tailwind CSS 3.

## Start

```bash
npm install
npm run dev     # http://localhost:3000
npm run lint
npm run build   # production build
npm start       # serves the production build
```

The build downloads the fonts (DM Sans, Geist and Poppins, all under the Open
Font License) from Google once and then serves them from the site itself.

## Before launch

1. **Domain:** set `url` in `src/config/site.js`. Share images need it.
2. **Forms:** nothing is sent anywhere yet, although visitors see a thank-you
   message. Connect your service in `src/lib/submitForm.js`; all four forms go
   through it.

## Where things are

| What | Where |
| --- | --- |
| Colours, with their names | `src/app/globals.css` (names listed in `tailwind.config.mjs`) |
| Name, domain, main title | `src/config/site.js` |
| Logo and icon alone | `src/components/Logo.jsx` |
| Favicon, Apple icon, share image | `src/app/` (`favicon.ico`, `icon.svg`, `apple-icon.png`, `opengraph-image.png`) |
| Hero video (16:9; without the file a drawing is shown) | `public/video/hero.mp4` |
| Logos in the moving row | `src/components/home/BrandsSection.jsx` |
| Plans and prices | `src/components/pricing/PricingCardsSec.jsx` |
| Industry texts | `src/app/industries/data.js` |

In components use the colour names (`bg-brand`, `text-ink`), not hex values.
Buttons are violet (`brand`) with white text everywhere; lavender (`accent`) is for
small details and the focus ring on dark areas.

## Pictures

The app screens and the hero video were made for this site. The logos in the
moving row come from [SVG Logos](https://github.com/gilbarbara/logos) (CC0); the
marks belong to their owners. The photos come from Pexels, under the
[Pexels License](https://www.pexels.com/license/): free to use, also for
business, and no credit needed. They were cropped, and the hand was cut out and
made black and white.

| File in `src/assets/images` | Photos |
| --- | --- |
| `home/why-1.webp` | [31446172](https://www.pexels.com/photo/young-woman-using-smartphone-in-cozy-cafe-31446172/) |
| `home/why-2.webp` | [7693218](https://www.pexels.com/photo/a-man-and-a-woman-looking-at-a-laptop-at-an-office-7693218/) |
| `home/why-3.webp` | [3861943](https://www.pexels.com/photo/woman-writing-on-whiteboard-3861943/) |
| `home/why-4.webp` | [7988745](https://www.pexels.com/photo/young-professionals-working-with-computers-7988745/) |
| `home/payment.webp` | [5239818](https://www.pexels.com/photo/a-person-paying-cashless-using-credit-card-5239818/) |
| `home/phone-in-hand.webp` | [8217475](https://www.pexels.com/photo/hand-holding-iphone-mockup-8217475/) |
| `industries/e-commerce.webp` | [15319245](https://www.pexels.com/photo/woman-shopping-in-a-clothing-store-15319245/), [34674788](https://www.pexels.com/photo/smiling-shopkeeper-with-homemade-preserves-34674788/), [5418933](https://www.pexels.com/photo/woman-in-beige-long-sleeves-choosing-clothes-from-the-clothes-rack-5418933/) |
| `industries/restaurants.webp` | [9961849](https://www.pexels.com/photo/friends-eating-and-drinking-in-restaurant-9961849/), [4350080](https://www.pexels.com/photo/calm-waitress-with-plate-serving-restaurant-guest-4350080/), [3184182](https://www.pexels.com/photo/photo-of-people-eating-together-3184182/) |
| `industries/services.webp` | [29189917](https://www.pexels.com/photo/hairdresser-styling-client-at-beauty-salon-in-ecuador-29189917/), [3992876](https://www.pexels.com/photo/woman-getting-a-haircut-3992876/), [7755223](https://www.pexels.com/photo/woman-getting-a-new-haircut-7755223/) |
| `industries/education.webp` | [8923077](https://www.pexels.com/photo/a-woman-teaching-a-boy-8923077/), [8535177](https://www.pexels.com/photo/children-in-the-school-reading-a-book-with-a-teacher-8535177/), [8941608](https://www.pexels.com/photo/a-man-in-blue-shirt-coaching-a-group-of-kids-sitting-on-a-soccer-field-8941608/) |
| `industries/healthcare.webp` | [6749742](https://www.pexels.com/photo/doctor-talking-to-a-patient-6749742/), [30428668](https://www.pexels.com/photo/personal-trainer-assisting-client-on-gym-machine-30428668/), [7579831](https://www.pexels.com/photo/a-doctor-talking-the-patient-7579831/) |
| `industries/real-estate.webp` | [7642008](https://www.pexels.com/photo/real-estate-agent-giving-the-keys-to-the-buyer-7642008/), [7937959](https://www.pexels.com/photo/a-couple-holding-their-house-key-7937959/), [36729675](https://www.pexels.com/photo/happy-couple-receiving-house-keys-from-realtor-36729675/) |
| `industries/travel.webp` | [4881004](https://www.pexels.com/photo/two-friends-traveling-together-4881004/), [5371676](https://www.pexels.com/photo/receptionist-in-uniform-standing-behind-front-desk-5371676/), [36729289](https://www.pexels.com/photo/diverse-friends-exploring-city-with-map-outdoors-36729289/) |
