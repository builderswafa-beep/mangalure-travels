// ============================================================================
// exploreMangaloreService.js — Centralized City Discovery Data & Service Layer
// Master data store, taxonomy, search indexing, moderation queue & persistent CRUD
// ============================================================================

import discoverBeachSunsetImg from '../assets/discover-beach-sunset.jpg'
import discoverTempleHeritageImg from '../assets/discover-temple-heritage.jpg'
import discoverCoastalLighthouseImg from '../assets/discover-coastal-lighthouse.jpg'
import discoverPanamburImg from '../assets/real_panambur_beach.jpg'
import discoverKudroliImg from '../assets/real_kudroli_temple.jpg'
import discoverSultanBatteryImg from '../assets/real_sultan_battery.jpg'
import discoverPilikulaImg from '../assets/real_pilikula_botanical.jpg'
import realTannirbhaviBeachImg from '../assets/real_tannirbhavi_beach.jpg'
import realKadriTempleImg from '../assets/real_kadri_temple.jpg'
import realMangaladeviTempleImg from '../assets/real_mangaladevi_temple.jpg'
import realDharmasthalaTempleImg from '../assets/real_dharmasthala_temple.jpg'
import realKukkeTempleImg from '../assets/real_kukke_temple.jpg'
import realThousandPillarBasadiImg from '../assets/real_thousand_pillar_basadi.jpg'
import realStAloysiusChapelImg from '../assets/real_st_aloysius_chapel.jpg'
import realMilagresChurchImg from '../assets/real_milagres_church.jpg'
import realRosarioCathedralImg from '../assets/real_rosario_cathedral.jpg'
import realPilikulaParkImg from '../assets/real_pilikula_park.jpg'
import realPilikulaScienceImg from '../assets/real_pilikula_science.jpg'
import realKambalaImg from '../assets/real_kambala.jpg'
import realKateelTempleImg from '../assets/real_kateel_temple.jpg'
import realPolaliTempleImg from '../assets/real_polali_temple.jpg'
import realPutturMahalingeshwaraImg from '../assets/real_puttur_mahalingeshwara.jpg'
import realBappanaduTempleImg from '../assets/real_bappanadu_temple.jpg'
import realMangaloreAirportImg from '../assets/real_mangalore_airport.jpg'
import realMangaloreCentralStationImg from '../assets/real_mangalore_central_station.jpg'
import dishNeerDosaImg from '../assets/dish_neer_dosa.jpg'
import dishKoriGassiImg from '../assets/dish_kori_gassi.jpg'
import dishMangaloreBunsImg from '../assets/dish_mangalore_buns.jpg'
import dishGoliBajeImg from '../assets/dish_goli_baje.jpg'
import interestCultureImg from '../assets/interest_culture.jpg'
import interestActivitiesImg from '../assets/interest_activities.jpg'
import interestNatureImg from '../assets/interest_nature.jpg'
import interestShoppingImg from '../assets/interest_shopping.jpg'
import interestPhotographyImg from '../assets/interest_photography.jpg'
import interestHiddenGemsImg from '../assets/interest_hidden_gems.jpg'
import eventDasaraImg from '../assets/real_dasara_kudroli.jpg'
import someshwaraBeachImg from '../assets/places/someshwara_beach.jpg'
import someshwaraRudraImg from '../assets/places/someshwara_rudra_shile.jpg'
import ullalBeachImg from '../assets/places/ullal_beach.jpg'
import sasihithluBeachImg from '../assets/places/sasihithlu_beach.jpg'
import mulkiCoastImg from '../assets/places/mulki_coast.jpg'
import zeenathBakshImg from '../assets/places/zeenath_baksh_masjid.jpg'
import forumFizaMallImg from '../assets/places/forum_fiza_mall.jpg'
import cityCentreMallImg from '../assets/places/city_centre_mall.jpg'
import mangaluruJunctionImg from '../assets/places/mangaluru_junction_station.jpg'
import ksrtcBejaiImg from '../assets/places/ksrtc_bejai_stand.jpg'
import nmptPortImg from '../assets/places/nmpt_port.jpg'
import wenlockHospitalImg from '../assets/places/wenlock_hospital.jpg'
import fatherMullerHospitalImg from '../assets/places/father_muller_hospital.jpg'
import kmcHospitalImg from '../assets/places/kmc_hospital.jpg'
import oceanPearlHotelImg from '../assets/places/ocean_pearl_hotel.jpg'
import goldfinchHotelImg from '../assets/places/goldfinch_hotel.jpg'
import kadriParkImg from '../assets/places/kadri_park.jpg'
import jamalabadFortImg from '../assets/places/jamalabad_fort.jpg'
import aloysiusMuseumImg from '../assets/places/aloysius_museum.jpg'
import chickenGheeRoastImg from '../assets/places/chicken_ghee_roast.jpg'
import pathrodeDishImg from '../assets/places/pathrode_dish.jpg'
import gadbadIceCreamImg from '../assets/places/gadbad_ice_cream.jpg'
import placesManifest from '../assets/places/manifest.json'
import masterDirectoryData from '../data/dakshinaKannadaMasterDirectory.json'
import { visitorHelpPlaces } from '../data/visitorHelpCenterData'
import {
  INTEREST_CATEGORIES,
  EXPLORE_INTEREST_ITEMS,
  getInterestCategoryBySlug,
  getInterestItemsBySlug,
  getInterestItemBySlug
} from '../data/exploreInterestsData'
import { getDiscoverLocationBySlug } from '../data/discoverLocationsData'

// ── 01. INITIAL SEED CATEGORIES (4 Logical Collections) ─────────────────────
const SEED_CATEGORIES = [
  // ── COLLECTION 1: TOURISM & SIGHTSEEING ──────────────────────────────────
  {
    id: 'places-to-visit',
    slug: 'places-to-visit',
    title: 'Places to Visit',
    collection: 'tourism-sightseeing',
    tagline: 'Historic Landmarks, Viewpoints & Iconic Attractions',
    icon: 'MapPin',
    isFeatured: true,
    image: discoverSultanBatteryImg,
    description: 'Explore the architectural monuments, watchtowers, museums and waterfront promenades that tell Mangalore’s 2000-year coastal story.',
    subcategories: ['Historic Landmarks', 'Viewpoints', 'Museums', 'Waterfronts', 'Parks & Gardens', 'Hidden Gems', 'Family Attractions'],
    metaTitle: 'Top Places to Visit in Mangalore | Must-See Landmarks & Attractions',
    metaDesc: 'Discover top sightseeing places, monuments, Sultan Battery, and scenic viewpoints across Mangalore.'
  },
  {
    id: 'beaches',
    slug: 'beaches',
    title: 'Beaches',
    collection: 'tourism-sightseeing',
    tagline: 'Golden Sands, Arabian Sea Sunsets & Water Sports',
    icon: 'Waves',
    isFeatured: true,
    image: discoverPanamburImg,
    description: 'From vibrant family hubs like Panambur to pine-shaded serenity at Tannirbhavi and international surfing swells at Sasihithlu.',
    subcategories: ['Popular Beaches', 'Surfing & Water Sports', 'Quiet & Offbeat Beaches', 'Sunset Viewpoints', 'Lighthouse Shores'],
    metaTitle: 'Best Beaches in Mangalore | Clean Shores, Water Sports & Sunsets',
    metaDesc: 'Explore pristine coastal Karnataka beaches: Panambur, Tannirbhavi, Someshwar, Sasihithlu, and Ullal.'
  },
  {
    id: 'temples',
    slug: 'temples',
    title: 'Temples & Spiritual Places',
    collection: 'tourism-sightseeing',
    tagline: 'Ancient Kshetras, Sacred Shrines & Temple Festivals',
    icon: 'Landmark',
    isFeatured: true,
    image: discoverKudroliImg,
    description: 'Centuries-old sanctuaries including Kudroli Gokarnanatheshwara, Kadri Manjunatha, Mangaladevi, and Kateel Durgaparameshwari.',
    subcategories: ['Hindu Temples', 'Pilgrimage Centres', 'Temple Festivals', 'Ancient Kshetras'],
    metaTitle: 'Famous Temples in Mangalore | Sacred Pilgrimage Guide',
    metaDesc: 'Explore sacred temples: Kudroli Gokarnanatha, Kadri Manjunatha, Mangaladevi, and Sharavu Ganapathi.'
  },
  {
    id: 'churches',
    slug: 'churches',
    title: 'Churches & Cathedrals',
    collection: 'tourism-sightseeing',
    tagline: 'Colonial Architecture, Italian Frescoes & Roman Basilicas',
    icon: 'Church',
    isFeatured: false,
    image: discoverTempleHeritageImg,
    description: 'Historic cathedrals including St. Aloysius Chapel with 1899 Italian frescoes, Rosario Cathedral, and Milagres Church.',
    subcategories: ['Historic Churches', 'Italian Frescoes', 'Cathedrals', 'Colonial Sanctuaries'],
    metaTitle: 'Historic Churches in Mangalore | St. Aloysius Chapel & Heritage',
    metaDesc: 'Discover renowned churches in Mangalore: St. Aloysius Chapel, Milagres Church, and Rosario Cathedral.'
  },
  {
    id: 'mosques',
    slug: 'mosques',
    title: 'Mosques & Dargahs',
    collection: 'tourism-sightseeing',
    tagline: 'Historic Dargahs & Indo-Saracenic Islamic Heritage',
    icon: 'Landmark',
    isFeatured: false,
    image: discoverTempleHeritageImg,
    description: 'Ancient spiritual landmarks including Ullal Sayyid Madani Dargah and historic Zeenath Baksh Masjid in Bunder.',
    subcategories: ['Historic Mosques', 'Spiritual Dargahs', 'Indo-Saracenic Architecture'],
    metaTitle: 'Mosques & Dargahs in Mangalore | Ullal Dargah & Zeenath Baksh',
    metaDesc: 'Visit historic spiritual dargahs and Islamic heritage landmarks in Mangalore and Ullal.'
  },
  {
    id: 'historic-landmarks',
    slug: 'historic-landmarks',
    title: 'Historic Landmarks',
    collection: 'tourism-sightseeing',
    tagline: 'Tipu Sultan Fortifications & Colonial Monuments',
    icon: 'Landmark',
    isFeatured: false,
    image: discoverSultanBatteryImg,
    description: 'Defence watchtowers, old port quays, and colonial structures reflecting maritime trade across the Indian Ocean.',
    subcategories: ['Watchtowers', 'Fortifications', 'Historic Ports', 'Colonial Buildings'],
    metaTitle: 'Historic Landmarks & Monuments in Mangalore | Sultan Battery',
    metaDesc: 'Discover the rich coastal history of Mangalore through its 18th-century forts, ports, and monuments.'
  },
  {
    id: 'museums',
    slug: 'museums',
    title: 'Museums & Art Galleries',
    collection: 'tourism-sightseeing',
    tagline: 'Antiquities, Numismatics & Artisanal Canara Art',
    icon: 'Landmark',
    isFeatured: false,
    image: discoverPilikulaImg,
    description: 'Srimanthi Bai Memorial Government Museum, Pilikula Science Centre, and coastal artisanal heritage galleries.',
    subcategories: ['Government Museums', 'Science Galleries', 'Heritage Villages', 'Art Exhibitions'],
    metaTitle: 'Museums & Art in Mangalore | Srimanthi Bai & Pilikula Science',
    metaDesc: 'Explore archaeology, Roman coins, Western Ghats biodiversity, and arts in Mangalore museums.'
  },
  {
    id: 'nature-wildlife',
    slug: 'nature-wildlife',
    title: 'Nature & Wildlife',
    collection: 'tourism-sightseeing',
    tagline: 'Estuaries, Biological Zoos & Western Ghats Biodiversity',
    icon: 'Leaf',
    isFeatured: false,
    image: interestNatureImg,
    description: 'Pilikula Biological Reserve, Gurupura river estuaries, Casuarina pine groves, and rich coastal avifauna.',
    subcategories: ['Wildlife Zoos', 'Nature Reserves', 'Estuary Ecosystems', 'Birdwatching Spots'],
    metaTitle: 'Nature & Wildlife in Mangalore | Pilikula Zoo & Coastal Parks',
    metaDesc: 'Discover wildlife, zoo safaris, and nature parks in and around Mangalore.'
  },
  {
    id: 'parks-gardens',
    slug: 'parks-gardens',
    title: 'Parks & Gardens',
    collection: 'tourism-sightseeing',
    tagline: 'Urban Green Havens, Musical Fountains & Promenade Walks',
    icon: 'Trees',
    isFeatured: false,
    image: discoverPilikulaImg,
    description: 'Kadri Park with dancing musical fountains, Tannirbhavi Tree Park, and serene coastal recreational spaces.',
    subcategories: ['Botanical Parks', 'Family Parks', 'Children Playgrounds', 'Promenades'],
    metaTitle: 'Best Parks & Gardens in Mangalore | Kadri Park & Tree Park',
    metaDesc: 'Relax in Mangalore’s most scenic public parks, arboretums, and family gardens.'
  },
  {
    id: 'rivers-backwaters',
    slug: 'rivers-backwaters',
    title: 'Rivers & Backwaters',
    collection: 'tourism-sightseeing',
    tagline: 'Netravati & Gurupura Estuaries & River Cruises',
    icon: 'Compass',
    isFeatured: false,
    image: discoverBeachSunsetImg,
    description: 'The twin coastal rivers Netravati and Gurupura converging into the Arabian Sea with scenic wooden passenger ferries.',
    subcategories: ['River Ferries', 'Estuary Viewpoints', 'Boating Docks', 'Island Sandspits'],
    metaTitle: 'Mangalore Rivers & Backwaters | Netravati & Gurupura Estuary',
    metaDesc: 'Experience river boating, estuary sunsets, and backwater ferry rides in Mangalore.'
  },
  {
    id: 'viewpoints',
    slug: 'viewpoints',
    title: 'Viewpoints & Scenic Spots',
    collection: 'tourism-sightseeing',
    tagline: 'Arabian Sea Horizon, Hilltop Views & Golden Sunsets',
    icon: 'Camera',
    isFeatured: false,
    image: interestPhotographyImg,
    description: 'Lighthouse Hill, Sultan Battery parapets, Someshwar Ottinene cliffs, and panoramic harbour views.',
    subcategories: ['Sunset Points', 'Panoramic Hills', 'Cliff Vistas', 'Harbour Overlooks'],
    metaTitle: 'Scenic Viewpoints in Mangalore | Best Sunset Spots & Hills',
    metaDesc: 'The most breathtaking sunset and scenic viewpoints in Mangalore for travellers and photographers.'
  },
  {
    id: 'hidden-gems',
    slug: 'hidden-gems',
    title: 'Hidden Gems',
    collection: 'tourism-sightseeing',
    tagline: 'Offbeat Coasts, Historic Trails & Local Secrets',
    icon: 'Sparkles',
    isFeatured: false,
    image: interestHiddenGemsImg,
    description: 'Secret sandspits, secluded temple ponds, quiet backwater paths, and charming colonial quarters.',
    subcategories: ['Offbeat Beaches', 'Quiet Escapes', 'Historic Alleys', 'Secret Sunset Spots'],
    metaTitle: 'Hidden Gems of Mangalore | Secret Places & Offbeat Spots',
    metaDesc: 'Discover uncrowded beaches, offbeat nature spots, and authentic hidden gems in Mangalore.'
  },

  // ── COLLECTION 2: CULTURE & EXPERIENCES ───────────────────────────────────
  {
    id: 'culture-and-heritage',
    slug: 'culture-and-heritage',
    title: 'Culture & Heritage',
    collection: 'culture-experiences',
    tagline: 'Yakshagana, Royal Kambala & Coastal Folk Traditions',
    icon: 'Theater',
    isFeatured: true,
    image: interestCultureImg,
    description: 'Experience the living soul of Tulunadu through vibrant tiger dance (Pili Yesa), traditional mud buffalo racing (Kambala), and Yakshagana theatre.',
    subcategories: ['Folk Performances', 'Traditional Sports (Kambala)', 'Heritage Architecture', 'Crafts & Handlooms', 'Cultural Centres'],
    metaTitle: 'Culture & Traditions of Mangalore | Yakshagana, Kambala & Heritage',
    metaDesc: 'Experience the vibrant coastal culture of Mangalore: Yakshagana, Kambala races, Pili Yesa, and historic heritage.'
  },
  {
    id: 'festivals-events',
    slug: 'festivals-events',
    title: 'Festivals & Events',
    collection: 'culture-experiences',
    tagline: 'Mangalore Dasara, Karavali Utsav & Beach Celebrations',
    icon: 'Calendar',
    isFeatured: false,
    image: eventDasaraImg,
    description: 'Annual cultural spectacles: Navaratri Dasara processions, Beach kite festivals, Kadri Deepotsava, and harvest rituals.',
    subcategories: ['Temple Dasara', 'Annual Fairs', 'Beach Festivals', 'Cultural Processions'],
    metaTitle: 'Mangalore Festivals & Cultural Events | Mangalore Dasara Guide',
    metaDesc: 'Complete calendar of vibrant annual festivals, Dasara celebrations, and cultural fairs in Mangalore.'
  },
  {
    id: 'sports-adventure',
    slug: 'sports-adventure',
    title: 'Sports & Adventure',
    collection: 'culture-experiences',
    tagline: 'Surfing Swells, Kayaking & Coastal Trekking',
    icon: 'Compass',
    isFeatured: false,
    image: interestActivitiesImg,
    description: 'Mantra Surf Club in Mulki, jet-skiing at Panambur, stand-up paddling in Shambhavi river, and coastal hikes.',
    subcategories: ['Surfing Schools', 'River Kayaking', 'Water Sports', 'Coastal Cycling'],
    metaTitle: 'Adventure Sports in Mangalore | Surfing, Kayaking & Water Sports',
    metaDesc: 'Explore water sports, surfing schools, and outdoor adventures in Mangalore and Mulki.'
  },
  {
    id: 'family-activities',
    slug: 'family-activities',
    title: 'Family Activities',
    collection: 'culture-experiences',
    tagline: 'Zoo Safaris, Science Parks & Beach Amusements',
    icon: 'Users',
    isFeatured: false,
    image: discoverPilikulaImg,
    description: 'Family-friendly getaways: 3D planetarium shows, paddle boating, camel rides at the beach, and water theme parks.',
    subcategories: ['Amusement Parks', 'Educational Outings', 'Beach Fun', 'Picnic Spots'],
    metaTitle: 'Family Things to Do in Mangalore | Kids Outings & Attractions',
    metaDesc: 'The best family and kids activities in Mangalore: Pilikula zoo, planetarium, and beach amusement.'
  },

  // ── COLLECTION 3: FOOD & SHOPPING ─────────────────────────────────────────
  {
    id: 'food-and-dining',
    slug: 'food-and-dining',
    title: 'Food & Dining',
    collection: 'food-shopping',
    tagline: 'Seafood Curries, Lacy Neer Dosa & Ghee Roast Heritage',
    icon: 'Utensils',
    isFeatured: true,
    image: dishNeerDosaImg,
    description: 'Delve into iconic coastal Karnataka gastronomy: fresh Kane Rava fry, rich Kori Rotti, banana Mangalore buns and heritage vegetarian dining.',
    subcategories: ['Traditional Coastal Seafood', 'South Canara Vegetarian', 'Breakfast Specialties', 'Street Food & Snacks', 'Cafes & Bakeries', 'Family Restaurants'],
    metaTitle: 'Mangalore Food & Dining Guide | Best Seafood, Cafes & Local Dishes',
    metaDesc: 'Where to eat in Mangalore: top restaurants for seafood thalis, Neer Dosa, Mangalore Buns, and Chicken Ghee Roast.'
  },
  {
    id: 'breakfast',
    slug: 'breakfast',
    title: 'Breakfast & Morning Food',
    collection: 'food-shopping',
    tagline: 'Steamed Neer Dosa, Fluffy Buns & Filter Coffee',
    icon: 'Coffee',
    isFeatured: false,
    image: dishMangaloreBunsImg,
    description: 'Traditional morning delicacies: Neer Dosa with coconut milk, sweet banana Mangalore Buns, Pundi, and Moode kadubu.',
    subcategories: ['Steamed Specialties', 'Traditional Cafes', 'Filter Coffee', 'Tiffin Meals'],
    metaTitle: 'Best Breakfast in Mangalore | Neer Dosa, Buns & Iconic Cafes',
    metaDesc: 'Discover the best traditional breakfast dishes and heritage cafes in Mangalore.'
  },
  {
    id: 'seafood',
    slug: 'seafood',
    title: 'Coastal Seafood Specialties',
    collection: 'food-shopping',
    tagline: 'Fresh Fish Pulimunchi, Kane Fry & Prawn Sukka',
    icon: 'Fish',
    isFeatured: false,
    image: dishKoriGassiImg,
    description: 'The heartbeat of Canara dining: Byadagi chilli fish curries, crisp rava tawa fries, crab ghee roast, and coastal thalis.',
    subcategories: ['Fish Curry Meals', 'Tawa Fry', 'Ghee Roast', 'Prawn & Crab Specials'],
    metaTitle: 'Authentic Mangalore Seafood Guide | Fish Thali & Ghee Roast',
    metaDesc: 'Where to eat fresh seafood in Mangalore: Machali, Giri Manja’s, and coastal seafood legends.'
  },
  {
    id: 'shopping-and-malls',
    slug: 'shopping-and-malls',
    title: 'Shopping & Malls',
    collection: 'food-shopping',
    tagline: 'Bustling Bazaars, Cashew Markets & Modern Malls',
    icon: 'ShoppingBag',
    isFeatured: true,
    image: interestShoppingImg,
    description: 'Discover regional cashews, authentic coastal spices, GI-tagged Udupi sarees, and premier lifestyle retail malls in Hampankatta and Lalbagh.',
    subcategories: ['Shopping Malls', 'Cashew & Spice Stores', 'Traditional Street Markets', 'Handicrafts & Souvenirs', 'Silk & Textiles'],
    metaTitle: 'Shopping in Mangalore | Best Markets, Cashew Shops & Malls',
    metaDesc: 'Explore shopping in Mangalore: City Centre Mall, Forum Fiza, Hampankatta markets, and regional cashew emporiums.'
  },
  {
    id: 'traditional-markets',
    slug: 'traditional-markets',
    title: 'Traditional Markets & Bazaars',
    collection: 'food-shopping',
    tagline: 'Car Street Spices, Jasmine Flower Markets & Halwa',
    icon: 'Store',
    isFeatured: false,
    image: interestShoppingImg,
    description: 'Bustling Car Street, historic Central Market, fresh fish docks at Bunder, and authentic Canara sweet emporiums.',
    subcategories: ['Spice Bazaars', 'Cashew Wholesale', 'Flower Markets', 'Traditional Sweets'],
    metaTitle: 'Traditional Bazaars & Markets in Mangalore | Car Street & Bunder',
    metaDesc: 'Shop for authentic spices, cashew nuts, and jasmine garlands in Mangalore’s historic street markets.'
  },

  // ── COLLECTION 4: VISITOR ESSENTIALS ──────────────────────────────────────
  {
    id: 'transport',
    slug: 'transport',
    title: 'Transport',
    collection: 'visitor-essentials',
    tagline: 'City Buses, KSRTC Terminals, Railways & Airport Hubs',
    icon: 'Bus',
    isFeatured: true,
    image: discoverSultanBatteryImg,
    description: 'Practical connectivity guides covering KSRTC long-distance terminals, private city bus routes, Mangalore International Airport, and ferries.',
    subcategories: ['KSRTC Bus Stands', 'City Bus Routes', 'Railway Stations', 'Airport Transfers', 'Ferry Services', 'Cab & Auto Rentals'],
    metaTitle: 'Mangalore Transport Guide | Bus Routes, Airport & Train Connectivity',
    metaDesc: 'Complete guide to travelling in Mangalore: city bus route numbers, KSRTC bus stands, train timings, and taxi fares.'
  },
  {
    id: 'healthcare',
    slug: 'healthcare',
    title: 'Healthcare',
    collection: 'visitor-essentials',
    tagline: 'Renowned Multi-Speciality Hospitals & Emergency Care',
    icon: 'HeartPulse',
    isFeatured: true,
    image: discoverPilikulaImg,
    description: 'Recognized as South India’s premier medical hub, Mangalore features world-class tertiary healthcare, 24/7 emergency departments, and research colleges.',
    subcategories: ['Multi-Speciality Hospitals', '24/7 Emergency Care', 'Clinics & Diagnostics', 'Pharmacies', 'Medical Colleges'],
    metaTitle: 'Hospitals & Healthcare in Mangalore | Emergency Clinics & Doctors',
    metaDesc: 'Find top hospitals, emergency numbers, 24/7 pharmacies, and healthcare institutions across Mangalore.'
  },
  {
    id: 'stay-hotels',
    slug: 'stay-hotels',
    title: 'Stay & Hotels',
    collection: 'visitor-essentials',
    tagline: 'Luxury Resorts, Beachfront Homestays & Budget Lodging',
    icon: 'Hotel',
    isFeatured: true,
    image: discoverBeachSunsetImg,
    description: 'Handpicked places to stay ranging from business hotels near Hampankatta and Lalbagh to beachside boutique homestays along Someshwar.',
    subcategories: ['Luxury Business Hotels', 'Beachfront Resorts', 'Cozy Homestays', 'Budget Stays & Lodges', 'Service Apartments'],
    metaTitle: 'Where to Stay in Mangalore | Best Hotels, Beach Resorts & Homestays',
    metaDesc: 'Book verified hotels, family homestays, and beachside resorts in Mangalore with amenities, prices, and reviews.'
  },
  {
    id: 'emergency',
    slug: 'emergency',
    title: 'Emergency Services',
    collection: 'visitor-essentials',
    tagline: '24/7 Police 112, Ambulance, Fire & Marine Patrol',
    icon: 'ShieldAlert',
    isFeatured: false,
    image: discoverSultanBatteryImg,
    description: 'Verified official emergency hotlines, hospital trauma helplines, police stations, and tourist assistance desks.',
    subcategories: ['Police Control Room', 'Ambulance & Trauma', 'Fire Stations', 'Coastal Marine Police', 'Tourist Help Desks'],
    metaTitle: 'Emergency Numbers in Mangalore | Police, Ambulance & Helplines',
    metaDesc: 'Essential emergency contact numbers for travellers in Mangalore: Police 112, ambulance, and hospital casualty lines.'
  }
]

