// ============================================================================
// destinationService.js — Centralized Destination Discovery & Recommendation Engine
// MangaloreTravells.com — Persistent Storage, Deterministic Scoring & Map Integration
// ============================================================================

import bekalFortImg from '../assets/bekal-fort.jpg'
import mangaloreLighthouseImg from '../assets/mangalore-lighthouse-bg.jpg'
import coastalSunsetImg from '../assets/coastal-sunset-landscape.jpg'
import templeHeritageImg from '../assets/discover-temple-heritage.jpg'
import beachSunsetImg from '../assets/discover-beach-sunset.jpg'
import coastalLighthouseImg from '../assets/discover-coastal-lighthouse.jpg'
import natureWaterfallImg from '../assets/service-adventure-nature.jpg'
import greenHillsImg from '../assets/service-customized-packages.jpg'
import discoverPanamburImg from '../assets/discover_panambur.jpg'
import discoverKudroliImg from '../assets/discover_kudroli.jpg'
import discoverSultanBatteryImg from '../assets/discover_sultan_battery.jpg'
import discoverPilikulaImg from '../assets/discover_pilikula.jpg'

const STORAGE_KEYS = {
  DESTINATIONS: 'mt_destinations_inventory',
  FAVOURITES: 'mt_favourite_destinations',
  COMPARISON: 'mt_compared_destinations',
  ALERTS: 'mt_destination_travel_alerts'
}

const safeParse = (key, fallback) => {
  try {
    const item = localStorage.getItem(key)
    return item ? JSON.parse(item) : fallback
  } catch {
    return fallback
  }
}

const safeStore = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch (e) {
    console.warn(`[destinationService] LocalStorage error for key ${key}:`, e)
  }
}

