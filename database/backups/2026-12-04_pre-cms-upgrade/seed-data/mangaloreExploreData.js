// ============================================================
// MangaloreExploreData.js — Comprehensive City Directory Data
// For MangaloreTravells.com Explore Mangalore City Guide & Directory
// ============================================================

import discoverBeachSunsetImg from '../assets/discover-beach-sunset.jpg'
import discoverTempleHeritageImg from '../assets/discover-temple-heritage.jpg'
import discoverCoastalLighthouseImg from '../assets/discover-coastal-lighthouse.jpg'
import coastalSunsetLandscapeImg from '../assets/coastal-sunset-landscape.jpg'
import bekalFortImg from '../assets/bekal-fort.jpg'
import mangaloreLighthouseBgImg from '../assets/mangalore-lighthouse-bg.jpg'
import serviceAdventureImg from '../assets/service-adventure-nature.jpg'
import serviceCustomizedImg from '../assets/service-customized-packages.jpg'
import serviceSightseeingImg from '../assets/service-local-sightseeing.jpg'
import whyChooseCoastalImg from '../assets/why-choose-coastal.jpg'

// Authentic high-fidelity imagery for Discover Mangalore cards
import discoverPanamburImg from '../assets/real_panambur_beach.jpg'
import discoverKudroliImg from '../assets/real_kudroli_temple.jpg'
import discoverSultanBatteryImg from '../assets/real_sultan_battery.jpg'
import discoverPilikulaImg from '../assets/real_pilikula_botanical.jpg'
import mangaloreFoodHeroImg from '../assets/mangalore_food_hero.jpg'
import dishNeerDosaImg from '../assets/dish_neer_dosa.jpg'
import dishKoriGassiImg from '../assets/dish_kori_gassi.jpg'
import dishMangaloreBunsImg from '../assets/dish_mangalore_buns.jpg'
import dishGoliBajeImg from '../assets/dish_goli_baje.jpg'
import interestCultureImg from '../assets/interest_culture.jpg'
import interestActivitiesImg from '../assets/interest_activities.jpg'
import interestNatureImg from '../assets/interest_nature.jpg'
import interestShoppingImg from '../assets/interest_shopping.jpg'
import introCoastalFortImg from '../assets/intro_coastal_fort_clean.jpg'
import eventDasaraImg from '../assets/event_dasara.jpg'
import nearbyDestBeachImg from '../assets/nearby_dest_beach.jpg'
import { visitorHelpCategories, getVisitorHelpPlacesByCategory } from './visitorHelpCenterData'

// ── 01. QUICK CATEGORY NAVIGATION (10 Categories) ──────────────
export const quickCategories = [
  {
    id: 'places',
    label: 'Places to Visit',
    icon: 'MapPin',
    count: 55,
    slug: 'places-to-visit',
    color: '#073B35',
  },
  {
    id: 'beaches',
    label: 'Beaches',
    icon: 'Waves',
    count: 8,
    slug: 'beaches',
    color: '#0A4E45',
  },
  {
    id: 'food',
    label: 'Food & Dining',
    icon: 'Utensils',
    count: 34,
    slug: 'food-and-dining',
    color: '#B8860B',
  },
  {
    id: 'religious',
    label: 'Temples & Churches',
    icon: 'Landmark',
    count: 23,
    slug: 'temples-and-churches',
    color: '#A0522D',
  },
  {
    id: 'culture',
    label: 'Culture & Heritage',
    icon: 'Theater',
    count: 31,
    slug: 'culture-and-heritage',
    color: '#4B0082',
  },
  {
    id: 'shopping',
    label: 'Shopping & Malls',
    icon: 'ShoppingBag',
    count: 20,
    slug: 'shopping-and-malls',
    color: '#C71585',
  },
  {
    id: 'transport',
    label: 'Transport',
    icon: 'Bus',
    count: 12,
    slug: 'transport',
    color: '#1E6B52',
  },
  {
    id: 'healthcare',
    label: 'Healthcare',
    icon: 'HeartPulse',
    count: 17,
    slug: 'healthcare',
    color: '#C0392B',
  },
  {
    id: 'stay',
    label: 'Stay & Hotels',
    icon: 'Hotel',
    count: 8,
    slug: 'stay-and-hotels',
    color: '#2E8B57',
  },
  {
    id: 'all',
    label: 'All Categories',
    icon: 'LayoutGrid',
    count: 304,
    slug: 'all',
    isSpecialCta: true,
  },
]

