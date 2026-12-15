# Google Business Profile and SEO guide

Use **tctravelsmysore@gmail.com** for everything here: the leads Google Sheet, Google Business
Profile and Search Console. One account keeps it all in one place.

No one can promise the first position on Google. For searches such as "taxi in Mysore", the map
results usually appear first, so the Business Profile and genuine customer reviews matter as much
as the website.

## 1. Create the Google Business Profile

1. Open an Incognito window and sign in as tctravelsmysore@gmail.com.
2. Go to https://business.google.com and choose **Add your business**.
   Search for "TC Travels" first. If a listing already exists, claim it instead of making a second one.
3. Fill in the details below.
4. Google will ask you to verify the business, often with a video. Show your vehicle, your name board
   or visiting card, and the place you work from. Verification can take several days.

### Details to paste

| Field | Value |
| --- | --- |
| Business name | TC Travels |
| Main category | Travel agency |
| Other categories | Car rental agency, Taxi service, Tour operator (pick only those Google offers and that apply) |
| Phone | +91 97414 22544 |
| Website | https://tctravelsmysore-stack.github.io/tctravles/ |
| Service areas | Mysuru, Srirangapatna, Nanjangud, Mandya, Hunsur |
| Hours | Enter your real working hours |
| Address | Enter it only if customers can visit you there. Otherwise choose "service area" and keep it hidden |

Use the exact business name. Adding keywords, such as "TC Travels Best Taxi Mysore", breaks Google's
rules and can get the profile suspended.

### Description (under 750 characters)

> TC Travels provides Etios, Swift, Ertiga, Tavera, Innova, Innova Crysta, Tempo Traveller, Force Urbania and buses with drivers in Mysore. Book a
> cab for local sightseeing, railway station and airport drops, or outstation trips to Coorg, Ooty,
> Wayanad, Chikmagalur, Bangalore and Tirupati. We also provide drivers for your own car, transport
> for weddings and events, and tour packages including temple tours, honeymoon trips, hill stations
> and treks. Every vehicle comes with a driver; we do not rent self-drive cars. Tell us your dates
> and group size, and we will suggest a suitable vehicle and explain the price before you confirm.

### Services to add

- Car rental with driver
- Local taxi and Mysore sightseeing
- Outstation cab
- Bangalore Airport pickup and drop
- Innova Crysta rental
- Tempo Traveller rental (13 seats)
- Force Urbania rental (10, 13 and 17 seats)
- Bus rental (20, 24 and 50 seats)
- Wedding car rental
- Driver for your own car
- Tour packages

### After it is verified

- Add at least 10 of your own photos: vehicles, drivers (with their permission) and trips. Hide number
  plates if you prefer.
- Ask every happy customer for a review, and send them the review link from your profile. Never buy
  reviews or offer discounts for them. Google removes these and may suspend the profile.
- Reply to every review, and post a photo or an offer about once a week.
- Send the profile link and review link to whoever manages the website. They go in
  `googleBusinessProfileUrl` and `googleReviewUrl` in `src/config/siteConfig.ts`.

## 2. Tell Google about the website

Do this after the new version of the website is published.

1. Go to https://search.google.com/search-console with the same account.
2. Choose **URL prefix** and enter `https://tctravelsmysore-stack.github.io/tctravles/`.
3. Choose the **HTML tag** method. Send the tag to whoever manages the website, so it can be added.
4. After verification, open **Sitemaps** and submit `sitemap.xml`.
5. Use **URL inspection → Request indexing** for the home page and your five most important pages.

New pages can take from a few days to several weeks to appear.

## 3. Which page targets which search

| What people search | Page |
| --- | --- |
| car rental in mysore, car rental with driver mysore | /car-rental-in-mysore-with-driver/ |
| taxi in mysore, cab booking mysore | /taxi-service-in-mysore/ |
| innova crysta rental mysore, innova for rent | /innova-crysta-rental-mysore/ |
| tempo traveller rental mysore, force urbania rental mysore | /tempo-traveller-rental-mysore/ |
| bus rental mysore, 20 seater bus for rent | /bus-rental-mysore/ |
| driver for own car, hire driver in mysore | /driver-for-own-car-mysore/ |
| mysore sightseeing cab, mysore one day trip | /mysore-sightseeing-cab/ |
| outstation cabs from mysore | /outstation-cabs-from-mysore/ |
| mysore to coorg cab | /mysore-to-coorg-cab/ |
| mysore to ooty taxi | /mysore-to-ooty-taxi/ |
| mysore to wayanad cab | /mysore-to-wayanad-cab/ |
| mysore to chikmagalur taxi | /mysore-to-chikmagalur-taxi/ |
| mysore to bangalore taxi | /mysore-to-bangalore-taxi/ |
| mysore to bangalore airport cab | /mysore-to-bangalore-airport-cab/ |
| mysore to tirupati cab | /mysore-to-tirupati-cab/ |
| wedding car rental mysore | /wedding-car-rental-mysore/ |
| temple tour packages from mysore | /mysore-temple-tour-packages/ |
| honeymoon packages from mysore | /honeymoon-packages-from-mysore/ |
| trekking trips from mysore | /karnataka-trekking-tours-from-mysore/ |

These phrases were chosen from the services offered, not from search-volume data. After a few weeks,
Search Console shows the real searches, and the pages can be adjusted to match.

## 4. What will help most, in order

1. A verified Business Profile with regular, genuine reviews.
2. Your own domain, such as a `.com` or `.in`. The current `github.io` address looks less trustworthy to
   customers and is harder to build a name on.
3. Real photos of your own vehicles.
4. Listings with the same name and phone number on Justdial, Sulekha, Facebook and Instagram.
5. A few real trip stories or photos added to the route pages.