// ── 02. COMPREHENSIVE SEED LISTINGS (With Multi-Category Relationships) ──────
const SEED_LISTINGS = [
  {
    id: 'panambur-beach',
    slug: 'panambur-beach',
    name: 'Panambur Beach',
    alternateNames: ['Panambur Samudra Theera', 'ಪಣಂಬೂರು ಬೀಚ್'],
    category: 'beaches',
    categoryTitle: 'Beaches',
    categories: ['beaches', 'places-to-visit', 'sports-adventure', 'family-activities', 'viewpoints'],
    subcategories: ['Popular Beaches', 'Surfing & Water Sports', 'Sunset Viewpoints'],
    tag: 'Beach & Water Sports',
    rating: 4.8,
    reviewsCount: 420,
    priceLevel: 'Free Entry',
    entryFee: 'Free entry for all visitors. Water sports tickets: Jet Ski ₹300, Banana Boat ₹200, Camel ride ₹100.',
    timings: 'Open 24 Hours (Lifeguards & Water Sports: 8:00 AM – 6:30 PM)',
    locality: 'Panambur, NH 66',
    address: 'Panambur Beach Road, Port Area, Mangaluru, Karnataka 575010',
    distance: '10 km North of City Center',
    coordinates: { lat: 12.9372, lng: 74.8016 },
    phone: '+91 824 240 7612',
    website: 'https://panamburbeach.com',
    isVerified: true,
    isFeatured: true,
    published: true,
    image: discoverPanamburImg,
    gallery: [
      discoverPanamburImg,
      discoverBeachSunsetImg
    ],
    overview: 'Panambur Beach is Mangalore’s most renowned and lively coastline, celebrated for its pristine sand, trained professional lifeguards, vibrant annual International Kite Festival, and exhilarating water-sports.',
    description: 'Nestled right next to the New Mangalore Port, Panambur Beach is widely regarded as one of Karnataka’s cleanest and best-managed public beaches. It features an active promenade with local coastal snack stalls, camel rides, ATV buggies, and water activities like jet-skiing and banana boat rides. Trained lifeguards on high watchtowers keep constant surveillance, making it safe for family outings. The beach offers spectacular golden sunsets over the Arabian Sea and serves as the epicenter for the annual Karavali Utsav and Beach Festival.',
    facilities: ['Trained Lifeguards', 'Paid Parking Area', 'Clean Restrooms & Showers', 'Food & Snack Shacks', 'Water Sports Desk', 'Seating Benches', 'Police Outpost'],
    accessibility: 'Paved ramps available from parking lot to the upper beach promenade; wheelchair accessible up to the paved deck.',
    howToReach: 'City bus Route 15 & 15A from State Bank Terminus drop passengers directly at the beach gateway every 5 minutes. Chauffeur taxis take 20 minutes from Hampankatta.',
    visitorTips: [
      'Evenings between 4:30 PM and 6:30 PM offer cooler sea breezes and prime photography lighting.',
      'Always follow the flagged swim zones; swimming beyond lifeguard flags is strictly prohibited due to deep drop-offs.',
      'City Bus Route 15 & 15A from State Bank drop you directly at the beach entrance gate.'
    ],
    safetyAdvisories: 'Monsoon swimming restrictions are enforced between June and August. Always observe warning flags hoisted by Panambur Beach Lifeguards.',
    bestTimeToVisit: 'October to March offers pleasant daytime weather and calm Arabian Sea waters.',
    relatedPackageSlug: 'mangalore-city-tour',
    relatedPackageTitle: 'Mangalore Coastal & City Sightseeing Tour'
  },
  {
    id: 'kudroli-gokarnanatheshwara',
    slug: 'kudroli-gokarnanatheshwara',
    name: 'Kudroli Gokarnanatha Temple',
    alternateNames: ['Kudroli Temple', 'ಕುದ್ರೋಳಿ ಗೋಕರ್ಣನಾಥೇಶ್ವರ ದೇವಾಲಯ'],
    category: 'temples',
    categoryTitle: 'Temples & Spiritual Places',
    categories: ['temples', 'places-to-visit', 'culture-and-heritage', 'historic-landmarks', 'festivals-events'],
    subcategories: ['Hindu Temples', 'Pilgrimage Centres', 'Temple Festivals'],
    tag: 'Spiritual & Heritage',
    rating: 4.9,
    reviewsCount: 512,
    priceLevel: 'Free Entry',
    entryFee: 'Free entry. Special Archana and Pooja sevas available at standard Devasthana counters.',
    timings: '6:00 AM – 1:00 PM, 4:00 PM – 8:30 PM Daily',
    locality: 'Kudroli, Central Mangalore',
    address: 'Kudroli, Alake, Mangaluru, Karnataka 575003',
    distance: '3.5 km from City Bus Stand',
    coordinates: { lat: 12.8767, lng: 74.8329 },
    phone: '+91 824 249 2244',
    website: 'https://kudroligokarnanatha.org',
    isVerified: true,
    isFeatured: true,
    published: true,
    image: discoverKudroliImg,
    gallery: [
      discoverKudroliImg,
      discoverTempleHeritageImg,
      eventDasaraImg
    ],
    overview: 'A magnificent spiritual temple founded in 1912 by philosopher-reformer Sri Narayana Guru, world-famous for its golden Chola-style architecture and the grand Mangalore Dasara festivities.',
    description: 'Sri Gokarnanatheshwara Temple in Kudroli was constructed to empower all devotees regardless of caste or background. Consecrated with a sacred Shivalinga by Sri Narayana Guru, the temple was completely renovated in 1991 into a grand architectural marvel featuring ornate gopurams, an artificial water pond with statues of Lord Shiva, and vibrant celestial ceilings. During the 10-day Mangalore Dasara (Navaratri), the entire temple complex and surrounding streets are illuminated by millions of LED lights, attracting over half a million pilgrims.',
    facilities: ['Devotee Dining Hall (Annadana)', 'Footwear Counters', 'Drinking Water', 'Restrooms', 'Spiritual Gift Shop', 'Spacious Car Parking'],
    accessibility: 'Step-free ramp access provided into the inner courtyard; wheelchair assistance available on request at the administrative office.',
    howToReach: 'Located in Kudroli, 10 mins by auto-rickshaw from Hampankatta or Mangalore Central Railway Station. Frequent city buses operate via Alake/Kudroli.',
    visitorTips: [
      'Devotees should dress modestly in traditional Indian or conservative attire.',
      'Visit around 7:00 PM to witness the majestic illumination of the main temple gopuram.',
      'Annadana (free blessed lunch) is served daily between 12:30 PM and 2:00 PM.'
    ],
    safetyAdvisories: 'Heavy crowds during Dasara festival in September/October; stay in marked queues and look after personal belongings.',
    bestTimeToVisit: 'Throughout the year; especially during Navaratri (Mangalore Dasara) and Maha Shivaratri.',
    relatedPackageSlug: 'mangalore-city-tour',
    relatedPackageTitle: 'Sacred Temples of Coastal Karnataka'
  },
  {
    id: 'sultan-battery',
    slug: 'sultan-battery',
    name: 'Sultan Battery Watchtower',
    alternateNames: ['Sultan’s Battery', 'ಸುಲ್ತಾನ್ ಬತ್ತೇರಿ'],
    category: 'places-to-visit',
    categoryTitle: 'Places to Visit',
    categories: ['places-to-visit', 'historic-landmarks', 'culture-and-heritage', 'viewpoints', 'rivers-backwaters'],
    subcategories: ['Historic Landmarks', 'Viewpoints', 'Waterfronts'],
    tag: 'Historic Watchtower & Ferry',
    rating: 4.7,
    reviewsCount: 310,
    priceLevel: 'Free Entry (Ferry: ₹15)',
    entryFee: 'Free entry to monument and waterfront park. River ferry ticket is ₹15 per passenger.',
    timings: '9:00 AM – 7:30 PM Daily',
    locality: 'Boloor, Gurupura River',
    address: 'Sultan Battery Road, Boloor, Mangaluru, Karnataka 575006',
    distance: '4.8 km from State Bank Circle',
    coordinates: { lat: 12.8841, lng: 74.8252 },
    phone: '+91 824 242 4112',
    isVerified: true,
    isFeatured: true,
    published: true,
    image: discoverSultanBatteryImg,
    gallery: [
      discoverSultanBatteryImg
    ],
    overview: 'An imposing 18th-century black-stone fortress erected by Tipu Sultan to defend the Gurupura River against British warships, serving today as the gateway to the scenic Tannirbhavi ferry.',
    description: 'Built out of heavy black basalt stone in 1784 by ruler Tipu Sultan, the watchtower resembles a miniature fort with deep gun slits and mounting mounts for heavy cannon batteries. The fort commanded an unobstructed firing line across the Gurupura river estuary to prevent enemy naval vessels from entering Mangalore’s inland waterways. Today, visitors can ascend the stone parapet for panoramic vistas of the backwaters, fishing trawlers, and lush coconut plantations, or take a 3-minute passenger ferry across the river directly to Tannirbhavi Beach.',
    facilities: ['Passenger River Ferry Dock', 'Waterfront Promenade', 'Evening Snack Kiosks', 'Small Vehicle Parking', 'Sunset Seating Deck'],
    accessibility: 'Ground-level waterfront park is flat; reaching the upper watchtower deck requires climbing historic stone steps.',
    howToReach: 'City Bus Route 16 operates from State Bank directly to Sultan Battery terminus. Auto-rickshaws take 12 minutes from Hampankatta.',
    visitorTips: [
      'Take the passenger ferry from Sultan Battery across the Gurupura river to reach Tannirbhavi Beach in just 3 minutes.',
      'Sunset over the river with fishing dhows passing by creates memorable photography compositions.'
    ],
    bestTimeToVisit: 'Late afternoons (4:00 PM – 7:00 PM) when the coastal breeze cools the stone ramparts.',
    relatedPackageSlug: 'mangalore-city-tour',
    relatedPackageTitle: 'Historic Mangalore Half-Day Excursion'
  },
  {
    id: 'pilikula-nisargadhama',
    slug: 'pilikula-nisargadhama',
    name: 'Pilikula Nisargadhama',
    alternateNames: ['Pilikula Biological Park', 'ಪಿಲಿಕುಳ ನಿಸರ್ಗಧಾಮ'],
    category: 'nature-wildlife',
    categoryTitle: 'Nature & Wildlife',
    categories: ['nature-wildlife', 'places-to-visit', 'family-activities', 'museums', 'parks-gardens'],
    subcategories: ['Parks & Gardens', 'Family Attractions', 'Museums', 'Wildlife Zoos'],
    tag: 'Eco-Park & Zoo',
    rating: 4.8,
    reviewsCount: 388,
    priceLevel: '₹30 – ₹100 per attraction',
    entryFee: 'Biological Park: Adults ₹100, Children ₹50. 3D Planetarium: ₹100. Heritage Village: ₹50. Paddle Boating: ₹100/boat.',
    timings: '10:00 AM – 5:30 PM (Closed on Mondays)',
    locality: 'Moodushedde, Vamanjoor',
    address: 'Pilikula Biological Park, Moodushedde, Mangaluru, Karnataka 575028',
    distance: '12 km East of City Center',
    coordinates: { lat: 12.9272, lng: 74.8986 },
    phone: '+91 824 226 3565',
    website: 'https://pilikula.com',
    isVerified: true,
    isFeatured: true,
    published: true,
    image: discoverPilikulaImg,
    gallery: [
      discoverPilikulaImg,
      interestNatureImg
    ],
    overview: 'A massive 370-acre eco-educational sanctuary encompassing a biological zoo with free-ranging Western Ghats wildlife, a 3D planetarium, heritage craft village, and botanical gardens.',
    description: 'Pilikula (meaning "Pond of Tigers" in Tulu) is coastal Karnataka’s premier nature reserve. It features an internationally acclaimed biological park housing Bengal tigers, leopards, king cobras, and Western Ghats avifauna in spacious open-moated enclosures. The complex also incorporates the Swami Vivekananda 3D Planetarium (India’s first 8K 3D hybrid planetarium), a traditional heritage village demonstrating pottery, weaving and blacksmithing, an artisanal lake with paddle boats, and a 9-hole golf course.',
    facilities: ['Biological Wildlife Zoo', '3D Hybrid Planetarium', 'Artisanal Heritage Village', 'Botanical Arboretum', 'Boating Lake', 'Cafeterias', 'Extensive Car Parking'],
    accessibility: 'Eco-friendly battery-operated buggies are available inside the zoo for senior citizens and disabled visitors.',
    howToReach: 'City Bus Route 31 departs every 8 minutes from State Bank to Pilikula main gate. Chauffeur cabs take 25 minutes via Nanthoor-Vamanjoor.',
    visitorTips: [
      'Plan for a half-day visit to comfortably explore the biological park and attend a planetarium show.',
      'Zoo entry tickets can be purchased at the counter or booked in advance online.',
      'City Bus Route 31 runs directly from State Bank to Pilikula main gate.'
    ],
    bestTimeToVisit: 'October to February for comfortable walking weather through the wooded biological trails.',
    relatedPackageSlug: 'mangalore-city-tour',
    relatedPackageTitle: 'Mangalore Nature & Family Discovery Tour'
  },
  {
    id: 'tannirbhavi-beach',
    slug: 'tannirbhavi-beach',
    name: 'Tannirbhavi Beach & Tree Park',
    alternateNames: ['Tannirbhavi', 'ತಣ್ಣೀರುಬಾವಿ ಕಡಲತೀರ'],
    category: 'beaches',
    categoryTitle: 'Beaches',
    categories: ['beaches', 'places-to-visit', 'nature-wildlife', 'parks-gardens', 'viewpoints'],
    subcategories: ['Popular Beaches', 'Sunset Viewpoints', 'Quiet & Offbeat Beaches'],
    tag: 'Pine Forest & Coastal Shore',
    rating: 4.8,
    reviewsCount: 360,
    priceLevel: 'Free Entry',
    entryFee: 'Free entry to beach and tree park walking tracks.',
    timings: '6:00 AM – 7:30 PM Daily',
    locality: 'Tannirbhavi, Gurupura Estuary',
    address: 'Tannirbhavi Beach Road, Mangaluru, Karnataka 575010',
    distance: '9 km from Hampankatta (or 3-min ferry from Sultan Battery)',
    coordinates: { lat: 12.8945, lng: 74.8112 },
    phone: '+91 824 242 4112',
    isVerified: true,
    isFeatured: true,
    published: true,
    image: discoverBeachSunsetImg,
    gallery: [
      discoverBeachSunsetImg
    ],
    overview: 'A tranquil coastline bordered by fragrant coastal pine groves and an expansive Tree Park with herbal gardens, wooden walking trails, and sunset viewpoints.',
    description: 'Tannirbhavi Beach provides a peaceful alternative to Panambur with its towering Casuarina pine canopy, soft sands, and fresh sea breezes. The beach features the Tannirbhavi Tree Park, spanning 15 hectares with shaded stone pathways, medicinal plant reserves, children play areas, and botanical sculptures. Accessible either by road through Kuloor Bridge or via the charming river ferry from Sultan Battery, it is a favourite spot for coastal strolls and golden hour photography.',
    facilities: ['Tree Park Walking Trails', 'Lifeguard Surveillance', 'Restrooms & Washrooms', 'Drinking Water', 'Food Kiosks', 'Ample Vehicle Parking'],
    accessibility: 'Tree park has paved walkways suitable for wheelchairs and strollers; beach sand area is natural.',
    howToReach: 'Take Sultan Battery ferry (3 mins across river) or drive 10 km via Kuloor Bridge and Tannirbhavi road.',
    visitorTips: [
      'Take the ferry from Sultan Battery for an enjoyable combined river-and-beach journey.',
      'Tree Park remains open from 9:00 AM to 6:00 PM.'
    ],
    bestTimeToVisit: 'October to March; late afternoons for beautiful sunset reflections.',
    relatedPackageSlug: 'mangalore-city-tour',
    relatedPackageTitle: 'Coastal Nature & Beach Trail'
  },
  {
    id: 'st-aloysius-chapel',
    slug: 'st-aloysius-chapel',
    name: 'St. Aloysius Chapel',
    alternateNames: ['St. Aloysius College Chapel', 'ಸೇಂಟ್ ಅಲೋಶಿಯಸ್ ಚಾಪೆಲ್'],
    category: 'churches',
    categoryTitle: 'Churches & Cathedrals',
    categories: ['churches', 'temples', 'places-to-visit', 'culture-and-heritage', 'historic-landmarks'],
    subcategories: ['Historic Cathedrals & Churches', 'Heritage Architecture'],
    tag: 'Historic Sistine-Style Frescoes',
    rating: 4.9,
    reviewsCount: 395,
    priceLevel: 'Free Entry (Donation Optional)',
    entryFee: 'Free entry. Audio tour devices available for nominal ₹50 donation.',
    timings: '9:30 AM – 1:30 PM, 3:00 PM – 5:30 PM (Sun afternoon closed)',
    locality: 'Lighthouse Hill, Hampankatta',
    address: 'St Aloysius College Campus, P B No 720, Mangaluru, Karnataka 575003',
    distance: '1 km from City Center',
    coordinates: { lat: 12.8728, lng: 74.8458 },
    phone: '+91 824 244 9700',
    website: 'https://staloysius.edu.in',
    isVerified: true,
    isFeatured: true,
    published: true,
    image: discoverTempleHeritageImg,
    gallery: [
      discoverTempleHeritageImg
    ],
    overview: 'Built in 1880 by Italian Jesuit missionaries on Lighthouse Hill, famous for its magnificent Sistine-Chapel-style frescoes and oil paintings crafted by Italian master painter Antony Moscheni.',
    description: 'Perched upon Lighthouse Hill, St. Aloysius Chapel is a celebrated heritage jewel of coastal Karnataka. The entire ceiling and walls were painted between 1899 and 1901 by Jesuit Brother Antony Moscheni from Italy using authentic European renaissance fresco and oil techniques on canvas. The frescoes depict the life of Saint Aloysius Gonzaga, the Apostles, and biblical stories in extraordinary detail and pigment preservation, earning comparison to Rome’s Sistine Chapel.',
    facilities: ['Guided Audio Tours', 'Heritage Book Store', 'Footwear Storage', 'Campus Parking', 'Restrooms'],
    accessibility: 'Ground level entrance ramp allows smooth wheelchair accessibility into the chapel hall.',
    howToReach: 'Located on Lighthouse Hill in central Hampankatta, 5 minutes walk from Jyothi Circle.',
    visitorTips: [
      'Photography with flash is prohibited to preserve the antique pigments.',
      'Knowledgeable student volunteers provide insightful commentary on the symbolism of the murals.'
    ],
    bestTimeToVisit: 'Year-round during morning open hours.',
    relatedPackageSlug: 'mangalore-city-tour',
    relatedPackageTitle: 'Heritage & Colonial Mangalore Tour'
  },
  {
    id: 'kadri-manjunatha-temple',
    slug: 'kadri-manjunatha-temple',
    name: 'Kadri Manjunatha Temple',
    alternateNames: ['Kadri Temple', 'ಕದ್ರಿ ಮಂಜುನಾಥ ದೇವಾಲಯ'],
    category: 'temples',
    categoryTitle: 'Temples & Spiritual Places',
    categories: ['temples', 'places-to-visit', 'historic-landmarks', 'culture-and-heritage'],
    subcategories: ['Hindu Temples', 'Pilgrimage Centres', 'Ancient Kshetras'],
    tag: 'Ancient 10th-Century Kshetra',
    rating: 4.8,
    reviewsCount: 440,
    priceLevel: 'Free Entry',
    entryFee: 'Free entry.',
    timings: '6:00 AM – 1:00 PM, 4:00 PM – 9:00 PM Daily',
    locality: 'Kadri Hills, Mangalore',
    address: 'Kadri Temple Road, Kadri, Mangaluru, Karnataka 575002',
    distance: '4 km from City Center',
    coordinates: { lat: 12.8911, lng: 74.8561 },
    phone: '+91 824 221 1845',
    isVerified: true,
    isFeatured: true,
    published: true,
    image: discoverKudroliImg,
    gallery: [
      discoverKudroliImg,
      discoverTempleHeritageImg
    ],
    overview: 'One of the oldest pilgrimage centers in South India, dating back to the 10th century and famous for its bronze idol of Lokeshwara (Bodhisattva) and natural perennial hill springs.',
    description: 'Nestled on the slope of Kadri Hills, this historic shrine exemplifies Vijayanagara stone architecture mixed with ancient Buddhist origins. It houses a celebrated 10th-century seated bronze icon of Lokeshwara, acknowledged by historians as one of the finest bronze sculptures in Indian art. Behind the temple are nine holy water ponds fed by natural hill springs (Gomukha), where pilgrims perform ablutions before darshan. Above the temple lie the ancient Pandava Caves carved into laterite rock.',
    facilities: ['Holy Natural Springs (Gomukha)', 'Footwear Counters', 'Car Parking', 'Temple Office'],
    accessibility: 'Steps lead down to the inner sanctum; ramp access available from the northern temple gate.',
    howToReach: 'City buses (Route 31, 14, 21) connect State Bank directly to Kadri Temple entrance.',
    visitorTips: [
      'Climb up to the Pandava Caves located on the hill right above the temple.',
      'Kadri Deepotsava in January is celebrated with thousands of oil lamps illuminating the hills.'
    ],
    bestTimeToVisit: 'Morning hours around 7:00 AM – 9:00 AM for calm spiritual atmosphere.',
    relatedPackageSlug: 'mangalore-city-tour',
    relatedPackageTitle: 'Sacred Temples & Springs Tour'
  },
  {
    id: 'mangaladevi-temple',
    slug: 'mangaladevi-temple',
    name: 'Mangaladevi Temple',
    alternateNames: ['Mangaladevi Kshetra', 'ಮಂಗಳಾದೇವಿ ದೇವಾಲಯ'],
    category: 'temples',
    categoryTitle: 'Temples & Spiritual Places',
    categories: ['temples', 'places-to-visit', 'historic-landmarks', 'culture-and-heritage'],
    subcategories: ['Hindu Temples', 'Pilgrimage Centres', 'Ancient Kshetras'],
    tag: 'City’s Eponymous 9th-Century Shrine',
    rating: 4.8,
    reviewsCount: 380,
    priceLevel: 'Free Entry',
    entryFee: 'Free entry.',
    timings: '6:00 AM – 1:00 PM, 4:00 PM – 8:30 PM Daily',
    locality: 'Bolar, Southern Mangalore',
    address: 'Mangaladevi Temple Road, Bolar, Mangaluru, Karnataka 575001',
    distance: '3 km South of Hampankatta',
    coordinates: { lat: 12.8528, lng: 74.8415 },
    phone: '+91 824 241 5476',
    isVerified: true,
    isFeatured: true,
    published: true,
    image: discoverTempleHeritageImg,
    gallery: [
      discoverTempleHeritageImg,
      discoverKudroliImg
    ],
    overview: 'The 9th-century temple that gives the city of Mangalore its name, consecrated by legendary King Kundavarma of the Alupa dynasty.',
    description: 'Built in the traditional Kerala-Canara wood and copper-roof architectural style, Mangaladevi Temple is dedicated to Shakti (Goddess Mangaladevi). The shrine is believed to have been established under the guidance of Gorakhnath and Matsyendranath, founders of the Nath tradition. Devotees flock here for Navaratri car festival and Chariot processions. It is the sacred origin from which Mangaluru ("the town of Mangala") derives its historic name.',
    facilities: ['Devotee Seva Counters', 'Traditional Woodwork Hall', 'Prasada Counters', 'Vehicle Parking'],
    accessibility: 'Single-storey temple compound with ground-level walking access.',
    howToReach: 'City Bus Route 27 runs continuously from State Bank directly to the Mangaladevi Temple gate.',
    visitorTips: [
      'Navaratri festival in autumn features grand night chariot processions and traditional music.',
      'Tuesdays and Fridays see special Alankara poojas.'
    ],
    bestTimeToVisit: 'Early mornings or evenings during Sandhya Aarti.',
    relatedPackageSlug: 'mangalore-city-tour',
    relatedPackageTitle: 'Historic Heritage Tour of Mangalore'
  },
  {
    id: 'someshwar-beach',
    slug: 'someshwar-beach',
    name: 'Someshwar Beach & Rudra Shile',
    alternateNames: ['Someshwara Beach', 'ಸೋಮೇಶ್ವರ ಕಡಲತೀರ'],
    category: 'beaches',
    categoryTitle: 'Beaches',
    categories: ['beaches', 'places-to-visit', 'viewpoints', 'nature-wildlife', 'hidden-gems'],
    subcategories: ['Quiet & Offbeat Beaches', 'Sunset Viewpoints'],
    tag: 'Ancient Rocks & Sunset Coast',
    rating: 4.7,
    reviewsCount: 290,
    priceLevel: 'Free Entry',
    entryFee: 'Free entry.',
    timings: '6:00 AM – 7:30 PM Daily',
    locality: 'Ullal / Someshwar',
    address: 'Someshwara, Ullal, Mangaluru, Karnataka 575020',
    distance: '13 km South of City Center',
    coordinates: { lat: 12.7989, lng: 74.8516 },
    phone: '+91 824 242 4112',
    isVerified: true,
    isFeatured: true,
    published: true,
    image: discoverBeachSunsetImg,
    gallery: [
      discoverBeachSunsetImg,
      discoverPanamburImg
    ],
    overview: 'Famous for its colossal black laterite rock formations known as "Rudra Shile" rising out of the roaring Arabian Sea waves, alongside the ancient Someshwara Temple.',
    description: 'Located at the southern edge of Mangalore near Ullal, Someshwar Beach is beloved for its dramatic rugged seascape. Towering black boulders known as Rudra Shile brave the crashing coastal surf, creating spectacular wave splashes. The beach is overlooked by the historic Someshwara Temple dedicated to Lord Shiva. Due to steep continental drop-offs and strong underwater currents, swimming is prohibited here, but it is one of the coast’s premier spots for sunset gazing and sea-breeze meditation.',
    facilities: ['Temple Parking', 'Sunset Rock Seating', 'Coastal Snack Stalls', 'Restrooms at Temple'],
    accessibility: 'Access to the beach shore involves descending a moderate stone staircase from the temple bluff.',
    howToReach: 'Take City Bus Route 42 or 44 from State Bank toward Ullal/Someshwara. 25 minutes drive by car.',
    visitorTips: [
      'Swimming is strictly dangerous here due to heavy undertows; admire the rocks from safe dry vantage points.',
      'Combine this visit with nearby Ullal Dargah and Queen Abbakka Chowta Fort ruins.'
    ],
    bestTimeToVisit: 'October to March; prime sunset vantage around 5:30 PM – 6:30 PM.',
    relatedPackageSlug: 'mangalore-city-tour',
    relatedPackageTitle: 'South Coastal Heritage & Beach Tour'
  },
  {
    id: 'sasihithlu-beach',
    slug: 'sasihithlu-beach',
    name: 'Sasihithlu Beach & Estuary',
    alternateNames: ['Sasihithlu Surfing Beach', 'ಸಸಿಹಿತ್ಲು ಕಡಲತೀರ'],
    category: 'beaches',
    categoryTitle: 'Beaches',
    categories: ['beaches', 'sports-adventure', 'nature-wildlife', 'viewpoints', 'hidden-gems'],
    subcategories: ['Surfing & Water Sports', 'Quiet & Offbeat Beaches'],
    tag: 'India Surfing Festival Host & Estuary',
    rating: 4.8,
    reviewsCount: 240,
    priceLevel: 'Free Entry',
    entryFee: 'Free entry.',
    timings: '6:00 AM – 7:00 PM Daily',
    locality: 'Sasihithlu, Mukka',
    address: 'Sasihithlu Beach, Mukka, Mangaluru, Karnataka 575025',
    distance: '24 km North of City Center',
    coordinates: { lat: 13.0319, lng: 74.7828 },
    phone: '+91 824 240 7612',
    isVerified: true,
    isFeatured: true,
    published: true,
    image: interestActivitiesImg,
    gallery: [
      interestActivitiesImg,
      discoverBeachSunsetImg
    ],
    overview: 'A pristine, pine-fringed sandspit where the serene Nandini and Shambhavi rivers meet the Arabian Sea, internationally celebrated for hosting the Indian Open of Surfing.',
    description: 'Sasihithlu is one of coastal Karnataka’s most stunning geographic formations. A slender strip of white sand separates the calm inland river backwaters from the rolling ocean swells. Clean right-hand point breaks make it a world-class surfing haven. Far from commercial city clamour, the beach is lined with verdant mangrove islands, seabird flocks, and peaceful fishing hamlets.',
    facilities: ['Surfing Staging Area', 'Basic Restrooms', 'Parking Space', 'Small Village Tea Kiosks'],
    accessibility: 'Paved rural road connects up to the outer riverbank, followed by a level sandy path.',
    howToReach: 'Take NH 66 north past NITK Surathkal up to Mukka, then turn left toward Sasihithlu village (6 km).',
    visitorTips: [
      'Ideal for travellers seeking complete peace, surfing lessons, and uncrowded white sand walks.',
      'Pack your own drinking water and snacks as commercial facilities are limited.'
    ],
    bestTimeToVisit: 'November to February for surfing and tranquil weather.',
    relatedPackageSlug: 'mangalore-city-tour',
    relatedPackageTitle: 'Mangalore Coastal Adventure Excursion'
  },
  {
    id: 'ullal-sayyid-madani-dargah',
    slug: 'ullal-sayyid-madani-dargah',
    name: 'Ullal Sayyid Madani Dargah',
    alternateNames: ['Ullal Dargah', 'ಉಳ್ಳಾಲ ದರ್ಗಾ'],
    category: 'mosques',
    categoryTitle: 'Mosques & Dargahs',
    categories: ['mosques', 'temples', 'places-to-visit', 'historic-landmarks', 'culture-and-heritage'],
    subcategories: ['Historic Mosques', 'Spiritual Dargahs'],
    tag: 'Historic 500-Year Sacred Dargah',
    rating: 4.8,
    reviewsCount: 310,
    priceLevel: 'Free Entry',
    entryFee: 'Free entry.',
    timings: 'Open 24 Hours Daily (Prayers: 5:00 AM – 9:30 PM)',
    locality: 'Ullal Town, Coastal Mangalore',
    address: 'Sayyid Madani Dargah Road, Ullal, Mangaluru, Karnataka 575020',
    distance: '11 km South of City Center',
    coordinates: { lat: 12.8065, lng: 74.8569 },
    phone: '+91 824 246 6265',
    isVerified: true,
    isFeatured: true,
    published: true,
    image: discoverTempleHeritageImg,
    gallery: [
      discoverTempleHeritageImg
    ],
    overview: 'A celebrated 500-year-old pilgrimage shrine dedicated to Sufi Saint Sayyid Muhammed Madani who arrived from Medina in 1545, revered by devotees of all faiths.',
    description: 'Ullal Dargah is one of coastal Karnataka’s most revered spiritual landmarks. Dedicated to the Arab Sufi missionary Sayyid Madani, the complex features grand white minarets and domed Indo-Islamic architecture. The 5-yearly Ullal Uroos festival attracts hundreds of thousands of pilgrims from across India and the Gulf. Devotees visit to seek blessings, with free dining (Langar) offered to all visitors.',
    facilities: ['Devotee Rest Halls', 'Ablution Facilities', 'Dining Hall', 'Parking Grounds'],
    accessibility: 'Level tiled courtyard with ramp access to the main prayer sanctum.',
    howToReach: 'City Bus Route 45 runs directly from State Bank to Ullal Dargah main entrance.',
    visitorTips: [
      'Visitors of all faiths are welcome; conservative attire covering heads and legs is respectfully observed.',
      'The sea beach is just a 5-minute walk behind the dargah compound.'
    ],
    bestTimeToVisit: 'Year-round; Thursdays and Friday prayer hours witness elevated devotion.',
    relatedPackageSlug: 'mangalore-city-tour',
    relatedPackageTitle: 'Coastal Pilgrimage Trail'
  },
  {
    id: 'kadri-park',
    slug: 'kadri-park',
    name: 'Kadri Park & Musical Fountain',
    alternateNames: ['Kadri City Park', 'ಕದ್ರಿ ಪಾರ್ಕ್'],
    category: 'parks-gardens',
    categoryTitle: 'Parks & Gardens',
    categories: ['parks-gardens', 'places-to-visit', 'family-activities', 'nature-wildlife'],
    subcategories: ['Botanical Parks', 'Family Parks', 'Promenades'],
    tag: 'City’s Largest Green Promenade',
    rating: 4.6,
    reviewsCount: 280,
    priceLevel: 'Free Entry (Fountain show: ₹20)',
    entryFee: 'Park entry is free. Laser musical fountain evening show tickets: ₹20 per person.',
    timings: '6:00 AM – 8:30 PM Daily',
    locality: 'Kadri Hills, NH 66',
    address: 'Kadri Hills, Near All India Radio, Mangaluru, Karnataka 575004',
    distance: '4.5 km from Hampankatta',
    coordinates: { lat: 12.8942, lng: 74.8624 },
    phone: '+91 824 221 1845',
    isVerified: true,
    isFeatured: false,
    published: true,
    image: discoverPilikulaImg,
    gallery: [
      discoverPilikulaImg,
      interestNatureImg
    ],
    overview: 'The largest public park within Mangalore city limits, featuring manicured lawns, tall tropical shade trees, a flower exhibition garden, and a laser musical water fountain.',
    description: 'Kadri Park serves as the lungs of Mangalore. Spanning rolling green hills adjacent to All India Radio, it features wide paved walking circuits, toy train rides for toddlers, medicinal shrub zones, and an outdoor gymnasium. Adjacent to the park is the automated Musical Dancing Fountain that performs dazzling light-and-sound shows during weekends.',
    facilities: ['Paved Jogging Tracks', 'Children Play Zone', 'Musical Fountain Deck', 'Restrooms', 'Parking Lot'],
    accessibility: 'Paved circuits with smooth wheel-friendly pathways throughout.',
    howToReach: 'Located on Kadri Hills along NH 66, accessible via city buses heading to Mallikatte/Nanthoor.',
    visitorTips: [
      'Morning hours (6:00 AM – 9:00 AM) are peaceful for walking and bird listening.',
      'Musical fountain shows run at 7:00 PM and 7:45 PM on weekend evenings.'
    ],
    bestTimeToVisit: 'Evenings for family leisure and fountain shows.',
    relatedPackageSlug: null,
    relatedPackageTitle: null
  },
  {
    id: 'kmc-hospital-ambedkar-circle',
    slug: 'kmc-hospital-ambedkar-circle',
    name: 'KMC Hospital (Dr. B.R. Ambedkar Circle)',
    alternateNames: ['KMC Jyothi', 'ಕೆಎಂಸಿ ಆಸ್ಪತ್ರೆ'],
    category: 'healthcare',
    categoryTitle: 'Healthcare',
    categories: ['healthcare', 'hospitals'],
    subcategories: ['Multi-Speciality Hospitals', '24/7 Emergency Care', 'Medical Colleges'],
    tag: 'Tertiary Care & 24/7 Emergency',
    rating: 4.8,
    reviewsCount: 460,
    priceLevel: 'Consultation & Emergency Tariffs',
    entryFee: 'Consultations by appointment. 24/7 emergency casualty open.',
    timings: '24/7 Emergency & Inpatient Services (OPD: 8:00 AM – 5:00 PM)',
    locality: 'Jyothi Circle / Hampankatta',
    address: 'B.R. Ambedkar Circle, Balmatta Road, Mangaluru, Karnataka 575001',
    distance: '0.8 km from City Center',
    coordinates: { lat: 12.8712, lng: 74.8465 },
    phone: '+91 824 244 4590',
    website: 'https://manipalhospitals.com/kmc-mangalore',
    isVerified: true,
    isFeatured: false,
    published: true,
    image: kmcHospitalImg,
    gallery: [
      kmcHospitalImg
    ],
    overview: 'A leading NABH-accredited tertiary care super-speciality hospital under the Manipal Education and Medical Group, renowned for advanced cardiac, trauma, neuro and intensive care.',
    description: 'KMC Hospital at Ambedkar (Jyothi) Circle is an anchor healthcare institution for Karnataka, Kerala and international patients. Equipped with 24-hour trauma and emergency units, advanced cardiac catheterization labs, critical care ICUs, comprehensive cancer care, and blood bank facilities. It features an in-house 24/7 diagnostic pathology laboratory, digital radiology, and round-the-clock pharmacy services.',
    facilities: ['24/7 Level-1 Trauma Centre', '24-Hour Pharmacy', 'ICU & Cardiac Care Units', 'Blood Bank', 'Ambulance Fleet', 'ATM on Premises', 'Basement Parking'],
    accessibility: 'Fully wheelchair accessible throughout with patient stretcher elevators and designated ambulance bays.',
    howToReach: 'Located directly on Balmatta Road at Jyothi Circle in central Mangalore, accessible by all city buses.',
    visitorTips: [
      'For emergency assistance, call direct 24/7 hotline +91 824 244 4590 or 1066.',
      'Valet parking available at the front entrance for emergency admissions.'
    ],
    bestTimeToVisit: 'OPD appointments recommended in morning sessions.',
    relatedPackageSlug: null,
    relatedPackageTitle: null
  },
  {
    id: 'city-centre-mall',
    slug: 'city-centre-mall',
    name: 'City Centre Mall',
    alternateNames: ['City Centre Mangalore', 'ಸಿಟಿ ಸೆಂಟರ್ ಮಾಲ್'],
    category: 'shopping-and-malls',
    categoryTitle: 'Shopping & Malls',
    categories: ['shopping-and-malls', 'traditional-markets', 'food-and-dining', 'places-to-visit'],
    subcategories: ['Shopping Malls', 'Entertainment Centres'],
    tag: 'Shopping & Lifestyle Hub',
    rating: 4.6,
    reviewsCount: 310,
    priceLevel: 'Moderate to Premium',
    entryFee: 'Free entry.',
    timings: '10:00 AM – 10:00 PM Daily',
    locality: 'K.S. Rao Road, Hampankatta',
    address: 'K.S. Rao Road, Navabharath Circle, Hampankatta, Mangaluru, Karnataka 575001',
    distance: 'Heart of Mangalore City',
    coordinates: { lat: 12.8715, lng: 74.8415 },
    phone: '+91 824 424 0000',
    website: 'https://citycentremall.in',
    isVerified: true,
    isFeatured: false,
    published: true,
    image: cityCentreMallImg,
    gallery: [
      cityCentreMallImg
    ],
    overview: 'Mangalore’s premier retail and lifestyle destination spanning five storeys with over 150 brand outlets, Cinepolis multiplex, food court, and hypermarket.',
    description: 'Located in the prime business precinct of K.S. Rao Road, City Centre Mall is coastal Karnataka’s largest shopping complex. It brings together national and global retail brands, a 5-screen Cinepolis multiplex, a spacious international food court featuring local Mangalorean and world cuisine, game zones for children, and extensive multi-level underground parking.',
    facilities: ['Cinepolis 5-Screen Multiplex', 'Multi-Cuisine Food Court', 'ATMs on Every Level', 'Free High-Speed Wi-Fi', 'Prayer Rooms', 'Multi-Level Car Parking'],
    accessibility: 'High-speed escalators, glass elevators, and wheelchair ramps across all floors.',
    howToReach: 'Located in central Hampankatta on K.S. Rao Road, 2 minutes walk from State Bank bus hub.',
    visitorTips: [
      'Ideal for weekend family entertainment and shopping for regional cashew gifts and fashion.',
      'Central bus stops at Hampankatta are within 2 minutes walking distance.'
    ],
    bestTimeToVisit: 'Afternoons and evenings for dining and entertainment.',
    relatedPackageSlug: null,
    relatedPackageTitle: null
  }
]

