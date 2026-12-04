// Centralized Data Schema for Customize Your Package Wizard
// Supporting authentic photography, flexible options, durations, budgets, and vehicles

import mangalorePanamburImg from '../assets/real_panambur_beach.jpg'
import udupiMalpeImg from '../assets/nearby/udupi-malpe.webp'
import coorgRajasSeatImg from '../assets/nearby/coorg-rajas-seat-alt.webp'
import gokarnaOmBeachImg from '../assets/nearby/gokarna-om-beach.jpg'
import chikmagalurMullayanagiriImg from '../assets/nearby/chikmagalur-mullayanagiri.jpg'
import murudeshwarStatueImg from '../assets/nearby/murudeshwar-statue.webp'
import bekalFortImg from '../assets/bekal-fort.jpg'
import agumbeBarkanaImg from '../assets/nearby/agumbe-barkana.jpg'
import dharmasthalaTempleImg from '../assets/real_dharmasthala_temple.jpg'
import kukkeTempleImg from '../assets/real_kukke_temple.jpg'
import manjarabadFortImg from '../assets/verified/manjarabad-fort.jpg'
import mysorePalaceImg from '../assets/verified/mysore-palace.jpg'

export const plannerDestinations = [
  // Primary 6 Featured Destinations
  {
    id: 'mangalore',
    name: 'Mangalore',
    tagline: 'Coastal Beaches, Historic Port & Cuisine',
    image: mangalorePanamburImg,
    imageAlt: 'Pristine coastal beach in Mangalore with coconut palms',
    isPrimary: true
  },
  {
    id: 'udupi',
    name: 'Udupi',
    tagline: 'Sri Krishna Matha & St. Mary’s Islands',
    image: udupiMalpeImg,
    imageAlt: 'Malpe beach and coastal waters in Udupi',
    isPrimary: true
  },
  {
    id: 'coorg',
    name: 'Coorg',
    tagline: 'Misty Mountains & Coffee Plantations',
    image: coorgRajasSeatImg,
    imageAlt: 'Rolling green mist-covered hills in Coorg',
    isPrimary: true
  },
  {
    id: 'gokarna',
    name: 'Gokarna',
    tagline: 'Om Beach, Cliff Treks & Ancient Shrines',
    image: gokarnaOmBeachImg,
    imageAlt: 'Curving coastline and cliffs of Gokarna',
    isPrimary: true
  },
  {
    id: 'chikmagalur',
    name: 'Chikmagalur',
    tagline: 'Mullayanagiri Peak & Tea Valleys',
    image: chikmagalurMullayanagiriImg,
    imageAlt: 'Lush green tea and coffee slopes in Chikmagalur',
    isPrimary: true
  },
  {
    id: 'murudeshwar',
    name: 'Murudeshwar',
    tagline: 'Epic Shiva Statue & Coastal Gopuram',
    image: murudeshwarStatueImg,
    imageAlt: 'Majestic Lord Shiva statue overlooking the Arabian Sea in Murudeshwar',
    isPrimary: true
  },

  // Additional Supported Destinations
  {
    id: 'bekal',
    name: 'Bekal',
    tagline: 'Seaside Fortress Ramparts & Golden Beach',
    image: bekalFortImg,
    imageAlt: 'Historic Bekal Fort ramparts and watchtower',
    isPrimary: false
  },
  {
    id: 'agumbe',
    name: 'Agumbe',
    tagline: 'Rainforest Canopy & Cascading Waterfalls',
    image: agumbeBarkanaImg,
    imageAlt: 'Western Ghats waterfall cascade in Agumbe',
    isPrimary: false
  },
  {
    id: 'dharmasthala',
    name: 'Dharmasthala',
    tagline: 'Sacred Manjunatha Temple & Netravati River',
    image: dharmasthalaTempleImg,
    imageAlt: 'Traditional South Indian pilgrimage shrine',
    isPrimary: false
  },
  {
    id: 'kukke-subrahmanya',
    name: 'Kukke Subrahmanya',
    tagline: 'Kumara Parvatha & Sacred Serpentine Shrine',
    image: kukkeTempleImg,
    imageAlt: 'Misty mountain foothills of Kumara Parvatha',
    isPrimary: false
  },
  {
    id: 'sakleshpur',
    name: 'Sakleshpur',
    tagline: 'Railway Bridge Treks & Cardamom Estates',
    image: manjarabadFortImg,
    imageAlt: 'Sunrise over misty mountain valleys in Sakleshpur',
    isPrimary: false
  },
  {
    id: 'mysore',
    name: 'Mysore',
    tagline: 'Royal Amba Vilas Palace & Heritage Silk',
    image: mysorePalaceImg,
    imageAlt: 'Heritage palace architecture and gardens',
    isPrimary: false
  }
]