// ── 02. DISCOVER MANGALORE — 4 HERO ATTRACTION CARDS ───────────
export const discoverMangaloreCards = [
  {
    id: 'panambur-beach',
    name: 'Panambur Beach',
    locality: 'Panambur, NH 66',
    description: "Mangalore's most popular beach with activities & sunset views.",
    image: discoverPanamburImg,
    tag: 'Beach & Sports',
    rating: 4.8,
    timings: '24 Hours Open',
    slug: 'panambur-beach',
    categorySlug: 'beaches',
    distance: '10 km from Hampankatta',
  },
  {
    id: 'kudroli-temple',
    name: 'Kudroli Temple',
    locality: 'Kudroli, City Center',
    description: 'A vibrant and famous temple known for its grand architecture.',
    image: discoverKudroliImg,
    tag: 'Spiritual Heritage',
    rating: 4.9,
    timings: '6:00 AM – 8:30 PM',
    slug: 'kudroli-gokarnanatheshwara',
    categorySlug: 'religious-places',
    distance: '3.5 km from City Bus Stand',
  },
  {
    id: 'sultan-battery',
    name: 'Sultan Battery',
    locality: 'Boloor, Gurupura River',
    description: 'Historic watchtower with stunning river views.',
    image: discoverSultanBatteryImg,
    tag: 'Historic Landmark',
    rating: 4.7,
    timings: '9:00 AM – 7:00 PM',
    slug: 'sultan-battery',
    categorySlug: 'places-to-visit',
    distance: '4.8 km from State Bank',
  },
  {
    id: 'pilikula-nisargadhama',
    name: 'Pilikula Nisargadhama',
    locality: 'Moodushedde',
    description: 'Nature park, zoo and science centre.',
    image: discoverPilikulaImg,
    tag: 'Eco Tourism & Zoo',
    rating: 4.8,
    timings: '10:00 AM – 5:30 PM (Mon Closed)',
    slug: 'pilikula-nisargadhama',
    categorySlug: 'places-to-visit',
    distance: '12 km from City Center',
  },
]

// ── 03. TASTE OF MANGALORE — LOCAL FLAVOURS ─────────────────────
export const tasteOfMangaloreData = {
  eyebrow: 'LOCAL FLAVOURS',
  title: 'Taste of Mangalore',
  description:
    'Relish authentic coastal cuisine, from seafood delicacies to iconic local snacks.',
  heroDish: {
    name: 'Authentic Mangalore Neer Dosa with Seafood Curry',
    image: mangaloreFoodHeroImg,
    description: 'Lacy, paper-thin steamed rice crepes served with spicy coastal coconut gravy and fresh catch.',
  },
  signatureDishes: [
    {
      id: 'neer-dosa',
      name: 'Neer Dosa',
      type: 'Breakfast & Dining',
      description: 'Ultra-thin, melt-in-mouth rice crepes paired with coconut chutney or spicy chicken curry.',
      ingredients: 'Soaked raw rice, water, grated coconut, salt (steamed to lacy lightness)',
      pairing: 'Spicy Kori Gassi, Meen Gassi (Coastal Fish Curry) or Jaggery Coconut Milk',
      image: dishNeerDosaImg,
      modalImage: 'https://images.unsplash.com/photo-1668236543090-82eba5ee5976?auto=format&fit=crop&w=900&q=80',
      famousAt: 'Woodlands Hotel, Hotel Ayodhya, Giri Manja’s',
    },
    {
      id: 'kori-gassi',
      name: 'Kori Gassi',
      type: 'Tuluva Speciality',
      description: 'Fiery, aromatic chicken curry slow-cooked in roasted red chilies and creamy coconut milk.',
      ingredients: 'Country chicken, Byadgi dried chillies, coriander seeds, fresh coconut milk, ghee tempering',
      pairing: 'Crisp Kori Rotti or piping hot Neer Dosa',
      image: dishKoriGassiImg,
      modalImage: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=900&q=80',
      famousAt: 'Gajalee, Machali, Hotel Narayana',
    },
    {
      id: 'mangalore-buns',
      name: 'Mangalore Buns',
      type: 'Iconic Tea Snack',
      description: 'Sweet, fluffy golden puris prepared with mashed ripe bananas and cumin-spiced flour.',
      ingredients: 'Mashed ripe bananas, wheat & maida flour, sour curd, crushed cumin, sugar',
      pairing: 'Hot filter coffee & spicy coconut chutney',
      image: dishMangaloreBunsImg,
      modalImage: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=900&q=80',
      famousAt: 'Taj Mahal Cafe (Car Street), Janatha Deluxe',
    },
    {
      id: 'goli-baje',
      name: 'Goli Baje',
      type: 'Crispy Fritters',
      description: 'Golden-fried spiced batter dumplings with a crispy exterior and pillowy soft centre.',
      ingredients: 'Fermented maida & curd batter, ginger, green chillies, curry leaves, coconut slivers',
      pairing: 'Fresh green mint coconut chutney & evening chai',
      image: dishGoliBajeImg,
      modalImage: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=900&q=80',
      famousAt: 'Mitra Samaj, New Chitra Restaurant, Pabba’s',
    },
  ],
}