// ── 03. COMPREHENSIVE MANGALOREAN CUISINE DATA (Authentic Coastal Dishes) ───
const SEED_DISHES = [
  {
    id: 'neer-dosa',
    slug: 'neer-dosa',
    name: 'Neer Dosa',
    kannadaName: 'ನೀರು ದೋಸೆ',
    tagline: 'Lacy, Paper-Thin Steamed Rice Crepes',
    category: 'breakfast',
    categoryTitle: 'Breakfast & Morning Food',
    cuisineTradition: 'Tuluva Coastal Heritage',
    mealOccasion: 'Breakfast & Dinner',
    classification: 'Vegetarian (Pure Vegan)',
    spiceLevel: 'Mild',
    image: dishNeerDosaImg,
    origin: 'Tulu Nadu coastal cuisine (Mangalore & Udupi)',
    culturalSignificance: 'Neer Dosa literally translates to "water crepe" in Tulu, owing to its thin, watery batter of soaked raw rice and water without any fermentation. It has been a sacred staple in coastal households for centuries, praised for its melt-in-the-mouth delicacy.',
    ingredients: ['Soaked raw rice (irve)', 'Filtered water', 'Grated fresh coconut', 'Pinch of sea salt'],
    tasteTexture: 'Silky, soft, paper-thin and naturally airy with delicate coconut aroma.',
    pairingDescription: 'Classically paired with spicy Kori Gassi (Chicken Curry), Meen Gassi (Seafood Curry), or sweetened jaggery-infused coconut milk for breakfast.',
    famousRestaurants: [
      { name: 'Woodlands Hotel', locality: 'Bunts Hostel Road', price: '₹70 (3 pcs)', rating: 4.8 },
      { name: 'Hotel Ayodhya', locality: 'PVS Circle', price: '₹60 (3 pcs)', rating: 4.7 },
      { name: 'Giri Manja’s', locality: 'Car Street, Bhavathi', price: '₹80 (3 pcs)', rating: 4.9 },
      { name: 'Gopalakrishna Bhavan', locality: 'Hampankatta', price: '₹65 (3 pcs)', rating: 4.6 }
    ],
    preparationTime: '15 mins',
    relatedDishes: ['kori-gassi', 'mangalore-buns', 'goli-baje']
  },
  {
    id: 'kori-gassi',
    slug: 'kori-gassi',
    name: 'Kori Gassi',
    kannadaName: 'ಕೋರಿ ಗಸಿ',
    tagline: 'Rich Coastal Chicken Curry in Spiced Coconut Milk',
    category: 'chicken-nonveg',
    categoryTitle: 'Chicken & Non-Veg Specialities',
    cuisineTradition: 'Bunt Community Heritage',
    mealOccasion: 'Lunch & Festive Feasts',
    classification: 'Non-Vegetarian',
    spiceLevel: 'Spicy',
    image: dishKoriGassiImg,
    origin: 'Bunt community traditional coastal recipe',
    culturalSignificance: 'The crowning jewel of Bunt hospitality, Kori Gassi is slow-simmered in heavy stone pots using hand-roasted Byadagi chillies, coriander seeds, cumin, fenugreek, and freshly squeezed thick coconut milk from coastal palms.',
    ingredients: ['Country chicken', 'Byadagi & Guntur red chillies', 'Thick coconut milk', 'Coriander seeds', 'Cumin & fenugreek', 'Curry leaves', 'Garlic & shallots'],
    tasteTexture: 'Rich, aromatic, mildly tangy, full-bodied with a luxurious coconut gravy and lingering chili warmth.',
    pairingDescription: 'Traditionally poured generously over crisp wafer-thin dry rice sheets known as Kori Rotti, or savoured with warm lacy Neer Dosa.',
    famousRestaurants: [
      { name: 'Giri Manja’s', locality: 'Car Street, Bhavathi', price: '₹220', rating: 4.9 },
      { name: 'Machali Restaurant', locality: 'Kadri, Near KMC', price: '₹240', rating: 4.8 },
      { name: 'Kudla Seafood Restaurant', locality: 'Balmatta', price: '₹210', rating: 4.7 },
      { name: 'Hotel Narayana', locality: 'Bunder Port Area', price: '₹200', rating: 4.8 }
    ],
    preparationTime: '45 mins',
    relatedDishes: ['neer-dosa', 'kori-rotti', 'chicken-ghee-roast']
  },
  {
    id: 'mangalore-buns',
    slug: 'mangalore-buns',
    name: 'Mangalore Buns',
    kannadaName: 'ಮಂಗಳೂರು ಬನ್ಸ್',
    tagline: 'Fluffy, Sweetened Banana Poori with Mild Cumin Spices',
    category: 'breakfast',
    categoryTitle: 'Breakfast & Morning Food',
    cuisineTradition: 'Udupi-Mangalore Cafe Heritage',
    mealOccasion: 'Breakfast & Evening High-Tea',
    classification: 'Vegetarian',
    spiceLevel: 'Mild',
    image: dishMangaloreBunsImg,
    origin: 'Udupi-Mangalore temple and cafe culture',
    culturalSignificance: 'Born out of the ingenious coastal habit of using naturally ripe sweet Cavendish bananas, the dough is rested overnight with curd and cumin, then fried into pillow-soft golden spheres.',
    ingredients: ['Ripe golden bananas', 'All-purpose flour or wheat', 'Natural sour curd', 'Cumin seeds (jeera)', 'Sugar & sea salt'],
    tasteTexture: 'Golden crispy exterior with a pillowy, soft, mildly sweet banana crumb inside.',
    pairingDescription: 'Best enjoyed piping hot with spicy coconut-green chilli chutney and a hot tumbler of fresh filter coffee.',
    famousRestaurants: [
      { name: 'Mitra Samaj', locality: 'Car Street / Udupi', price: '₹50 (2 pcs)', rating: 4.8 },
      { name: 'New Chitra Restaurant', locality: 'Car Street, Mangalore', price: '₹45 (2 pcs)', rating: 4.7 },
      { name: 'Pabba’s Ideal Cafe', locality: 'Lalbagh', price: '₹55 (2 pcs)', rating: 4.9 }
    ],
    preparationTime: 'Overnight resting + 5 mins fry',
    relatedDishes: ['goli-baje', 'neer-dosa']
  },
  {
    id: 'goli-baje',
    slug: 'goli-baje',
    name: 'Goli Baje (Mangalore Bajji)',
    kannadaName: 'ಗೋಳಿ ಬಜೆ',
    tagline: 'Crisp-Outside, Spongy-Inside Golden Snack Balls',
    category: 'snacks',
    categoryTitle: 'Evening Snacks & Street Food',
    cuisineTradition: 'South Canara Tiffin Culture',
    mealOccasion: 'Evening Tea-Time',
    classification: 'Vegetarian',
    spiceLevel: 'Medium',
    image: dishGoliBajeImg,
    origin: 'Coastal Karnataka tea-stalls and tiffin centres',
    culturalSignificance: 'A beloved monsoon accompaniment across Karnataka, Goli Baje features a batter fermented gently with sour buttermilk, finely chopped fresh ginger, and green chillies.',
    ingredients: ['Maida & rice flour', 'Sour curd / buttermilk', 'Grated fresh ginger', 'Green chillies', 'Curry leaves', 'Asafoetida (hing)'],
    tasteTexture: 'Thin crunchy crust giving way to an irresistibly spongy, airy interior with fragrant ginger-curry leaf notes.',
    pairingDescription: 'Served with fresh coriander coconut chutney and steaming tumbler filter coffee.',
    famousRestaurants: [
      { name: 'Taj Mahal Cafe', locality: 'Car Street', price: '₹40 (4 pcs)', rating: 4.7 },
      { name: 'Hotel Janatha Deluxe', locality: 'K.S. Rao Road', price: '₹45 (4 pcs)', rating: 4.6 },
      { name: 'Woodlands Hotel', locality: 'Bunts Hostel Road', price: '₹50 (4 pcs)', rating: 4.8 }
    ],
    preparationTime: '2 hours rest + 10 mins fry',
    relatedDishes: ['mangalore-buns', 'chattambade']
  },
  {
    id: 'fish-pulimunchi',
    slug: 'fish-pulimunchi',
    name: 'Fish Pulimunchi',
    kannadaName: 'ಮೀನು ಪುಳಿಮುಂಚಿ',
    tagline: 'Fiery & Tangy Tamarind-Chilli Coastal Fish Curry',
    category: 'seafood',
    categoryTitle: 'Coastal Seafood Specialties',
    cuisineTradition: 'Tuluva Fisherfolk Heritage',
    mealOccasion: 'Lunch & Dinner',
    classification: 'Non-Vegetarian (Seafood)',
    spiceLevel: 'Very Spicy',
    image: dishKoriGassiImg,
    origin: 'Coastal fishing communities of Mangalore',
    culturalSignificance: '"Puli" means sour tamarind and "Munchi" means fiery chilli in Tulu. Cooked without coconut milk in clay pots, allowing the pungent tamarind and roasted Byadagi chillies to penetrate deep into fresh mackerel or kingfish.',
    ingredients: ['Fresh Bangude (Mackerel) or Anjal', 'Aged black tamarind (puli)', 'Roasted Byadagi red chillies', 'Garlic cloves', 'Peppercorns & fenugreek', 'Curry leaves'],
    tasteTexture: 'Deep crimson gravy with explosive sour-spicy balance and bold marine undertones.',
    pairingDescription: 'Sensational when served with hot boiled red rice (Kucchilakki) or warm lacy Neer Dosa.',
    famousRestaurants: [
      { name: 'Giri Manja’s', locality: 'Bhavathi, Car Street', price: '₹190', rating: 4.9 },
      { name: 'Hotel Narayana', locality: 'Old Port (Bunder)', price: '₹180', rating: 4.8 },
      { name: 'Machali Restaurant', locality: 'Kadri', price: '₹220', rating: 4.8 }
    ],
    preparationTime: '30 mins',
    relatedDishes: ['bangude-rava-fry', 'neer-dosa']
  },
  {
    id: 'chicken-ghee-roast',
    slug: 'chicken-ghee-roast',
    name: 'Chicken Ghee Roast',
    kannadaName: 'ಚಿಕನ್ ತುಪ್ಪ ರೋಸ್ಟ್',
    tagline: 'Fiery Kundapur-Style Chicken Sautéed in Pure Desi Ghee',
    category: 'chicken-nonveg',
    categoryTitle: 'Chicken & Non-Veg Specialities',
    cuisineTradition: 'Kundapur-Mangalore Royal Feast',
    mealOccasion: 'Dinner & Celebrations',
    classification: 'Non-Vegetarian',
    spiceLevel: 'Spicy',
    image: dishKoriGassiImg,
    origin: 'Kundapur town, invented at the iconic Shetty Lunch Home',
    culturalSignificance: 'Regarded as one of India’s most celebrated coastal culinary inventions. Succulent chicken pieces are roasted slowly in lavish amounts of aromatic clarified butter (ghee) with a rich paste of stone-ground Byadagi chillies and whole spices.',
    ingredients: ['Tender chicken', 'Pure country cow ghee', 'Byadagi dried chillies', 'Garlic & ginger paste', 'Coriander seeds', 'Cumin & cloves', 'Tamarind pulp'],
    tasteTexture: 'Deep mahogany red, glistening with aromatic ghee, offering intensely rich savory warmth and subtle tangy back-notes.',
    pairingDescription: 'Perfect accompaniment with flaky Kerala parottas, Neer Dosa, or soft Chapati.',
    famousRestaurants: [
      { name: 'Shetty Lunch Home', locality: 'Balmatta Road / Kundapur', price: '₹260', rating: 4.9 },
      { name: 'Kudla Restaurant', locality: 'Balmatta', price: '₹250', rating: 4.7 },
      { name: 'Hao Hao & Mangala Bar', locality: 'Kankanady', price: '₹240', rating: 4.6 }
    ],
    preparationTime: '40 mins',
    relatedDishes: ['kori-gassi', 'neer-dosa']
  },
  {
    id: 'bangude-rava-fry',
    slug: 'bangude-rava-fry',
    name: 'Bangude (Mackerel) Rava Fry',
    kannadaName: 'ಬಂಗುಡೆ ರವಾ ಫ್ರೈ',
    tagline: 'Crisp Semolina-Crusted Fresh Coastal Mackerel',
    category: 'seafood',
    categoryTitle: 'Coastal Seafood Specialties',
    cuisineTradition: 'Canara Coastal Fisherfolk Tradition',
    mealOccasion: 'Lunch Side Dish',
    classification: 'Non-Vegetarian (Seafood)',
    spiceLevel: 'Medium',
    image: dishKoriGassiImg,
    origin: 'Fresh catch daily from Mangalore Bunder Port',
    culturalSignificance: 'Fresh daily catch marinated in a paste of fiery Byadagi chillies, garlic, turmeric and tamarind, coated in coarse golden semolina (rava), and pan-fried on cast-iron tawas until supremely crispy.',
    ingredients: ['Fresh Bangude (Mackerel)', 'Coarse semolina (rava)', 'Byadagi chilli paste', 'Ginger-garlic paste', 'Turmeric & lemon juice', 'Coconut oil for shallow frying'],
    tasteTexture: 'Extraordinary crunch on the outer golden crust, tender succulent fish flakes on the inside.',
    pairingDescription: 'Classic pairing with coastal fish curry and boiled rice thali.',
    famousRestaurants: [
      { name: 'Hotel Narayana', locality: 'Old Port Road', price: '₹140', rating: 4.9 },
      { name: 'Giri Manja’s', locality: 'Car Street', price: '₹160', rating: 4.8 },
      { name: 'Machali Restaurant', locality: 'Kadri', price: '₹170', rating: 4.8 }
    ],
    preparationTime: '20 mins',
    relatedDishes: ['fish-pulimunchi', 'neer-dosa']
  },
  {
    id: 'gadbad-ice-cream',
    slug: 'gadbad-ice-cream',
    name: 'Mangalore Gadbad Ice Cream',
    kannadaName: 'ಗಡ್‌ಬಡ್ ಐಸ್‌ಕ್ರೀಮ್',
    tagline: 'Legendary Multi-Layered Sundae with Jellies, Nuts & Fruits',
    category: 'sweets-desserts',
    categoryTitle: 'Sweets & Desserts',
    cuisineTradition: 'Ideal Ice Cream Heritage',
    mealOccasion: 'Dessert & Evening Treat',
    classification: 'Vegetarian',
    spiceLevel: 'Mild',
    image: dishMangaloreBunsImg,
    origin: 'Invented at Ideal Ice Cream, Mangalore in 1975',
    culturalSignificance: 'Mangalore’s proudest homegrown confectionery triumph. Served in a tall flute glass featuring three scoops of distinct ice creams (strawberry, vanilla, kesar), layered with jewel-like jelly cubes, freshly chopped fruits, roasted cashews, and fruit syrups.',
    ingredients: ['Trio of ice creams (Strawberry, Vanilla, Saffron)', 'Fruit jellies', 'Roasted cashew nuts', 'Fresh seasonal cut fruits', 'Strawberry & rose drizzle'],
    tasteTexture: 'Rich, luscious, cool and fruity with delightful nutty crunch in every spoonful.',
    pairingDescription: 'Eaten as the grand finale to a fiery Mangalorean seafood lunch or an evening family stroll.',
    famousRestaurants: [
      { name: 'Pabba’s Ideal Cafe', locality: 'Lalbagh', price: '₹110', rating: 4.9 },
      { name: 'Ideal Ice Cream Parlour', locality: 'G.H.S. Road, Hampankatta', price: '₹100', rating: 4.8 },
      { name: 'Ideal Cafe', locality: 'Sharavu Temple Road', price: '₹110', rating: 4.8 }
    ],
    preparationTime: 'Instant assembly',
    relatedDishes: ['mangalore-buns', 'goli-baje']
  }
]

