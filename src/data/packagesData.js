// Centralized Data Source for Tour Packages — MangaloreTravells.com
// Full coverage of Mangalore, Udupi, Coorg, Chikmagalur, Gokarna, Murudeshwar, Dharmasthala, Kukke, Agumbe, Bekal & beyond.
import bekalFortImg from '../assets/bekal-fort.jpg'
import mangaloreLighthouseImg from '../assets/mangalore-lighthouse-bg.jpg'

// ── 01. HORIZONTAL CATEGORY NAVIGATION ──────────────────────────
export const packageCategories = [
  { id: 'all', label: 'All Packages', icon: 'LayoutGrid' },
  { id: 'beach-holidays', label: 'Beach Holidays', icon: 'Palmtree' },
  { id: 'hill-getaways', label: 'Hill Getaways', icon: 'Mountain' },
  { id: 'heritage-tours', label: 'Heritage Tours', icon: 'Landmark' },
  { id: 'pilgrimage-tours', label: 'Pilgrimage Tours', icon: 'Church' },
  { id: 'family-trips', label: 'Family Trips', icon: 'Users' },
  { id: 'couples-escapes', label: 'Couples Escapes', icon: 'Heart' },
  { id: 'adventure-tours', label: 'Adventure Tours', icon: 'Footprints' },
  { id: 'weekend-trips', label: 'Weekend Trips', icon: 'CalendarDays' },
]