// ── 04. VISITOR HELP CENTRE (12 High-Priority Functional Categories) ──
export const visitorHelpServices = visitorHelpCategories.map((cat) => ({
  id: cat.id,
  slug: cat.slug,
  title: cat.title,
  subtitle: cat.subtitle,
  icon: cat.icon,
  color: cat.color,
  category: cat.category,
  itemsCount: cat.countLabel || `${cat.itemCount} Locations`,
  summary: cat.summary,
  subcategories: cat.subcategories,
  details: getVisitorHelpPlacesByCategory(cat.id)
}));

// ── 05. EXPLORE BY INTEREST — 6 EDITORIAL CARDS ─────────────────
export const exploreByInterestCards = [
  {
    id: 'culture-festivals',
    title: 'Culture & Festivals',
    subtitle: 'Yakshagana, Kambala & Heritage',
    icon: 'Theater',
    image: interestCultureImg,
    description: 'Discover the living traditions, folk performances, cultural celebrations and heritage of Dakshina Kannada.',
    categorySlug: 'culture-festivals',
  },
  {
    id: 'things-to-do',
    title: 'Things to Do & Activities',
    subtitle: 'Surfing, Trekking & Pilikula',
    icon: 'Compass',
    image: interestActivitiesImg,
    description: 'Explore outdoor adventures, water activities, trekking and recreational experiences across Dakshina Kannada.',
    categorySlug: 'things-to-do',
  },
  {
    id: 'nature-wildlife',
    title: 'Nature & Wildlife',
    subtitle: 'Waterfalls, Hills & Forests',
    icon: 'Leaf',
    image: discoverPilikulaImg,
    description: 'Discover natural landscapes, waterfalls, hills, forests, wildlife and green spaces across Dakshina Kannada.',
    categorySlug: 'nature-wildlife',
  },
  {
    id: 'shopping-markets',
    title: 'Shopping & Markets',
    subtitle: 'Malls, Markets & Local Crafts',
    icon: 'ShoppingBag',
    image: interestShoppingImg,
    description: 'Explore traditional markets, shopping streets, malls and local shopping experiences in Dakshina Kannada.',
    categorySlug: 'shopping-markets',
  },
  {
    id: 'photography-spots',
    title: 'Photography Spots',
    subtitle: 'Coastal Horizons & Heritage',
    icon: 'Camera',
    image: coastalSunsetLandscapeImg,
    description: 'Discover scenic locations, coastal views, historic architecture, waterfalls and natural landscapes suitable for photography.',
    categorySlug: 'photography-spots',
  },
  {
    id: 'hidden-gems',
    title: 'Hidden Gems',
    subtitle: 'Forts, Caves & Quiet Heritage',
    icon: 'Sparkles',
    image: introCoastalFortImg,
    description: 'Discover distinctive local destinations, quieter natural locations and lesser-known heritage experiences across Dakshina Kannada.',
    categorySlug: 'hidden-gems',
  },
]