// ── 01. SEED DESTINATIONS (18 Verified Authentic Destinations) ─────────────
export const SEED_DESTINATIONS = [
  {
    id: 'udupi',
    slug: 'udupi',
    name: 'Udupi & Kapu',
    shortName: 'Udupi',
    subtitle: 'Temples & Coastal Beaches',
    badge: 'Popular',
    tag: '#SacredShore',
    region: 'Coastal Karnataka',
    district: 'Udupi',
    state: 'Karnataka',
    coordinates: { lat: 13.3409, lng: 74.7421 },
    distanceFromMangalore: '60 km from Mangalore',
    distanceKm: 60,
    startingLocation: 'Mangalore',
    duration: '2 – 3 Days',
    durationCategory: '2-3-days',
    travelExperience: 'Beaches and Coastal Escapes',
    experiences: ['Beaches and Coastal Escapes', 'Pilgrimage', 'Family Getaways', 'Romantic Escapes'],
    travellingWith: ['Couple', 'Family', 'Friends'],
    budget: 'Mid-range',
    budgetOptions: ['Budget Friendly', 'Mid-range', 'Premium'],
    image: coastalLighthouseImg,
    heroImage: coastalSunsetImg,
    featured: true,
    published: true,
    rating: 4.9,
    reviewsCount: 342,
    shortDesc: 'Lighthouse views, Malpe Beach, St. Mary’s Island basalt columns and sacred coastal charm.',
    fullDesc:
      'Udupi is celebrated for the 13th-century Sri Krishna Matha, the volcanic hexagonal basalt columns of St. Mary’s Island, and the historic 1901 Kapu lighthouse perched on a rocky bluff. It blends spiritual serenity with scenic beaches and coastal delicacies.',
    highlights: [
      'Kapu British Lighthouse (1901) ocean sunset views',
      'St. Mary’s Island unique geological columnar basalt rocks',
      'Malpe Beach with 450m ocean Sea Walk and water sports',
      'Ancient Udupi Sri Krishna Matha and temple chariot street'
    ],
    attractions: [
      {
        name: 'Kapu Lighthouse & Beach',
        category: 'Beach & Landmark',
        image: coastalLighthouseImg,
        timings: '04:00 PM – 06:00 PM (Lighthouse climb)',
        entryFee: '₹25 per adult'
      },
      {
        name: 'St. Mary’s Island',
        category: 'Geological Monument',
        image: beachSunsetImg,
        timings: '09:00 AM – 05:00 PM (Ferry dependent)',
        entryFee: '₹400 (Return ferry ticket)'
      },
      {
        name: 'Malpe Beach & Sea Walk',
        category: 'Beach & Promenade',
        image: discoverPanamburImg,
        timings: 'Open 24 hours',
        entryFee: 'Free'
      },
      {
        name: 'Sri Krishna Temple',
        category: 'Spiritual Kshetra',
        image: templeHeritageImg,
        timings: '05:30 AM – 09:00 PM',
        entryFee: 'Free darshan'
      }
    ],
    thingsToDo: [
      'Climb the 1901 Kapu lighthouse tower for a 360-degree Arabian Sea panorama',
      'Board the Malpe ferry to explore the volcanic hexagonal basalt formations at St. Mary’s Island',
      'Stroll along the Malpe Sea Walk extending into the ocean at dusk',
      'Savor authentic Udupi vegetarian thali and Kadubu on Car Street'
    ],
    itineraryRecommendation:
      'Day 1: Sri Krishna Matha darshan, Malpe Beach water sports & Sea Walk. Day 2: Morning ferry to St. Mary’s Island, afternoon Kaup Lighthouse sunset.',
    howToReach: {
      road: '60 km via 4-lane NH 66 from Mangalore (1 hr 15 mins driving). Express buses every 5 mins.',
      rail: 'Udupi Railway Station (UD) on the Konkan Railway with express train connectivity.',
      air: 'Mangalore International Airport (IXE) located 55 km away.'
    },
    localTransport: 'Chauffeur-driven AC cabs, local express private buses, and autorickshaws.',
    bestTime: 'October to March',
    seasonalSuitability: 'Winter & Spring (Calm seas and pleasant coastal breezes)',
    relatedPackageSlugs: ['udupi-coastal-escape', 'mangalore-city-tour'],
    faqs: [
      {
        q: 'How far is Udupi from Mangalore and how to reach?',
        a: 'Udupi is approximately 60 km north of Mangalore along NH-66. It takes about 1 hour 15 minutes by car or taxi. Regular express KSRTC and private buses depart every 5 minutes from State Bank and KSRTC Bejai terminals.'
      },
      {
        q: 'Is St. Mary’s Island open all year round?',
        a: 'No. Ferry services to St. Mary’s Island operate strictly from October to May. During the heavy monsoon period (June to September), ferry rides are suspended by district maritime authorities for passenger safety.'
      }
    ]
  },
  {
    id: 'maravanthe',
    slug: 'maravanthe',
    name: 'Maravanthe',
    shortName: 'Maravanthe',
    subtitle: 'Coastline between Sea & River',
    badge: 'Scenic Drive',
    tag: '#CoastalDrive',
    region: 'Coastal Karnataka',
    district: 'Udupi / Kundapura',
    state: 'Karnataka',
    coordinates: { lat: 13.7082, lng: 74.6465 },
    distanceFromMangalore: '114 km from Mangalore',
    distanceKm: 114,
    startingLocation: 'Mangalore',
    duration: '2 – 3 Days',
    durationCategory: '2-3-days',
    travelExperience: 'Beaches and Coastal Escapes',
    experiences: ['Beaches and Coastal Escapes', 'Romantic Escapes', 'Photography', 'Weekend Trips'],
    travellingWith: ['Couple', 'Friends', 'Solo'],
    budget: 'Mid-range',
    budgetOptions: ['Budget Friendly', 'Mid-range'],
    image: coastalSunsetImg,
    heroImage: coastalSunsetImg,
    featured: true,
    published: true,
    rating: 4.8,
    reviewsCount: 215,
    shortDesc: 'Stunning coastal highway with the Arabian Sea on one side and river on the other.',
    fullDesc:
      'Maravanthe is renowned as one of India’s most breathtaking seaside drives, where National Highway 66 is flanked by the crashing Arabian Sea waves on the west and the calm Souparnika River on the east against the Kodachadri hills.',
    highlights: [
      'Iconic NH 66 ocean-river divider highway stretch',
      'Pristine golden sands free from commercial crowds',
      'Souparnika River sunset boat cruise',
      'Proximity to Kundapura, Trasi Beach and Kollur Mookambika Kshetra'
    ],
    attractions: [
      {
        name: 'Maravanthe Beach Highway',
        category: 'Scenic Viewpoint',
        image: coastalSunsetImg,
        timings: 'Open 24 hours',
        entryFee: 'Free'
      },
      {
        name: 'Souparnika River Estuary',
        category: 'Backwaters',
        image: natureWaterfallImg,
        timings: '07:00 AM – 06:00 PM',
        entryFee: 'Boat ride ₹300–₹600'
      }
    ],
    thingsToDo: [
      'Stop along the highway promenade to watch dramatic waves crashing against sea boulders',
      'Take a private motorboat tour through the tranquil Souparnika river backwaters',
      'Capture postcard-worthy sunset drone and long-exposure photographs'
    ],
    itineraryRecommendation:
      'Day 1: Drive up NH 66 from Mangalore, stopping at Kaup Beach and Maravanthe. Overnight coastal resort stay. Day 2: Morning boat ride, afternoon visit to Kollur Mookambika.',
    howToReach: {
      road: '114 km north of Mangalore along NH 66 (2 hrs 15 mins driving).',
      rail: 'Kundapura (KUDA) or Byndoor (BYNR) railway stations located within 18–25 km.',
      air: 'Mangalore International Airport (IXE) located 105 km south.'
    },
    localTransport: 'Chauffeur-driven AC car or self-drive vehicle recommended.',
    bestTime: 'October to March',
    seasonalSuitability: 'Winter and post-monsoon (Golden sunsets and clear skies)',
    relatedPackageSlugs: ['gokarna-beach-trail', 'udupi-coastal-escape'],
    faqs: [
      {
        q: 'Can we swim at Maravanthe Beach?',
        a: 'The open sea at Maravanthe has steep wave drop-offs and strong undercurrents. Swimming is not recommended; however, walking along the beach and viewing from the paved highway promenade is safe.'
      }
    ]
  },
  {
    id: 'bekal',
    slug: 'bekal',
    name: 'Bekal',
    shortName: 'Bekal',
    subtitle: 'Historic Sea Fort & Ocean Ramparts',
    badge: 'Heritage & Beach',
    tag: '#HistoricCoast',
    region: 'North Kerala / South Canara Border',
    district: 'Kasaragod',
    state: 'Kerala',
    coordinates: { lat: 12.3927, lng: 75.0327 },
    distanceFromMangalore: '139 km from Mangalore',
    distanceKm: 70, // 68-70 km via NH 66 south
    startingLocation: 'Mangalore',
    duration: '2 Days',
    durationCategory: '2-3-days',
    travelExperience: 'Heritage and Culture',
    experiences: ['Heritage and Culture', 'Beaches and Coastal Escapes', 'Romantic Escapes', 'Family Getaways'],
    travellingWith: ['Couple', 'Family', 'Friends'],
    budget: 'Mid-range',
    budgetOptions: ['Mid-range', 'Premium'],
    image: bekalFortImg,
    heroImage: bekalFortImg,
    featured: true,
    published: true,
    rating: 4.8,
    reviewsCount: 280,
    shortDesc: 'Historic keyhole-shaped sea fort, golden beaches and luxury seaside resorts.',
    fullDesc:
      'Spread across 40 sea-facing acres, Bekal Fort is the largest and best-preserved fort in Kerala. Built in 1650 AD by Shivappa Nayaka of Keladi, its ramparts rise directly out of the Arabian Sea waves, complemented by luxury beachfront backwater resorts.',
    highlights: [
      '17th-century oceanfront keyhole fort ramparts and watchtower',
      'Panoramic 360-degree views of the crashing coastal waves',
      'Bekal Beach Park and pristine palm-fringed shoreline',
      'Valiyaparamba backwaters and houseboat cruise'
    ],
    attractions: [
      {
        name: 'Bekal Fort',
        category: 'Archaeological Monument',
        image: bekalFortImg,
        timings: '08:00 AM – 05:30 PM',
        entryFee: '₹25 per Indian adult / ₹300 Foreigner'
      },
      {
        name: 'Bekal Beach Park',
        category: 'Beach & Garden',
        image: beachSunsetImg,
        timings: '09:00 AM – 07:00 PM',
        entryFee: '₹15'
      }
    ],
    thingsToDo: [
      'Walk along the historic laterite stone battlements overlooking the turquoise surf',
      'Climb the central observation tower constructed by Tipu Sultan',
      'Enjoy an evening sunset at the Bekal Beach Park illuminated walkways'
    ],
    itineraryRecommendation:
      'Day 1: Drive from Mangalore via Kasaragod, afternoon exploration of Bekal Fort, sunset at Bekal Beach. Overnight in a beachfront resort. Day 2: Valiyaparamba backwater boat cruise.',
    howToReach: {
      road: '68 km south from Mangalore via NH 66 (1 hr 30 mins). Convenient day trip or weekend escape.',
      rail: 'Kasaragod (KGQ) or Kanhangad (KZE) railway stations (12–15 km).',
      air: 'Mangalore International Airport (IXE) located 75 km away.'
    },
    localTransport: 'Chauffeur-driven AC cab or resort transfers.',
    bestTime: 'October to March',
    seasonalSuitability: 'Winter and post-monsoon months.',
    relatedPackageSlugs: ['mangalore-city-tour'],
    faqs: [
      {
        q: 'Is Bekal Fort suitable for elderly travelers?',
        a: 'Yes, paved pedestrian pathways and gradual ramps lead through the central lawn to the main ramparts. Golf carts are occasionally available near the entrance ticket office.'
      }
    ]
  },
  {
    id: 'gokarna',
    slug: 'gokarna',
    name: 'Gokarna',
    shortName: 'Gokarna',
    subtitle: 'Pristine Coves & Cliffside Trails',
    badge: 'Beach Escape',
    tag: '#UntouchedShores',
    region: 'Coastal Karnataka',
    district: 'Uttara Kannada',
    state: 'Karnataka',
    coordinates: { lat: 14.5479, lng: 74.3188 },
    distanceFromMangalore: '230 km from Mangalore',
    distanceKm: 230,
    startingLocation: 'Mangalore',
    duration: '3 Days',
    durationCategory: '2-3-days',
    travelExperience: 'Beaches and Coastal Escapes',
    experiences: ['Beaches and Coastal Escapes', 'Romantic Escapes', 'Adventure', 'Pilgrimage', 'Hidden Gems'],
    travellingWith: ['Couple', 'Solo', 'Friends'],
    budget: 'Mid-range',
    budgetOptions: ['Budget Friendly', 'Mid-range', 'Premium'],
    image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&q=80&auto=format&fit=crop',
    heroImage: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1200&q=85&auto=format&fit=crop',
    featured: true,
    published: true,
    rating: 4.9,
    reviewsCount: 395,
    shortDesc: 'Pristine beaches, coastal cliff hikes and a relaxed, bohemian coastal vibe.',
    fullDesc:
      'Gokarna is where the holy atmosphere of the ancient Mahabaleshwar Shiva temple meets the pristine, crescent-shaped shorelines of Om Beach, Kudle Beach, Half Moon Beach, and Paradise Beach.',
    highlights: [
      'Om Beach shaped naturally like the sacred Hindu "ॐ" symbol',
      'The Five Beach Coastal Trek along scenic ocean cliffs',
      'Centuries-old Mahabaleshwar Temple with sacred Atmalinga',
      'Vibrant beach shacks, yoga retreats and secluded sunset points'
    ],
    attractions: [
      {
        name: 'Om Beach',
        category: 'Beach & Water Sports',
        image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&q=80',
        timings: 'Open 24 hours',
        entryFee: 'Free'
      },
      {
        name: 'Kudle Beach',
        category: 'Beach & Cafes',
        image: beachSunsetImg,
        timings: 'Open 24 hours',
        entryFee: 'Free'
      },
      {
        name: 'Mahabaleshwar Temple',
        category: 'Spiritual Kshetra',
        image: templeHeritageImg,
        timings: '06:00 AM – 12:30 PM, 05:00 PM – 08:00 PM',
        entryFee: 'Free darshan'
      }
    ],
    thingsToDo: [
      'Trek over headland cliffs from Kudle Beach to Half Moon and Paradise Beach',
      'Enjoy speed boating, banana rides, and bumper tubes at Om Beach',
      'Witness dramatic sunset over the Arabian Sea from cliffside cafes'
    ],
    itineraryRecommendation:
      'Day 1: Check into beachfront resort, Mahabaleshwar temple darshan, Kudle beach sunset. Day 2: Four-beach hike to Om Beach and Paradise Beach with water sports. Day 3: Mirjan Fort visit on return.',
    howToReach: {
      road: '230 km north of Mangalore via NH 66 (4 hrs 30 mins). Excellent scenic coastal highway.',
      rail: 'Gokarna Road (GOK) station located 9 km from town center.',
      air: 'Goa Dabolim Airport (140 km) or Mangalore International Airport (230 km).'
    },
    localTransport: 'Chauffeur-driven AC cab, local auto-rickshaws, and scooter rentals.',
    bestTime: 'October to April',
    seasonalSuitability: 'Winter & Spring (Clear skies, beach shacks fully open)',
    relatedPackageSlugs: ['gokarna-beach-trail'],
    faqs: [
      {
        q: 'Is Gokarna crowded like north Goa?',
        a: 'No. Gokarna retains a calm, unhurried, and peaceful coastal character with secluded coves, serene walks, and quiet beach homestays.'
      }
    ]
  },
  {
    id: 'mangalore',
    slug: 'mangalore',
    name: 'Mangalore',
    shortName: 'Mangalore',
    subtitle: 'Coastal Culture & Heritage Gateway',
    badge: 'Coastal Culture',
    tag: '#CoastalHeritage',
    region: 'Coastal Karnataka',
    district: 'Dakshina Kannada',
    state: 'Karnataka',
    coordinates: { lat: 12.9141, lng: 74.8560 },
    distanceFromMangalore: '0 km (City Center)',
    distanceKm: 0,
    startingLocation: 'Mangalore',
    duration: '1 – 2 Days',
    durationCategory: '1-day',
    travelExperience: 'Beaches and Coastal Escapes',
    experiences: ['Beaches and Coastal Escapes', 'Heritage and Culture', 'Family Getaways', 'Food & Dining'],
    travellingWith: ['Family', 'Couple', 'Solo', 'Friends', 'Senior Citizens'],
    budget: 'Budget Friendly',
    budgetOptions: ['Budget Friendly', 'Mid-range', 'Premium'],
    image: mangaloreLighthouseImg,
    heroImage: mangaloreLighthouseImg,
    featured: true,
    published: true,
    rating: 4.8,
    reviewsCount: 512,
    shortDesc: 'Historic temples, golden beaches, tile heritage and world-famous coastal seafood.',
    fullDesc:
      'Mangalore is the coastal gateway of Karnataka. Situated between the Arabian Sea and the Western Ghats, it is known for Panambur and Tannirbhavi beaches, sacred shrines like Kadri Manjunatha and Kudroli Gokarnanatheshwara, and delectable Mangalorean cuisine.',
    highlights: [
      'Panambur Beach with certified lifeguards and camel rides',
      'Tannirbhavi Beach with tranquil oceanfront Pine Tree Park',
      'Kudroli Gokarnanatheshwara Temple & Mangalore Dasara celebrations',
      'St. Aloysius Chapel featuring 1899 Italian fresco paintings'
    ],
    attractions: [
      {
        name: 'Panambur Beach',
        category: 'Beach & Sports',
        image: discoverPanamburImg,
        timings: 'Open 24 hours',
        entryFee: 'Free'
      },
      {
        name: 'Kudroli Gokarnanatheshwara Temple',
        category: 'Spiritual Kshetra',
        image: discoverKudroliImg,
        timings: '06:00 AM – 08:30 PM',
        entryFee: 'Free'
      },
      {
        name: 'Sultan Battery Watchtower',
        category: 'Historic Landmark',
        image: discoverSultanBatteryImg,
        timings: '09:00 AM – 07:00 PM',
        entryFee: 'Free'
      },
      {
        name: 'Pilikula Nisargadhama',
        category: 'Nature & Zoo',
        image: discoverPilikulaImg,
        timings: '10:00 AM – 05:30 PM (Mon Closed)',
        entryFee: '₹100 adult'
      }
    ],
    thingsToDo: [
      'Take the scenic river ferry from Sultan Battery across to Tannirbhavi Beach',
      'Relish fresh Anjal Tawa fry, Neer Dosa, and Mangalore Buns at local culinary institutions',
      'Witness the world-famous illuminated Mangalore Dasara temple festivities'
    ],
    itineraryRecommendation:
      'Day 1: Kudroli and Kadri temples, St. Aloysius Chapel, Tannirbhavi sunset. Day 2: Panambur water sports, Pilikula biological park, evening local shopping at Hampankatta.',
    howToReach: {
      road: 'Hub of coastal highway NH 66 and Western Ghats highway NH 75.',
      rail: 'Mangalore Central (MAQ) and Mangalore Junction (MAJN) with direct trains nationwide.',
      air: 'Mangalore International Airport (IXE) connecting Mumbai, Bengaluru, Chennai, and Gulf nations.'
    },
    localTransport: 'City buses, private taxi cabs, and autorickshaws.',
    bestTime: 'October to March',
    seasonalSuitability: 'Year-Round (Pleasant breezes in winter, lush tropical greenery in monsoon)',
    relatedPackageSlugs: ['mangalore-city-tour', 'udupi-coastal-escape'],
    faqs: [
      {
        q: 'What is the local food specialty in Mangalore?',
        a: 'Must-try specialties include Neer Dosa with Kori Gassi (chicken curry), Anjal (Kingfish) Tawa Fry, Kane Rava Fry, Mangalore Buns, and Goli Baje.'
      }
    ]
  },
  {
    id: 'coorg',
    slug: 'coorg',
    name: 'Coorg',
    shortName: 'Coorg',
    subtitle: 'Coffee Highlands & Misty Slopes',
    badge: 'Coffee Highlands',
    tag: '#CoffeeHighlands',
    region: 'Western Ghats',
    district: 'Kodagu',
    state: 'Karnataka',
    coordinates: { lat: 12.4244, lng: 75.7382 },
    distanceFromMangalore: '138 km from Mangalore',
    distanceKm: 138,
    startingLocation: 'Mangalore',
    duration: '3 – 4 Days',
    durationCategory: '2-3-days',
    travelExperience: 'Hill Stations',
    experiences: ['Hill Stations', 'Nature and Wildlife', 'Romantic Escapes', 'Family Getaways'],
    travellingWith: ['Couple', 'Family', 'Friends'],
    budget: 'Mid-range',
    budgetOptions: ['Mid-range', 'Premium'],
    image: greenHillsImg,
    heroImage: greenHillsImg,
    featured: true,
    published: true,
    rating: 4.9,
    reviewsCount: 460,
    shortDesc: 'Lush coffee plantations, misty hills, cascading waterfalls and Kodava hospitality.',
    fullDesc:
      'Known as the "Scotland of India", Coorg (Kodagu) is a verdant highland retreat covered with aromatic Arabica coffee estates, spice plantations, rolling mist, cascading waterfalls, and vibrant Tibetan monastery culture at Bylakuppe.',
    highlights: [
      'Aromatic Arabica and Robusta coffee plantation tours',
      'Abbey Falls and Iruppu Falls in dense jungle settings',
      'Namdroling Golden Temple at Bylakuppe with 40-ft gilded Buddhas',
      'Raja’s Seat sunset vantage point overlooking green valleys'
    ],
    attractions: [
      {
        name: 'Abbey Falls',
        category: 'Waterfall',
        image: natureWaterfallImg,
        timings: '09:00 AM – 05:00 PM',
        entryFee: '₹15 per person'
      },
      {
        name: 'Namdroling Golden Temple',
        category: 'Tibetan Monastery',
        image: templeHeritageImg,
        timings: '09:00 AM – 06:00 PM',
        entryFee: 'Free'
      },
      {
        name: 'Raja’s Seat',
        category: 'Viewpoint & Garden',
        image: greenHillsImg,
        timings: '06:00 AM – 08:00 PM',
        entryFee: '₹10'
      }
    ],
    thingsToDo: [
      'Walk through a working spice and coffee plantation with estate coffee tasting',
      'Watch evening cultural musical fountain and sunset at Raja’s Seat',
      'Sample authentic Pandi Curry and rice rotis in Madikeri'
    ],
    itineraryRecommendation:
      'Day 1: Drive from Mangalore via Sampaje Ghat, Madikeri Fort & Raja’s Seat sunset. Day 2: Abbey Falls, Dubare Elephant Camp, Namdroling Monastery. Day 3: Talacauvery origin point.',
    howToReach: {
      road: '138 km from Mangalore via NH 275 and Sampaje Ghat (3 hrs 30 mins).',
      rail: 'Mysuru (120 km) or Mangalore (138 km) are the closest railway stations.',
      air: 'Mangalore Airport (145 km) or Kannur Airport (110 km).'
    },
    localTransport: 'Chauffeur-driven AC cab recommended for ghat routes.',
    bestTime: 'October to May',
    seasonalSuitability: 'Year-Round (Misty monsoons, crisp winters, pleasant summers)',
    relatedPackageSlugs: ['coorg-getaway'],
    faqs: [
      {
        q: 'How are the road conditions from Mangalore to Coorg?',
        a: 'The route passes through the scenic Sampaje Ghat on NH 275. The road is well-paved, two-lane with gentle curves, offering panoramic rainforest vistas.'
      }
    ]
  },
  {
    id: 'chikmagalur',
    slug: 'chikmagalur',
    name: 'Chikmagalur',
    shortName: 'Chikmagalur',
    subtitle: 'Misty Mountains & Mullayanagiri Peak',
    badge: 'Misty Mountains',
    tag: '#MistyPeaks',
    region: 'Western Ghats',
    district: 'Chikkamagaluru',
    state: 'Karnataka',
    coordinates: { lat: 13.3161, lng: 75.7720 },
    distanceFromMangalore: '150 km from Mangalore',
    distanceKm: 150,
    startingLocation: 'Mangalore',
    duration: '3 – 4 Days',
    durationCategory: '2-3-days',
    travelExperience: 'Hill Stations',
    experiences: ['Hill Stations', 'Adventure', 'Nature and Wildlife', 'Romantic Escapes'],
    travellingWith: ['Friends', 'Couple', 'Family', 'Solo'],
    budget: 'Mid-range',
    budgetOptions: ['Budget Friendly', 'Mid-range', 'Premium'],
    image: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=800&q=80&auto=format&fit=crop',
    heroImage: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=1200&q=85&auto=format&fit=crop',
    featured: true,
    published: true,
    rating: 4.9,
    reviewsCount: 388,
    shortDesc: 'Highest mountain peak in Karnataka, rolling coffee hills and forest homestays.',
    fullDesc:
      'Chikmagalur is the birthplace of coffee in India. Crowned by Mullayanagiri (Karnataka’s highest mountain at 1,930m), it offers cool mountain breezes, sparkling streams, trekking trails across Baba Budangiri, and homestays nested inside centuries-old coffee estates.',
    highlights: [
      'Mullayanagiri Peak summit with views above the clouds',
      'Baba Budangiri shrine and scenic Manikyadhara Falls',
      'Centuries-old coffee estate bungalow homestays',
      'Hebbe Falls and Z Point trek in Kemmangundi'
    ],
    attractions: [
      {
        name: 'Mullayanagiri Peak',
        category: 'Mountain Peak',
        image: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=800&q=80',
        timings: '06:00 AM – 06:00 PM',
        entryFee: 'Free'
      },
      {
        name: 'Baba Budangiri & Cave',
        category: 'Shrine & Ridge',
        image: greenHillsImg,
        timings: '08:00 AM – 05:00 PM',
        entryFee: 'Free'
      }
    ],
    thingsToDo: [
      'Climb the steps to the Shiva temple on the Mullayanagiri summit',
      'Go off-roading in a 4x4 Jeep up to hidden estate waterfalls',
      'Enjoy fresh estate Arabica filter coffee under misty canopies'
    ],
    itineraryRecommendation:
      'Day 1: Drive from Mangalore via Charmadi Ghat, check into estate homestay. Day 2: Early morning Mullayanagiri trek, Baba Budangiri, Jhari Falls. Day 3: Belur Chennakeshava Temple visit on return.',
    howToReach: {
      road: '150 km from Mangalore via scenic Charmadi Ghat (3 hrs 45 mins).',
      rail: 'Chikmagalur railway station (CMGR) or Kadur (40 km).',
      air: 'Mangalore International Airport (155 km).'
    },
    localTransport: 'Private AC taxi or 4WD Jeep for hill roads.',
    bestTime: 'September to March',
    seasonalSuitability: 'Winter, Spring & Post-Monsoon.',
    relatedPackageSlugs: ['chikmagalur-retreat'],
    faqs: [
      {
        q: 'Is a 4x4 vehicle needed for Mullayanagiri?',
        a: 'Standard cars reach the base parking easily. For the narrow final winding stretch to the peak and Jhari Falls, local 4WD Jeeps are available for hire.'
      }
    ]
  },
  {
    id: 'murudeshwar',
    slug: 'murudeshwar',
    name: 'Murudeshwar',
    shortName: 'Murudeshwar',
    subtitle: 'Colossal Shiva Statue & Sea Temple',
    badge: 'Spiritual Heritage',
    tag: '#EpicShoreline',
    region: 'Coastal Karnataka',
    district: 'Uttara Kannada',
    state: 'Karnataka',
    coordinates: { lat: 14.0940, lng: 74.4899 },
    distanceFromMangalore: '156 km from Mangalore',
    distanceKm: 156,
    startingLocation: 'Mangalore',
    duration: '1 – 2 Days',
    durationCategory: '1-day',
    travelExperience: 'Pilgrimage',
    experiences: ['Pilgrimage', 'Heritage and Culture', 'Beaches and Coastal Escapes', 'Family Getaways'],
    travellingWith: ['Family', 'Senior Citizens', 'Couple', 'Friends'],
    budget: 'Budget Friendly',
    budgetOptions: ['Budget Friendly', 'Mid-range'],
    image: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=800&q=80&auto=format&fit=crop',
    heroImage: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=1200&q=85&auto=format&fit=crop',
    featured: true,
    published: true,
    rating: 4.8,
    reviewsCount: 310,
    shortDesc: 'The 123-ft Lord Shiva statue rising over the sea and the 20-storey Raja Gopura.',
    fullDesc:
      'Perched on Kanduka Hill surrounded on three sides by the Arabian Sea, Murudeshwar features the world’s second-tallest statue of Lord Shiva (123 feet) and a 249-foot, 20-storey Raja Gopura with a high-speed passenger lift providing aerial ocean vistas.',
    highlights: [
      'Colossal 123-ft Lord Shiva statue overlooking the Arabian Sea',
      '20-storey Raja Gopura with high-speed elevator viewing deck',
      'Murudeshwar Beach and water sports harbor',
      'Scuba diving expeditions to Netrani Island coral reefs'
    ],
    attractions: [
      {
        name: 'Lord Shiva Statue & Kanduka Hill',
        category: 'Spiritual Monument',
        image: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=800&q=80',
        timings: '06:00 AM – 08:30 PM',
        entryFee: 'Free'
      },
      {
        name: 'Raja Gopura Lift View',
        category: 'Observation Deck',
        image: templeHeritageImg,
        timings: '07:00 AM – 08:00 PM',
        entryFee: '₹10 per ticket'
      }
    ],
    thingsToDo: [
      'Ride the high-speed lift to the 18th floor of the Raja Gopura for breathtaking aerial sea views',
      'Take a glass-bottom boat or scuba dive at Netrani Island (Pigeon Island)',
      'Watch sunset over the sea while seated at the feet of the colossal Shiva statue'
    ],
    itineraryRecommendation:
      'Day 1: Drive from Mangalore via Maravanthe Beach, afternoon exploration of Murudeshwar temple and Raja Gopura lift, beach sunset. Day 2: Netrani scuba diving or return via Kollur.',
    howToReach: {
      road: '156 km north of Mangalore via NH 66 (3 hrs driving).',
      rail: 'Murdeshwar Railway Station (MRDW) located 2 km from the temple.',
      air: 'Mangalore International Airport (160 km).'
    },
    localTransport: 'Walking around temple complex, taxis for local sightseeing.',
    bestTime: 'October to May',
    seasonalSuitability: 'Winter and pre-monsoon (Calm sea conditions for water sports)',
    relatedPackageSlugs: ['murudeshwar-pilgrimage', 'gokarna-beach-trail'],
    faqs: [
      {
        q: 'Is the Raja Gopura elevator safe for senior citizens?',
        a: 'Yes, modern high-speed elevators transport visitors directly to the observation deck with safety railings and glass windows.'
      }
    ]
  },
  {
    id: 'kudremukh',
    slug: 'kudremukh',
    name: 'Kudremukh',
    shortName: 'Kudremukh',
    subtitle: 'Rolling Grasslands & Trekking Peaks',
    badge: 'Trekker Paradise',
    tag: '#RollingHills',
    region: 'Western Ghats',
    district: 'Chikkamagaluru',
    state: 'Karnataka',
    coordinates: { lat: 13.2167, lng: 75.2500 },
    distanceFromMangalore: '105 km from Mangalore',
    distanceKm: 105,
    startingLocation: 'Mangalore',
    duration: '2 – 3 Days',
    durationCategory: '2-3-days',
    travelExperience: 'Nature and Wildlife',
    experiences: ['Nature and Wildlife', 'Adventure', 'Hill Stations', 'Hidden Gems'],
    travellingWith: ['Friends', 'Solo'],
    budget: 'Budget Friendly',
    budgetOptions: ['Budget Friendly', 'Mid-range'],
    image: natureWaterfallImg,
    heroImage: natureWaterfallImg,
    featured: false,
    published: true,
    rating: 4.9,
    reviewsCount: 220,
    shortDesc: 'Lush green shola grasslands, horse-face mountain ridges and pristine waterfalls.',
    fullDesc:
      'Kudremukh (meaning "Horse-face") is a UNESCO-recognized biosphere and biodiversity hotspot in the Western Ghats. Rolling green shola-grassland hills, rushing mountain streams, and wildlife reserves create a premier trekking haven.',
    highlights: [
      'Horse-face mountain peak trek through rolling montane grasslands',
      'Hanuman Gundi Waterfall cascading down 100 feet of mossy rock',
      'Kudremukh National Park rich in tigers, leopards and lion-tailed macaques',
      'Kalasa temple town and scenic tea estates'
    ],
    attractions: [
      {
        name: 'Kudremukh Peak Trek',
        category: 'Trek & Biosphere',
        image: natureWaterfallImg,
        timings: '06:00 AM – 05:00 PM (Forest permit required)',
        entryFee: '₹600 (Permit + Guide)'
      },
      {
        name: 'Hanuman Gundi Falls',
        category: 'Waterfall',
        image: greenHillsImg,
        timings: '09:00 AM – 05:00 PM',
        entryFee: '₹40'
      }
    ],
    thingsToDo: [
      'Complete the guided 22 km Kudremukh Peak day trek',
      'Dip in the clear natural pool below Hanuman Gundi Falls',
      'Stay in a rural plantation homestay near Kalasa'
    ],
    itineraryRecommendation:
      'Day 1: Drive from Mangalore, obtain forest permit, visit Hanuman Gundi Falls, stay in Kalasa. Day 2: Early morning Kudremukh summit trek, evening return.',
    howToReach: {
      road: '105 km from Mangalore via Bajpe–Karkala–Bajagoli–Kudremukh (2 hrs 45 mins).',
      rail: 'Mangalore Central (105 km).',
      air: 'Mangalore International Airport (95 km).'
    },
    localTransport: 'Chauffeur-driven private vehicle.',
    bestTime: 'October to February',
    seasonalSuitability: 'Post-monsoon and winter (Vibrant emerald green landscape)',
    relatedPackageSlugs: ['chikmagalur-retreat'],
    faqs: [
      {
        q: 'Is prior permission required for Kudremukh Trek?',
        a: 'Yes. Only 50 trekkers per day are permitted by the Karnataka Forest Department. Online registration on the Karnataka Eco Tourism portal is mandatory.'
      }
    ]
  },
  {
    id: 'agumbe',
    slug: 'agumbe',
    name: 'Agumbe',
    shortName: 'Agumbe',
    subtitle: 'Cherrapunji of the South & Rainforest Haven',
    badge: 'Rainforest',
    tag: '#RainforestMagic',
    region: 'Western Ghats',
    district: 'Shimoga / Udupi Border',
    state: 'Karnataka',
    coordinates: { lat: 13.5074, lng: 75.0934 },
    distanceFromMangalore: '98 km from Mangalore',
    distanceKm: 98,
    startingLocation: 'Mangalore',
    duration: '1 – 2 Days',
    durationCategory: '1-day',
    travelExperience: 'Nature and Wildlife',
    experiences: ['Nature and Wildlife', 'Adventure', 'Photography', 'Hidden Gems'],
    travellingWith: ['Friends', 'Solo', 'Couple'],
    budget: 'Budget Friendly',
    budgetOptions: ['Budget Friendly', 'Mid-range'],
    image: 'https://images.unsplash.com/photo-1448375240586-882707db888b?w=800&q=80&auto=format&fit=crop',
    heroImage: 'https://images.unsplash.com/photo-1448375240586-882707db888b?w=1200&q=85&auto=format&fit=crop',
    featured: false,
    published: true,
    rating: 4.8,
    reviewsCount: 195,
    shortDesc: 'Dense rainforests, world-famous sunset point and King Cobra research sanctuary.',
    fullDesc:
      'Agumbe is an enchanted high-rainfall hill station famed for dramatic Western Ghats sunset views over the Arabian Sea horizon, rich biodiversity, and the Agumbe Rainforest Research Station (ARRS).',
    highlights: [
      'Agumbe Sunset Point atop the 14th hairpin bend of the ghat',
      'Barkana Falls and Onake Abbi Falls nestled in dense canopies',
      'Agumbe Rainforest Research Station (ARRS)',
      'Doddamane heritage homestay famous from Malgudi Days TV series'
    ],
    attractions: [
      {
        name: 'Agumbe Sunset Viewpoint',
        category: 'Scenic Viewpoint',
        image: 'https://images.unsplash.com/photo-1448375240586-882707db888b?w=800&q=80',
        timings: '04:30 PM – 06:45 PM',
        entryFee: 'Free'
      },
      {
        name: 'Barkana Falls',
        category: 'Waterfall',
        image: natureWaterfallImg,
        timings: '08:00 AM – 04:00 PM',
        entryFee: 'Forest permit'
      }
    ],
    thingsToDo: [
      'Witness the sun sinking into the coastal horizon from the hairpin sunset point',
      'Take a guided rainforest nature walk to spot bioluminescent fungi and endemic tree frogs',
      'Visit the heritage village setting where Malgudi Days was filmed'
    ],
    itineraryRecommendation:
      'Day 1: Drive from Mangalore via Hebri and Someshwara Ghat, visit ARRS and Barkana viewpoint, watch sunset. Stay in a forest homestay.',
    howToReach: {
      road: '98 km from Mangalore via Hebri (2 hrs 15 mins).',
      rail: 'Udupi station (55 km).',
      air: 'Mangalore International Airport (90 km).'
    },
    localTransport: 'Chauffeur-driven AC cab or local bus.',
    bestTime: 'October to February',
    seasonalSuitability: 'Winter and post-monsoon (Pleasant weather and clear sunset skies)',
    relatedPackageSlugs: ['udupi-coastal-escape'],
    faqs: [
      {
        q: 'Is Agumbe safe during peak monsoon?',
        a: 'Agumbe experiences immense rainfall during July–August with occasional landslides on the ghat road. October to February offers the best travel safety.'
      }
    ]
  },
  {
    id: 'kukke-subramanya',
    slug: 'kukke-subramanya',
    name: 'Kukke Subramanya',
    shortName: 'Kukke',
    subtitle: 'Sacred Western Ghats Temple Kshetra',
    badge: 'Spiritual Kshetra',
    tag: '#SacredSerpents',
    region: 'Western Ghats',
    district: 'Dakshina Kannada',
    state: 'Karnataka',
    coordinates: { lat: 12.6631, lng: 75.6148 },
    distanceFromMangalore: '105 km from Mangalore',
    distanceKm: 105,
    startingLocation: 'Mangalore',
    duration: '1 – 2 Days',
    durationCategory: '1-day',
    travelExperience: 'Pilgrimage',
    experiences: ['Pilgrimage', 'Heritage and Culture', 'Nature and Wildlife', 'Family Getaways'],
    travellingWith: ['Family', 'Senior Citizens', 'Couple'],
    budget: 'Budget Friendly',
    budgetOptions: ['Budget Friendly', 'Mid-range'],
    image: templeHeritageImg,
    heroImage: templeHeritageImg,
    featured: false,
    published: true,
    rating: 4.9,
    reviewsCount: 410,
    shortDesc: 'A revered pilgrimage in the foothills of Shesha Parvatha and Kumaraparvatha.',
    fullDesc:
      'Set against the towering backdrop of Shesha Parvatha, Kukke Sri Subramanya Temple is one of the most sacred pilgrimage centers in South India, revered for rituals dedicated to Lord Kartikeya (Subramanya).',
    highlights: [
      'Sri Subramanya Temple surrounded by verdant Western Ghats rainforests',
      'Kumaradhara River holy snana (dip) ghats',
      'Kumaraparvatha (Pushpagiri) trek route starting near temple',
      'Temple Bhojana dining hall serving traditional Satvik meals'
    ],
    attractions: [
      {
        name: 'Kukke Sri Subramanya Temple',
        category: 'Spiritual Kshetra',
        image: templeHeritageImg,
        timings: '06:00 AM – 01:30 PM, 03:30 PM – 08:30 PM',
        entryFee: 'Free darshan'
      }
    ],
    thingsToDo: [
      'Take a holy dip in the Kumaradhara River before temple darshan',
      'Partake in the blessed temple Satvik prasada lunch',
      'Hike part of the Shesha Parvatha base trail'
    ],
    itineraryRecommendation:
      'Day 1: Drive from Mangalore via Uppinangady, afternoon temple pooja and darshan. Combine with Dharmasthala on the return journey.',
    howToReach: {
      road: '105 km southeast of Mangalore via NH 75 and Kadaba (2 hrs 30 mins).',
      rail: 'Subrahmanya Road (SBHR) station located 12 km from temple.',
      air: 'Mangalore International Airport (110 km).'
    },
    localTransport: 'Chauffeur-driven AC cab or KSRTC buses.',
    bestTime: 'September to March',
    seasonalSuitability: 'Year-Round spiritual destination.',
    relatedPackageSlugs: ['mangalore-city-tour'],
    faqs: [
      {
        q: 'Can Kukke Subramanya and Dharmasthala be visited in one trip?',
        a: 'Yes! They are just 55 km apart (1 hr 15 mins drive). A 2-day circuit combining both sacred temples from Mangalore is our most popular spiritual itinerary.'
      }
    ]
  },
  {
    id: 'dharmasthala',
    slug: 'dharmasthala',
    name: 'Dharmasthala',
    shortName: 'Dharmasthala',
    subtitle: 'Land of Charity & Lord Manjunatha',
    badge: 'Spiritual Heritage',
    tag: '#CharityAndFaith',
    region: 'Western Ghats',
    district: 'Dakshina Kannada',
    state: 'Karnataka',
    coordinates: { lat: 12.9567, lng: 75.3808 },
    distanceFromMangalore: '75 km from Mangalore',
    distanceKm: 75,
    startingLocation: 'Mangalore',
    duration: '1 Day',
    durationCategory: '1-day',
    travelExperience: 'Pilgrimage',
    experiences: ['Pilgrimage', 'Heritage and Culture', 'Family Getaways'],
    travellingWith: ['Family', 'Senior Citizens', 'Couple'],
    budget: 'Budget Friendly',
    budgetOptions: ['Budget Friendly', 'Mid-range'],
    image: discoverKudroliImg,
    heroImage: discoverKudroliImg,
    featured: false,
    published: true,
    rating: 4.9,
    reviewsCount: 480,
    shortDesc: 'Sacred 800-year-old temple of Lord Manjunatha, Bahubali monolith and vintage car museum.',
    fullDesc:
      'Dharmasthala is an extraordinary 800-year-old temple town renowned worldwide for its four pillars of charity: Anna Dana (free meals for thousands daily), Abhaya Dana, Aushadha Dana (medical care), and Vidya Dana (education).',
    highlights: [
      'Sri Manjunatheshwara Temple managed by Heggade family and Vaishnavite priests',
      'Annapoorna dining hall feeding over 20,000 pilgrims every day',
      '39-ft monolithic statue of Lord Bahubali atop Ratnagiri Hill',
      'Manjusha Vintage Car and Antique Museum'
    ],
    attractions: [
      {
        name: 'Sri Manjunatha Swamy Temple',
        category: 'Spiritual Kshetra',
        image: discoverKudroliImg,
        timings: '06:30 AM – 02:00 PM, 05:00 PM – 08:30 PM',
        entryFee: 'Free'
      },
      {
        name: 'Bahubali Monolith (Ratnagiri)',
        category: 'Heritage Monolith',
        image: bekalFortImg,
        timings: '06:00 AM – 06:30 PM',
        entryFee: 'Free'
      },
      {
        name: 'Manjusha Vintage Car Museum',
        category: 'Museum',
        image: discoverSultanBatteryImg,
        timings: '09:00 AM – 06:00 PM',
        entryFee: '₹10'
      }
    ],
    thingsToDo: [
      'Receive blessings of Lord Manjunatha Swamy in the sanctum sanctorum',
      'Partake in the mass holy community feast at the modern Annapoorna dining complex',
      'View royal classic cars, carriages, and ancient manuscripts at the Manjusha Museum'
    ],
    itineraryRecommendation:
      'Day 1: 75 km drive from Mangalore via Bantwal and Belthangady, temple darshan, Annapoorna meal, Bahubali hill visit, return to Mangalore by evening.',
    howToReach: {
      road: '75 km east of Mangalore via NH 73 (1 hr 45 mins). Frequent direct KSRTC buses.',
      rail: 'Mangalore Central (75 km).',
      air: 'Mangalore International Airport (72 km).'
    },
    localTransport: 'Walking within town, battery carts for senior citizens, taxis.',
    bestTime: 'October to March',
    seasonalSuitability: 'Year-Round pilgrimage center.',
    relatedPackageSlugs: ['mangalore-city-tour'],
    faqs: [
      {
        q: 'Is there a dress code for Dharmasthala temple?',
        a: 'Yes. Men must remove their shirts and vests before entering the inner sanctum. Traditional Indian attire (dhotis, kurtas, sarees, salwars) is recommended.'
      }
    ]
  }
]