// ── 02. COMPREHENSIVE PACKAGES INVENTORY ────────────────────────
export const packagesData = [
  {
    id: 1,
    title: 'Mangalore City Tour',
    category: 'beaches',
    categories: ['all', 'beach-holidays', 'family-trips', 'weekend-trips'],
    badge: 'City Tour',
    badgeIcon: 'Waves',
    duration: '1 Day',
    durationDays: 1,
    durationGroup: '1-day',
    destination: 'Mangalore',
    destinationsList: ['Mangalore'],
    price: 999,
    originalPrice: 1299,
    pricingUnit: '/ person',
    slug: 'mangalore-city-tour',
    image: mangaloreLighthouseImg,
    gallery: [
      mangaloreLighthouseImg,
      'https://images.unsplash.com/photo-1596176530529-78163a4f7af2?w=800&q=80&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=800&q=80&auto=format&fit=crop',
    ],
    description: 'Discover Mangalore’s scenic beaches, ancient heritage temples, historic landmarks and legendary local seafood in a day.',
    highlights: [
      'Panambur Beach Sea-Walk & Water Sports',
      'Ancient Kudroli Gokarnanatheshwara Temple',
      'Historic 1784 Sultan Battery Watchtower',
      'Authentic Kudla Coastal Food & Pabba’s Ice Cream'
    ],
    placesCovered: ['Panambur Beach', 'Tannirbhavi Tree Park', 'Kudroli Temple', 'Kadri Manjunath Temple', 'Sultan Battery', 'Car Street'],
    inclusions: ['AC Transportation', 'Sightseeing', 'Driver Allowance & Tolls', 'Pickup & Drop-off'],
    inclusionsDetailed: [
      { type: 'transfers', label: 'AC Sedan / SUV with Chauffeur' },
      { type: 'sightseeing', label: 'Complete Guided Sightseeing' },
      { type: 'meals', label: 'Complimentary Welcome Coastal Drink' },
      { type: 'pickup', label: 'Doorstep Pickup from Hotel/Station' },
    ],
    exclusions: ['Entry tickets to monument activities', 'Personal meals & snacks', 'GST 5%'],
    travelStyle: ['Leisure', 'Family Friendly', 'Solo Friendly'],
    hotelInfo: 'Day tour — optional luxury hotel stay add-on at Vivanta or Ocean Pearl from ₹3,500/night.',
    transportInfo: 'Private AC Dzire / Ertiga / Innova Crysta based on group size with experienced local driver.',
    itinerary: [
      {
        day: 1,
        title: 'Full Day Mangalore Exploration',
        activities: [
          '08:30 AM: Chauffeur pickup from your Mangalore hotel or Central Railway Station.',
          '09:15 AM: Visit the historic Kudroli Gokarnanatheshwara Temple and marvel at the grand Dravidian architecture.',
          '11:00 AM: Explore Kadri Manjunath Temple with ancient 10th-century bronze statues and perennial spring tanks.',
          '12:30 PM: Traditional coastal lunch at Hotel Narayana or Giri Manja’s (seafood / veg meals).',
          '02:30 PM: Visit Sultan Battery watchtower built by Tipu Sultan with scenic Gurupura estuary views.',
          '04:30 PM: Relax at Panambur Beach with sea walks, camel rides, and breathtaking sunset over the Arabian Sea.',
          '07:00 PM: Stop at the world-famous Pabba’s Ideal Ice Cream parlour before evening drop-off.'
        ]
      }
    ],
    faqs: [
      { q: 'Is pickup available from Mangalore Airport?', a: 'Yes, airport pickup can be arranged for a minimal surcharge of ₹300.' },
      { q: 'Can we customize the places visited?', a: 'Absolutely, you can adjust the temple or beach order as per your preference.' }
    ],
    isCustomizable: true,
    rating: 4.9,
    reviewsCount: 142,
    featured: true
  },
  {
    id: 2,
    title: 'Udupi Coastal Escape',
    category: 'beaches',
    categories: ['all', 'beach-holidays', 'family-trips', 'couples-escapes', 'weekend-trips'],
    badge: 'Beach Holiday',
    badgeIcon: 'Palmtree',
    duration: '2 Days / 1 Night',
    durationDays: 2,
    durationGroup: '2-days',
    destination: 'Udupi',
    destinationsList: ['Udupi', 'Malpe'],
    price: 1799,
    originalPrice: 2499,
    pricingUnit: '/ person',
    slug: 'udupi-coastal-escape',
    image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&q=80&auto=format&fit=crop',
    gallery: [
      'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&q=80&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=800&q=80&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?w=800&q=80&auto=format&fit=crop'
    ],
    description: 'Experience pristine golden beaches, sacred temple visits, volcanic columnar rock islands and coastal flavours at Udupi.',
    highlights: [
      'St. Mary’s Island Hexagonal Basalt Formations',
      'Sacred Sri Krishna Matha Temple Darshan',
      'Malpe Beach Sea-Walk & Water Adventures',
      'Kaup Black-and-White Historic Lighthouse'
    ],
    placesCovered: ['Sri Krishna Matha', 'Malpe Beach', 'St. Mary’s Island', 'Kaup Lighthouse', 'Delta Point Hangarkatte'],
    inclusions: ['Hotel Stay', 'AC Transportation', 'Breakfast', 'Sightseeing', 'Pickup & Drop-off'],
    inclusionsDetailed: [
      { type: 'stay', label: '1 Night 3-Star Beach / City Hotel' },
      { type: 'transfers', label: 'Private AC Vehicle for 2 Days' },
      { type: 'meals', label: 'Complimentary Buffet Breakfast' },
      { type: 'sightseeing', label: 'Ferry Assistance to St. Mary’s' },
    ],
    exclusions: ['Ferry tickets to St. Mary’s Island (₹300)', 'Lunches & dinners', 'Personal watersports'],
    travelStyle: ['Leisure', 'Couple Friendly', 'Family Friendly'],
    hotelInfo: 'Standard AC room at Paradise Isle Beach Resort or Udupi Central Hotel with private bath & Wi-Fi.',
    transportInfo: 'Private AC Sedan / Ertiga including toll fees, parking and interstate driver permits.',
    itinerary: [
      {
        day: 1,
        title: 'Mangalore to Udupi & Spiritual Heritage',
        activities: [
          '08:00 AM: Morning departure from Mangalore along NH 66 coastal highway.',
          '09:30 AM: Check-in at Udupi hotel and freshen up.',
          '10:30 AM: Holy darshan at the 13th-century Sri Krishna Matha through Kanakana Kindi window.',
          '01:00 PM: Relish traditional satvik Udupi meal served on fresh banana leaf at Mitra Samaj.',
          '03:30 PM: Visit Kaup Beach and climb the 1901 stone lighthouse for panoramic ocean views.',
          '06:30 PM: Sunset walk along Malpe Beach promenade with evening beach shacks.'
        ]
      },
      {
        day: 2,
        title: 'St. Mary’s Island & Delta Estuary',
        activities: [
          '08:00 AM: Coastal breakfast at hotel.',
          '09:00 AM: Ferry cruise from Malpe port to UNESCO geological monument St. Mary’s Island.',
          '12:30 PM: Return to mainland for delicious coastal seafood lunch at Fisherman’s Wharf.',
          '02:30 PM: Drive to Kodi Bengre Delta Point where Suvarna River gently meets the Arabian Sea.',
          '05:30 PM: Scenic return journey to Mangalore with sweet memories.'
        ]
      }
    ],
    faqs: [
      { q: 'Can we stay right on Malpe Beach?', a: 'Yes! Beachfront resort upgrade options are available during checkout.' },
      { q: 'Is St. Mary’s Island open during monsoon?', a: 'Boat services run from October through May, weather permitting.' }
    ],
    isCustomizable: true,
    rating: 4.8,
    reviewsCount: 98,
    featured: true
  },
  {
    id: 3,
    title: 'Coorg Getaway',
    category: 'hills',
    categories: ['all', 'hill-getaways', 'family-trips', 'couples-escapes', 'weekend-trips'],
    badge: 'Hill Retreat',
    badgeIcon: 'Mountain',
    duration: '3 Days / 2 Nights',
    durationDays: 3,
    durationGroup: '3-days',
    destination: 'Coorg',
    destinationsList: ['Coorg', 'Madikeri'],
    price: 2499,
    originalPrice: 3499,
    pricingUnit: '/ person',
    slug: 'coorg-getaway',
    image: 'https://images.unsplash.com/photo-1501854140801-50d01698950b?w=800&q=80&auto=format&fit=crop',
    gallery: [
      'https://images.unsplash.com/photo-1501854140801-50d01698950b?w=800&q=80&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=800&q=80&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=800&q=80&auto=format&fit=crop'
    ],
    description: 'A refreshing escape to Coorg with lush coffee plantations, cascading waterfalls, mist-covered peaks and Tibetan monasteries.',
    highlights: [
      'Emerald Arabica & Robusta Coffee Plantation Walk',
      'Roaring Abbey Falls Surrounded by Pepper Vines',
      'Raja’s Seat Sunset Point Overlooking Western Ghats',
      'Golden Temple Namdroling Tibetan Monastery'
    ],
    placesCovered: ['Madikeri Fort', 'Raja’s Seat', 'Abbey Falls', 'Dubare Elephant Camp', 'Namdroling Monastery', 'Talakaveri'],
    inclusions: ['Hotel Stay', 'AC Transportation', 'Breakfast', 'Sightseeing', 'Pickup & Drop-off'],
    inclusionsDetailed: [
      { type: 'stay', label: '2 Nights Premium Plantation Resort' },
      { type: 'transfers', label: 'Dedicated AC Vehicle from Mangalore' },
      { type: 'meals', label: 'Daily Breakfast & Coffee Estate Tour' },
      { type: 'sightseeing', label: 'All Entry Permits & Sightseeing' },
    ],
    exclusions: ['Dubare Elephant bathing/rafting fees', 'Lunches & dinners', 'Personal guide tips'],
    travelStyle: ['Leisure', 'Couple Friendly', 'Family Friendly', 'Nature'],
    hotelInfo: 'Coorg Heritage Resort / Coffee Country Estate Cottage with misty balcony views.',
    transportInfo: 'Comfortable AC vehicle with experienced ghat section driver.',
    itinerary: [
      {
        day: 1,
        title: 'Mangalore to Madikeri — Gateway to Coorg',
        activities: [
          '07:30 AM: Scenic uphill drive from Mangalore via Sampaje Ghats.',
          '11:00 AM: Arrive in Madikeri, check-in to your resort and enjoy a fresh brew of estate coffee.',
          '02:00 PM: Explore the 17th-century Madikeri Fort and palace museum.',
          '04:30 PM: Experience the golden mist sunset from Raja’s Seat with musical fountain show.'
        ]
      },
      {
        day: 2,
        title: 'Waterfalls, Elephants & Tibetan Splendour',
        activities: [
          '08:30 AM: Morning visit to Dubare Elephant Camp along Cauvery river banks.',
          '11:30 AM: Marvel at the Golden Temple at Bylakuppe Tibetan settlement.',
          '03:00 PM: Walk down the forest trail to witness the roaring Abbey Falls.'
        ]
      },
      {
        day: 3,
        title: 'Talakaveri Source & Return',
        activities: [
          '08:30 AM: Drive to Brahmagiri hills to visit Talakaveri, birthplace of holy river Cauvery.',
          '01:00 PM: Traditional Kodava lunch (Pandi curry / veg stew with Akki roti).',
          '03:00 PM: Afternoon return drive to Mangalore.'
        ]
      }
    ],
    faqs: [
      { q: 'Is river rafting included in Dubare?', a: 'River rafting can be added on spot depending on river water level (₹600/head).' },
      { q: 'What is the best time to visit Coorg?', a: 'October to May for pleasant cool weather; July to September for roaring waterfalls.' }
    ],
    isCustomizable: true,
    rating: 4.9,
    reviewsCount: 168,
    featured: true
  },
  {
    id: 4,
    title: 'Gokarna Beach Trail',
    category: 'beaches',
    categories: ['all', 'beach-holidays', 'couples-escapes', 'adventure-tours', 'weekend-trips'],
    badge: 'Beach Trail',
    badgeIcon: 'Waves',
    duration: '2 Days / 1 Night',
    durationDays: 2,
    durationGroup: '2-days',
    destination: 'Gokarna',
    destinationsList: ['Gokarna'],
    price: 1599,
    originalPrice: 2199,
    pricingUnit: '/ person',
    slug: 'gokarna-beach-trail',
    image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&q=80&auto=format&fit=crop',
    gallery: [
      'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&q=80&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=800&q=80&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1599661046289-e31897846e41?w=800&q=80&auto=format&fit=crop'
    ],
    description: 'A relaxed beach getaway to Gokarna’s scenic coastline, cliffside viewpoints, spiritual sanctuaries and hidden coves.',
    highlights: [
      'Scenic Om Beach Cliff Trek & Sunset Horizons',
      'Secluded Half Moon & Paradise Beach Shacks',
      'Mahabaleshwar Temple & Sacred Atmalinga',
      'Kudle Beach Bohemian Cafes by the Sea'
    ],
    placesCovered: ['Om Beach', 'Kudle Beach', 'Half Moon Beach', 'Paradise Beach', 'Mahabaleshwar Temple', 'Mirjan Fort'],
    inclusions: ['Hotel Stay', 'AC Transportation', 'Breakfast', 'Sightseeing', 'Pickup & Drop-off'],
    inclusionsDetailed: [
      { type: 'stay', label: '1 Night Cliffside Beach Cottage / Resort' },
      { type: 'transfers', label: 'AC Vehicle from Mangalore & Sightseeing' },
      { type: 'meals', label: 'Daily Breakfast at Resort' },
      { type: 'sightseeing', label: 'Beach Trekking & Fort Tour' },
    ],
    exclusions: ['Water sports at Om Beach', 'Lunch & dinner', 'Guide gratuities'],
    travelStyle: ['Leisure', 'Adventure', 'Couple Friendly', 'Solo Friendly'],
    hotelInfo: 'Beachside eco-cottage on Kudle Beach or Om Beach resort.',
    transportInfo: 'Private AC transport with door-to-door pickup.',
    itinerary: [
      {
        day: 1,
        title: 'Coastal Drive & Temple Sanctuaries',
        activities: [
          '07:00 AM: Drive north along the scenic coastal route to Gokarna.',
          '11:30 AM: Check-in at your seaside resort overlooking Kudle Beach.',
          '02:30 PM: Visit the ancient 4th-century Mahabaleshwar Temple housing the sacred Atmalinga.',
          '05:00 PM: Sunset cliff walk from Kudle Beach to Om Beach.'
        ]
      },
      {
        day: 2,
        title: 'Beach Trekking & Mirjan Fort',
        activities: [
          '08:00 AM: Leisure breakfast by the sea.',
          '09:00 AM: Guided boat ride or hike to Half Moon & Paradise beaches.',
          '01:00 PM: Wood-fired pizza and fresh juices at Namaste Cafe.',
          '03:00 PM: Explore the moss-covered laterite battlements of historic Mirjan Fort.',
          '05:00 PM: Return drive to Mangalore.'
        ]
      }
    ],
    faqs: [
      { q: 'Is the beach trek difficult?', a: 'The trek is moderate with well-marked trails suitable for beginners.' }
    ],
    isCustomizable: true,
    rating: 4.8,
    reviewsCount: 112,
    featured: true
  },
  {
    id: 5,
    title: 'Chikmagalur Retreat',
    category: 'hills',
    categories: ['all', 'hill-getaways', 'family-trips', 'couples-escapes', 'adventure-tours'],
    badge: 'Nature Retreat',
    badgeIcon: 'Mountain',
    duration: '3 Days / 2 Nights',
    durationDays: 3,
    durationGroup: '3-days',
    destination: 'Chikmagalur',
    destinationsList: ['Chikmagalur'],
    price: 2999,
    originalPrice: 3899,
    pricingUnit: '/ person',
    slug: 'chikmagalur-retreat',
    image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=800&q=80&auto=format&fit=crop',
    gallery: [
      'https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=800&q=80&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1501854140801-50d01698950b?w=800&q=80&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?w=800&q=80&auto=format&fit=crop'
    ],
    description: 'Unwind amidst coffee estates, misty hills, dramatic mountain peaks and beautiful viewpoints across Baba Budangiri.',
    highlights: [
      'Karnataka’s Highest Peak at Mullayanagiri (1,930 m)',
      'Scenic Baba Budangiri Holy Shrine & Manikyadhara',
      'Private Coffee Estate Tour with Tasting Session',
      'Hebbe Falls Jeep Safari Through Forest Canopies'
    ],
    placesCovered: ['Mullayanagiri', 'Baba Budangiri', 'Jhari Falls', 'Z Point Kemmangundi', 'Coffee Museum'],
    inclusions: ['Hotel Stay', 'AC Transportation', 'Breakfast', 'Sightseeing', 'Pickup & Drop-off'],
    inclusionsDetailed: [
      { type: 'stay', label: '2 Nights Premium Hill View Resort / Estate Homestay' },
      { type: 'transfers', label: 'Private AC Vehicle with Ghat Expert Driver' },
      { type: 'meals', label: 'Daily Breakfast & Unlimited Estate Coffee' },
      { type: 'sightseeing', label: 'Mullayanagiri & Jhari Falls Jeep Transfers' },
    ],
    exclusions: ['Off-road 4x4 Jeep fee to Hebbe Falls (₹500)', 'Personal dining', 'Guide tips'],
    travelStyle: ['Leisure', 'Adventure', 'Couple Friendly', 'Family Friendly'],
    hotelInfo: 'Serene mountain homestay or luxury coffee resort nestled inside deep Arabica plantations.',
    transportInfo: 'Private AC vehicle for all road travel, plus local 4x4 jeep arranged for rugged forest tracks.',
    itinerary: [
      {
        day: 1,
        title: 'Ascent to Coffee Country',
        activities: [
          '08:00 AM: Departure from Mangalore via Charmadi Ghats with panoramic waterfall views.',
          '12:30 PM: Check-in at your coffee estate stay in Chikmagalur.',
          '03:00 PM: Guided plantation walk explaining coffee bean processing and pepper harvesting.',
          '06:00 PM: Bonfire evening under starry skies.'
        ]
      },
      {
        day: 2,
        title: 'Mullayanagiri & Baba Budangiri Peak',
        activities: [
          '06:00 AM: Early morning drive to Mullayanagiri peak to walk above the sea of clouds.',
          '10:30 AM: Visit Baba Budangiri and Manikyadhara waterfalls.',
          '02:30 PM: Take a thrilling 4x4 jeep ride to Jhari (Buttermilk) Falls.',
          '05:30 PM: Visit the interactive Coffee Museum in Chikmagalur town.'
        ]
      },
      {
        day: 3,
        title: 'Kemmangundi & Return Journey',
        activities: [
          '09:00 AM: Explore the royal gardens of Kemmangundi and hike to Z Point.',
          '01:30 PM: Traditional Malnad lunch featuring fragrant Akki rottis and tender bamboo shoot curry.',
          '03:30 PM: Scenic return journey to Mangalore.'
        ]
      }
    ],
    faqs: [
      { q: 'Is 4x4 Jeep mandatory for Mullayanagiri?', a: 'Cars can reach until the base parking; from there, 400 stone steps lead to the temple summit.' }
    ],
    isCustomizable: true,
    rating: 4.9,
    reviewsCount: 135,
    featured: true
  },
  {
    id: 6,
    title: 'Murudeshwar Pilgrimage',
    category: 'heritage',
    categories: ['all', 'pilgrimage-tours', 'heritage-tours', 'family-trips', 'weekend-trips'],
    badge: 'Pilgrimage Tour',
    badgeIcon: 'Landmark',
    duration: '2 Days / 1 Night',
    durationDays: 2,
    durationGroup: '2-days',
    destination: 'Murudeshwar',
    destinationsList: ['Murudeshwar', 'Idagunji'],
    price: 1899,
    originalPrice: 2599,
    pricingUnit: '/ person',
    slug: 'murudeshwar-pilgrimage',
    image: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=800&q=80&auto=format&fit=crop',
    gallery: [
      'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=800&q=80&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?w=800&q=80&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&q=80&auto=format&fit=crop'
    ],
    description: 'A spiritual journey to the towering 123-ft coastal Shiva statue, 20-storey Raja Gopura and scenic Kanduka Hill.',
    highlights: [
      'World’s Second Tallest Shiva Statue Perched on Kanduka Hill',
      '20-Storey Raja Gopura with High-Speed Elevator to 18th Floor',
      'Idagunji Sri Maha Ganapathi Ancient Temple Darshan',
      'Maravanthe Beach Where Highway Runs Between Sea and River'
    ],
    placesCovered: ['Murudeshwar Temple', 'Raja Gopura Lift View', 'Murudeshwar Beach', 'Idagunji Ganapathi', 'Maravanthe Beach'],
    inclusions: ['Hotel Stay', 'AC Transportation', 'Breakfast', 'Sightseeing', 'Pickup & Drop-off'],
    inclusionsDetailed: [
      { type: 'stay', label: '1 Night Sea-Facing AC Room at RNS Residency' },
      { type: 'transfers', label: 'Private AC Vehicle for 2 Days' },
      { type: 'meals', label: 'Daily Breakfast at Sea Restaurant' },
      { type: 'sightseeing', label: 'Special Temple Darshan Assistance' },
    ],
    exclusions: ['Elevator ticket to Raja Gopura top (₹20)', 'Lunches & dinners', 'Watersports'],
    travelStyle: ['Pilgrimage', 'Family Friendly', 'Senior Citizen Friendly'],
    hotelInfo: 'Sea-facing AC room at RNS Residency or Naveen Beach Resort adjacent to temple.',
    transportInfo: 'Private AC vehicle with door-to-door pickup and scenic coastal driving.',
    itinerary: [
      {
        day: 1,
        title: 'Coastal Drive, Maravanthe & Murudeshwar',
        activities: [
          '07:30 AM: Departure from Mangalore along the pristine coastal highway.',
          '10:30 AM: Stop at Maravanthe Beach — stunning vista where Arabian sea sits on your left and Souparnika river on your right.',
          '12:30 PM: Arrive at Murudeshwar, check-in to your sea-facing hotel.',
          '04:00 PM: Visit the 123-ft colossal Shiva statue, underground museum cave with automated dioramas.',
          '05:30 PM: Take the high-speed elevator to the 18th floor of the 249-ft Raja Gopura for breathtaking 360° ocean views.',
          '07:00 PM: Evening Aarti at the sanctum sanctorum followed by sea breeze walk.'
        ]
      },
      {
        day: 2,
        title: 'Idagunji Ganesha & Scenic Return',
        activities: [
          '07:30 AM: Morning holy dip in the sea and darshan.',
          '09:00 AM: Coastal breakfast with fresh neer dosa and filter coffee.',
          '10:30 AM: Drive to Idagunji to visit the celebrated 1,500-year-old standing idol of Lord Ganesha.',
          '01:30 PM: Traditional lunch at Bhatkal or Kundapura.',
          '05:30 PM: Drop-off back in Mangalore.'
        ]
      }
    ],
    faqs: [
      { q: 'Is the temple accessible for senior citizens?', a: 'Yes, ramps and elevators make the temple and tower fully accessible for elderly visitors.' }
    ],
    isCustomizable: true,
    rating: 4.9,
    reviewsCount: 154,
    featured: true
  },
  {
    id: 7,
    title: 'Dharmasthala & Kukke Spiritual Circuit',
    category: 'heritage',
    categories: ['all', 'pilgrimage-tours', 'heritage-tours', 'family-trips'],
    badge: 'Spiritual Circuit',
    badgeIcon: 'Landmark',
    duration: '2 Days / 1 Night',
    durationDays: 2,
    durationGroup: '2-days',
    destination: 'Dharmasthala',
    destinationsList: ['Dharmasthala', 'Kukke Subramanya'],
    price: 1699,
    originalPrice: 2299,
    pricingUnit: '/ person',
    slug: 'dharmasthala-kukke-spiritual-circuit',
    image: 'https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?w=800&q=80&auto=format&fit=crop',
    gallery: [
      'https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?w=800&q=80&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=800&q=80&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=800&q=80&auto=format&fit=crop'
    ],
    description: 'An authentic spiritual pilgrimage to the revered temples of Lord Manjunatha at Dharmasthala and Lord Subramanya at Kukke.',
    highlights: [
      'Sri Manjunatha Swamy Temple Special Darshan',
      '39-ft Monolithic Lord Bahubali Statue atop Ratnagiri Hill',
      'Manjusha Vintage Car Museum & Heritage Artifacts',
      'Kukke Subramanya Temple Nestled at Kumara Parvatha Foothills'
    ],
    placesCovered: ['Dharmasthala Temple', 'Ratnagiri Bahubali', 'Manjusha Museum', 'Netravati River', 'Kukke Subramanya', 'Adi Subramanya'],
    inclusions: ['Hotel Stay', 'AC Transportation', 'Breakfast', 'Sightseeing', 'Pickup & Drop-off'],
    inclusionsDetailed: [
      { type: 'stay', label: '1 Night AC Hotel at Dharmasthala / Kukke' },
      { type: 'transfers', label: 'Private AC Chauffeur Vehicle' },
      { type: 'meals', label: 'Daily Breakfast & Free Temple Annadana Meals' },
      { type: 'sightseeing', label: 'Complete Spiritual Circuit Guidance' },
    ],
    exclusions: ['Special pooja / seva tickets', 'Personal items', 'Gratuities'],
    travelStyle: ['Pilgrimage', 'Family Friendly', 'Senior Citizen Friendly'],
    hotelInfo: 'Comfortable AC hotel near the temple precinct.',
    transportInfo: 'Dedicated AC car with polite driver familiar with temple darshan timings.',
    itinerary: [
      {
        day: 1,
        title: 'Mangalore to Dharmasthala',
        activities: [
          '07:30 AM: Drive inland towards the lush foothills of Belthangady.',
          '09:30 AM: Holy snana at Netravati river bathing ghats.',
          '10:30 AM: Sri Manjunatha Swamy temple darshan followed by temple Annapoorna Annadana meal.',
          '03:00 PM: Climb or drive up Ratnagiri Hill to view the 39-ft single-stone Bahubali statue.',
          '05:00 PM: Tour the fascinating Manjusha Museum of vintage cars and clock collections.'
        ]
      },
      {
        day: 2,
        title: 'Kukke Subramanya & Foothill Serenity',
        activities: [
          '07:30 AM: Drive through scenic forest canopy to Kukke Subramanya.',
          '09:00 AM: Holy dip in Kumaradhara river and darshan of Lord Subramanya.',
          '11:30 AM: Visit Adi Subramanya shrine and Biladwara cave.',
          '02:30 PM: Relaxing journey back to Mangalore.'
        ]
      }
    ],
    faqs: [
      { q: 'Is there a dress code for the temples?', a: 'Yes: men are required to remove shirts before entering the inner sanctum; women wear traditional Indian attire.' }
    ],
    isCustomizable: true,
    rating: 4.9,
    reviewsCount: 187,
    featured: false
  },
  {
    id: 8,
    title: 'Agumbe Rainforest & Sunset Tour',
    category: 'nature',
    categories: ['all', 'adventure-tours', 'hill-getaways', 'weekend-trips'],
    badge: 'Rainforest Trail',
    badgeIcon: 'Leaf',
    duration: '2 Days / 1 Night',
    durationDays: 2,
    durationGroup: '2-days',
    destination: 'Agumbe',
    destinationsList: ['Agumbe', 'Western Ghats'],
    price: 1899,
    originalPrice: 2499,
    pricingUnit: '/ person',
    slug: 'agumbe-rainforest-sunset-tour',
    image: 'https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?w=800&q=80&auto=format&fit=crop',
    gallery: [
      'https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?w=800&q=80&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=800&q=80&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=800&q=80&auto=format&fit=crop'
    ],
    description: 'Cherrapunji of the South — dense tropical canopy, Onake Abbi and Barkana waterfalls, and legendary sunset viewpoints.',
    highlights: [
      'Dense Canopy Walk in the King Cobra Capital of India',
      'Onake Abbi & Barkana Spectacular Forest Waterfalls',
      'Sunset Point Overlooking Arabian Sea and Malnad Plains',
      'Heritage Doddamane Homestay (Malgudi Days Fame)'
    ],
    placesCovered: ['Agumbe Sunset Point', 'Barkana Falls', 'Onake Abbi', 'Kavaledurga Fort', 'Agumbe Rainforest Research Station'],
    inclusions: ['Hotel Stay', 'AC Transportation', 'Breakfast', 'Sightseeing', 'Pickup & Drop-off'],
    inclusionsDetailed: [
      { type: 'stay', label: '1 Night Eco Resort / Heritage Homestay' },
      { type: 'transfers', label: 'Private AC Vehicle for 2 Days' },
      { type: 'meals', label: 'Authentic Malnad Vegetarian Meals' },
      { type: 'sightseeing', label: 'Forest Entry & Waterfall Trekking' },
    ],
    exclusions: ['Forest department camera permits', 'Personal snacks'],
    travelStyle: ['Adventure', 'Nature', 'Solo Friendly', 'Photography'],
    hotelInfo: 'Authentic 120-year-old Malnad courtyard homestay or eco-resort in the rainforest.',
    transportInfo: 'Private AC SUV / Ertiga equipped for winding ghat sections.',
    itinerary: [
      {
        day: 1,
        title: 'Journey to the Rainforest Canopy',
        activities: [
          '07:30 AM: Uphill drive via Hebri into dense Western Ghats rainforest.',
          '10:30 AM: Arrive in Agumbe and check-in to heritage Doddamane.',
          '02:30 PM: Trek through untouched rainforest trails to Onake Abbi Falls.',
          '05:30 PM: Witness the famous sunset from Someshwara Ghat Sunset Point.'
        ]
      },
      {
        day: 2,
        title: 'Ancient Fortress & Return',
        activities: [
          '08:00 AM: Traditional Kashaya herbal brew and akki rotti breakfast.',
          '09:30 AM: Hike up to the scenic ruins of Kavaledurga Fort surrounded by fog.',
          '01:30 PM: Malnad lunch served with fragrant local spices.',
          '05:00 PM: Return drive to Mangalore.'
        ]
      }
    ],
    faqs: [
      { q: 'Is trekking safe during monsoons?', a: 'Leech guards and guided treks are provided for maximum safety.' }
    ],
    isCustomizable: true,
    rating: 4.8,
    reviewsCount: 82,
    featured: false
  },
  {
    id: 9,
    title: 'Bekal Fort & Kasaragod Coast',
    category: 'heritage',
    categories: ['all', 'heritage-tours', 'beach-holidays', 'weekend-trips', 'couples-escapes'],
    badge: 'Historic Fortress',
    badgeIcon: 'Landmark',
    duration: '1 Day / 1 Night',
    durationDays: 1,
    durationGroup: '1-day',
    destination: 'Bekal',
    destinationsList: ['Bekal', 'Kasaragod'],
    price: 1499,
    originalPrice: 1999,
    pricingUnit: '/ person',
    slug: 'bekal-fort-kasaragod-coast',
    image: bekalFortImg,
    gallery: [
      bekalFortImg,
      'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&q=80&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=800&q=80&auto=format&fit=crop'
    ],
    description: 'Explore Kerala’s largest historic fortress rising out of the sea, with observation towers, water tanks, and beach walkways.',
    highlights: [
      '300-Year-Old Sea-Facing Coastal Laterite Fort',
      'Keyhole Observation Tower with Panoramic Sea Views',
      'Bekal Beach Promenade & Illuminated Walkways',
      'Ananthapura Lake Temple (Home of the Guardian Crocodile)'
    ],
    placesCovered: ['Bekal Fort', 'Bekal Beach Park', 'Ananthapura Lake Temple', 'Chandragiri Fort & River Estuary'],
    inclusions: ['Hotel Stay', 'AC Transportation', 'Breakfast', 'Sightseeing', 'Pickup & Drop-off'],
    inclusionsDetailed: [
      { type: 'stay', label: '1 Night Coastal Resort / Taj Bekal Partner Hotel' },
      { type: 'transfers', label: 'Private AC Transport with Border Tolls Paid' },
      { type: 'meals', label: 'Buffet Breakfast Included' },
      { type: 'sightseeing', label: 'Fort Entry & Lake Temple Tour' },
    ],
    exclusions: ['Archaeological Survey entry fee (₹25)', 'Personal dining'],
    travelStyle: ['Leisure', 'Couple Friendly', 'Family Friendly', 'History'],
    hotelInfo: 'Standard AC room at Lalit Resort partner property or Bekal Beach View Stay.',
    transportInfo: 'Private AC Sedan with all interstate border taxes paid.',
    itinerary: [
      {
        day: 1,
        title: 'Fortress Walk & Sunset Waters',
        activities: [
          '09:00 AM: Quick 1.5-hour drive south from Mangalore to Bekal.',
          '11:00 AM: Visit Ananthapura Lake Temple surrounded by serene green waters.',
          '02:30 PM: Check-in and explore the dramatic ramparts and keyhole bastions of Bekal Fort.',
          '05:30 PM: Relax at Bekal Beach promenade under swaying palm trees.',
          '07:30 PM: Return to Mangalore or overnight stay.'
        ]
      }
    ],
    faqs: [
      { q: 'Is Bekal Fort close to Mangalore?', a: 'Yes, Bekal is only 65 km south of Mangalore, making it an ideal day or overnight trip.' }
    ],
    isCustomizable: true,
    rating: 4.8,
    reviewsCount: 94,
    featured: false
  },
  {
    id: 10,
    title: 'Karwar Island & Beach Escape',
    category: 'beaches',
    categories: ['all', 'beach-holidays', 'adventure-tours', 'couples-escapes'],
    badge: 'Coastal Lagoon',
    badgeIcon: 'Waves',
    duration: '2 Days / 1 Night',
    durationDays: 2,
    durationGroup: '2-days',
    destination: 'Karwar',
    destinationsList: ['Karwar'],
    price: 2299,
    originalPrice: 3199,
    pricingUnit: '/ person',
    slug: 'karwar-island-beach-escape',
    image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=800&q=80&auto=format&fit=crop',
    gallery: [
      'https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=800&q=80&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&q=80&auto=format&fit=crop'
    ],
    description: 'Secluded golden beaches praised by Rabindranath Tagore, island boat cruises, Kurumgad marine life, and fresh sea catch.',
    highlights: [
      'Devbagh Island Private Beach & Water Sports',
      'Kali River Estuary Boat Cruise',
      'Historic Sadashivgad Hilltop Fort',
      'Rabindranath Tagore Beach Promenade & Warship Museum'
    ],
    placesCovered: ['Devbagh Island', 'Tagore Beach', 'INS Chapal Warship Museum', 'Sadashivgad Fort', 'Kurumgad Island'],
    inclusions: ['Hotel Stay', 'AC Transportation', 'Breakfast', 'Sightseeing', 'Pickup & Drop-off'],
    inclusionsDetailed: [
      { type: 'stay', label: '1 Night Jungle Lodges Devbagh or Sea Hotel' },
      { type: 'transfers', label: 'Private AC Transport from Mangalore' },
      { type: 'meals', label: 'Daily Breakfast & Coastal Dinner' },
      { type: 'sightseeing', label: 'Island Speedboat Transfers' },
    ],
    exclusions: ['Watersports activities', 'Personal beverages'],
    travelStyle: ['Leisure', 'Adventure', 'Couple Friendly'],
    hotelInfo: 'Devbagh Beach Resort wooden log cottage on the private island.',
    transportInfo: 'Private AC transport with speedboat island ferry transfer.',
    itinerary: [
      {
        day: 1,
        title: 'Scenic Northward Drive & Island Arrival',
        activities: [
          '06:30 AM: Early coastal drive north along NH 66 through coastal towns.',
          '11:30 AM: Board the private boat to Devbagh Island.',
          '02:30 PM: Banana boat rides, jet-skiing and snorkelling in turquoise waters.',
          '06:30 PM: Barbecue and bonfire on secluded sands.'
        ]
      },
      {
        day: 2,
        title: 'Warship Museum & Estuary Fort',
        activities: [
          '08:30 AM: Island breakfast listening to ocean waves.',
          '10:30 AM: Visit INS Chapal Warship Museum on Tagore Beach.',
          '02:00 PM: Panoramic views of Kali River meeting the sea from Sadashivgad Fort.',
          '04:30 PM: Return drive to Mangalore.'
        ]
      }
    ],
    faqs: [
      { q: 'Can we spot dolphins in Karwar?', a: 'Yes, morning boat cruises frequently spot Indo-Pacific humpback dolphins near the estuary.' }
    ],
    isCustomizable: true,
    rating: 4.8,
    reviewsCount: 76,
    featured: false
  },
  {
    id: 11,
    title: 'Sakleshpur Nature & Star Fort Retreat',
    category: 'hills',
    categories: ['all', 'hill-getaways', 'nature', 'adventure-tours', 'family-trips'],
    badge: 'Hill & Valley',
    badgeIcon: 'Mountain',
    duration: '2 Days / 1 Night',
    durationDays: 2,
    durationGroup: '2-days',
    destination: 'Sakleshpur',
    destinationsList: ['Sakleshpur'],
    price: 2199,
    originalPrice: 2999,
    pricingUnit: '/ person',
    slug: 'sakleshpur-nature-star-fort-retreat',
    image: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=800&q=80&auto=format&fit=crop',
    gallery: [
      'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=800&q=80&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1501854140801-50d01698950b?w=800&q=80&auto=format&fit=crop'
    ],
    description: 'Traverse the star-shaped Manjarabad Fort, explore Bisle Ghat biodiversity, and wander scenic stream-side coffee trails.',
    highlights: [
      'Manjarabad Eight-Pointed Star Fort Built by Tipu Sultan',
      'Bisle Ghat Viewpoint Overlooking Three Mountain Ranges',
      'Hemavathi Backwaters & Floating Church at Shettihalli',
      'Streamside Coffee Plantation Walking Trails'
    ],
    placesCovered: ['Manjarabad Fort', 'Bisle Viewpoint', 'Mookanamane Falls', 'Shettihalli Rosary Church', 'Green Route Trail'],
    inclusions: ['Hotel Stay', 'AC Transportation', 'Breakfast', 'Sightseeing', 'Pickup & Drop-off'],
    inclusionsDetailed: [
      { type: 'stay', label: '1 Night Coffee Plantation Resort / Homestay' },
      { type: 'transfers', label: 'Private AC Chauffeur Vehicle' },
      { type: 'meals', label: 'Daily Breakfast & Malnad Homecooked Dinner' },
      { type: 'sightseeing', label: 'Fort Entry & Nature Walks' },
    ],
    exclusions: ['Off-road jeep safaris', 'Lunch and personal expenses'],
    travelStyle: ['Nature', 'Adventure', 'Family Friendly', 'Couples'],
    hotelInfo: 'Charming riverside homestay with private stream and coffee estate.',
    transportInfo: 'Private AC vehicle suitable for ghat sections.',
    itinerary: [
      {
        day: 1,
        title: 'Star Fort & Riverside Serenity',
        activities: [
          '08:00 AM: Scenic ascent via Shiradi Ghat from Mangalore.',
          '11:00 AM: Climb the 250 steps of the octagonal star-shaped Manjarabad Fort.',
          '02:30 PM: Check-in to your plantation stay and unwind by the mountain stream.',
          '05:00 PM: Sunset walk through cardamom and coffee plantations.'
        ]
      },
      {
        day: 2,
        title: 'Bisle Reserve & Floating Church',
        activities: [
          '08:30 AM: Malnad breakfast with spicy chutney and steamed kadubus.',
          '10:00 AM: Gaze out from Bisle Ghat viewpoint across Kumara Parvatha, Pushpagiri and Dodda Betta.',
          '02:00 PM: Photo stop at the Gothic submerged ruins of Shettihalli Rosary Church.',
          '04:30 PM: Return drive to Mangalore.'
        ]
      }
    ],
    faqs: [
      { q: 'When is Shettihalli Church submerged?', a: 'During July to October it is partially under water; in winter it is fully accessible on foot.' }
    ],
    isCustomizable: true,
    rating: 4.8,
    reviewsCount: 65,
    featured: false
  },
  {
    id: 12,
    title: 'Maravanthe & Kollur Mookambika Tour',
    category: 'heritage',
    categories: ['all', 'pilgrimage-tours', 'beach-holidays', 'family-trips'],
    badge: 'Coastal & Sacred',
    badgeIcon: 'Landmark',
    duration: '2 Days / 1 Night',
    durationDays: 2,
    durationGroup: '2-days',
    destination: 'Kundapura',
    destinationsList: ['Maravanthe', 'Kollur', 'Kundapura'],
    price: 1799,
    originalPrice: 2399,
    pricingUnit: '/ person',
    slug: 'maravanthe-kollur-mookambika-tour',
    image: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=800&q=80&auto=format&fit=crop',
    gallery: [
      'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=800&q=80&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=800&q=80&auto=format&fit=crop'
    ],
    description: 'Travel along India’s most scenic coastal road at Maravanthe and receive divine blessings at Kollur Mookambika Temple.',
    highlights: [
      'Maravanthe Beach Where NH 66 Separates Arabian Sea & River',
      '1,200-Year-Old Kollur Sri Mookambika Devi Temple Darshan',
      'Kodachadri Foothills & Souparnika Sacred River Snana',
      'Ottinene Sunset Viewpoint Overlooking Estuary'
    ],
    placesCovered: ['Maravanthe Beach', 'Kollur Mookambika Temple', 'Ottinene Beach', 'Kundapura Backwaters'],
    inclusions: ['Hotel Stay', 'AC Transportation', 'Breakfast', 'Sightseeing', 'Pickup & Drop-off'],
    inclusionsDetailed: [
      { type: 'stay', label: '1 Night AC Hotel in Kundapura / Kollur' },
      { type: 'transfers', label: 'Private AC Sedan / Ertiga' },
      { type: 'meals', label: 'Daily Breakfast & Temple Mahaprasadam' },
      { type: 'sightseeing', label: 'Special Temple Darshan Facilitation' },
    ],
    exclusions: ['Special pooja tickets', 'Personal items'],
    travelStyle: ['Pilgrimage', 'Family Friendly', 'Leisure'],
    hotelInfo: 'Standard AC hotel near Kollur temple or Kundapura waterfront.',
    transportInfo: 'Private AC car with driver.',
    itinerary: [
      {
        day: 1,
        title: 'Coastal Drive & Maravanthe Vista',
        activities: [
          '08:00 AM: Departure from Mangalore along the coastal highway.',
          '11:00 AM: Enjoy photo stops at Maravanthe Beach where the highway separates the sea and river.',
          '01:00 PM: Coastal seafood or vegetarian lunch at Kundapura.',
          '03:30 PM: Drive up to Ottinene cliff for breathtaking sunset views.',
          '07:00 PM: Evening darshan at Kollur Mookambika Temple.'
        ]
      },
      {
        day: 2,
        title: 'Morning Seva & Return',
        activities: [
          '07:30 AM: Morning holy bath in Souparnika river and special temple darshan.',
          '11:00 AM: Traditional temple Mahaprasadam meal.',
          '02:30 PM: Scenic return drive to Mangalore.'
        ]
      }
    ],
    faqs: [
      { q: 'Can we combine this with Murudeshwar?', a: 'Yes! Murudeshwar is only 45 minutes further north and can easily be added.' }
    ],
    isCustomizable: true,
    rating: 4.8,
    reviewsCount: 89,
    featured: false
  }
]