// ── 04. COMPREHENSIVE CITY BUS ROUTES DATA ──────────────────────────────────
const SEED_BUS_ROUTES = [
  {
    id: 'route-15',
    slug: 'route-15',
    routeNumber: '15',
    name: 'Route 15: State Bank to Surathkal (NITK)',
    origin: 'State Bank Terminus',
    destination: 'Surathkal / NITK Beach Gate',
    direction: 'Northbound Coastal Highway',
    frequency: 'Every 3 – 5 minutes',
    firstBus: '5:30 AM',
    lastBus: '10:30 PM',
    approxFare: '₹15 – ₹35',
    operator: 'Private City Bus Operators Association (DKBOA)',
    routeStops: [
      { name: 'State Bank Terminus', isMajor: true, timeFromOrigin: '0 min' },
      { name: 'Hampankatta (Navabharath Circle)', isMajor: true, timeFromOrigin: '5 min' },
      { name: 'PVS Circle (Kodialbail)', isMajor: false, timeFromOrigin: '8 min' },
      { name: 'Lalbagh (MCC Office)', isMajor: true, timeFromOrigin: '12 min' },
      { name: 'Ladyhill Circle', isMajor: false, timeFromOrigin: '16 min' },
      { name: 'Urwa Market', isMajor: false, timeFromOrigin: '20 min' },
      { name: 'Kuloor Bridge (Gurupura River)', isMajor: true, timeFromOrigin: '25 min' },
      { name: 'Panambur Beach Gate (NH 66)', isMajor: true, timeFromOrigin: '32 min' },
      { name: 'Baikampady Industrial Area', isMajor: false, timeFromOrigin: '38 min' },
      { name: 'Honnakatte Junction', isMajor: false, timeFromOrigin: '44 min' },
      { name: 'Surathkal Bus Stand', isMajor: true, timeFromOrigin: '50 min' },
      { name: 'NITK Beach Gate (Campus)', isMajor: true, timeFromOrigin: '55 min' }
    ],
    overview: 'The busiest and most vital public transit artery in Mangalore, linking the central railway hub of State Bank to Panambur Beach, the New Mangalore Port, and the premier NITK engineering campus.',
    tips: 'Buses depart almost continuously during daytime hours. Red and white private buses are clean and reliable.'
  },
  {
    id: 'route-15a',
    slug: 'route-15a',
    routeNumber: '15A',
    name: 'Route 15A: State Bank to Mukka & Sasihithlu Surfing Beach',
    origin: 'State Bank Terminus',
    destination: 'Mukka / Sasihithlu Beach',
    direction: 'Northbound Coastal Corridor',
    frequency: 'Every 15 minutes',
    firstBus: '6:00 AM',
    lastBus: '9:30 PM',
    approxFare: '₹20 – ₹40',
    operator: 'DKBOA Private Bus Fleet',
    routeStops: [
      { name: 'State Bank Terminus', isMajor: true, timeFromOrigin: '0 min' },
      { name: 'Lalbagh', isMajor: true, timeFromOrigin: '12 min' },
      { name: 'Kuloor Bridge', isMajor: true, timeFromOrigin: '25 min' },
      { name: 'Panambur Gate', isMajor: true, timeFromOrigin: '32 min' },
      { name: 'Surathkal', isMajor: true, timeFromOrigin: '50 min' },
      { name: 'NITK Lighthouse Road', isMajor: true, timeFromOrigin: '56 min' },
      { name: 'Mukka Junction', isMajor: true, timeFromOrigin: '62 min' },
      { name: 'Sasihithlu Estuary Road', isMajor: true, timeFromOrigin: '70 min' }
    ],
    overview: 'Express coastal shuttle ideal for surfers and beachgoers travelling from downtown Mangalore to Sasihithlu Beach and the Nandini-Shambhavi river estuary.',
    tips: 'Direct access for international surfing events and peaceful offbeat coastal walks.'
  },
  {
    id: 'route-27',
    slug: 'route-27',
    routeNumber: '27',
    name: 'Route 27: State Bank to Mangaladevi Temple',
    origin: 'State Bank Terminus',
    destination: 'Mangaladevi Temple (Bolar)',
    direction: 'Southbound City Line',
    frequency: 'Every 5 minutes',
    firstBus: '5:45 AM',
    lastBus: '10:00 PM',
    approxFare: '₹12 – ₹20',
    operator: 'Mangalore City Transit',
    routeStops: [
      { name: 'State Bank Terminus', isMajor: true, timeFromOrigin: '0 min' },
      { name: 'Hampankatta Post Office', isMajor: true, timeFromOrigin: '4 min' },
      { name: 'Milagres Church', isMajor: false, timeFromOrigin: '8 min' },
      { name: 'Kankanady Market', isMajor: true, timeFromOrigin: '14 min' },
      { name: 'Jeppu Market', isMajor: false, timeFromOrigin: '18 min' },
      { name: 'Mangaladevi Temple Gate', isMajor: true, timeFromOrigin: '22 min' }
    ],
    overview: 'The essential temple pilgrimage route connecting the central railway station and downtown commercial area directly to the historic 9th-century Mangaladevi Temple.',
    tips: 'Runs with high frequency; ideal for visiting both Milagres Church and Mangaladevi Temple.'
  },
  {
    id: 'route-31',
    slug: 'route-31',
    routeNumber: '31',
    name: 'Route 31: State Bank to Kadri Temple & Pilikula Nisargadhama',
    origin: 'State Bank Terminus',
    destination: 'Vamanjoor / Pilikula Zoo Gate',
    direction: 'Eastbound Nature Corridor',
    frequency: 'Every 8 minutes',
    firstBus: '6:15 AM',
    lastBus: '9:45 PM',
    approxFare: '₹15 – ₹30',
    operator: 'DKBOA Private Bus Fleet',
    routeStops: [
      { name: 'State Bank Terminus', isMajor: true, timeFromOrigin: '0 min' },
      { name: 'Jyothi Circle (KMC Hospital)', isMajor: true, timeFromOrigin: '6 min' },
      { name: 'Bunts Hostel Circle', isMajor: true, timeFromOrigin: '10 min' },
      { name: 'Mallikatte Market', isMajor: false, timeFromOrigin: '14 min' },
      { name: 'Kadri Manjunatha Temple', isMajor: true, timeFromOrigin: '18 min' },
      { name: 'Nanthoor Junction', isMajor: true, timeFromOrigin: '24 min' },
      { name: 'Kudupu Temple', isMajor: true, timeFromOrigin: '32 min' },
      { name: 'Vamanjoor Market', isMajor: false, timeFromOrigin: '38 min' },
      { name: 'Pilikula Nisargadhama Main Gate', isMajor: true, timeFromOrigin: '45 min' }
    ],
    overview: 'The premier eco-tourist line connecting downtown Mangalore to Kadri Manjunatha Temple, Kadri Park, Kudupu Kshetra, and the 370-acre Pilikula Biological Reserve.',
    tips: 'Get off right in front of the Pilikula ticket counter for the zoo, planetarium, and heritage village.'
  },
  {
    id: 'route-45',
    slug: 'route-45',
    routeNumber: '45',
    name: 'Route 45: State Bank to Ullal Dargah & Someshwar Beach',
    origin: 'State Bank Terminus',
    destination: 'Ullal Dargah / Someshwar',
    direction: 'Southbound Coastal Line',
    frequency: 'Every 6 minutes',
    firstBus: '5:30 AM',
    lastBus: '10:15 PM',
    approxFare: '₹15 – ₹28',
    operator: 'Private City Bus Operators',
    routeStops: [
      { name: 'State Bank Terminus', isMajor: true, timeFromOrigin: '0 min' },
      { name: 'Pandeshwar (Forum Fiza Mall)', isMajor: true, timeFromOrigin: '5 min' },
      { name: 'Morgans Gate', isMajor: false, timeFromOrigin: '10 min' },
      { name: 'Jeppinamogaru Bridge', isMajor: false, timeFromOrigin: '16 min' },
      { name: 'Thokkottu Junction (NH 66)', isMajor: true, timeFromOrigin: '22 min' },
      { name: 'Ullal Town', isMajor: true, timeFromOrigin: '28 min' },
      { name: 'Ullal Sayyid Madani Dargah Gate', isMajor: true, timeFromOrigin: '32 min' },
      { name: 'Someshwara Temple Road', isMajor: true, timeFromOrigin: '40 min' }
    ],
    overview: 'Connects central Mangalore across the Netravati River to the historic town of Ullal, Queen Abbakka heritage landmarks, and Someshwar Beach.',
    tips: 'A 5-minute walk from the Ullal Dargah stop brings you directly onto the coastal sands.'
  }
]