// ── 02. EXPERIENCE CATEGORIES (Matching Reference UI) ──────────────────────
export const EXPERIENCE_CATEGORIES = [
  {
    id: 'beaches',
    slug: 'beaches',
    title: 'Beaches & Coastal',
    icon: 'Waves',
    image: coastalSunsetImg,
    count: 6
  },
  {
    id: 'hills',
    slug: 'hills',
    title: 'Hill Stations',
    icon: 'Mountain',
    image: greenHillsImg,
    count: 4
  },
  {
    id: 'spiritual',
    slug: 'spiritual',
    title: 'Spiritual Journeys',
    icon: 'Landmark',
    image: templeHeritageImg,
    count: 5
  },
  {
    id: 'nature',
    slug: 'nature',
    title: 'Nature & Adventure',
    icon: 'Leaf',
    image: natureWaterfallImg,
    count: 4
  },
  {
    id: 'heritage',
    slug: 'heritage',
    title: 'Heritage & Culture',
    icon: 'ShieldCheck',
    image: bekalFortImg,
    count: 4
  },
  {
    id: 'family',
    slug: 'family',
    title: 'Family Getaways',
    icon: 'Users',
    image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&q=80',
    count: 7
  }
]

// ── 03. TRIP DURATION PRESETS ──────────────────────────────────────────────
export const TRIP_DURATION_PRESETS = [
  {
    id: '1-day',
    title: 'One-Day Trips',
    subtitle: 'Quick getaways from Mangalore.',
    durationKey: '1-day',
    image: coastalLighthouseImg
  },
  {
    id: '2-3-days',
    title: '2 – 3 Day Trips',
    subtitle: 'Popular weekend escapes.',
    durationKey: '2-3-days',
    image: greenHillsImg
  },
  {
    id: '4-5-days',
    title: '4 – 5 Day Trips',
    subtitle: 'Extended coastal and hill experiences.',
    durationKey: '4-5-days',
    image: bekalFortImg
  }
]

