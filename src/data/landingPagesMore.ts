import type { LandingPageConfig } from './landingPages';
import { assetUrl } from '../utils/assets';
import { ratePerKm as rate } from './vehicles';

/** The fields that differ per page; the rest is filled in at the bottom of this file. */
type NewPage = Omit<
  LandingPageConfig,
  'path' | 'serviceMode' | 'defaultPackageName' | 'defaultVehicleType' | 'routeOrServiceNotes'
>;

const PAGES: NewPage[] = [
  {
    slug: 'taxi-service-in-mysore',
    metaTitle: 'Taxi Service in Mysore | Local & Outstation Cab Booking',
    metaDescription:
      'Book a taxi in Mysore with driver for local travel, railway station and airport drops, and outstation trips. Call or WhatsApp TC Travels on +91 9741422544.',
    breadcrumbLabel: 'Taxi Service in Mysore',
    eyebrow: 'Cab booking in Mysore',
    h1: 'Taxi Service in Mysore',
    intro:
      'Need a cab in Mysore? Book a clean car with an experienced driver for city travel, station and airport drops, or a trip out of town.',
    image: 'fleet-swift.webp',
    imageAlt: 'White Swift taxi available with driver in Mysore',
    defaultTravelType: 'Vehicle with Driver — Local Mysuru Sightseeing',
    defaultDestination: '',
    highlights: [
      'Pickup from your home, hotel, railway station or Mysore Airport',
      'Swift, Etios, Ertiga, Tavera, Innova and Innova Crysta',
      'Local, one-way and round trips',
      'Price explained before you confirm',
    ],
    faqs: [
      {
        question: 'How do I book a taxi in Mysore?',
        answer:
          'Send your name and number on this page, call +91 9741422544, or message us on WhatsApp. We will suggest a vehicle and share the price before you confirm.',
      },
      {
        question: 'Can I book a cab for a full day in Mysore?',
        answer:
          'Yes. You can book a car with driver for a few hours or a full day, and the driver waits while you visit each place.',
      },
      {
        question: 'Do you pick up from Mysore railway station and airport?',
        answer: 'Yes. Share your train or flight number and arrival time so the driver can be there on time.',
      },
    ],
    relatedLinks: [
      { to: '/mysore-sightseeing-cab', label: 'Mysore sightseeing cab' },
      { to: '/outstation-cabs-from-mysore', label: 'Outstation cabs from Mysore' },
      { to: '/mysore-to-bangalore-airport-cab', label: 'Bangalore Airport cab' },
    ],
  },
  {
    slug: 'mysore-sightseeing-cab',
    metaTitle: 'Mysore Sightseeing Cab | One-Day Local Tour with Driver',
    metaDescription:
      'Hire a cab for Mysore sightseeing: Mysore Palace, Chamundi Hill, Zoo, Srirangapatna and Brindavan Gardens in one day, with a local driver. Get a quote.',
    breadcrumbLabel: 'Mysore Sightseeing Cab',
    eyebrow: 'Mysore local sightseeing with driver',
    h1: 'Mysore Sightseeing Cab for a Half or Full Day',
    intro:
      'See Mysore at your own pace. One car and one local driver stay with you all day, so there is no parking to find and no new taxi to book at every stop.',
    image: 'dest-temple.webp',
    imageAlt: 'Mysore Palace at sunset',
    defaultTravelType: 'Vehicle with Driver — Local Mysuru Sightseeing',
    defaultDestination: 'Mysore local sightseeing',
    highlights: [
      'The same car and driver for the whole day',
      'You choose the places and the order',
      'Good for families, elders and small children',
      'Larger vehicles available for groups',
    ],
    faqs: [
      {
        question: 'Can I see Mysore in one day?',
        answer:
          'Yes. One full day is enough for Chamundi Hill, Mysore Palace, one afternoon stop and Brindavan Gardens in the evening.',
      },
      {
        question: 'Are entry tickets included?',
        answer:
          'No. The booking covers the vehicle and driver. You buy entry tickets directly at each place.',
      },
      {
        question: 'Which day should I avoid for sightseeing in Mysore?',
        answer:
          'The zoo is usually closed on Tuesdays. If it matters to you, choose another day or replace it with Srirangapatna.',
      },
    ],
    relatedLinks: [
      { to: '/mysore-temple-tour-packages', label: 'Mysore temple tours' },
      { to: '/taxi-service-in-mysore', label: 'Taxi service in Mysore' },
      { to: '/mysore-to-coorg-cab', label: 'Mysore to Coorg cab' },
    ],
  },
  {
    slug: 'outstation-cabs-from-mysore',
    metaTitle: 'Outstation Cabs from Mysore | One Way & Round Trip',
    metaDescription:
      'Book outstation cabs from Mysore to Coorg, Ooty, Wayanad, Bangalore, Chikmagalur and Tirupati with an experienced driver. One way or round trip.',
    breadcrumbLabel: 'Outstation Cabs from Mysore',
    eyebrow: 'One way and round trips with driver',
    h1: 'Outstation Cabs from Mysore',
    intro:
      'Travel from Mysore to anywhere in South India with a driver who knows the highways and hill roads. Choose a car, Innova Crysta or Tempo Traveller to suit your group.',
    image: 'place-chikmagalur.webp',
    imageAlt: 'Mullayanagiri hills in Chikmagalur',
    defaultTravelType: 'Vehicle with Driver — Outstation Trip',
    defaultDestination: '',
    highlights: [
      'One-way drops and round trips',
      'Drivers used to highways and ghat roads',
      'Add stops along the way',
      'Full fare breakdown before you confirm',
    ],
    faqs: [
      {
        question: 'Do you offer one-way outstation cabs from Mysore?',
        answer:
          'Yes, one-way trips can be arranged depending on the route and date. Tell us your destination and we will quote both one way and round trip.',
      },
      {
        question: 'Is the driver’s food and stay included?',
        answer: 'A daily driver allowance normally covers this. We show it clearly in your quote.',
      },
      {
        question: 'How early should I book an outstation cab?',
        answer:
          'A day or two ahead is fine on most weekdays. For long weekends and holidays, book at least a week ahead.',
      },
    ],
    relatedLinks: [
      { to: '/mysore-to-coorg-cab', label: 'Mysore to Coorg cab' },
      { to: '/mysore-to-ooty-taxi', label: 'Mysore to Ooty taxi' },
      { to: '/mysore-to-wayanad-cab', label: 'Mysore to Wayanad cab' },
      { to: '/mysore-to-bangalore-taxi', label: 'Mysore to Bangalore taxi' },
    ],
  },
  {
    slug: 'mysore-to-bangalore-taxi',
    metaTitle: 'Mysore to Bangalore Taxi | One Way & Return Cab',
    metaDescription:
      'Book a Mysore to Bangalore taxi with driver for one-way, return or same-day trips. Doorstep pickup and drop anywhere in Bangalore. Get a quote from TC Travels.',
    breadcrumbLabel: 'Mysore to Bangalore Taxi',
    eyebrow: 'Doorstep pickup and drop',
    h1: 'Mysore to Bangalore Taxi',
    intro:
      'Go straight from your door in Mysore to your exact address in Bangalore. Good for meetings, hospital visits, shopping and family trips.',
    image: 'place-bangalore.webp',
    imageAlt: 'Vidhana Soudha in Bangalore',
    defaultTravelType: 'Vehicle with Driver — Outstation Trip',
    defaultDestination: 'Bangalore',
    highlights: [
      'One way, return or same-day return',
      'Drop at any address in Bangalore',
      'Driver can wait during meetings or appointments',
      '4 and 7 seater cars, and vans for groups',
    ],
    faqs: [
      {
        question: 'How long does it take from Mysore to Bangalore by taxi?',
        answer:
          'Usually two and a half to three and a half hours. It depends mostly on traffic inside Bangalore and your drop area.',
      },
      {
        question: 'Can the driver wait and bring me back the same day?',
        answer:
          'Yes. Tell us roughly how long you need in Bangalore and we will quote for a same-day return.',
      },
    ],
    relatedLinks: [
      { to: '/mysore-to-bangalore-airport-cab', label: 'Mysore to Bangalore Airport cab' },
      { to: '/outstation-cabs-from-mysore', label: 'All outstation cabs' },
      { to: '/driver-for-own-car-mysore', label: 'Driver for your own car' },
    ],
  },
  {
    slug: 'mysore-to-wayanad-cab',
    metaTitle: 'Mysore to Wayanad Cab | Taxi with Driver via Bandipur',
    metaDescription:
      'Book a Mysore to Wayanad cab with a driver who knows the Bandipur route. Visit Edakkal Caves, Banasura Sagar and Pookode Lake. Ask TC Travels for a quote.',
    breadcrumbLabel: 'Mysore to Wayanad Cab',
    eyebrow: 'Through Bandipur to the Kerala hills',
    h1: 'Mysore to Wayanad Cab with Driver',
    intro:
      'Wayanad is one of the easiest hill trips from Mysore. Ride through the Bandipur forest and spend the weekend among lakes, caves and tea gardens.',
    image: 'place-wayanad.webp',
    imageAlt: 'Tea plantation in the Wayanad hills',
    defaultTravelType: 'Vehicle with Driver — Outstation Trip',
    defaultDestination: 'Wayanad',
    highlights: [
      'Trip planned around the Bandipur night closure',
      'Car stays with you for local sightseeing',
      'Easy to combine with Coorg or Ooty',
      'Etios, Ertiga, Innova Crysta and Tempo Traveller',
    ],
    faqs: [
      {
        question: 'Is the Mysore to Wayanad road open at night?',
        answer:
          'The direct road through Bandipur is closed to regular traffic from about 9 pm to 6 am. We plan your timings around it.',
      },
      {
        question: 'Can I do Mysore to Wayanad in one day?',
        answer:
          'It is possible with an early start and two or three places. One night in Wayanad is much more relaxed.',
      },
    ],
    relatedLinks: [
      { to: '/mysore-to-coorg-cab', label: 'Mysore to Coorg cab' },
      { to: '/mysore-to-ooty-taxi', label: 'Mysore to Ooty taxi' },
      { to: '/honeymoon-packages-from-mysore', label: 'Honeymoon packages' },
    ],
  },
  {
    slug: 'mysore-to-chikmagalur-taxi',
    metaTitle: 'Mysore to Chikmagalur Taxi | Cab via Belur & Halebidu',
    metaDescription:
      'Book a Mysore to Chikmagalur taxi with driver. Stop at Belur and Halebidu, then visit Mullayanagiri and the coffee estates. Get a quote from TC Travels.',
    breadcrumbLabel: 'Mysore to Chikmagalur Taxi',
    eyebrow: 'Coffee hills and Hoysala temples',
    h1: 'Mysore to Chikmagalur Taxi with Driver',
    intro:
      'Combine the carved temples of Belur and Halebidu with the coffee hills of Chikmagalur in one comfortable trip from Mysore.',
    image: 'place-chikmagalur.webp',
    imageAlt: 'Mullayanagiri hills in Chikmagalur',
    defaultTravelType: 'Vehicle with Driver — Outstation Trip',
    defaultDestination: 'Chikmagalur',
    highlights: [
      'Temple stops planned on the way',
      'Drivers comfortable on steep hill roads',
      'Estate and homestay drops',
      'Two or three-day plans made to suit you',
    ],
    faqs: [
      {
        question: 'How far is Chikmagalur from Mysore?',
        answer: 'About 175 km through Hassan. The drive takes around four hours without long stops.',
      },
      {
        question: 'Can our car go up to Mullayanagiri?',
        answer:
          'Small cars can usually go most of the way. Larger vehicles stop lower down, and you continue by local jeep.',
      },
    ],
    relatedLinks: [
      { to: '/karnataka-trekking-tours-from-mysore', label: 'Trekking trips' },
      { to: '/mysore-temple-tour-packages', label: 'Karnataka temple tours' },
      { to: '/mysore-to-coorg-cab', label: 'Mysore to Coorg cab' },
    ],
  },
  {
    slug: 'mysore-to-tirupati-cab',
    metaTitle: 'Mysore to Tirupati Cab | Car & Tempo Traveller Hire',
    metaDescription:
      'Book a Mysore to Tirupati cab or Tempo Traveller with an experienced long-distance driver. Two or three-day temple trips with Tiruchanur and Srikalahasti.',
    breadcrumbLabel: 'Mysore to Tirupati Cab',
    eyebrow: 'Family pilgrimage trips with driver',
    h1: 'Mysore to Tirupati Cab',
    intro:
      'Travel to Tirupati with your family in one vehicle, stop when you need to, and let an experienced driver handle the long road.',
    image: 'place-tirupati.webp',
    imageAlt: 'Tirumala Venkateswara temple entrance',
    defaultTravelType: 'Vehicle with Driver — Outstation Trip',
    defaultDestination: 'Tirupati',
    highlights: [
      'Trip timed around your darshan slot',
      'Regular breaks for elders and children',
      'Cars for small families, Tempo Travellers for groups',
      'Add Tiruchanur, Srikalahasti or Kanipakam',
    ],
    faqs: [
      {
        question: 'Do you arrange Tirupati darshan tickets?',
        answer: 'No. Please book darshan on the official TTD website. We provide the vehicle and driver.',
      },
      {
        question: 'How many days are needed for Tirupati from Mysore?',
        answer:
          'Two days with one night is comfortable for most families. Take three days if you want to visit nearby temples too.',
      },
    ],
    relatedLinks: [
      { to: '/mysore-temple-tour-packages', label: 'Temple tour packages' },
      { to: '/tempo-traveller-rental-mysore', label: 'Tempo Traveller rental' },
      { to: '/innova-crysta-rental-mysore', label: 'Innova Crysta rental' },
    ],
  },
  {
    slug: 'wedding-car-rental-mysore',
    metaTitle: 'Wedding Car Rental in Mysore | Cars, Tempo & Guest Buses',
    metaDescription:
      'Wedding car rental in Mysore with driver: Innova Crysta for the couple and family, and Tempo Traveller, Force Urbania or buses for guests. Enquire now.',
    breadcrumbLabel: 'Wedding Car Rental Mysore',
    eyebrow: 'Cars and buses for weddings and events',
    h1: 'Wedding Car Rental in Mysore',
    intro:
      'One contact for all your wedding transport: an Innova Crysta for the couple, comfortable cars for family, and buses to move guests on time.',
    image: 'fleet-innova-crysta.webp',
    imageAlt: 'White Toyota Innova Crysta, 7 seater with driver',
    defaultTravelType: 'Vehicle with Driver — Corporate / Event Travel',
    defaultDestination: '',
    highlights: [
      'Innova Crysta, Ertiga, Tempo Traveller, Force Urbania and buses',
      'Guest pickups from station, airport and hotels',
      'Professional drivers included',
      'One contact for all your vehicles',
    ],
    faqs: [
      {
        question: 'Can you arrange several vehicles for one wedding?',
        answer:
          'Yes. Tell us the number of guests, the venues and the timings, and we will suggest a mix of cars and buses.',
      },
      {
        question: 'Do you decorate the wedding car?',
        answer:
          'Ask us when you enquire. We will tell you what can be arranged for your date, or you can use your own decorator.',
      },
    ],
    relatedLinks: [
      { to: '/bus-rental-mysore', label: 'Bus rental in Mysore' },
      { to: '/tempo-traveller-rental-mysore', label: 'Tempo Traveller rental' },
      { to: '/innova-crysta-rental-mysore', label: 'Innova Crysta rental' },
    ],
  },
  {
    slug: 'travels-in-mysore',
    metaTitle: 'Travels in Mysore | Car, Tempo & Bus Booking – TC Travels',
    metaDescription:
      'Looking for travels in Mysore? TC Travels books cars, Tempo Travellers and buses with driver, plus tour packages. Call or WhatsApp +91 9741422544.',
    breadcrumbLabel: 'Travels in Mysore',
    eyebrow: 'Cars, vans, buses and tours',
    h1: 'Travels in Mysore for Cars, Buses and Tours',
    intro:
      'One phone number for your whole trip. Book a car for two people, a bus for fifty, or a full tour from Mysore, always with a driver.',
    image: 'hero-mysore.webp',
    imageAlt: 'White Innova Crysta on the road to Mysore Palace at sunset',
    defaultTravelType: 'Vehicle with Driver — Outstation Trip',
    defaultDestination: '',
    highlights: [
      'Cars, Tempo Traveller, Force Urbania and buses',
      'Tour packages for families, couples and groups',
      'Drivers for your own car',
      'Rates shown on the website before you call',
    ],
    faqs: [
      {
        question: 'What can I book with TC Travels in Mysore?',
        answer:
          'Cars, vans and buses with a driver, airport and station trips, outstation cabs, tour packages, wedding transport, and a driver for your own car.',
      },
      {
        question: 'Can I book for people who are coming to Mysore from another city?',
        answer:
          'Yes. Share their train or flight details and phone number, and we will plan the pickup in Mysore or at Bangalore Airport.',
      },
      {
        question: 'Do I have to visit an office to book?',
        answer: 'No. You can book by phone, WhatsApp or the form on this page.',
      },
    ],
    relatedLinks: [
      { to: '/car-rental-rates-mysore', label: 'Car rental rates' },
      { to: '/vehicles', label: 'All vehicles' },
      { to: '/tour-packages', label: 'Tour packages' },
    ],
  },
  {
    slug: 'car-rental-rates-mysore',
    metaTitle: 'Car Rental Rates in Mysore | Per Km Price with Driver',
    metaDescription: `Car rental rates in Mysore with driver: Swift from ₹${rate('swift')} per km, Ertiga ₹${rate('ertiga')}, Innova Crysta ₹${rate('innova-crysta')}, Tempo Traveller ₹${rate('tempo-traveller')}. See trip cost estimates.`,
    breadcrumbLabel: 'Car Rental Rates in Mysore',
    eyebrow: 'Per km rates and driver allowance',
    h1: 'Car Rental Rates in Mysore',
    intro:
      'See the starting rate for every car, van and bus, then choose a vehicle to find out what a trip from Mysore may cost.',
    image: 'fleet-innova.webp',
    imageAlt: 'Silver Toyota Innova 7 seater for hire with driver in Mysore',
    defaultTravelType: 'Vehicle with Driver — Outstation Trip',
    defaultDestination: '',
    highlights: [
      'Driver included with every vehicle',
      'Per km rate and driver allowance shown separately',
      'Toll, parking and permits listed in your quote',
      'Final price agreed before you book',
    ],
    faqs: [
      {
        question: 'What is the per km rate for a car in Mysore?',
        answer: `Outstation rates start from ₹${rate('swift')} per km for a Swift, ₹${rate('etios')} for an Etios, ₹${rate('ertiga')} for an Ertiga or Tavera, and ₹${rate('innova-crysta')} for an Innova or Innova Crysta.`,
      },
      {
        question: 'What is the per km rate for a Tempo Traveller or bus?',
        answer: `A 13 seater Tempo Traveller starts from ₹${rate('tempo-traveller')} per km, a Force Urbania from ₹${rate('force-urbania')}, a 20 seater bus from ₹${rate('bus-20')} and a 50 seater bus from ₹${rate('bus-50')}.`,
      },
      {
        question: 'Why is there a minimum of 300 km a day?',
        answer:
          'The vehicle and driver are kept for you for the whole day. If you travel less than 300 km, the day is still charged as 300 km. If you travel more, you pay for the extra km at the same rate.',
      },
      {
        question: 'What is not included in the per km rate?',
        answer:
          'Driver allowance, toll, parking and any state permit. We list them in your quote so you know the full cost.',
      },
    ],
    relatedLinks: [
      { to: '/car-rental-in-mysore-with-driver', label: 'Car rental with driver' },
      { to: '/outstation-cabs-from-mysore', label: 'Outstation cabs' },
      { to: '/bus-rental-mysore', label: 'Bus rental' },
    ],
  },
  {
    slug: 'ertiga-rental-mysore',
    metaTitle: 'Ertiga Car Rental in Mysore with Driver | 7 Seater Cab',
    metaDescription: `Hire an Ertiga in Mysore with driver from ₹${rate('ertiga')} per km. A 7 seater for family trips to Coorg, Ooty and Wayanad, and for airport drops. Get a quote.`,
    breadcrumbLabel: 'Ertiga Rental Mysore',
    eyebrow: '7 seater family car with driver',
    h1: 'Ertiga Rental in Mysore with Driver',
    intro:
      'An Ertiga gives a family three rows of seats at a lower per km rate than an Innova. A good choice for five or six people with light bags.',
    image: 'fleet-ertiga.webp',
    imageAlt: 'Silver Ertiga 7 seater for hire with driver in Mysore',
    defaultTravelType: 'Vehicle with Driver — Outstation Trip',
    defaultDestination: '',
    highlights: [
      'Three rows of seats for a family',
      'Lower per km rate than an Innova',
      'Easy to drive and park in the city',
      'Driver always included',
    ],
    faqs: [
      {
        question: 'What is the Ertiga per km rate in Mysore?',
        answer: `It starts from ₹${rate('ertiga')} per km for outstation trips, for at least 300 km a day, plus a daily driver allowance. Toll, parking and permits are extra.`,
      },
      {
        question: 'Can seven people travel in an Ertiga with luggage?',
        answer:
          'Seven can sit, but there is room only for small bags. With suitcases, plan for five people or choose an Innova Crysta or Tempo Traveller.',
      },
    ],
    relatedLinks: [
      { to: '/innova-crysta-rental-mysore', label: 'Innova Crysta rental' },
      { to: '/car-rental-rates-mysore', label: 'Compare all rates' },
      { to: '/mysore-to-coorg-cab', label: 'Mysore to Coorg cab' },
    ],
  },
  {
    slug: 'force-urbania-rental-mysore',
    metaTitle: 'Force Urbania Rental in Mysore | 10, 13 & 17 Seater',
    metaDescription: `Force Urbania on rent in Mysore with driver: 10, 13 and 17 seats, from ₹${rate('force-urbania')} per km. For family tours, weddings and office trips. Get a free quote.`,
    breadcrumbLabel: 'Force Urbania Rental Mysore',
    eyebrow: 'Modern group van with driver',
    h1: 'Force Urbania Rental in Mysore',
    intro: 'Travel as a group in a modern van. Choose 10, 13 or 17 seats, and a driver takes care of the road.',
    image: 'fleet-urbania.webp',
    imageAlt: 'White Force Urbania van for hire with driver in Mysore',
    defaultTravelType: 'Vehicle with Driver — Outstation Trip',
    defaultDestination: '',
    highlights: [
      'Three sizes: 10, 13 or 17 seats',
      'The whole group stays in one vehicle',
      'For tours, weddings and office travel',
      'Driver always included',
    ],
    faqs: [
      {
        question: 'What is the Force Urbania per km rate in Mysore?',
        answer: `It starts from ₹${rate('force-urbania')} per km for outstation trips, for at least 300 km a day, plus a daily driver allowance. Toll, parking and permits are extra.`,
      },
      {
        question: 'Which Urbania size should I book?',
        answer:
          'Count your passengers and leave two or three seats free. For ten people with bags, the 13 seater is more comfortable than the 10 seater.',
      },
    ],
    relatedLinks: [
      { to: '/tempo-traveller-rental-mysore', label: 'Tempo Traveller rental' },
      { to: '/bus-rental-mysore', label: 'Bus rental' },
      { to: '/wedding-car-rental-mysore', label: 'Wedding transport' },
    ],
  },
  {
    slug: 'corporate-car-rental-mysore',
    metaTitle: 'Corporate Car Rental in Mysore | Office Cabs & Buses',
    metaDescription:
      'Corporate car rental in Mysore with driver for client visits, airport pickups, conferences and office outings. Cars, vans and buses. Get a quote.',
    breadcrumbLabel: 'Corporate Car Rental Mysore',
    eyebrow: 'Cabs and buses for companies',
    h1: 'Corporate Car Rental in Mysore',
    intro:
      'Transport for client visits, meetings and team outings. Tell us the schedule once and we will suggest the cars or buses you need.',
    image: 'fleet-etios.webp',
    imageAlt: 'White Toyota Etios, a 4 seater car for hire with driver in Mysore',
    defaultTravelType: 'Vehicle with Driver — Corporate / Event Travel',
    defaultDestination: '',
    highlights: [
      'Airport and station pickups for guests',
      'Car and driver for a full day of meetings',
      'Vans and buses for team outings',
      'One contact for several vehicles',
    ],
    faqs: [
      {
        question: 'Can I book a car and driver for a full day of meetings?',
        answer:
          'Yes. The car stays with your guest and the driver waits between meetings. Share the addresses and timings for a quote.',
      },
      {
        question: 'Do you arrange buses for office outings?',
        answer:
          'Yes. We have 20, 24 and 50 seater buses, and Tempo Traveller and Force Urbania vans for smaller teams.',
      },
      {
        question: 'Can you give a bill for company expenses?',
        answer: 'Tell us what your accounts team needs when you enquire, and we will tell you what we can provide.',
      },
    ],
    relatedLinks: [
      { to: '/mysore-to-bangalore-airport-cab', label: 'Bangalore Airport cab' },
      { to: '/bus-rental-mysore', label: 'Bus rental' },
      { to: '/force-urbania-rental-mysore', label: 'Force Urbania rental' },
    ],
  },
  {
    slug: 'mysore-to-munnar-cab',
    metaTitle: 'Mysore to Munnar Cab | Taxi with Driver for Family Trips',
    metaDescription:
      'Book a Mysore to Munnar cab with driver. About 330 km to the tea hills, with Eravikulam, Mattupetty and Top Station. See the fare estimate.',
    breadcrumbLabel: 'Mysore to Munnar Cab',
    eyebrow: 'To the tea hills of Kerala',
    h1: 'Mysore to Munnar Cab with Driver',
    intro:
      'It is a long drive to Munnar, and the last part is all hill road. Sit back, enjoy the tea gardens and keep the car for sightseeing.',
    image: 'place-munnar.webp',
    imageAlt: 'Green tea gardens in Munnar',
    defaultTravelType: 'Vehicle with Driver — Outstation Trip',
    defaultDestination: 'Munnar',
    highlights: [
      'Driver for the long highway and the ghat road',
      'Car stays with you for sightseeing',
      'Breaks whenever you need them',
      'Can be joined with Alleppey, Kochi or Ooty',
    ],
    faqs: [
      {
        question: 'How far is Munnar from Mysore by road?',
        answer: 'About 330 km. The drive takes around 8 to 9 hours, as the last stretch is a slow hill road.',
      },
      {
        question: 'How many days do I need for a Munnar trip from Mysore?',
        answer:
          'Plan at least three days, with two nights in Munnar. Four days is better, because a good part of two days goes in travel.',
      },
    ],
    relatedLinks: [
      { to: '/honeymoon-packages-from-mysore', label: 'Honeymoon packages' },
      { to: '/mysore-to-kodaikanal-cab', label: 'Mysore to Kodaikanal cab' },
      { to: '/mysore-to-ooty-taxi', label: 'Mysore to Ooty taxi' },
    ],
  },
  {
    slug: 'mysore-to-kodaikanal-cab',
    metaTitle: 'Mysore to Kodaikanal Cab | Taxi with Driver',
    metaDescription:
      'Book a Mysore to Kodaikanal cab with driver. About 335 km by road, with Kodai Lake, Pillar Rocks and Coaker’s Walk. See the fare estimate.',
    breadcrumbLabel: 'Mysore to Kodaikanal Cab',
    eyebrow: 'Lake, pine forest and cool weather',
    h1: 'Mysore to Kodaikanal Cab with Driver',
    intro:
      'Travel from Mysore to Kodaikanal without worrying about the long road or the hairpin bends. Your car and driver stay for the whole trip.',
    image: 'place-kodaikanal.webp',
    imageAlt: 'Night view from Vattakanal, Kodaikanal',
    defaultTravelType: 'Vehicle with Driver — Outstation Trip',
    defaultDestination: 'Kodaikanal',
    highlights: [
      'Driver for the highway and the hill climb',
      'Palani temple can be added on the way',
      'Car available for local sightseeing',
      'Cars for families, vans for groups',
    ],
    faqs: [
      {
        question: 'How far is Kodaikanal from Mysore?',
        answer: 'About 335 km by road, depending on the route. Allow 8 to 9 hours with breaks.',
      },
      {
        question: 'Can we visit Palani on the same trip?',
        answer:
          'Yes. Palani is at the foot of the hills, about 65 km before Kodaikanal. Tell us when you enquire so we can plan the time.',
      },
    ],
    relatedLinks: [
      { to: '/mysore-to-ooty-taxi', label: 'Mysore to Ooty taxi' },
      { to: '/mysore-to-munnar-cab', label: 'Mysore to Munnar cab' },
      { to: '/mysore-temple-tour-packages', label: 'Temple tours' },
    ],
  },
  {
    slug: 'mysore-to-dharmasthala-cab',
    metaTitle: 'Mysore to Dharmasthala Cab | Kukke Subramanya Taxi',
    metaDescription:
      'Book a Mysore to Dharmasthala and Kukke Subramanya cab with driver. About 215 km each way to Dharmasthala. Temple trips for families and groups.',
    breadcrumbLabel: 'Mysore to Dharmasthala Cab',
    eyebrow: 'Temple trip through the ghats',
    h1: 'Mysore to Dharmasthala and Kukke Subramanya Cab',
    intro:
      'Visit Dharmasthala and Kukke Subramanya in one trip. Travel together with your family while a driver handles the ghat road.',
    image: 'place-belur.webp',
    imageAlt: 'Chennakeshava Temple at Belur, which can be added to the trip',
    defaultTravelType: 'Vehicle with Driver — Outstation Trip',
    defaultDestination: 'Dharmasthala and Kukke Subramanya',
    highlights: [
      'Both temples in one trip',
      'Drivers used to the ghat roads',
      'Comfortable pace for elders',
      'Cars, Tempo Traveller and buses for groups',
    ],
    faqs: [
      {
        question: 'How far is Dharmasthala from Mysore?',
        answer: 'About 215 km by road. Allow 5 to 6 hours with a break, as the ghat section is slow.',
      },
      {
        question: 'Can we visit Dharmasthala and Kukke Subramanya in one day from Mysore?',
        answer:
          'It is possible only with a very early start, and it makes a long day. Two days with one night halt is more comfortable, especially with elders or children.',
      },
      {
        question: 'Do you book temple rooms or sevas?',
        answer: 'No. Please book them with the temple directly. We provide the vehicle and driver.',
      },
    ],
    relatedLinks: [
      { to: '/mysore-temple-tour-packages', label: 'Temple tour packages' },
      { to: '/mysore-to-tirupati-cab', label: 'Mysore to Tirupati cab' },
      { to: '/mysore-to-chikmagalur-taxi', label: 'Mysore to Chikmagalur taxi' },
    ],
  },
];

export const MORE_LANDING_PAGES: LandingPageConfig[] = PAGES.map((page) => ({
  ...page,
  path: `/${page.slug}`,
  image: assetUrl(`images/${page.image}`),
  serviceMode: 'vehicle_with_driver',
  defaultPackageName: '',
  defaultVehicleType: '',
  routeOrServiceNotes: [],
}));