// ── 05. EVENTS AND FESTIVALS DATA ───────────────────────────────────────────
const SEED_EVENTS = [
  {
    id: 'mangalore-dasara',
    slug: 'mangalore-dasara',
    title: 'Mangalore Dasara (Navaratri Mahotsava)',
    category: 'Spiritual & Cultural Festival',
    dates: 'September / October Annually (10 Days)',
    date: 'Navaratri (Autumn)',
    venue: 'Kudroli Gokarnanatheshwara Temple & Entire City Streets',
    image: eventDasaraImg,
    description: 'Renowned as the "Marnemi" of coastal Karnataka, Kudroli Temple illuminates miles of city streets with millions of dazzling lights. The festival culminates in a grand all-night procession of the Navadurgas, Lord Ganesha, and Sharada Mata accompanied by royal brass bands and energetic tiger dancers (Pili Yesa).',
    highlights: ['Grand Procession of Navadurga Idols', 'Historic Pili Yesa (Tiger Dance) Troupes', '30 km of Citywide Illumination', 'Cultural Classical Music Concerts'],
    isFeatured: true
  },
  {
    id: 'kambala-buffalo-race',
    slug: 'kambala-buffalo-race',
    title: 'Traditional Royal Kambala (Mud Track Buffalo Races)',
    category: 'Traditional Folk Sport',
    dates: 'November to March (Weekends)',
    date: 'Winter Season',
    venue: 'Kadri Hills Mud Arena / Moodabidri / Vamanjoor',
    image: interestCultureImg,
    description: 'The ancient folk sport of Tulunadu where pairs of muscular buffaloes sprint across waterlogged paddy mud tracks guided by fearless jockeys holding onto wooden whips. A 1000-year-old royal farming heritage that draws cheering thousands.',
    highlights: ['Traditional Mud-Track Sprinting', 'Fierce Inter-Village Rivalries', 'Cultural Tulu Commentary', 'Night Floodlit Races'],
    isFeatured: true
  },
  {
    id: 'international-kite-festival',
    slug: 'international-kite-festival',
    title: 'International Kite Festival Panambur',
    category: 'Coastal Beach Festival',
    dates: 'January (Biennial / Annual)',
    date: 'January (Post-Sankranti)',
    venue: 'Panambur Beach Arena',
    image: discoverPanamburImg,
    description: 'Giant multi-coloured artistic kites from over 25 nations soar over the Arabian Sea. The beach comes alive with beach volleyball, coastal food stalls, sand sculptures, and night illuminated flying exhibitions.',
    highlights: ['Giant 3D Inflatable Kites', 'Night Illuminated Flying', 'Coastal Food Fiesta', 'Live Music on Sand'],
    isFeatured: true
  }
]

