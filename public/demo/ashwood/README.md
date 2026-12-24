# Ashwood Dubai Estates — static site

Built from the AX Capital structure maps (homepage + inner pages). Theme `#111010`,
ivory/brass design system, shared header/footer/lead-form on every page.

## Run

```bash
python3 -m http.server 4173
# open https://www.attechglobal.com/demo/ashwood/
```

No build step. Pages are plain HTML in folders (`/blog/` → `blog/index.html`),
so any static host works. Listing/luxury grids are rendered client-side from
`assets/js/data.json` (20 properties, 9 agents, 12 articles).

## Pages built

| Route | Spec mapping |
|---|---|
| `/` | Home: hero, searchBar, exclusives (projectFeature ×4), buyRentPromo, aboutStats, agentFinder, luxuryProperties tabs, areaGuidesCarousel, consultationBanner, lifestyleCarousel (8), insights (podcast+blog), reviewsCarousel, news (3), seoText, officeGallery, leadForm |
| `/buy/dubai/properties-for-sale` | Buy listing (verified template): breadcrumb, pageTitle, filters, resultsToolbar, propertyGrid (12/page, live filter+sort+pagination), sidebar (agentContactBox/mapLink/leadForm/typeLinks), seoText |
| `/rent/dubai/properties-for-rent` | Rent listing — basedOn Buy listing, live filters |
| `/buy/{slug}`, `/rent/{slug}` | Property detail ×4: gallery, title+price, key facts, description, amenities, map, agentContactBox, similar, leadForm (examples: palm-jumeirah-signature-villa, downtown-sky-penthouse, emirates-hills-modern-villa, jlt-lake-view-apartment) |
| `/offplan/detail/{slug}` | Off-plan detail ×2 (burj-crown-residences, palm-beach-island-villas): hero+badge, gallery, amenities, description blocks, floorPlans+3D button, developer, location+schools, areaGuide, agentContactBox, share, quickFacts, relatedUnits |
| `/sell` | Sell: hero, principles ×3, mediaServices (video/photo), processSteps ×4, leadForm |
| `/blog` + `/blog/{slug}` | Blog (verified): hero, breadcrumb, articleGrid (12, category filter, pagination 6/page), podcastPromo, leadForm; 12 article pages |
| `/contacts` | Contacts (verified): pageTitle, contactInfo (email/phone/mailing address), messageForm |
| `/agents` + `/agents/{slug}` | Agents list (specialisation+language filters, pagination) + 3 profiles (header, bio, listings, reviews, contact form) |
| `/about` | About: hero, story, stats, services, team, office gallery |
| `/catalogs` | Catalogs: hero, catalog grid ×6, download request form |
| `/guides` + `/guides/{slug}` | Area guides: hero, tile grid; details ×3 (Palm Jumeirah, Downtown, Business Bay): hero, overview, lifestyle, map, area properties |
| `/developers` | Developer logo grid ×8 |
| `/feedback` | Reviews: list (9), pagination, leave-review form |
| `/careers` | Careers: hero, benefits ×4, open roles ×4, application form |

## Notes

- Forms are front-end only (validation + success state + toast); wire `data-ash-form`
  handlers in `assets/js/main.js` to your CRM/endpoint.
- Phone `+971 4 000 0000`, address and prices are demo content — replace centrally
  in the header/footer partials before launch.
- Header/footer were generated once into every page (static include); edit
  `assets/css/main.css` for theme changes.