// ── 04. SEASONAL ESCAPES PRESETS ───────────────────────────────────────────
export const SEASONAL_ESCAPES_PRESETS = [
  {
    id: 'monsoon',
    title: 'Monsoon Escapes',
    subtitle: 'Lush greenery & waterfalls (Jun – Sep)',
    season: 'monsoon',
    image: natureWaterfallImg
  },
  {
    id: 'winter',
    title: 'Winter Holidays',
    subtitle: 'Pleasant weather & beaches (Oct – Feb)',
    season: 'winter',
    image: coastalSunsetImg
  },
  {
    id: 'summer',
    title: 'Summer Retreats',
    subtitle: 'Cool hills & nature stays (Mar – May)',
    season: 'summer',
    image: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=800&q=80'
  }
]

// ── 05. TRAVEL ALERTS & UPDATES ───────────────────────────────────────────
export const SEED_DESTINATION_ALERTS = [
  {
    id: 'alt-1',
    title: "St. Mary's Island ferry operational",
    destinationSlug: 'udupi',
    type: 'operational',
    status: 'Verified Active',
    updatedAgo: 'Updated 2 days ago',
    icon: 'CheckCircle2',
    color: '#166534'
  },
  {
    id: 'alt-2',
    title: 'Kudremukh trek open',
    destinationSlug: 'kudremukh',
    type: 'operational',
    status: 'Forest Permit Active',
    updatedAgo: 'Updated 3 days ago',
    icon: 'CheckCircle2',
    color: '#166534'
  },
  {
    id: 'alt-3',
    title: 'Gokarna beach clean-up drive',
    destinationSlug: 'gokarna',
    type: 'event',
    status: 'Community Event',
    updatedAgo: 'Event: 15 Sep',
    icon: 'Calendar',
    color: '#B45309'
  }
]