// ── 06. INTEREST LANDING PAGES DATA ─────────────────────────────────────────
const SEED_INTERESTS = [
  {
    id: 'culture-festivals',
    slug: 'culture-festivals',
    title: 'Culture & Festivals',
    tagline: 'Living Folk Traditions, Tiger Dances & 1000-Year Heritage',
    heroImage: interestCultureImg,
    description: 'Tulunadu possesses one of India’s most distinctive coastal cultural identities. From the ferocious rhythm of Pili Yesa (tiger dancers) during Dasara to the hypnotic all-night Yakshagana mythological epics and splash of traditional Kambala buffalo races.',
    featuredSpots: ['kudroli-gokarnanatheshwara', 'kadri-manjunatha-temple', 'mangaladevi-temple'],
    eventSlugs: ['mangalore-dasara', 'kambala-buffalo-race']
  },
  {
    id: 'things-to-do',
    slug: 'things-to-do',
    title: 'Things to Do & Activities',
    tagline: 'Coastal Adventures, Water Sports & Estuary Trails',
    heroImage: interestActivitiesImg,
    description: 'Catch your first ocean wave at India’s premier surfing beaches, paddle down gentle mangrove rivers on kayaks, take scenic river ferries, and discover historic colonial watchtowers overlooking fishing harbors.',
    featuredSpots: ['panambur-beach', 'sasihithlu-beach', 'sultan-battery'],
    eventSlugs: ['international-kite-festival']
  },
  {
    id: 'nature-wildlife',
    slug: 'nature-wildlife',
    title: 'Nature & Wildlife',
    tagline: 'Pilikula Eco-Sanctuary, River Estuaries & Casuarina Groves',
    heroImage: interestNatureImg,
    description: 'Immerse yourself in coastal Karnataka’s rich biodiversity. Explore the 370-acre Pilikula sanctuary where tigers and Western Ghats wildlife thrive in natural wooded habitats, stroll through coastal pine forests, and watch migratory avifauna across the Netravati estuary.',
    featuredSpots: ['pilikula-nisargadhama', 'tannirbhavi-beach', 'kadri-park'],
    eventSlugs: []
  },
  {
    id: 'shopping-markets',
    slug: 'shopping-markets',
    title: 'Shopping & Markets',
    tagline: 'Cashew Emporiums, Car Street Bazaars & Modern Malls',
    heroImage: interestShoppingImg,
    description: 'Mangalore is world-renowned for its export-quality cashew nuts, fragrant Byadagi dried chillies, halwa confectioneries, and traditional Udupi handloom sarees. Wander through historic Car Street or explore modern lifestyle retail at City Centre Mall.',
    featuredSpots: ['city-centre-mall'],
    eventSlugs: []
  },
  {
    id: 'photography-spots',
    slug: 'photography-spots',
    title: 'Photography Spots',
    tagline: 'Arabian Sea Golden Hours, Basalt Rocks & Colonial Frescoes',
    heroImage: interestPhotographyImg,
    description: 'Capture the visual magic of South Canara. Photograph sunset reflections along Tannirbhavi, dramatic crashing waves against the Rudra Shile rocks at Someshwar, Italian fresco ceilings at St. Aloysius Chapel, and traditional fishing boats in the early dawn light.',
    featuredSpots: ['someshwar-beach', 'tannirbhavi-beach', 'st-aloysius-chapel', 'sultan-battery'],
    eventSlugs: []
  },
  {
    id: 'hidden-gems',
    slug: 'hidden-gems',
    title: 'Hidden Gems',
    tagline: 'Secluded Sandspits, Estuary Ferries & Offbeat Heritage',
    heroImage: interestHiddenGemsImg,
    description: 'Step off the conventional tourist trail. Board the 3-minute wooden passenger ferry from Sultan Battery, wander the peaceful sands of Sasihithlu estuary, and explore tranquil ancient rock-cut Pandava Caves tucked high above Kadri Hills.',
    featuredSpots: ['sasihithlu-beach', 'sultan-battery', 'someshwar-beach'],
    eventSlugs: []
  }
]

// ── 07. STORAGE KEYS ────────────────────────────────────────────────────────
const STORAGE_KEYS = {
  CATEGORIES: 'mt_explore_categories_v6',
  LISTINGS: 'mt_explore_listings_v8',
  DISHES: 'mt_explore_dishes_v4',
  BUS_ROUTES: 'mt_explore_bus_routes_v4',
  EVENTS: 'mt_explore_events_v4',
  INTERESTS: 'mt_explore_interests_v4',
  CONTRIBUTIONS: 'mt_explore_contributions_v4',
  CORRECTIONS: 'mt_explore_corrections_v4',
  FAVOURITES: 'mt_explore_favourites_v4',
  REVIEWS: 'mt_explore_reviews_v4'
}

// ── 08. SAFE LOCALSTORAGE HELPER ────────────────────────────────────────────
function getStored(key, fallback) {
  try {
    const val = localStorage.getItem(key)
    if (!val) {
      localStorage.setItem(key, JSON.stringify(fallback))
      return fallback
    }
    return JSON.parse(val)
  } catch (err) {
    console.warn(`LocalStorage read failed for ${key}:`, err)
    return fallback
  }
}

function setStored(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch (err) {
    console.warn(`LocalStorage write failed for ${key}:`, err)
  }
}

// ── MASTER 10 WEBSITE CATEGORIES (PER MASTER PROMPT SPECIFICATION) ─────────
export const MAIN_WEBSITE_CATEGORIES = [
  {
    id: 'places-to-visit',
    slug: 'places-to-visit',
    title: 'Places to Visit',
    tagline: 'Historic Landmarks, Viewpoints & Iconic Attractions',
    eyebrow: 'EXPLORE DAKSHINA KANNADA',
    icon: 'MapPin',
    isFeatured: true,
    image: discoverSultanBatteryImg,
    description: 'Explore scenic beaches, ancient temple shrines, colonial chapels, historic watchtowers and lush Western Ghats nature across Dakshina Kannada.',
    filterChips: ['Beaches', 'Temples & Shrines', 'Churches & Heritage', 'Nature & Parks', 'Museums & Culture'],
    count: 55
  },
  {
    id: 'beaches',
    slug: 'beaches',
    title: 'Beaches',
    tagline: 'Golden Sands, Arabian Sea Views & Water Sports',
    eyebrow: 'COASTAL DAKSHINA KANNADA',
    icon: 'Waves',
    isFeatured: true,
    image: discoverPanamburImg,
    description: 'From vibrant family beaches like Panambur to serene coastal stretches at Mulki and Sasihithlu, explore the best beaches across Dakshina Kannada.',
    filterChips: ['Popular Beaches', 'Surfing & Water Sports', 'Family Friendly', 'Sunset Beaches', 'Quiet & Scenic'],
    count: 8
  },
  {
    id: 'food-and-dining',
    slug: 'food-and-dining',
    title: 'Food & Dining',
    tagline: 'Traditional Curries, Coastal Seafood & Iconic Delicacies',
    eyebrow: 'LOCAL FLAVOURS & CUISINE',
    icon: 'Utensils',
    isFeatured: true,
    image: dishNeerDosaImg,
    description: 'Explore authentic Tuluva and coastal recipes, from hot Chicken Ghee Roast and fresh fish tawa fry to fluffy Mangalore Buns and Gadbad ice cream.',
    filterChips: ['Traditional Dishes', 'Seafood Specialities', 'Famous Snacks', 'Sweets & Desserts'],
    count: 34
  },
  {
    id: 'temples-and-churches',
    slug: 'temples-and-churches',
    title: 'Temples & Churches',
    tagline: 'Ancient Sacred Shrines, Heritage Cathedrals & Historic Dargahs',
    eyebrow: 'SACRED DAKSHINA KANNADA',
    icon: 'Landmark',
    isFeatured: true,
    image: discoverKudroliImg,
    description: 'Discover centuries-old spiritual sanctuaries, from Kudroli and Kadri to St. Aloysius Chapel and historic Ullal Sayyid Madani Dargah.',
    filterChips: ['Temples', 'Churches', 'Mosques & Dargahs'],
    count: 23
  },
  {
    id: 'culture-and-heritage',
    slug: 'culture-and-heritage',
    title: 'Culture & Heritage',
    tagline: 'Historic Fortresses, 1000-Pillar Basadis & Living Folk Traditions',
    eyebrow: 'HERITAGE & TRADITIONS',
    icon: 'Theater',
    isFeatured: true,
    image: interestCultureImg,
    description: 'Experience Sultan Battery watchtower, Jamalabad Fort, monolithic Bahubali statues, and world-renowned Kambala and Yakshagana folk arts.',
    filterChips: ['Historic Monuments', 'Museums & Culture', 'Festivals & Folk Traditions'],
    count: 31
  },
  {
    id: 'shopping-and-malls',
    slug: 'shopping-and-malls',
    title: 'Shopping & Malls',
    tagline: 'Traditional Spice Bazaars, APMC Wholesale & Modern Retail Malls',
    eyebrow: 'MARKETS & SHOPPING',
    icon: 'ShoppingBag',
    isFeatured: true,
    image: forumFizaMallImg,
    description: 'Browse central markets, historic Bunder spice streets, and modern shopping malls with cinema and dining across Mangaluru.',
    filterChips: ['Traditional Markets', 'Shopping Malls', 'APMC Agricultural Markets']
  },
  {
    id: 'transport',
    slug: 'transport',
    title: 'Transport',
    tagline: 'Airport Terminal, Railway Stations & Bus Connectivity',
    eyebrow: 'GETTING AROUND DAKSHINA KANNADA',
    icon: 'Bus',
    isFeatured: true,
    image: ksrtcBejaiImg,
    description: 'Transit connectivity guide covering Mangaluru International Airport (IXE), Central and Junction railway stations, KSRTC Bejai, and city buses.',
    filterChips: ['Airport', 'Railway Stations', 'Bus Terminals', 'City Bus Network', 'Taxi & Car Rentals']
  },
  {
    id: 'healthcare',
    slug: 'healthcare',
    title: 'Healthcare',
    tagline: 'Teaching Medical Hospitals & Super-Speciality Clinics',
    eyebrow: 'VISITOR HEALTHCARE DIRECTORY',
    icon: 'HeartPulse',
    isFeatured: true,
    image: wenlockHospitalImg,
    description: 'Medical colleges, teaching hospitals, and government district healthcare institutions serving Mangaluru and Dakshina Kannada.',
    filterChips: ['Teaching Hospitals', 'Super Speciality', 'Government District Hospitals', 'Maternity Care']
  },
  {
    id: 'stay-and-hotels',
    slug: 'stay-and-hotels',
    title: 'Stay & Hotels',
    tagline: 'City Business Hotels, Coastal Retreats & Beachfront Stays',
    eyebrow: 'WHERE TO STAY',
    icon: 'Hotel',
    isFeatured: true,
    image: oceanPearlHotelImg,
    description: 'Accommodations ranging from central business hotels near Hampankatta and Navabharath Circle to coastal resorts near Ullal.',
    filterChips: ['Luxury Hotels', 'Business Stays', 'Beach Resorts', 'City Center Stays']
  }
]

// Additional valid directory categories (no duplicate "All Categories" card; zero Unsplash)
const DIRECTORY_EXTRA_CATEGORIES = [
  {
    id: 'mosques-dargahs',
    slug: 'mosques-dargahs',
    title: 'Mosques & Dargahs',
    icon: 'Landmark',
    image: zeenathBakshImg,
    description: 'Historic mosques and Islamic heritage landmarks including Zeenath Baksh Masjid in Bunder and Ullal Sayyid Madani Dargah.'
  },
  {
    id: 'nature-parks',
    slug: 'nature-parks',
    title: 'Nature Parks & Botanical Gardens',
    icon: 'Leaf',
    image: kadriParkImg,
    description: 'Urban parks, coastal tree parks, and botanical reserves across Mangaluru and Moodushedde.'
  },
  {
    id: 'museums-culture',
    slug: 'museums-culture',
    title: 'Museums & Cultural Centers',
    icon: 'Landmark',
    image: aloysiusMuseumImg,
    description: 'Regional museums, heritage galleries, and cultural institutions preserving Tulu Nadu art and manuscripts.'
  },
  {
    id: 'seafood-specialities',
    slug: 'seafood-specialities',
    title: 'Seafood Specialities',
    icon: 'Fish',
    image: chickenGheeRoastImg,
    description: 'Coastal fish preparations, tawa sears, and traditional Konkani and Tuluva seafood dishes.'
  },
  {
    id: 'snacks',
    slug: 'snacks',
    title: 'Famous Snacks & Tea-time Bites',
    icon: 'Coffee',
    image: dishGoliBajeImg,
    description: 'Crispy Goli Baje, Mangalore Buns, and popular coastal tea-time tiffin specialties.'
  },
  {
    id: 'sweets-desserts',
    slug: 'sweets-desserts',
    title: 'Sweets & Desserts',
    icon: 'Utensils',
    image: gadbadIceCreamImg,
    description: 'Regional coastal desserts including Gadbad ice cream sundaes, payasam, and festive sweets.'
  },
  {
    id: 'things-to-do',
    slug: 'things-to-do',
    title: 'Things to Do & Adventure',
    icon: 'Compass',
    image: interestActivitiesImg,
    description: 'Surfing at Sasihithlu and Mulki, kayaking along coastal rivers, and Western Ghats trekking trails.'
  },
  {
    id: 'nature-wildlife',
    slug: 'nature-wildlife',
    title: 'Nature, Waterfalls & Wildlife',
    icon: 'Leaf',
    image: realPilikulaParkImg,
    description: 'Pilikula Biological Park, Western Ghats cascades, estuaries, and protected forested valleys.'
  },
  {
    id: 'photography-spots',
    slug: 'photography-spots',
    title: 'Photography Spots & Viewpoints',
    icon: 'Camera',
    image: someshwaraRudraImg,
    description: 'Coastal headlands, lighthouses, hill peaks, and sunset viewpoints across Dakshina Kannada.'
  },
  {
    id: 'hidden-gems',
    slug: 'hidden-gems',
    title: 'Hidden Gems & Offbeat Trails',
    icon: 'Sparkles',
    image: interestHiddenGemsImg,
    description: 'Quiet river crossings, lesser-known forts, and uncrowded scenic corners beyond the city centre.'
  },
  {
    id: 'banks',
    slug: 'banks',
    title: 'Banks & Financial Services',
    icon: 'Landmark',
    image: cityCentreMallImg,
    description: 'Regional banking headquarters and branch networks across the historic Cradle of Banking in India.'
  },
  {
    id: 'universities',
    slug: 'universities',
    title: 'Universities & Research Centers',
    icon: 'Landmark',
    image: realStAloysiusChapelImg,
    description: 'Major universities and postgraduate research campuses in Mangaluru, Konaje, and Deralakatte.'
  },
  {
    id: 'engineering-colleges',
    slug: 'engineering-colleges',
    title: 'Engineering Colleges',
    icon: 'Compass',
    image: realPilikulaScienceImg,
    description: 'National and state technical institutes across Surathkal, Bantwal, Puttur, and Mangaluru.'
  },
  {
    id: 'degree-colleges',
    slug: 'degree-colleges',
    title: 'Degree & Constituent Colleges',
    icon: 'Landmark',
    image: aloysiusMuseumImg,
    description: 'Autonomous, government, and constituent degree colleges across Dakshina Kannada taluks.'
  },
  {
    id: 'culture-festivals',
    slug: 'culture-festivals',
    title: 'Culture, Festivals & Folklore',
    icon: 'Calendar',
    image: realKambalaImg,
    description: 'Kambala mud sprints, Yakshagana theatre, Mangalore Dasara, and ancestral Tulu Nadu traditions.'
  }
]