export const durationOptions = [
  { id: '1-day', label: '1 Day' },
  { id: '2-3-days', label: '2–3 Days' },
  { id: '4-5-days', label: '4–5 Days' },
  { id: '6-7-days', label: '6–7 Days' },
  { id: '7-plus-days', label: 'More than 7 Days' },
  { id: 'flexible-duration', label: 'Flexible' }
]

export const groupOptions = [
  { id: 'solo', label: 'Solo Traveller', icon: 'User' },
  { id: 'couple', label: 'Couple', icon: 'Heart' },
  { id: 'family', label: 'Family', icon: 'Users' },
  { id: 'friends', label: 'Friends', icon: 'Smile' },
  { id: 'group', label: 'Group', icon: 'Users2' },
  { id: 'corporate', label: 'Corporate / Educational', icon: 'Briefcase' }
]

export const interestOptions = [
  { id: 'beaches', label: 'Beaches', icon: 'Waves' },
  { id: 'hills', label: 'Hill Stations', icon: 'Mountain' },
  { id: 'temples', label: 'Temples & Spiritual', icon: 'Landmark' },
  { id: 'nature', label: 'Nature & Wildlife', icon: 'Leaf' },
  { id: 'adventure', label: 'Adventure Activities', icon: 'Compass' },
  { id: 'food', label: 'Local Food & Seafood', icon: 'Utensils' },
  { id: 'culture', label: 'Culture & Heritage', icon: 'Drama' },
  { id: 'relaxation', label: 'Relaxation & Wellness', icon: 'Sparkles' },
  { id: 'shopping', label: 'Shopping & Markets', icon: 'ShoppingBag' },
  { id: 'family', label: 'Family Experiences', icon: 'Smile' }
]

export const budgetOptions = [
  {
    id: 'budget',
    label: 'Budget-Friendly',
    subtext: 'Clean budget stays & shared/economy transit',
    estimate: '₹2,500 – ₹4,000 / day'
  },
  {
    id: 'standard',
    label: 'Standard Comfort',
    subtext: '3-star hotels & private AC sedan/SUV',
    estimate: '₹4,500 – ₹7,500 / day'
  },
  {
    id: 'premium',
    label: 'Premium Luxury',
    subtext: 'Boutique beachfront/plantation resorts & chauffeur',
    estimate: '₹8,000+ / day'
  },
  {
    id: 'flexible',
    label: 'Flexible Budget',
    subtext: 'Tailor itinerary to best value recommendations',
    estimate: 'Custom Quote'
  }
]

export const accommodationOptions = [
  { id: 'none', label: 'No Accommodation Required' },
  { id: 'budget-hotel', label: 'Budget Hotel' },
  { id: 'standard-hotel', label: 'Standard 3-Star Hotel' },
  { id: 'resort', label: 'Premium Resort / Villa' },
  { id: 'homestay', label: 'Heritage Homestay' },
  { id: 'help-choose-stay', label: 'Help Me Choose' }
]

export const transportationOptions = [
  { id: 'sedan', label: 'Cab / Private Sedan (Swift / Dzire)' },
  { id: 'suv', label: 'Premium SUV (Innova / Ertiga)' },
  { id: 'tempo', label: 'Tempo Traveller (12–18 Seater)' },
  { id: 'coach', label: 'Mini Coach / Group Bus' },
  { id: 'own', label: 'Own Transportation' },
  { id: 'help-choose-transit', label: 'Help Me Choose' }
]

export const pickupLocations = [
  'Mangalore (Airport / Station / City)',
  'Udupi / Manipal',
  'Bangalore / Bengaluru',
  'Mysore',
  'Goa (Madgaon / Airport)',
  'Other Pickup Location'
]
