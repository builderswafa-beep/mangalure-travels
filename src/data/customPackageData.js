// Centralized Data Schema for Customize Your Package Wizard
// Supporting authentic photography, flexible options, durations, budgets, and vehicles

export const plannerDestinations = [
  // Primary 6 Featured Destinations
  {
    id: 'mangalore',
    name: 'Mangalore',
    tagline: 'Coastal Beaches, Historic Port & Cuisine',
    image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=600&q=80&auto=format&fit=crop',
    imageAlt: 'Pristine coastal beach in Mangalore with coconut palms',
    isPrimary: true
  },
  {
    id: 'udupi',
    name: 'Udupi',
    tagline: 'Sri Krishna Matha & St. Mary’s Islands',
    image: 'https://images.unsplash.com/photo-1596176530529-78163a4f7af2?w=600&q=80&auto=format&fit=crop',
    imageAlt: 'Malpe beach and coastal waters in Udupi',
    isPrimary: true
  },
  {
    id: 'coorg',
    name: 'Coorg',
    tagline: 'Misty Mountains & Coffee Plantations',
    image: 'https://images.unsplash.com/photo-1501854140801-50d01698950b?w=600&q=80&auto=format&fit=crop',
    imageAlt: 'Rolling green mist-covered hills in Coorg',
    isPrimary: true
  },
  {
    id: 'gokarna',
    name: 'Gokarna',
    tagline: 'Om Beach, Cliff Treks & Ancient Shrines',
    image: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=600&q=80&auto=format&fit=crop',
    imageAlt: 'Curving coastline and cliffs of Gokarna',
    isPrimary: true
  },
  {
    id: 'chikmagalur',
    name: 'Chikmagalur',
    tagline: 'Mullayanagiri Peak & Tea Valleys',
    image: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=600&q=80&auto=format&fit=crop',
    imageAlt: 'Lush green tea and coffee slopes in Chikmagalur',
    isPrimary: true
  },
  {
    id: 'murudeshwar',
    name: 'Murudeshwar',
    tagline: 'Epic Shiva Statue & Coastal Gopuram',
    image: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=600&q=80&auto=format&fit=crop',
    imageAlt: 'Majestic Lord Shiva statue overlooking the Arabian Sea in Murudeshwar',
    isPrimary: true
  },

  // Additional Supported Destinations
  {
    id: 'bekal',
    name: 'Bekal',
    tagline: 'Seaside Fortress Ramparts & Golden Beach',
    image: '/src/assets/bekal-fort.jpg',
    imageAlt: 'Historic Bekal Fort ramparts and watchtower',
    isPrimary: false
  },
  {
    id: 'agumbe',
    name: 'Agumbe',
    tagline: 'Rainforest Canopy & Cascading Waterfalls',
    image: 'https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?w=600&q=80&auto=format&fit=crop',
    imageAlt: 'Western Ghats waterfall cascade in Agumbe',
    isPrimary: false
  },
  {
    id: 'dharmasthala',
    name: 'Dharmasthala',
    tagline: 'Sacred Manjunatha Temple & Netravati River',
    image: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=600&q=80&auto=format&fit=crop',
    imageAlt: 'Traditional South Indian pilgrimage shrine',
    isPrimary: false
  },
  {
    id: 'kukke-subrahmanya',
    name: 'Kukke Subrahmanya',
    tagline: 'Kumara Parvatha & Sacred Serpentine Shrine',
    image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=600&q=80&auto=format&fit=crop',
    imageAlt: 'Misty mountain foothills of Kumara Parvatha',
    isPrimary: false
  },
  {
    id: 'sakleshpur',
    name: 'Sakleshpur',
    tagline: 'Railway Bridge Treks & Cardamom Estates',
    image: 'https://images.unsplash.com/photo-1495616811223-4d98c6e9c869?w=600&q=80&auto=format&fit=crop',
    imageAlt: 'Sunrise over misty mountain valleys in Sakleshpur',
    isPrimary: false
  },
  {
    id: 'mysore',
    name: 'Mysore',
    tagline: 'Royal Amba Vilas Palace & Heritage Silk',
    image: 'https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?w=600&q=80&auto=format&fit=crop',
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