const VERIFIED_PLACE_IMAGES = {
  'panambur-beach': discoverPanamburImg,
  'tannirbhavi-beach': realTannirbhaviBeachImg,
  'surathkal-beach': discoverCoastalLighthouseImg,
  'surathkal-lighthouse': discoverCoastalLighthouseImg,
  'someshwara-beach': someshwaraBeachImg,
  'someshwara-coastal-landscape': someshwaraRudraImg,
  'someshwara-temple': someshwaraRudraImg,
  'ullal-beach': ullalBeachImg,
  'sasihithlu-beach': sasihithluBeachImg,
  'sasihithlu-estuary': sasihithluBeachImg,
  'mulki-beach': mulkiCoastImg,
  'kudroli-gokarnanatha-temple': discoverKudroliImg,
  'kudroli-gokarnanatheshwara': discoverKudroliImg,
  'kadri-manjunatha-temple': realKadriTempleImg,
  'mangaladevi-temple': realMangaladeviTempleImg,
  'dharmasthala-manjunatha-temple': realDharmasthalaTempleImg,
  'kukke-subrahmanya-temple': realKukkeTempleImg,
  'thousand-pillar-basadi': realThousandPillarBasadiImg,
  'st-aloysius-chapel': realStAloysiusChapelImg,
  'milagres-church': realMilagresChurchImg,
  'rosario-cathedral': realRosarioCathedralImg,
  'zeenath-baksh-juma-masjid': zeenathBakshImg,
  'sultan-battery': discoverSultanBatteryImg,
  'old-mangaluru-port': discoverSultanBatteryImg,
  'kadri-park': kadriParkImg,
  'jamalabad-fort-gadaikallu': jamalabadFortImg,
  'srimanthi-bai-memorial-government-museum-bejai-museum': aloysiusMuseumImg,
  'pilikula-nisargadhama': discoverPilikulaImg,
  'pilikula-biological-park-zoological-garden': realPilikulaParkImg,
  'pilikula-biological-park': realPilikulaParkImg,
  'pilikula-arboretum': discoverPilikulaImg,
  'pilikula-lake-garden': discoverPilikulaImg,
  'pilikula-lake-and-lake-park': discoverPilikulaImg,
  'pilikula-boating': discoverPilikulaImg,
  'pilikula-lake': discoverPilikulaImg,
  'pilikula-botanical-collections': discoverPilikulaImg,
  'pilikula-science-centre': realPilikulaScienceImg,
  'kambala': realKambalaImg,
  'kateel-durga-parameshwari-temple': realKateelTempleImg,
  'rajarajeswari-temple-polali': realPolaliTempleImg,
  'mahalingeshwara-temple-puttur': realPutturMahalingeshwaraImg,
  'bappanadu-durga-parameshwari-temple': realBappanaduTempleImg,
  'mangaluru-international-airport-ixe': realMangaloreAirportImg,
  'mangaluru-central-railway-station-maq': realMangaloreCentralStationImg,
  'mangaluru-junction-railway-station-majn': mangaluruJunctionImg,
  'ksrtc-bus-stand': ksrtcBejaiImg,
  'mangaluru-ksrtc-bus-stand-bejai': ksrtcBejaiImg,
  'ferry-water-transport': nmptPortImg,
  'new-mangalore-port-authority-nmpa': nmptPortImg,
  'fiza-by-nexus-forum-fiza-mall': forumFizaMallImg,
  'fiza-by-nexus-mall-pandeshwar': forumFizaMallImg,
  'city-centre-mall': cityCentreMallImg,
  'city-centre-mall-mangalore': cityCentreMallImg,
  'wenlock-district-hospital': wenlockHospitalImg,
  'father-muller-medical-college-hospital': fatherMullerHospitalImg,
  'kmc-hospital-ambedkar-circle': kmcHospitalImg,
  'the-ocean-pearl': oceanPearlHotelImg,
  'goldfinch-hotel': goldfinchHotelImg,
  'chicken-ghee-roast': chickenGheeRoastImg,
  'neer-dosa': dishNeerDosaImg,
  'kori-rotti': dishKoriGassiImg,
  'mangalore-buns': dishMangaloreBunsImg,
  'golibaje-mangalore-bajji': dishGoliBajeImg,
  'pathrode': pathrodeDishImg,
  'gadbad-gudbud-ice-cream': gadbadIceCreamImg,
}

const IMAGE_ATTRIBUTION_MAP = new Map(
  (Array.isArray(placesManifest) ? placesManifest : []).map((entry) => [entry.slug, entry])
)

const VERIFIED_IMAGE_SOURCE_SLUGS = {
  'mangaluru-ksrtc-bus-stand-bejai': 'ksrtc-bus-stand',
  'new-mangalore-port-authority-nmpa': 'ferry-water-transport',
  'fiza-by-nexus-mall-pandeshwar': 'fiza-by-nexus-forum-fiza-mall',
  'city-centre-mall-mangalore': 'city-centre-mall',
}

const isGenericUnsplash = (url) =>
  typeof url === 'string' && url.includes('images.unsplash.com')

const applyVerifiedPlaceImage = (place) => {
  if (!place) return place
  const cleanGallery = Array.isArray(place.gallery)
    ? place.gallery.filter((g) => g && !isGenericUnsplash(g))
    : []
  const verifiedImg = VERIFIED_PLACE_IMAGES[place.slug]
  const manifestMeta = IMAGE_ATTRIBUTION_MAP.get(place.slug) ||
    IMAGE_ATTRIBUTION_MAP.get(VERIFIED_IMAGE_SOURCE_SLUGS[place.slug])
  if (verifiedImg) {
    const dedupedGallery = [verifiedImg, ...cleanGallery.filter((g) => g !== verifiedImg)]
    return {
      ...place,
      image: verifiedImg,
      gallery: dedupedGallery,
      imageAlt: place.imageAlt || manifestMeta?.alt || `${place.name} in ${place.locality || place.taluk || 'Dakshina Kannada'}`,
      imageSourceUrl: place.imageSourceUrl || manifestMeta?.sourceUrl || null,
      imageAttribution: place.imageAttribution || (manifestMeta ? `${manifestMeta.attribution} (${manifestMeta.license})` : null),
      imageLicense: place.imageLicense || manifestMeta?.license || null,
    }
  }
  const cleanImage = isGenericUnsplash(place.image) ? null : place.image
  return { ...place, image: cleanImage, gallery: cleanGallery }
}

// Combine Primary Website Categories + Remaining Distinct Directory Categories (No 'All Categories' self-card)
const ALL_MASTER_CATEGORIES = [...MAIN_WEBSITE_CATEGORIES, ...DIRECTORY_EXTRA_CATEGORIES]
const baseMasterPlaces = (masterDirectoryData && masterDirectoryData.places) ? masterDirectoryData.places : SEED_LISTINGS
const helpPlaceMap = new Map(visitorHelpPlaces.map(p => [p.slug, p]))
const mergedBase = baseMasterPlaces.map(p => helpPlaceMap.has(p.slug) ? { ...p, ...helpPlaceMap.get(p.slug) } : p)
const newHelpPlaces = visitorHelpPlaces.filter(p => !baseMasterPlaces.some(bp => bp.slug === p.slug))
const ALL_MASTER_PLACES = [...mergedBase, ...newHelpPlaces].map(applyVerifiedPlaceImage)