// ── 06. THREE DISCOVERY UTILITY CARDS ────────────────────────────
export const upcomingEventsData = [
  {
    id: 'event-dasara',
    title: 'Mangalore Dasara',
    dates: 'Sep – Oct',
    venue: 'Kudroli Gokarnanatheshwara Temple',
    description: 'Grand 10-day carnival featuring idol installations of Nava Durgas, stunning street illumination, and royal procession.',
    image: eventDasaraImg,
  },
  {
    id: 'event-kambala',
    title: 'Kambala',
    dates: 'Nov – Mar',
    venue: 'Vamanjoor, Moodbidri, Aladangadi',
    description: 'Traditional coastal sprint race where paired buffaloes thunder through watery paddy tracks with master jockeys.',
    image: serviceCustomizedImg,
  },
  {
    id: 'event-karavali',
    title: 'Karavali Utsav Beach Carnival',
    dates: 'Dec – Jan',
    venue: 'Panambur Beach & Kadri Park',
    description: 'District cultural gala celebrating coastal folk arts, sand sculptures, beach sports, and food stalls.',
    image: discoverBeachSunsetImg,
  },
]

export const nearbyDestinationsList = [
  { name: 'Udupi & Malpe', distance: '58 km', district: 'Udupi District', tag: 'Sri Krishna Temple, St. Mary’s Island & Malpe Beach', slug: 'udupi' },
  { name: 'Bekal Fort', distance: '65 km', district: 'Kasaragod District, Kerala', tag: 'Keyhole Fort & Seaside Ramparts', slug: 'bekal' },
  { name: 'Murudeshwar', distance: '155 km', district: 'Uttara Kannada District', tag: 'Colossal Shiva Statue & Coastal Temple', slug: 'murudeshwar' },
  { name: 'Coorg / Madikeri', distance: '135 km', district: 'Kodagu District', tag: 'Coffee Plantations & Misty Ghats', slug: 'coorg' },
]

// ── 07. INTERACTIVE CITY MAP PIN LOCATIONS ─────────────────────
export const mapPointsOfInterest = [
  {
    id: 'map-panambur',
    name: 'Panambur Beach',
    category: 'beaches',
    categoryLabel: 'Beach & Sports',
    lat: 12.9467,
    lng: 74.8038,
    address: 'Panambur, NH 66',
    description: 'Premier beach for water sports, lifeguards, and ocean sunsets.',
  },
  {
    id: 'map-kudroli',
    name: 'Kudroli Temple',
    category: 'religious',
    categoryLabel: 'Spiritual Heritage',
    lat: 12.8767,
    lng: 74.8361,
    address: 'Kudroli, City Center',
    description: 'Magnificent gopuram and epicentre of Mangalore Dasara festivities.',
  },
  {
    id: 'map-sultan-battery',
    name: 'Sultan Battery',
    category: 'places',
    categoryLabel: 'Historic Watchtower',
    lat: 12.8942,
    lng: 74.8236,
    address: 'Boloor, Gurupura River',
    description: '1784 Tipu Sultan naval watchtower with panoramic river ferry crossing.',
  },
  {
    id: 'map-kmc-hospital',
    name: 'KMC Hospital',
    category: 'healthcare',
    categoryLabel: 'Multi-Specialty Healthcare',
    lat: 12.8711,
    lng: 74.8464,
    address: 'Ambedkar Circle, Balmatta Road',
    description: 'NABH-accredited super-specialty hospital with 24/7 trauma and casualty.',
  },
  {
    id: 'map-city-centre',
    name: 'City Centre Mall',
    category: 'shopping',
    categoryLabel: 'Shopping & Dining',
    lat: 12.8705,
    lng: 74.8428,
    address: 'K.S. Rao Road, Hampankatta',
    description: 'Premier shopping mall with 150+ brands, Cinepolis, and food court.',
  },
  {
    id: 'map-central-station',
    name: 'Mangalore Central Railway (MAQ)',
    category: 'transport',
    categoryLabel: 'Railway Terminal',
    lat: 12.8647,
    lng: 74.8431,
    address: 'Old Kent Road, Hampankatta',
    description: 'Main central railway terminus with direct links to Mumbai, Chennai, and Kerala.',
  },
]

// ── 08. POPULAR SEARCH SHORTCUTS & INDEX ────────────────────────
export const popularSearchShortcuts = [
  'Panambur Beach',
  'KSRTC Bus Stand',
  'Mangalore Buns',
  'Hospitals',
  'City Centre Mall',
  'Kudroli Temple',
  'Route 15 Bus',
  'Neer Dosa',
]
