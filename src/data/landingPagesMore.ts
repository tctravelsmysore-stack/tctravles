import type { LandingPageConfig } from './landingPages';
import { assetUrl } from '../utils/assets';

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