// ── 09. MASTER SERVICE EXPORTS ──────────────────────────────────────────────
export const exploreMangaloreService = {
  // Categories
  getCategories: () => getStored(STORAGE_KEYS.CATEGORIES, ALL_MASTER_CATEGORIES),

  getFeaturedCategories: () => {
    return MAIN_WEBSITE_CATEGORIES.slice(0, 9)
  },

  getCategoriesByCollection: (collectionKey) => {
    const cats = exploreMangaloreService.getCategories()
    if (!collectionKey || collectionKey === 'all') return cats
    return cats.filter((c) => c.collection === collectionKey)
  },

  getCategoryBySlug: (slug) => {
    if (!slug) return ALL_MASTER_CATEGORIES[0]
    const target = slug.toLowerCase().trim()

    // 1. Check in ALL_MASTER_CATEGORIES (including normalized route aliases)
    const mainFound = ALL_MASTER_CATEGORIES.find(c =>
      c.slug === target ||
      c.id === target ||
      (target === 'places' && c.slug === 'places-to-visit') ||
      (target === 'food' && c.slug === 'food-and-dining') ||
      (target === 'food-dining' && c.slug === 'food-and-dining') ||
      (target === 'religious-places' && c.slug === 'temples-and-churches') ||
      (target === 'spiritual-places' && c.slug === 'temples-and-churches') ||
      (target === 'temples' && c.slug === 'temples-and-churches') ||
      (target === 'culture' && c.slug === 'culture-and-heritage') ||
      (target === 'culture-heritage' && c.slug === 'culture-and-heritage') ||
      (target === 'shopping' && c.slug === 'shopping-and-malls') ||
      (target === 'shopping-malls' && c.slug === 'shopping-and-malls') ||
      (target === 'stay' && c.slug === 'stay-and-hotels') ||
      (target === 'stay-hotels' && c.slug === 'stay-and-hotels') ||
      (target === 'hotels-stays' && c.slug === 'stay-and-hotels') ||
      (target === 'accommodation' && c.slug === 'stay-and-hotels') ||
      (target === 'local-transportation' && c.slug === 'transport')
    )
    if (mainFound) return mainFound

    // 2. Check in master directory categories
    const masterFound = (masterDirectoryData && masterDirectoryData.categories)
      ? masterDirectoryData.categories.find(c => c.slug === target || c.id === target)
      : null
    if (masterFound) return masterFound

    // 3. Fallback
    return ALL_MASTER_CATEGORIES[0]
  },

  updateCategory: (slug, updatedFields) => {
    const cats = exploreMangaloreService.getCategories()
    const next = cats.map((c) => (c.slug === slug || c.id === slug ? { ...c, ...updatedFields } : c))
    setStored(STORAGE_KEYS.CATEGORIES, next)
    return next
  },

  addCategory: (categoryData) => {
    const cats = exploreMangaloreService.getCategories()
    const newCat = {
      ...categoryData,
      id: categoryData.slug || `cat-${Date.now()}`,
      slug: categoryData.slug || categoryData.title.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
      isFeatured: categoryData.isFeatured || false
    }
    const updated = [newCat, ...cats]
    setStored(STORAGE_KEYS.CATEGORIES, updated)
    return newCat
  },

  // Confirmed 9 Taluks of Dakshina Kannada
  getTaluks: () => {
    return [
      'Mangaluru',
      'Ullal',
      'Mulki',
      'Moodbidri',
      'Bantwal',
      'Belthangady',
      'Puttur',
      'Sullia',
      'Kadaba'
    ]
  },

  // Listings with auto-sync to ensure all 304 places are loaded
  getListings: () => {
    const stored = getStored(STORAGE_KEYS.LISTINGS, null)
    if (stored && Array.isArray(stored) && stored.length >= ALL_MASTER_PLACES.length) {
      return stored.map(applyVerifiedPlaceImage)
    }
    setStored(STORAGE_KEYS.LISTINGS, ALL_MASTER_PLACES)
    return ALL_MASTER_PLACES
  },

  getListingBySlug: (slug) => {
    if (!slug) return null
    const listings = exploreMangaloreService.getListings()
    let targetSlug = slug.toLowerCase().trim()
    if (targetSlug === 'kudroli-temple') targetSlug = 'kudroli-gokarnanatheshwara'
    if (targetSlug === 'panambur') targetSlug = 'panambur-beach'
    if (targetSlug === 'pilikula') targetSlug = 'pilikula-nisargadhama'
    if (targetSlug === 'sultan-battery-watchtower') targetSlug = 'sultan-battery'
    if (targetSlug === 'nitk-beach-lighthouse-area') targetSlug = 'surathkal-beach'
    if (targetSlug === 'old-mangalore-port') targetSlug = 'old-mangaluru-port'
    if (targetSlug === 'gadaikallu-jamalabad-fort') targetSlug = 'jamalabad-fort-gadaikallu'

    const discoverLoc = getDiscoverLocationBySlug(targetSlug) || getDiscoverLocationBySlug(slug)
    if (discoverLoc) {
      return discoverLoc
    }

    const interestItem = getInterestItemBySlug(targetSlug) || getInterestItemBySlug(slug)
    if (interestItem) {
      return interestItem
    }

    const found = listings.find((l) =>
      l.slug === targetSlug ||
      l.id === targetSlug ||
      l.slug === slug ||
      l.id === slug ||
      (l.slug && l.slug.startsWith(`${targetSlug}-`)) ||
      (l.name && l.name.toLowerCase().replace(/[^a-z0-9]+/g, '-') === targetSlug)
    )
    if (found) return found

    // Fallback to master dataset
    return ALL_MASTER_PLACES.find((l) =>
      l.slug === targetSlug ||
      l.id === targetSlug ||
      (l.slug && l.slug.startsWith(`${targetSlug}-`)) ||
      (l.name && l.name.toLowerCase().replace(/[^a-z0-9]+/g, '-') === targetSlug)
    ) || null
  },

  // Multi-category matching across all valid categories (excludes unpublished/consolidated records)
  getListingsByCategory: (categorySlug) => {
    const listings = exploreMangaloreService.getListings().filter(l => l.isPublished !== false && l.published !== false)
    if (!categorySlug || categorySlug === 'all') return listings

    const cat = categorySlug.toLowerCase().trim()

    // 1. Places to Visit: Beaches, Temples, Churches, Mosques & Dargahs, Heritage & Historic, Nature & Parks, Museums & Culture
    if (cat === 'places-to-visit' || cat === 'places') {
      const placesCats = ['beaches', 'temples', 'churches', 'mosques-dargahs', 'heritage-historic', 'nature-parks', 'museums-culture']
      return listings.filter(l => placesCats.includes(l.primaryCategory) || placesCats.includes(l.category))
    }

    // 2. Beaches
    if (cat === 'beaches') {
      return listings.filter(l => l.primaryCategory === 'beaches' || l.category === 'beaches')
    }

    // 3. Food & Dining: Famous Mangalorean Dishes, Seafood Specialities, Famous Snacks, Sweets & Desserts
    if (cat === 'food-and-dining' || cat === 'food' || cat === 'food-dining') {
      const foodCats = ['food', 'seafood-specialities', 'snacks', 'sweets-desserts', 'famous-mangalorean-dishes']
      return listings.filter(l => foodCats.includes(l.primaryCategory) || foodCats.includes(l.category) || l.secondaryCategories?.some(c => foodCats.includes(c)))
    }

    // 4. Temples & Churches: Temples, Churches, Mosques & Dargahs
    if (cat === 'temples-and-churches' || cat === 'temples-churches' || cat === 'religious-places' || cat === 'spiritual-places' || cat === 'temples') {
      const spiritualCats = ['temples', 'churches', 'mosques-dargahs']
      return listings.filter(l => spiritualCats.includes(l.primaryCategory) || spiritualCats.includes(l.category))
    }

    // 5. Culture & Heritage: Heritage & Historic, Museums & Culture, Culture & Festivals
    if (cat === 'culture-and-heritage' || cat === 'culture-heritage' || cat === 'culture') {
      const cultureCats = ['heritage-historic', 'museums-culture', 'culture-festivals']
      return listings.filter(l => cultureCats.includes(l.primaryCategory) || cultureCats.includes(l.category))
    }

    // 6. Shopping & Malls: Shopping & Markets, Shopping & Malls
    if (cat === 'shopping-and-malls' || cat === 'shopping-malls' || cat === 'shopping') {
      const shoppingCats = ['shopping-markets', 'malls']
      return listings.filter(l => shoppingCats.includes(l.primaryCategory) || shoppingCats.includes(l.category))
    }

    // 7. Transport
    if (cat === 'transport' || cat === 'local-transportation') {
      const transportCats = ['transport', 'bus-stands', 'bus-routes', 'railway', 'airport', 'ports-ferry', 'parking']
      return listings.filter(l => transportCats.includes(l.primaryCategory) || transportCats.includes(l.category))
    }

    // 8. Healthcare
    if (cat === 'healthcare' || cat === 'hospitals' || cat === 'hospitals-and-healthcare') {
      return listings.filter(l => l.primaryCategory === 'healthcare' || l.category === 'healthcare')
    }

    // 9. Stay & Hotels
    if (cat === 'stay-and-hotels' || cat === 'stay-hotels' || cat === 'hotels-stays' || cat === 'accommodation' || cat === 'stay') {
      return listings.filter(l => l.primaryCategory === 'hotels-stays' || l.category === 'hotels-stays')
    }

    // Direct tab matching or fallback
    return listings.filter((l) => {
      if (l.primaryCategory === cat || l.category === cat) return true
      if (l.secondaryCategories && l.secondaryCategories.includes(cat)) return true
      if (l.categories && l.categories.includes(cat)) return true
      if (l.tags && l.tags.some(t => t.toLowerCase() === cat || t.toLowerCase().includes(cat))) return true
      return false
    })
  },

  // Filter listings by subcategory, locality, taluk, search and sorting
  filterListings: ({ categorySlug, subcategory, locality, taluk, searchQuery, sortBy }) => {
    let result = (categorySlug === 'all' || !categorySlug)
      ? exploreMangaloreService.getListings().filter(l => l.isPublished !== false)
      : exploreMangaloreService.getListingsByCategory(categorySlug)

    // Filter by Taluk
    if (taluk && taluk !== 'all') {
      result = result.filter(item =>
        item.taluk && item.taluk.toLowerCase() === taluk.toLowerCase()
      )
    }

    // Filter by Locality
    if (locality && locality !== 'all') {
      result = result.filter(item =>
        item.locality && item.locality.toLowerCase().includes(locality.toLowerCase())
      )
    }

    // Filter by Subcategory / Filter Chip
    if (subcategory && subcategory !== 'all') {
      const subClean = subcategory.toLowerCase()
      const subWords = subClean
        .replace(/[^a-z0-9\s]/g, ' ')
        .split(/\s+/)
        .filter(w => w.length > 2 && w !== 'beaches' && w !== 'places' && w !== 'and' && w !== 'tours')

      result = result.filter(item => {
        const prim = (item.primaryCategory || '').toLowerCase()
        const catName = (item.category || '').toLowerCase()
        const subCat = (item.subCategory || '').toLowerCase()
        const badge = (item.badge || '').toLowerCase()
        const tags = (item.tags || []).map(t => t.toLowerCase())
        const fTags = (item.featureTags || []).map(t => t.toLowerCase())
        const desc = (item.shortDesc || item.description || '').toLowerCase()
        const name = (item.name || '').toLowerCase()

        // Match primary or subcategory directly
        if (prim && (prim.includes(subClean) || subClean.includes(prim))) return true
        if (catName && (catName.includes(subClean) || subClean.includes(catName))) return true
        if (subCat && (subCat.includes(subClean) || subClean.includes(subCat))) return true

        // Match badge (e.g. 'Popular' matches 'Popular Beaches', 'Surfing' matches 'Surfing & Water Sports')
        if (badge && (badge.includes(subClean) || subClean.includes(badge))) return true
        if (subWords.some(w => prim.includes(w) || catName.includes(w) || subCat.includes(w) || badge.includes(w) || tags.some(t => t.includes(w)) || fTags.some(t => t.includes(w)))) return true
        if (subWords.some(w => desc.includes(w) || name.includes(w))) return true
        return false
      })
    }

    // Search query
    if (searchQuery && searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim()
      result = result.filter(item =>
        (item.name && item.name.toLowerCase().includes(q)) ||
        (item.locality && item.locality.toLowerCase().includes(q)) ||
        (item.taluk && item.taluk.toLowerCase().includes(q)) ||
        (item.shortDesc && item.shortDesc.toLowerCase().includes(q)) ||
        (item.description && item.description.toLowerCase().includes(q)) ||
        (item.address && item.address.toLowerCase().includes(q)) ||
        (item.tags && item.tags.some(t => t.toLowerCase().includes(q)))
      )
    }

    // Sorting
    if (sortBy === 'popular' || sortBy === 'rating') {
      result.sort((a, b) => (b.rating || 4.8) - (a.rating || 4.8) || (b.reviewsCount || 0) - (a.reviewsCount || 0))
    } else if (sortBy === 'reviews') {
      result.sort((a, b) => (b.reviewsCount || 0) - (a.reviewsCount || 0))
    } else if (sortBy === 'name') {
      result.sort((a, b) => a.name.localeCompare(b.name))
    }

    return result
  },

  addListing: (listingData) => {
    const listings = exploreMangaloreService.getListings()
    const newListing = {
      ...listingData,
      id: listingData.id || `listing-${Date.now()}`,
      slug: listingData.slug || listingData.name.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
      rating: listingData.rating || 4.8,
      reviewsCount: listingData.reviewsCount || 1,
      isVerified: listingData.isVerified ?? true,
      published: listingData.published ?? true,
      categories: listingData.categories || [listingData.category]
    }
    const updated = [newListing, ...listings]
    setStored(STORAGE_KEYS.LISTINGS, updated)
    return newListing
  },

  updateListing: (id, updates) => {
    const listings = exploreMangaloreService.getListings()
    const updated = listings.map((l) => (l.id === id || l.slug === id ? { ...l, ...updates } : l))
    setStored(STORAGE_KEYS.LISTINGS, updated)
    return updated.find((l) => l.id === id || l.slug === id)
  },

  deleteListing: (id) => {
    const listings = exploreMangaloreService.getListings()
    const updated = listings.filter((l) => l.id !== id && l.slug !== id)
    setStored(STORAGE_KEYS.LISTINGS, updated)
    return true
  },

  // Cuisine & Dishes
  getDishes: () => getStored(STORAGE_KEYS.DISHES, SEED_DISHES),

  getDishBySlug: (slug) => {
    const dishes = exploreMangaloreService.getDishes()
    return dishes.find((d) => d.slug === slug || d.id === slug) || null
  },

  getDishesByCategory: (catKey) => {
    const dishes = exploreMangaloreService.getDishes()
    if (!catKey || catKey === 'all') return dishes
    return dishes.filter((d) => d.category === catKey)
  },

  addDish: (dishData) => {
    const dishes = exploreMangaloreService.getDishes()
    const newDish = {
      ...dishData,
      id: dishData.slug || `dish-${Date.now()}`,
      slug: dishData.slug || dishData.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')
    }
    const updated = [newDish, ...dishes]
    setStored(STORAGE_KEYS.DISHES, updated)
    return newDish
  },

  // City Bus Routes
  getBusRoutes: () => getStored(STORAGE_KEYS.BUS_ROUTES, SEED_BUS_ROUTES),

  getBusRouteBySlug: (slug) => {
    const routes = exploreMangaloreService.getBusRoutes()
    return routes.find((r) => r.slug === slug || r.id === slug || r.routeNumber === slug) || null
  },

  findBusRoutes: (origin, destination) => {
    const routes = exploreMangaloreService.getBusRoutes()
    if (!origin && !destination) return routes
    return routes.filter((r) => {
      const matchOrigin = !origin || r.origin.toLowerCase().includes(origin.toLowerCase()) ||
        r.routeStops.some(s => s.name.toLowerCase().includes(origin.toLowerCase()))
      const matchDest = !destination || r.destination.toLowerCase().includes(destination.toLowerCase()) ||
        r.routeStops.some(s => s.name.toLowerCase().includes(destination.toLowerCase()))
      return matchOrigin && matchDest
    })
  },

  addBusRoute: (routeData) => {
    const routes = exploreMangaloreService.getBusRoutes()
    const newRoute = {
      ...routeData,
      id: routeData.slug || `route-${Date.now()}`,
      slug: routeData.slug || `route-${routeData.routeNumber.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`
    }
    const updated = [newRoute, ...routes]
    setStored(STORAGE_KEYS.BUS_ROUTES, updated)
    return newRoute
  },

  // Events & Festivals
  getEvents: () => getStored(STORAGE_KEYS.EVENTS, SEED_EVENTS),

  getEventBySlug: (slug) => {
    const events = exploreMangaloreService.getEvents()
    return events.find((e) => e.slug === slug || e.id === slug) || null
  },

  addEvent: (eventData) => {
    const events = exploreMangaloreService.getEvents()
    const newEvent = {
      ...eventData,
      id: eventData.slug || `event-${Date.now()}`,
      slug: eventData.slug || eventData.title.toLowerCase().replace(/[^a-z0-9]+/g, '-')
    }
    const updated = [newEvent, ...events]
    setStored(STORAGE_KEYS.EVENTS, updated)
    return newEvent
  },

  // Interests
  getInterests: () => INTEREST_CATEGORIES,

  getInterestBySlug: (slug) => getInterestCategoryBySlug(slug),

  getInterestListings: (slug) => getInterestItemsBySlug(slug),

  // ── Unified City Directory Search (Across Categories, Listings, Dishes, Routes & Services) ──
  searchAll: (rawQuery) => {
    if (!rawQuery || !rawQuery.trim()) return { places: [], dishes: [], routes: [], categories: [], total: 0 }

    // Normalize spellings: Mangalore / Mangaluru / Kudla
    let query = rawQuery.toLowerCase().trim()
      .replace(/\bmangaluru\b/g, 'mangalore')
      .replace(/\bkudla\b/g, 'mangalore')

    const listings = exploreMangaloreService.getListings().filter(l => l.published)
    const dishes = exploreMangaloreService.getDishes()
    const routes = exploreMangaloreService.getBusRoutes()
    const categories = exploreMangaloreService.getCategories()

    const places = listings.filter((l) =>
      l.name.toLowerCase().includes(query) ||
      (l.locality && l.locality.toLowerCase().includes(query)) ||
      (l.categoryTitle && l.categoryTitle.toLowerCase().includes(query)) ||
      (l.subcategories && l.subcategories.some((s) => s.toLowerCase().includes(query))) ||
      (l.alternateNames && l.alternateNames.some((n) => n.toLowerCase().includes(query)))
    )

    const matchedDishes = dishes.filter((d) =>
      d.name.toLowerCase().includes(query) ||
      (d.kannadaName && d.kannadaName.toLowerCase().includes(query)) ||
      (d.tagline && d.tagline.toLowerCase().includes(query)) ||
      (d.cuisineTradition && d.cuisineTradition.toLowerCase().includes(query))
    )

    const matchedRoutes = routes.filter((r) =>
      r.routeNumber.toLowerCase().includes(query) ||
      r.name.toLowerCase().includes(query) ||
      r.origin.toLowerCase().includes(query) ||
      r.destination.toLowerCase().includes(query) ||
      r.routeStops.some((s) => s.name.toLowerCase().includes(query))
    )

    const matchedCategories = categories.filter((c) =>
      c.title.toLowerCase().includes(query) ||
      c.tagline.toLowerCase().includes(query) ||
      (c.subcategories && c.subcategories.some(s => s.toLowerCase().includes(query)))
    )

    return {
      places,
      dishes: matchedDishes,
      routes: matchedRoutes,
      categories: matchedCategories,
      total: places.length + matchedDishes.length + matchedRoutes.length + matchedCategories.length
    }
  },

  // Dynamic Autocomplete Suggestions Grouped by Category
  getAutocompleteSuggestions: (rawQuery) => {
    if (!rawQuery || rawQuery.trim().length < 2) return []

    const q = rawQuery.toLowerCase().trim()
      .replace(/\bmangaluru\b/g, 'mangalore')
      .replace(/\bkudla\b/g, 'mangalore')

    const suggestions = []

    // 1. Categories
    const cats = exploreMangaloreService.getCategories()
    cats.forEach(c => {
      if (c.title.toLowerCase().includes(q)) {
        suggestions.push({
          type: 'category',
          categoryGroup: 'Categories',
          title: c.title,
          subtitle: `${c.subcategories?.length || 5} Subcategories & Local Listings`,
          url: `/explore-mangalore/category/${c.slug}`
        })
      }
    })

    // 2. Places & Attractions
    const listings = exploreMangaloreService.getListings().filter(l => l.published !== false)
    listings.forEach(l => {
      if (l.name.toLowerCase().includes(q) || (l.locality && l.locality.toLowerCase().includes(q))) {
        suggestions.push({
          type: 'place',
          categoryGroup: 'Places & Attractions',
          title: l.name,
          subtitle: `${l.categoryTitle} • ${l.locality}`,
          url: `/explore-mangalore/place/${l.slug}`
        })
      }
    })

    // 3. Cuisine & Dishes
    const dishes = exploreMangaloreService.getDishes()
    dishes.forEach(d => {
      if (d.name.toLowerCase().includes(q) || (d.kannadaName && d.kannadaName.includes(q))) {
        suggestions.push({
          type: 'food',
          categoryGroup: 'Mangalorean Cuisine',
          title: d.name,
          subtitle: `${d.classification} • ${d.tagline}`,
          url: `/explore-mangalore/food/${d.slug}`
        })
      }
    })

    // 4. City Bus Routes
    const routes = exploreMangaloreService.getBusRoutes()
    routes.forEach(r => {
      if (r.routeNumber.toLowerCase().includes(q) || r.name.toLowerCase().includes(q) || r.destination.toLowerCase().includes(q)) {
        suggestions.push({
          type: 'route',
          categoryGroup: 'City Bus Routes',
          title: `Route ${r.routeNumber}: ${r.origin} ➔ ${r.destination}`,
          subtitle: `${r.frequency} • Approx fare ${r.approxFare}`,
          url: `/explore-mangalore/transport/bus-routes/${r.slug}`
        })
      }
    })

    return suggestions.slice(0, 8)
  },

  // Community Submissions (Moderation Queue)
  getSubmissions: () => getStored(STORAGE_KEYS.CONTRIBUTIONS, []),

  addSubmission: (formData) => {
    const list = exploreMangaloreService.getSubmissions()
    const newSub = {
      ...formData,
      id: `contrib-${Date.now()}`,
      status: 'pending',
      submittedAt: new Date().toISOString()
    }
    const updated = [newSub, ...list]
    setStored(STORAGE_KEYS.CONTRIBUTIONS, updated)
    return newSub
  },

  approveSubmission: (id) => {
    const submissions = exploreMangaloreService.getSubmissions()
    const target = submissions.find((s) => s.id === id)
    if (!target) return null

    // If it is a new place, add it as a published listing
    if (target.postType === 'place' || !target.postType) {
      exploreMangaloreService.addListing({
        name: target.placeName || target.title,
        category: target.category || 'places-to-visit',
        locality: target.locality || 'Mangalore',
        address: target.address || target.locality,
        description: target.description,
        overview: target.description,
        priceLevel: target.priceLevel || 'Free Entry',
        timings: target.timings || null,
        image: target.image || null,
        facilities: target.facilities ? target.facilities.split(',').map(f => f.trim()) : [],
        isVerified: false,
        published: true
      })
    } else if (target.postType === 'food') {
      exploreMangaloreService.addDish({
        name: target.dishName || target.title,
        tagline: target.tagline || 'Community Recommended Specialty',
        category: target.category || 'breakfast',
        classification: target.classification || 'Vegetarian',
        description: target.description,
        image: target.image || dishNeerDosaImg
      })
    } else if (target.postType === 'bus-route') {
      exploreMangaloreService.addBusRoute({
        routeNumber: target.routeNumber || 'Custom',
        name: `Route ${target.routeNumber}: ${target.origin} to ${target.destination}`,
        origin: target.origin || 'State Bank',
        destination: target.destination || 'Mangalore',
        frequency: target.frequency || 'Every 10 mins',
        firstBus: target.firstBus || '6:00 AM',
        lastBus: target.lastBus || '9:30 PM',
        approxFare: target.approxFare || '₹15 – ₹30',
        routeStops: (target.stops || '').split(',').map(s => ({ name: s.trim(), isMajor: false }))
      })
    }

    const updated = submissions.map((s) => (s.id === id ? { ...s, status: 'approved' } : s))
    setStored(STORAGE_KEYS.CONTRIBUTIONS, updated)
    return target
  },

  rejectSubmission: (id) => {
    const submissions = exploreMangaloreService.getSubmissions()
    const updated = submissions.map((s) => (s.id === id ? { ...s, status: 'rejected' } : s))
    setStored(STORAGE_KEYS.CONTRIBUTIONS, updated)
  },

  // Suggest a Correction Queue
  getCorrections: () => getStored(STORAGE_KEYS.CORRECTIONS, []),

  addCorrection: (correctionData) => {
    const list = exploreMangaloreService.getCorrections()
    const newCorr = {
      ...correctionData,
      id: `corr-${Date.now()}`,
      status: 'pending',
      refNumber: `COR-${Math.floor(100000 + Math.random() * 900000)}`,
      submittedAt: new Date().toISOString()
    }
    const updated = [newCorr, ...list]
    setStored(STORAGE_KEYS.CORRECTIONS, updated)
    return newCorr
  },

  approveCorrection: (id) => {
    const list = exploreMangaloreService.getCorrections()
    const target = list.find((c) => c.id === id)
    if (!target) return null

    // Apply proposed text to the listing if specified
    if (target.listingId && target.field) {
      exploreMangaloreService.updateListing(target.listingId, {
        [target.field]: target.proposedText
      })
    }

    const updated = list.map((c) => (c.id === id ? { ...c, status: 'approved' } : c))
    setStored(STORAGE_KEYS.CORRECTIONS, updated)
    return target
  },

  rejectCorrection: (id) => {
    const list = exploreMangaloreService.getCorrections()
    const updated = list.map((c) => (c.id === id ? { ...c, status: 'rejected' } : c))
    setStored(STORAGE_KEYS.CORRECTIONS, updated)
  },

  // Genuine Star Reviews & Ratings
  getReviewsForListing: (listingId) => {
    const all = getStored(STORAGE_KEYS.REVIEWS, [
      {
        id: 'rev-1',
        listingId: 'panambur-beach',
        name: 'Gautham Pai',
        rating: 5,
        comment: 'Cleanest public beach in Karnataka. Lifeguards are vigilant and camel rides at sunset are unforgettable.',
        date: '2 days ago'
      },
      {
        id: 'rev-2',
        listingId: 'kudroli-gokarnanatheshwara',
        name: 'Archana Shenoy',
        rating: 5,
        comment: 'The Dasara lighting is otherworldly! Peaceful sanctum and delicious temple prasad.',
        date: '1 week ago'
      }
    ])
    return all.filter((r) => r.listingId === listingId)
  },

  addReview: (reviewData) => {
    const all = getStored(STORAGE_KEYS.REVIEWS, [])
    const newRev = {
      ...reviewData,
      id: `rev-${Date.now()}`,
      date: 'Just now'
    }
    const updated = [newRev, ...all]
    setStored(STORAGE_KEYS.REVIEWS, updated)
    return newRev
  },

  // Favourites
  getFavourites: () => getStored(STORAGE_KEYS.FAVOURITES, []),

  toggleFavourite: (listingId) => {
    const current = exploreMangaloreService.getFavourites()
    let updated
    if (current.includes(listingId)) {
      updated = current.filter((id) => id !== listingId)
    } else {
      updated = [...current, listingId]
    }
    setStored(STORAGE_KEYS.FAVOURITES, updated)
    return updated
  }
}