// ── 03. FILTER METADATA & DATA COUNTS ───────────────────────────
export const availableDestinations = [
  { name: 'Mangalore', count: 12 },
  { name: 'Udupi', count: 8 },
  { name: 'Gokarna', count: 6 },
  { name: 'Coorg', count: 5 },
  { name: 'Chikmagalur', count: 4 },
  { name: 'Murudeshwar', count: 4 },
  { name: 'Dharmasthala', count: 3 },
  { name: 'Agumbe', count: 2 },
  { name: 'Bekal', count: 2 },
  { name: 'Sakleshpur', count: 2 },
]

export const availableDurations = [
  { id: '1-day', label: '1 Day', count: 6 },
  { id: '2-days', label: '2 Days / 1 Night', count: 8 },
  { id: '3-days', label: '3 Days / 2 Nights', count: 10 },
  { id: '4-days-plus', label: '4 Days & Above', count: 6 },
]

export const availableInclusions = [
  { id: 'hotel', label: 'Hotel Stay' },
  { id: 'transport', label: 'AC Transportation' },
  { id: 'meals', label: 'Meals (Breakfast/Lunch/Dinner)' },
  { id: 'sightseeing', label: 'Sightseeing' },
  { id: 'activity', label: 'Activity / Experience' },
]

export const availableTravelStyles = [
  { id: 'leisure', label: 'Leisure' },
  { id: 'pilgrimage', label: 'Pilgrimage' },
  { id: 'family', label: 'Family Friendly' },
  { id: 'couple', label: 'Couple Friendly' },
  { id: 'adventure', label: 'Adventure' },
]

