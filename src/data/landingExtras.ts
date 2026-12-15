import type { PackageCategory } from './packages';
import { ratePerKm as rateOf } from './vehicles';

/** Decides the colour and which sections a landing page shows. */
export type LandingKind = 'vehicle' | 'route' | 'tour' | 'driver';

export interface LandingExtras {
  kind: LandingKind;
  /** Short facts shown under the intro. Distances and times are approximate. */
  facts: Array<{ label: string; value: string }>;
  stopsHeading?: string;
  stops?: Array<{ name: string; note: string }>;
  /** IDs from VEHICLE_CATEGORIES, shown with photos. */
  vehicleIds?: string[];
  packageCategory?: PackageCategory;
  guideHeading: string;
  guide: string[];
  /** Replaces the base meta title with a shorter one that fits in Google results. */
  metaTitle?: string;
}

const HILL_VEHICLES = ['etios', 'ertiga', 'innova-crysta', 'tempo-traveller'];

export const LANDING_EXTRAS: Record<string, LandingExtras> = {
  'car-rental-in-mysore-with-driver': {
    kind: 'vehicle',
    metaTitle: 'Car Rental in Mysore with Driver | Cars & Cabs – TC Travels',
    facts: [
      { label: 'Seats', value: '4 to 7 passengers' },
      { label: 'Driver', value: 'Always included' },
      { label: 'Use it for', value: 'Local, outstation, airport' },
    ],
    vehicleIds: ['etios', 'swift', 'innova', 'innova-crysta', 'ertiga', 'tavera'],
    guideHeading: 'Which car should you choose?',
    guide: [
      'For up to four people, choose a Swift or an Etios. The Etios has the bigger boot, so it is the better choice for airport trips.',
      'For five or more people, choose an Ertiga, Tavera, Innova or Innova Crysta. Tell us how many bags you have so we can suggest the right one.',
      'Before you confirm, ask for the fare to be explained in full: kilometres included, driver allowance, tolls, parking and any state permit.',
    ],
  },
  'innova-crysta-rental-mysore': {
    kind: 'vehicle',
    metaTitle: 'Innova Crysta Rental in Mysore with Driver – TC Travels',
    facts: [
      { label: 'Seats', value: '7 Seater' },
      { label: 'Best for', value: 'Families and long drives' },
      { label: 'Driver', value: 'Always included' },
    ],
    vehicleIds: ['innova-crysta', 'innova', 'ertiga'],
    guideHeading: 'Is an Innova Crysta right for your trip?',
    guide: [
      'The Crysta suits families travelling several hours with elders or children, because there is more legroom and the ride is steadier than in a small car.',
      'With all seven seats in use, boot space is limited. If everyone has a suitcase, ask us about a roof carrier or a 13 seater Tempo Traveller.',
      'We offer both the Innova and the Innova Crysta. Tell us which one you prefer and we will quote for it.',
    ],
  },
  'tempo-traveller-rental-mysore': {
    kind: 'vehicle',
    metaTitle: 'Tempo Traveller Rental in Mysore | 13 Seater with Driver',
    facts: [
      { label: 'Seats', value: '10, 13 or 17' },
      { label: 'Best for', value: 'Family and group trips' },
      { label: 'Driver', value: 'Always included' },
    ],
    vehicleIds: ['tempo-traveller', 'force-urbania'],
    guideHeading: 'Tempo Traveller or Force Urbania?',
    guide: [
      'The Tempo Traveller has 13 seats. The Force Urbania comes with 10, 13 or 17 seats and is a newer style of van. Leave a few seats free for bags and comfort.',
      'One van keeps everyone together and is simpler to manage than two or three cars, especially on temple tours and wedding trips.',
      'Weekends, wedding dates and school holidays fill up first. Enquire early if your date is fixed.',
    ],
  },
  'bus-rental-mysore': {
    kind: 'vehicle',
    metaTitle: 'Bus Rental in Mysore | 20, 24 & 50 Seater Bus Hire',
    facts: [
      { label: 'Seats', value: '20, 24 or 50' },
      { label: 'Best for', value: 'Weddings, colleges, offices' },
      { label: 'Crew', value: 'Always included' },
    ],
    vehicleIds: ['bus-20', 'bus-24', 'bus-50'],
    guideHeading: 'Planning a bus trip from Mysore',
    guide: [
      'Share your passenger count, pickup points and full schedule. Waiting time and extra stops affect the quote as much as distance does.',
      'Some hotel lanes and hill roads cannot take a 50 seater. We can suggest two smaller vehicles where that works better.',
      'For weddings, list every trip you need, such as station pickups, hall shuttles and late-night drops, so the timing can be planned properly.',
    ],
  },
  'driver-for-own-car-mysore': {
    kind: 'driver',
    metaTitle: 'Hire a Driver in Mysore for Your Own Car – TC Travels',
    facts: [
      { label: 'Your car', value: 'Manual or automatic' },
      { label: 'Duration', value: 'One day or several days' },
      { label: 'Area', value: 'Mysore and outstation' },
    ],
    stopsHeading: 'When people hire a driver',
    stops: [
      { name: 'Hospital visits', note: 'Someone to drive and wait while you stay with your family member.' },
      { name: 'Weddings and functions', note: 'Enjoy the evening and get home safely without driving.' },
      { name: 'Long trips', note: 'Share the driving, or rest for the whole journey.' },
      { name: 'Hill roads', note: 'A driver who is used to the Coorg, Ooty and Wayanad ghats.' },
    ],
    guideHeading: 'What to tell us',
    guide: [
      'Share your car model, whether it is manual or automatic, the pickup address, and your start and finish times.',
      'For overnight trips, ask about driver allowance and stay when you get the quote, so there are no surprises later.',
      'Your car must have valid registration, insurance and a pollution certificate, and be safe to drive.',
    ],
  },
  'mysore-to-coorg-cab': {
    kind: 'route',
    metaTitle: 'Mysore to Coorg Cab | Taxi to Madikeri with Driver',
    facts: [
      { label: 'Distance', value: 'About 120 km' },
      { label: 'Drive time', value: 'About 3 hours' },
      { label: 'Ideal trip', value: '2 days, 1 night' },
    ],
    stopsHeading: 'Places to stop on the way and in Coorg',
    stops: [
      { name: 'Bylakuppe Golden Temple', note: 'Tibetan monastery near Kushalnagar, on the way to Madikeri.' },
      { name: 'Dubare', note: 'Riverside elephant camp close to Kushalnagar.' },
      { name: 'Abbey Falls', note: 'A short walk through coffee estates near Madikeri.' },
      { name: "Raja's Seat", note: 'Garden viewpoint in Madikeri, popular at sunset.' },
    ],
    vehicleIds: HILL_VEHICLES,
    guideHeading: 'Planning your Mysore to Coorg trip',
    guide: [
      'A one-day trip is possible if you start early, but you will only have time for a few places. Stay one night if you also want Talacauvery or a coffee estate visit.',
      'The monsoon, roughly June to September, is when the waterfalls are fullest, but roads are slower. October to March is easier for sightseeing.',
      'Many homestays are on narrow estate roads. Share the location early so we can send a suitable vehicle.',
    ],
  },
  'mysore-to-ooty-taxi': {
    kind: 'route',
    metaTitle: 'Mysore to Ooty Taxi | Cab with Driver via Bandipur',
    facts: [
      { label: 'Distance', value: 'About 125 km' },
      { label: 'Drive time', value: 'About 4 hours' },
      { label: 'Ideal trip', value: '2 to 3 days' },
    ],
    stopsHeading: 'Places to see on the way and in Ooty',
    stops: [
      { name: 'Bandipur and Mudumalai', note: 'Forest road where deer and elephants are sometimes seen.' },
      { name: 'Pykara', note: 'Lake and waterfalls on the Gudalur side of Ooty.' },
      { name: 'Botanical Garden and Ooty Lake', note: 'The two best-known stops in town.' },
      { name: 'Coonoor', note: 'Tea gardens and viewpoints, quieter than Ooty.' },
    ],
    vehicleIds: HILL_VEHICLES,
    guideHeading: 'Planning your Mysore to Ooty trip',
    guide: [
      'The forest road is closed to regular traffic at night, so start in the morning. We will plan your departure and return around the gate timings.',
      'Tamil Nadu may ask visitors to register for an e-pass for the Nilgiris, mainly in busy seasons. Check the current rule before you travel.',
      'April and May are the busiest months. Book your cab and hotel early, and expect slow traffic in town.',
    ],
  },
  'mysore-to-bangalore-airport-cab': {
    kind: 'route',
    metaTitle: 'Mysore to Bangalore Airport Cab (BLR) | Pickup & Drop',
    facts: [
      { label: 'Distance', value: 'About 185 km' },
      { label: 'Drive time', value: '3.5 to 4.5 hours' },
      { label: 'Trips', value: 'Drop, pickup or return' },
    ],
    stopsHeading: 'How your airport trip works',
    stops: [
      { name: 'Share your flight time', note: 'Tell us the flight time and whether it is domestic or international.' },
      { name: 'We suggest a pickup time', note: 'With a margin for Bangalore traffic and check-in.' },
      { name: 'Doorstep pickup', note: 'From your home, hotel or office in Mysore.' },
      { name: 'Airport arrivals', note: 'Share your flight number so the driver can plan for delays.' },
    ],
    vehicleIds: ['etios', 'ertiga', 'innova-crysta', 'tempo-traveller'],
    guideHeading: 'When should you leave Mysore for the airport?',
    guide: [
      'The expressway part is quick, but crossing Bangalore to reach the airport in the north is not. Morning and evening peak hours can add an hour or more.',
      'As a guide, leave about six hours before a domestic flight and seven to eight hours before an international one. Allow more on weekdays and before holidays.',
      'Two large suitcases fit easily in an Etios. For four people with big bags, choose an Ertiga or Innova Crysta.',
    ],
  },
  'mysore-temple-tour-packages': {
    kind: 'tour',
    metaTitle: 'Mysore Temple Tour Packages | Tirupati & Dharmasthala',
    facts: [
      { label: 'Duration', value: '1 to 10 days' },
      { label: 'Group size', value: '2 to 50 people' },
      { label: 'Pickup', value: 'From your doorstep' },
    ],
    packageCategory: 'Temple and Spiritual Tours',
    guideHeading: 'Planning a temple tour from Mysore',
    guide: [
      'A local day usually covers Chamundi Hill, Nanjangud and Srirangapatna. Start early, as many temples close for a few hours in the afternoon.',
      'For Tirupati, book your darshan tickets on the official TTD website first, then plan the vehicle around that time slot.',
      'Travelling with elders? Tell us, and we will plan shorter drives, more breaks and a vehicle that is easy to get in and out of.',
    ],
  },
  'honeymoon-packages-from-mysore': {
    kind: 'tour',
    metaTitle: 'Honeymoon Packages from Mysore | Coorg, Ooty, Munnar',
    facts: [
      { label: 'Duration', value: '2 to 6 days' },
      { label: 'Travel', value: 'Private car for two' },
      { label: 'Pickup', value: 'Home, station or airport' },
    ],
    packageCategory: 'Honeymoon Tours',
    guideHeading: 'Choosing a honeymoon destination',
    guide: [
      'Short on time? Coorg and Wayanad are both within a half-day drive of Mysore and work well for two or three days.',
      'With four days or more, Munnar or a wider Kerala route gives you tea hills and backwaters in one trip.',
      'Keep one day free of sightseeing. The car and driver stay with you, so you can change the plan as you go.',
    ],
  },
  'karnataka-trekking-tours-from-mysore': {
    kind: 'tour',
    metaTitle: 'Trekking Trips from Mysore | Kudremukh, Coorg, Tadiandamol',
    facts: [
      { label: 'Duration', value: '1 to 3 days' },
      { label: 'Group size', value: '4 to 24 people' },
      { label: 'Start', value: 'Early morning or overnight' },
    ],
    packageCategory: 'Trekking and Adventure',
    guideHeading: 'Before you book a trek',
    guide: [
      'Many Karnataka treks need a forest department permit with a daily limit. Get the permit first, then fix your travel date.',
      'Some trails close during heavy monsoon or in the summer fire season. Check the official notice in the week you travel.',
      'Avoid driving yourself home after a long trek. With a rested driver, the whole group can sleep on the way back.',
    ],
  },
  'taxi-service-in-mysore': {
    kind: 'vehicle',
    facts: [
      { label: 'Trips', value: 'Local, airport, outstation' },
      { label: 'Seats', value: '4 to 17 seats' },
      { label: 'Booking', value: 'Phone, WhatsApp or online' },
    ],
    vehicleIds: ['swift', 'etios', 'ertiga', 'innova-crysta'],
    guideHeading: 'How to book a taxi in Mysore',
    guide: [
      'Send your name and number, or call us. Tell us where you are going, when, and how many people are travelling.',
      'We suggest a vehicle and explain the price. Nothing is confirmed until you agree to the quote.',
      'For early-morning trains and flights, book the evening before at the latest, so a driver is reserved for you.',
    ],
  },
  'mysore-sightseeing-cab': {
    kind: 'route',
    facts: [
      { label: 'Duration', value: 'Half day or full day' },
      { label: 'Vehicle', value: 'Stays with you all day' },
      { label: 'Pickup', value: 'Hotel, station or airport' },
    ],
    stopsHeading: 'Popular Mysore sightseeing places',
    stops: [
      { name: 'Mysore Palace', note: 'Allow about two hours. The building is lit up on Sundays and public holidays.' },
      { name: 'Chamundi Hill', note: 'Temple, Nandi statue and city views. Cooler in the morning.' },
      { name: 'Mysore Zoo', note: 'Usually closed on Tuesdays. Allow two to three hours.' },
      { name: "St. Philomena's Cathedral", note: 'A short stop close to the city centre.' },
      { name: 'Srirangapatna', note: "Tipu Sultan's summer palace and the Ranganathaswamy temple." },
      { name: 'Brindavan Gardens', note: 'Best in the evening, for the musical fountain.' },
    ],
    vehicleIds: ['swift', 'ertiga', 'innova-crysta', 'tempo-traveller'],
    guideHeading: 'A simple one-day Mysore plan',
    guide: [
      'Begin at Chamundi Hill before it gets hot, visit the palace in the late morning, and have lunch in the city.',
      'Choose the zoo or Srirangapatna for the afternoon, then finish at Brindavan Gardens for the fountain show.',
      'Timings and closing days change, so check them shortly before your trip.',
    ],
  },
  'outstation-cabs-from-mysore': {
    kind: 'vehicle',
    facts: [
      { label: 'Trips', value: 'One way or round trip' },
      { label: 'Area', value: 'Karnataka and South India' },
      { label: 'Driver', value: 'Always included' },
    ],
    stopsHeading: 'Where people go from Mysore',
    stops: [
      { name: 'Coorg', note: 'About 120 km. Coffee estates and waterfalls.' },
      { name: 'Ooty', note: 'About 125 km through the Bandipur forest.' },
      { name: 'Wayanad', note: 'About 115 km to Sulthan Bathery.' },
      { name: 'Bangalore', note: 'About 145 km by expressway.' },
      { name: 'Chikmagalur', note: 'About 175 km through Hassan.' },
      { name: 'Tirupati', note: 'About 400 km. Best with a night halt.' },
    ],
    vehicleIds: ['etios', 'ertiga', 'innova-crysta', 'tempo-traveller'],
    guideHeading: 'What makes up an outstation cab fare',
    guide: [
      'Outstation trips are normally priced by kilometre with a minimum distance for each day, plus a daily driver allowance.',
      'Tolls, parking and state entry permits are often extra. Ask for them to be listed in your quote so you can compare properly.',
      'Round trips are usually better value than two one-way trips, because the car has to return to Mysore either way.',
    ],
  },
  'mysore-to-bangalore-taxi': {
    kind: 'route',
    facts: [
      { label: 'Distance', value: 'About 145 km' },
      { label: 'Drive time', value: '2.5 to 3.5 hours' },
      { label: 'Trips', value: 'One way, return, same day' },
    ],
    stopsHeading: 'Good stops between Mysore and Bangalore',
    stops: [
      { name: 'Srirangapatna', note: 'Temple and river views just outside Mysore.' },
      { name: 'Maddur', note: 'Known for Maddur vada. A popular tea break.' },
      { name: 'Channapatna', note: 'Traditional wooden toys, good for gifts.' },
      { name: 'Ramanagara', note: 'Rocky hills where parts of Sholay were filmed.' },
    ],
    vehicleIds: ['swift', 'etios', 'innova-crysta', 'tempo-traveller'],
    guideHeading: 'Tips for the Mysore to Bangalore drive',
    guide: [
      'The expressway section is fast. Most of the delay happens after you enter Bangalore, so your drop area matters more than the total distance.',
      'Tell us your exact destination. Electronic City, Whitefield and the airport each need a different route and travel time.',
      'For meetings and hospital visits, a same-day return with waiting time is usually easier than two separate taxis.',
    ],
  },
  'mysore-to-wayanad-cab': {
    kind: 'route',
    facts: [
      { label: 'Distance', value: 'About 115 km to Bathery' },
      { label: 'Drive time', value: '3 to 3.5 hours' },
      { label: 'Ideal trip', value: '2 days, 1 night' },
    ],
    stopsHeading: 'Places to see in Wayanad',
    stops: [
      { name: 'Edakkal Caves', note: 'Ancient rock carvings, reached by a steep climb.' },
      { name: 'Banasura Sagar Dam', note: 'Large earthen dam with boating and hill views.' },
      { name: 'Pookode Lake', note: 'An easy stop for families near Vythiri.' },
      { name: 'Soochipara Falls', note: 'Waterfall with a forest walk. Check that it is open.' },
    ],
    vehicleIds: HILL_VEHICLES,
    guideHeading: 'Planning your Mysore to Wayanad trip',
    guide: [
      'The direct road through Bandipur is closed at night, from about 9 pm to 6 am. Leave in the morning and plan your return before evening.',
      'Wayanad is spread out, so stay near the places you want to visit: Kalpetta and Vythiri for lakes, Sulthan Bathery for the caves.',
      'A Kerala entry permit applies to commercial vehicles. We will list it in your quote.',
    ],
  },
  'mysore-to-chikmagalur-taxi': {
    kind: 'route',
    facts: [
      { label: 'Distance', value: 'About 175 km' },
      { label: 'Drive time', value: 'About 4 hours' },
      { label: 'Ideal trip', value: '2 to 3 days' },
    ],
    stopsHeading: 'Places to see on the Chikmagalur route',
    stops: [
      { name: 'Belur and Halebidu', note: 'Hoysala temples with fine stone carving, close to the route.' },
      { name: 'Mullayanagiri', note: 'The highest peak in Karnataka, with wide views.' },
      { name: 'Baba Budangiri', note: 'Hill range linked to the first coffee grown in India.' },
      { name: 'Coffee estates', note: 'Many homestays offer a guided plantation walk.' },
    ],
    vehicleIds: HILL_VEHICLES,
    guideHeading: 'Planning your Mysore to Chikmagalur trip',
    guide: [
      'Visit Belur and Halebidu on the way up. It breaks the drive and leaves your second day free for the hills.',
      'The road to Mullayanagiri is steep and narrow. Large vehicles cannot go all the way, so you may need a local jeep for the last part.',
      'Weekends are crowded and vehicle numbers on the hill may be controlled. Weekdays are far more relaxed.',
    ],
  },
  'mysore-to-tirupati-cab': {
    kind: 'route',
    facts: [
      { label: 'Distance', value: 'About 400 km' },
      { label: 'Drive time', value: '8 to 9 hours' },
      { label: 'Ideal trip', value: '2 to 3 days' },
    ],
    stopsHeading: 'Temples to include',
    stops: [
      { name: 'Tirumala', note: 'Sri Venkateswara temple on the hill.' },
      { name: 'Tiruchanur', note: 'Padmavathi Ammavari temple, near Tirupati town.' },
      { name: 'Srikalahasti', note: 'Well-known Shiva temple, about an hour from Tirupati.' },
      { name: 'Kanipakam', note: 'Ganesha temple near Chittoor, close to the return route.' },
    ],
    vehicleIds: ['ertiga', 'innova-crysta', 'tempo-traveller', 'force-urbania'],
    guideHeading: 'Planning your Mysore to Tirupati trip',
    guide: [
      'Book darshan and rooms on the official TTD website before you fix the cab. Your darshan time decides when you should leave Mysore.',
      'Going and returning without a night halt is tiring and less safe. Two days with one night in Tirupati or Tirumala is more comfortable.',
      'We arrange the vehicle and driver only. We do not sell darshan tickets, so please be careful of anyone who offers them unofficially.',
    ],
  },
  'wedding-car-rental-mysore': {
    kind: 'vehicle',
    facts: [
      { label: 'Vehicles', value: 'Cars, vans and buses' },
      { label: 'Driver', value: 'Always included' },
      { label: 'Use it for', value: 'Couple, family, guests' },
    ],
    stopsHeading: 'What wedding families usually need',
    stops: [
      { name: 'Car for the couple', note: 'An Innova Crysta. Ask us about decoration.' },
      { name: 'Family cars', note: 'Innova, Ertiga or Tavera for close family.' },
      { name: 'Guest shuttles', note: 'Tempo Traveller, Force Urbania or a bus between hotel and hall.' },
      { name: 'Station and airport pickups', note: 'For relatives arriving at different times.' },
    ],
    vehicleIds: ['innova-crysta', 'ertiga', 'force-urbania', 'bus-50'],
    guideHeading: 'Planning wedding transport in Mysore',
    guide: [
      'Book as soon as your hall is confirmed. Good vehicles go quickly on popular muhurtham dates.',
      'Make one list with every pickup, its time and a contact person. It avoids most of the confusion on the day.',
      'Keep one spare car on standby on the main day for forgotten items, late guests or an early departure.',
    ],
  },
  'travels-in-mysore': {
    kind: 'vehicle',
    facts: [
      { label: 'Seats', value: '4 to 50 passengers' },
      { label: 'Trips', value: 'Local, outstation, tours' },
      { label: 'Booking', value: 'Phone, WhatsApp or online' },
    ],
    stopsHeading: 'What you can book',
    stops: [
      { name: 'Local cab', note: 'Mysore sightseeing, shopping, hospital and station trips.' },
      { name: 'Outstation trip', note: 'Coorg, Ooty, Wayanad, Bangalore, Tirupati and more.' },
      { name: 'Airport drop', note: 'Bangalore Airport and Mysore Airport.' },
      { name: 'Group travel', note: 'Vans and buses for families, offices and colleges.' },
      { name: 'Wedding transport', note: 'Cars for the family and buses for guests.' },
      { name: 'Driver only', note: 'For trips in your own car.' },
    ],
    vehicleIds: ['etios', 'innova-crysta', 'tempo-traveller', 'bus-50'],
    guideHeading: 'How to choose a travels in Mysore',
    guide: [
      'Ask for the per km rate, the minimum km for a day and the driver allowance. These three numbers let you compare two quotes fairly.',
      'Check which vehicle you will really get, and how many seats are left once the bags are in.',
      'Get the final price and the pickup time on WhatsApp, so both sides have the same details in writing.',
    ],
  },
  'car-rental-rates-mysore': {
    kind: 'vehicle',
    facts: [
      { label: 'Cars from', value: `₹${rateOf('swift')} per km` },
      { label: 'Minimum', value: '300 km per day' },
      { label: 'Driver', value: 'Always included' },
    ],
    vehicleIds: [
      'swift',
      'etios',
      'ertiga',
      'tavera',
      'innova',
      'innova-crysta',
      'tempo-traveller',
      'force-urbania',
      'bus-20',
      'bus-24',
      'bus-50',
    ],
    guideHeading: 'How to keep your trip cost low',
    guide: [
      'Choose the smallest vehicle that fits everyone with their bags. One Ertiga costs less than two small cars.',
      'Put nearby places on the same day. You pay for at least 300 km each day, so a fuller day gives better value.',
      'Book early for long weekends and holidays, when vehicles fill up first.',
    ],
  },
  'ertiga-rental-mysore': {
    kind: 'vehicle',
    facts: [
      { label: 'Seats', value: '7 Seater' },
      { label: 'Rate', value: `From ₹${rateOf('ertiga')} per km` },
      { label: 'Best for', value: 'Families with light bags' },
    ],
    vehicleIds: ['ertiga', 'tavera', 'innova-crysta'],
    guideHeading: 'Ertiga or Innova Crysta?',
    guide: [
      'Pick the Ertiga for city travel, day trips and short holidays. It costs less per km and is easy to take through narrow streets.',
      'Pick the Innova Crysta for long drives, tall passengers or bigger suitcases. The last row and the boot have more room.',
      'The last row of an Ertiga suits children best. Tell us who is travelling and we will suggest the right car.',
    ],
  },
  'force-urbania-rental-mysore': {
    kind: 'vehicle',
    facts: [
      { label: 'Seats', value: '10, 13 or 17' },
      { label: 'Rate', value: `From ₹${rateOf('force-urbania')} per km` },
      { label: 'Best for', value: 'Group trips and events' },
    ],
    vehicleIds: ['force-urbania', 'tempo-traveller', 'bus-20'],
    guideHeading: 'When is an Urbania the right choice?',
    guide: [
      'Choose it when your group is too big for one car but you still want to travel together, such as three families on a holiday.',
      'It also suits weddings and company guests, where you want something newer than a regular van.',
      'If price matters more, a 13 seater Tempo Traveller costs a little less per km. For more than 17 people, choose a bus.',
    ],
  },
  'corporate-car-rental-mysore': {
    kind: 'vehicle',
    facts: [
      { label: 'Vehicles', value: 'Cars, vans and buses' },
      { label: 'Use it for', value: 'Guests, meetings, outings' },
      { label: 'Driver', value: 'Always included' },
    ],
    stopsHeading: 'What companies can book',
    stops: [
      { name: 'Guest pickup', note: 'From Bangalore Airport, Mysore Airport or the railway station.' },
      { name: 'Meeting day car', note: 'One car and driver for several offices and sites.' },
      { name: 'Conference transport', note: 'Shuttles between hotel and venue.' },
      { name: 'Team outing', note: 'Vans and buses to Coorg, Wayanad or a nearby resort.' },
    ],
    vehicleIds: ['etios', 'innova-crysta', 'force-urbania', 'bus-50'],
    guideHeading: 'Planning company travel',
    guide: [
      'Send one list with guest names, phone numbers, flight or train details and drop addresses. It saves many calls on the day.',
      'For senior guests, choose an Innova Crysta. For one or two people, an Etios is comfortable and costs less.',
      'For an outing, confirm the number of people two or three days before, so the bus size is right.',
    ],
  },
  'mysore-to-munnar-cab': {
    kind: 'route',
    facts: [
      { label: 'Distance', value: 'About 330 km' },
      { label: 'Drive time', value: '8 to 9 hours' },
      { label: 'Ideal trip', value: '3 to 4 days' },
    ],
    stopsHeading: 'Places to see in Munnar',
    stops: [
      {
        name: 'Eravikulam National Park',
        note: 'Home of the Nilgiri tahr. It usually closes for some weeks early in the year.',
      },
      { name: 'Mattupetty Dam', note: 'Lake views and boating, on the way to Top Station.' },
      { name: 'Top Station', note: 'High viewpoint near the Tamil Nadu border. Go early for a clear view.' },
      { name: 'Tea Museum', note: 'See how the tea from these hills is made.' },
    ],
    vehicleIds: HILL_VEHICLES,
    guideHeading: 'Planning your Mysore to Munnar trip',
    guide: [
      'Start early in the morning. Forest roads between Karnataka and Tamil Nadu have night traffic limits, and the hill road to Munnar is best driven in daylight.',
      'The usual way is through Coimbatore and Udumalpet. The last part passes through forest and tea gardens, so keep time for photo stops.',
      'The trip crosses Tamil Nadu and Kerala, so state permits apply. We list them in your quote.',
    ],
  },
  'mysore-to-kodaikanal-cab': {
    kind: 'route',
    facts: [
      { label: 'Distance', value: 'About 335 km' },
      { label: 'Drive time', value: '8 to 9 hours' },
      { label: 'Ideal trip', value: '3 to 4 days' },
    ],
    stopsHeading: 'Places to see in Kodaikanal',
    stops: [
      { name: 'Kodai Lake', note: 'Boating and cycling in the middle of town.' },
      { name: "Coaker's Walk", note: 'A short cliff-side path with valley views.' },
      { name: 'Pillar Rocks and Pine Forest', note: 'Two easy stops outside the town centre.' },
      { name: 'Vattakanal', note: 'A quiet village with walks and viewpoints.' },
    ],
    vehicleIds: HILL_VEHICLES,
    guideHeading: 'Planning your Mysore to Kodaikanal trip',
    guide: [
      'Leave Mysore early so that you climb the hill before dark. Mist often makes it hard to see in the evening.',
      'Tamil Nadu may ask visitors to register for an e-pass for Kodaikanal. Check the current rule before you travel.',
      'Keep one full day for the main sights and one for Vattakanal or the villages nearby. Carry warm clothes, even in summer.',
    ],
  },
  'mysore-to-dharmasthala-cab': {
    kind: 'route',
    facts: [
      { label: 'Distance', value: 'About 215 km' },
      { label: 'Drive time', value: '5 to 6 hours' },
      { label: 'Ideal trip', value: '2 days, 1 night' },
    ],
    stopsHeading: 'Places to include',
    stops: [
      { name: 'Dharmasthala', note: 'Sri Manjunatha temple, and the Bahubali statue on the hill.' },
      { name: 'Kukke Subramanya', note: 'Well-known Subramanya temple beside the Western Ghats.' },
      { name: 'Belur and Halebidu', note: 'Hoysala temples that can be added near Hassan.' },
      { name: 'Madikeri', note: 'Return through Coorg if you want a hill stop.' },
    ],
    vehicleIds: ['etios', 'ertiga', 'innova-crysta', 'tempo-traveller'],
    guideHeading: 'Planning your Dharmasthala and Kukke trip',
    guide: [
      'Visit one temple on the first day, stay the night, and visit the other the next morning before driving home.',
      'Festival days and long holidays are busy at both temples. Check darshan timings and room booking with the temple first.',
      'In heavy monsoon, ghat roads can close at short notice. We will suggest another route if that happens.',
    ],
  },
};