// ── 06. SEARCH NORMALIZATION & ALIAS MAP ────────────────────────────────────
const SEARCH_ALIASES = {
  mangaluru: 'mangalore',
  kudla: 'mangalore',
  udipi: 'udupi',
  kodagu: 'coorg',
  madikeri: 'coorg',
  chikkamagaluru: 'chikmagalur',
  kaup: 'udupi',
  kapu: 'udupi',
  maravante: 'maravanthe',
  subramanya: 'kukke-subramanya',
  subrahmanya: 'kukke-subramanya',
  bekkal: 'bekal'
}

// ── 07. DESTINATION SERVICE API ────────────────────────────────────────────
export const destinationService = {
  // All Destinations
  getAllDestinations: () => {
    return safeParse(STORAGE_KEYS.DESTINATIONS, SEED_DESTINATIONS)
  },

  getPublishedDestinations: () => {
    const list = destinationService.getAllDestinations()
    return list.filter((d) => d.published !== false)
  },

  getDestinationBySlug: (slug) => {
    if (!slug) return null
    const normalized = slug.toLowerCase().trim()
    const targetSlug = SEARCH_ALIASES[normalized] || normalized
    const list = destinationService.getAllDestinations()
    return list.find((d) => d.slug === targetSlug || d.id === targetSlug) || null
  },

  // Rule-based Recommendation & Smart Filter Engine
  searchAndFilter: ({
    query = '',
    startingLocation = 'Mangalore',
    experience = 'all',
    duration = 'all',
    travellingWith = 'all',
    budget = 'all',
    sortBy = 'recommended'
  }) => {
    const all = destinationService.getPublishedDestinations()
    const q = query.toLowerCase().trim()

    // 1. Text filter
    let results = all.filter((dest) => {
      if (!q) return true
      const normalizedQ = SEARCH_ALIASES[q] || q
      const matchName = dest.name.toLowerCase().includes(q) || dest.name.toLowerCase().includes(normalizedQ)
      const matchSubtitle = dest.subtitle && dest.subtitle.toLowerCase().includes(q)
      const matchDesc = (dest.shortDesc || '').toLowerCase().includes(q) || (dest.fullDesc || '').toLowerCase().includes(q)
      const matchDistrict = (dest.district || '').toLowerCase().includes(q)
      const matchRegion = (dest.region || '').toLowerCase().includes(q)
      const matchAttractions = dest.attractions && dest.attractions.some((a) => a.name.toLowerCase().includes(q))
      return matchName || matchSubtitle || matchDesc || matchDistrict || matchRegion || matchAttractions
    })

    // 2. Experience filter
    if (experience && experience !== 'all') {
      const expNorm = experience.toLowerCase()
      results = results.filter((d) => {
        if (d.travelExperience && d.travelExperience.toLowerCase().includes(expNorm)) return true
        if (d.experiences && d.experiences.some((e) => e.toLowerCase().includes(expNorm))) return true
        if (d.category && d.category.toLowerCase().includes(expNorm)) return true
        return false
      })
    }

    // 3. Duration filter
    if (duration && duration !== 'all') {
      results = results.filter((d) => {
        if (d.durationCategory === duration) return true
        if (duration === '1-day' && (d.duration.includes('1') || d.durationCategory === '1-day')) return true
        if (duration === '2-3-days' && (d.duration.includes('2') || d.duration.includes('3'))) return true
        if (duration === '4-5-days' && (d.duration.includes('4') || d.duration.includes('5') || d.duration.includes('3 – 4'))) return true
        return false
      })
    }

    // 4. Travelling With filter
    if (travellingWith && travellingWith !== 'all') {
      const twNorm = travellingWith.toLowerCase()
      results = results.filter((d) => {
        return d.travellingWith && d.travellingWith.some((tw) => tw.toLowerCase() === twNorm)
      })
    }

    // 5. Budget filter
    if (budget && budget !== 'all') {
      const bNorm = budget.toLowerCase()
      results = results.filter((d) => {
        if (d.budget && d.budget.toLowerCase().includes(bNorm)) return true
        if (d.budgetOptions && d.budgetOptions.some((bo) => bo.toLowerCase().includes(bNorm))) return true
        return false
      })
    }

    // 6. Deterministic Recommendation Scoring & Reason Tagging
    const scoredResults = results.map((dest) => {
      let score = 50 // base score
      const reasons = []

      // Experience match
      if (experience !== 'all' && dest.experiences && dest.experiences.some((e) => e.toLowerCase().includes(experience.toLowerCase()))) {
        score += 30
        reasons.push(`matches ${experience}`)
      }

      // Duration match
      if (duration !== 'all') {
        score += 20
        reasons.push(`ideal for ${dest.duration}`)
      }

      // Distance proximity
      if (dest.distanceKm <= 70) {
        score += 15
        reasons.push('quick drive under 1.5 hrs')
      } else if (dest.distanceKm <= 150) {
        score += 10
      }

      // Traveller suitability
      if (travellingWith !== 'all' && dest.travellingWith && dest.travellingWith.some((tw) => tw.toLowerCase() === travellingWith.toLowerCase())) {
        score += 15
        reasons.push(`great for ${travellingWith}`)
      }

      // Generate conversational summary reason
      const reasonText = reasons.length > 0 ? `Ideal for a ${reasons.join(', ')}.` : `Curated getaway from ${startingLocation}.`

      return {
        ...dest,
        recommendationScore: score,
        recommendationReason: reasonText
      }
    })

    // Sort
    scoredResults.sort((a, b) => {
      if (sortBy === 'distance-asc') return (a.distanceKm || 0) - (b.distanceKm || 0)
      if (sortBy === 'rating-desc') return (b.rating || 0) - (a.rating || 0)
      if (sortBy === 'name-asc') return a.name.localeCompare(b.name)
      return b.recommendationScore - a.recommendationScore
    })

    return scoredResults
  },

  // Autocomplete Suggestions
  getSearchSuggestions: (prefix) => {
    if (!prefix || !prefix.trim()) return []
    const q = prefix.toLowerCase().trim()
    const all = destinationService.getPublishedDestinations()
    const matches = []

    all.forEach((dest) => {
      if (dest.name.toLowerCase().includes(q)) {
        matches.push({ type: 'destination', title: dest.name, subtitle: dest.subtitle, slug: dest.slug })
      }
      if (dest.attractions) {
        dest.attractions.forEach((att) => {
          if (att.name.toLowerCase().includes(q)) {
            matches.push({ type: 'attraction', title: att.name, subtitle: `In ${dest.name}`, slug: dest.slug })
          }
        })
      }
    })
    return matches.slice(0, 6)
  },

  // Favourites API
  getFavourites: () => safeParse(STORAGE_KEYS.FAVOURITES, ['udupi', 'gokarna']),
  toggleFavourite: (slug) => {
    const favs = destinationService.getFavourites()
    const exists = favs.includes(slug)
    const updated = exists ? favs.filter((s) => s !== slug) : [...favs, slug]
    safeStore(STORAGE_KEYS.FAVOURITES, updated)
    return !exists
  },
  isFavourite: (slug) => {
    const favs = destinationService.getFavourites()
    return favs.includes(slug)
  },

  // Comparison API (up to 3 destinations)
  getComparisonList: () => safeParse(STORAGE_KEYS.COMPARISON, ['udupi', 'gokarna', 'bekal']),
  addToCompare: (slug) => {
    const list = destinationService.getComparisonList()
    if (list.includes(slug)) return list
    const updated = [...list, slug].slice(-3) // Max 3 destinations
    safeStore(STORAGE_KEYS.COMPARISON, updated)
    return updated
  },
  removeFromCompare: (slug) => {
    const list = destinationService.getComparisonList()
    const updated = list.filter((s) => s !== slug)
    safeStore(STORAGE_KEYS.COMPARISON, updated)
    return updated
  },
  clearComparison: () => {
    safeStore(STORAGE_KEYS.COMPARISON, [])
    return []
  },
  getComparedDestinations: () => {
    const slugs = destinationService.getComparisonList()
    return slugs.map((slug) => destinationService.getDestinationBySlug(slug)).filter(Boolean)
  },

  // Travel Alerts API
  getTravelAlerts: () => safeParse(STORAGE_KEYS.ALERTS, SEED_DESTINATION_ALERTS),
  addTravelAlert: (alertData) => {
    const list = destinationService.getTravelAlerts()
    const newAlert = {
      id: `alt-${Date.now()}`,
      updatedAgo: 'Just now',
      ...alertData
    }
    const updated = [newAlert, ...list]
    safeStore(STORAGE_KEYS.ALERTS, updated)
    return newAlert
  },

  // Admin CRUD
  addDestination: (destData) => {
    const all = destinationService.getAllDestinations()
    const slug = destData.slug || destData.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')
    const newDest = {
      id: slug,
      slug,
      rating: 4.8,
      reviewsCount: 1,
      published: true,
      featured: false,
      ...destData
    }
    const updated = [newDest, ...all]
    safeStore(STORAGE_KEYS.DESTINATIONS, updated)
    return newDest
  },

  updateDestination: (slug, updates) => {
    const all = destinationService.getAllDestinations()
    const updated = all.map((d) => (d.slug === slug ? { ...d, ...updates } : d))
    safeStore(STORAGE_KEYS.DESTINATIONS, updated)
    return updated.find((d) => d.slug === slug) || null
  },

  deleteDestination: (slug) => {
    const all = destinationService.getAllDestinations()
    const updated = all.filter((d) => d.slug !== slug)
    safeStore(STORAGE_KEYS.DESTINATIONS, updated)
    return true
  },

  togglePublish: (slug) => {
    const dest = destinationService.getDestinationBySlug(slug)
    if (!dest) return null
    return destinationService.updateDestination(slug, { published: !dest.published })
  },

  toggleFeatured: (slug) => {
    const dest = destinationService.getDestinationBySlug(slug)
    if (!dest) return null
    return destinationService.updateDestination(slug, { featured: !dest.featured })
  }
}