// ── 04. FREQUENTLY ASKED QUESTIONS ──────────────────────────────
export const tourPackageFaqs = [
  {
    q: 'What is included in the tour packages?',
    a: 'All our standard tour packages include dedicated chauffeur-driven private AC transportation, pre-booked hotel or resort accommodation, daily breakfast, comprehensive guided sightseeing as per the itinerary, driver allowances, toll charges, and doorstep pickup and drop-off in Mangalore.'
  },
  {
    q: 'Can I customize my package or change destinations?',
    a: 'Yes, 100%! Every package can be tailored around your travel dates, preferred vehicle (Sedan, Ertiga, Innova Crysta, or Tempo Traveller), hotel tier (budget, 3-star, boutique homestay, or 5-star luxury), and specific places you wish to explore.'
  },
  {
    q: 'Are pickup and drop-off available from Mangalore Airport and Railway Stations?',
    a: 'Yes. We provide punctual door-to-door pickups from Mangalore International Airport (IXE), Mangalore Central (MAQ), Mangalore Junction (MAJN), Udupi Railway Station, and any private hotel or residence in coastal Karnataka.'
  },
  {
    q: 'Are private vehicles provided or is it a shared coach tour?',
    a: 'All our packages are strictly private and exclusive to your travelling party. You will never be paired with strangers, giving your family or group complete privacy, flexible timing, and personalized attention throughout the journey.'
  },
  {
    q: 'How is the final package price calculated?',
    a: 'Prices are transparently based on the selected vehicle type, number of travelling guests, room sharing preferences (double/triple occupancy), and travel season. There are zero hidden costs — all tolls, driver batta, and vehicle parking are already factored in.'
  },
  {
    q: 'What is the booking confirmation and cancellation policy?',
    a: 'Bookings are confirmed with a nominal 20% advance deposit, with the remaining balance payable upon arrival or during your journey. Full refunds are provided for cancellations made at least 7 days prior to travel, with flexible rescheduling permitted.'
  }
]

// ── 05. HELPER UTILITIES ─────────────────────────────────────────
export function getPackageBySlug(slug) {
  const all = getAllPackages()
  return all.find((p) => p.slug === slug || String(p.id) === String(slug)) || all[0]
}

export function getAllPackages() {
  try {
    const raw = localStorage.getItem('mt_packages_catalog_v2')
    if (raw) {
      const parsed = JSON.parse(raw)
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed
      }
    }
  } catch {}
  return packagesData
}
