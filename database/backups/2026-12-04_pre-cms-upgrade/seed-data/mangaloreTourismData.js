// Centralized Data Architecture for Mangalore Tourism Portal & Homepage Section
// Supporting 20 Categories, Detailed Attractions, FAQs, Travel Info & SEO Metadata

export const tourismCategories = [
  {
    id: 'beaches',
    title: 'Beaches & Coastline',
    slug: 'beaches',
    description: 'Tannirbhavi, Panambur, Ullal & more.',
    fullDescription: 'Discover Mangalore’s golden sun-drenched coastline, where pristine Arabian Sea shores meet tranquil river estuaries, ancient sea-cliffs, and premier water sports hubs.',
    icon: 'Waves',
    image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&q=80&auto=format&fit=crop',
    imageAlt: 'Pristine golden beach shoreline with turquoise waves and coconut palms in coastal Karnataka',
    displayOrder: 1,
    isFeaturedInitially: true,
    sidebarFeatured: false,
    attractionCount: 8,
    popularSpots: ['Panambur Beach', 'Tannirbhavi Beach', 'Someshwara Beach', 'Sasihithlu Surfing Beach', 'Ullal Beach', 'Surathkal Lighthouse Beach'],
    tagline: 'Sun, Surf & Serene Arabian Sea Horizons'
  },
  {
    id: 'temples',
    title: 'Temples & Spiritual Places',
    slug: 'temples',
    description: 'Kudroli, Mangaladevi, Kadri & more.',
    fullDescription: 'Experience centuries-old spiritual sanctuaries, exquisite Dravidian and Malabar temple architecture, historic bronze iconography, and vibrant sacred temple rituals.',
    icon: 'Landmark',
    image: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=800&q=80&auto=format&fit=crop',
    imageAlt: 'Golden illuminated gopuram and towers of Kudroli Gokarnanatheshwara Temple',
    displayOrder: 2,
    isFeaturedInitially: true,
    sidebarFeatured: false,
    attractionCount: 12,
    popularSpots: ['Kudroli Gokarnanatheshwara', 'Mangaladevi Temple', 'Kadri Manjunatha Temple', 'Kateel Durgaparameshwari', 'Sharavu Mahaganapathi'],
    tagline: 'Ancient Shrines, Sacred Springs & Vedic Heritage'
  },
  {
    id: 'food',
    title: 'Food & Local Cuisine',
    slug: 'food',
    description: 'Neer dosa, Mangalore buns, seafood & more.',
    fullDescription: 'Embark on a world-renowned gastronomic journey: delicate neer dosas, spicy Kundapur chicken ghee roast, freshly landed Arabian fish curries, and iconic Pabba’s ice creams.',
    icon: 'Utensils',
    image: 'https://images.unsplash.com/photo-1610057099443-fde8c4d50f91?w=800&q=80&auto=format&fit=crop',
    imageAlt: 'Authentic South Indian coastal breakfast with fresh dosas, chutneys, and curry',
    displayOrder: 3,
    isFeaturedInitially: true,
    sidebarFeatured: false,
    attractionCount: 15,
    popularSpots: ['Neer Dosa & Chutney', 'Mangalore Buns', 'Anjal (Kingfish) Tawa Fry', 'Chicken Ghee Roast', 'Kori Rotti', 'Pabba’s Gadbad Ice Cream'],
    tagline: 'Coastal Spices, Coconut Curries & Legendary Flavours'
  },
  {
    id: 'culture',
    title: 'Culture & Traditions',
    slug: 'culture',
    description: 'Yakshagana, Pili Vesha, Tulu heritage & more.',
    fullDescription: 'Immerse yourself in Tulunadu’s living folklore: thunderous Yakshagana dance-dramas, the fierce acrobatic rhythms of Pili Vesha tiger dance, and traditional village crafts.',
    icon: 'Drama',
    image: 'https://images.unsplash.com/photo-1567157577867-05ccb1388e66?w=800&q=80&auto=format&fit=crop',
    imageAlt: 'Vibrant cultural heritage and traditional festival celebrations in coastal Karnataka',
    displayOrder: 4,
    isFeaturedInitially: true,
    sidebarFeatured: false,
    attractionCount: 9,
    popularSpots: ['Yakshagana Theatre', 'Pili Vesha (Tiger Dance)', 'Kambala Buffalo Races', 'Bootha Kola Spirit Worship', 'Tuluva Cultural Heritage'],
    tagline: 'Living Folklore, Epic Theatre & Rhythmic Heritage'
  },
  {
    id: 'nature-wildlife',
    title: 'Nature & Wildlife',
    slug: 'nature-wildlife',
    description: 'Pilikula, waterfalls, parks & more.',
    fullDescription: 'Explore lush biodiversity nestled between coastal estuaries and the Western Ghats: wildlife sanctuaries, botanical gardens, tranquil river valleys, and cascading jungle waterfalls.',
    icon: 'Leaf',
    image: 'https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?w=800&q=80&auto=format&fit=crop',
    imageAlt: 'Lush tropical waterfall cascading through green Western Ghats rainforest',
    displayOrder: 5,
    isFeaturedInitially: true,
    sidebarFeatured: false,
    attractionCount: 10,
    popularSpots: ['Pilikula Biological Park', 'Adyar Falls', 'Sammilan Shetty Butterfly Park', 'Tree Park Tannirbhavi', 'Gurupura River Banks'],
    tagline: 'Estuarine Forests, Bio-Sanctuaries & Cascading Falls'
  },
  {
    id: 'history',
    title: 'History & Heritage',
    slug: 'history',
    description: 'Sultan Battery, old port, landmarks & more.',
    fullDescription: 'Trace millennia of coastal maritime history: Tipu Sultan’s 18th-century watchtower, ancient tile factories, historic British port jetties, and evocative Portuguese fortresses.',
    icon: 'Shield',
    image: '/src/assets/intro_coastal_fort_clean.jpg',
    imageAlt: 'Historic coastal stone fortress ramparts and watchtower overlooking the sea',
    displayOrder: 6,
    isFeaturedInitially: true,
    sidebarFeatured: false,
    attractionCount: 8,
    popularSpots: ['Sultan Battery Watchtower', 'Old Bunder Port', 'Mangalore Tile Heritage', 'Albuquerque Tile Works', 'St. Aloysius Frescoes'],
    tagline: 'Maritime Legacies, Maritime Forts & Tile Heritage'
  },
  {
    id: 'churches',
    title: 'Churches & Cathedrals',
    slug: 'churches',
    description: 'St. Aloysius Chapel, Milagres, Rosario.',
    fullDescription: 'Admire extraordinary ecclesiastical art including Italian master Antonio Moscheni’s Sistine-like frescoes at St. Aloysius, Portuguese-era cathedral domes, and centuries-old Catholic parishes.',
    icon: 'Church',
    image: 'https://images.unsplash.com/photo-1543783207-ec64e4d95325?w=800&q=80&auto=format&fit=crop',
    imageAlt: 'Historic cathedral interior with vaulted ceilings and stained glass',
    displayOrder: 7,
    isFeaturedInitially: false,
    sidebarFeatured: true,
    attractionCount: 6,
    popularSpots: ['St. Aloysius Chapel', 'Milagres Church (1680)', 'Rosario Cathedral', 'Infant Jesus Shrine Bikarnakatte'],
    tagline: 'Colonial Architecture & Renaissance Frescoes'
  },
  {
    id: 'mosques',
    title: 'Mosques & Dargahs',
    slug: 'mosques',
    description: 'Zeenath Baksh, Ullal Dargah & shrines.',
    fullDescription: 'Discover the rich coastal Islamic heritage dating back over 1,300 years, characterized by unique indigenous wooden Malabar-style timber craftsmanship and revered pilgrimage shrines.',
    icon: 'Moon',
    image: 'https://images.unsplash.com/photo-1584551246679-0daf3d275d0f?w=800&q=80&auto=format&fit=crop',
    imageAlt: 'Traditional coastal mosque with serene minarets and courtyard',
    displayOrder: 8,
    isFeaturedInitially: false,
    sidebarFeatured: true,
    attractionCount: 5,
    popularSpots: ['Zeenath Baksh Juma Masjid', 'Sayyid Madani Dargah Ullal', 'Kudroli Salafi Masjid', 'Bunder Juma Masjid'],
    tagline: 'Centuries of Coastal Harmony & Sacred Shrines'
  },
  {
    id: 'festivals',
    title: 'Festivals & Events',
    slug: 'festivals',
    description: 'Mangalore Dasara, Karavali Utsav & Fairs.',
    fullDescription: 'Witness Mangalore at its most dazzling: the illuminated 10-day spectacle of Kudroli Mangalore Dasara, coastal cultural pageantry of Karavali Utsav, and international kite festivals.',
    icon: 'Sparkles',
    image: 'https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?w=800&q=80&auto=format&fit=crop',
    imageAlt: 'Vibrant festival lights and celebrations in coastal Karnataka',
    displayOrder: 9,
    isFeaturedInitially: false,
    sidebarFeatured: true,
    attractionCount: 7,
    popularSpots: ['Mangalore Dasara at Kudroli', 'Karavali Utsav Beach Festival', 'International Kite Festival Panambur', 'Aati Kalenja Folk Festival'],
    tagline: 'Dazzling Illuminations & Cultural Celebrations'
  },
  {
    id: 'sports-adventure',
    title: 'Sports & Adventure',
    slug: 'sports-adventure',
    description: 'Surfing, kayaking, jet ski & speedboats.',
    fullDescription: 'Ride world-class reef and beach breaks at Sasihithlu, paddle through calm mangrove backwaters in Mulki, or enjoy thrilling jet ski and banana boat rides on Panambur Beach.',
    icon: 'Compass',
    image: 'https://images.unsplash.com/photo-1502680390469-be75c86b636f?w=800&q=80&auto=format&fit=crop',
    imageAlt: 'Surfer catching a wave along coastal Karnataka surf break',
    displayOrder: 10,
    isFeaturedInitially: false,
    sidebarFeatured: true,
    attractionCount: 8,
    popularSpots: ['Surfing at Sasihithlu Beach', 'Kayaking in Shambhavi River', 'Jet Skiing at Panambur', 'Stand-up Paddleboarding Mulki'],
    tagline: 'Arabian Waves, Estuary Kayaking & Ocean Adrenaline'
  },
  {
    id: 'rivers-backwaters',
    title: 'Rivers & Backwaters',
    slug: 'rivers-backwaters',
    description: 'Netravati & Gurupura river journeys.',
    fullDescription: 'Sail through the serene estuarine lifelines of Mangalore where the twin Netravati and Gurupura rivers meet the Arabian Sea, flanked by coconut groves and peaceful fishing villages.',
    icon: 'Sailboat',
    image: 'https://images.unsplash.com/photo-1473448912268-2022ce9509d8?w=800&q=80&auto=format&fit=crop',
    imageAlt: 'Tranquil river backwaters lined with coconut palms and fishing boats',
    displayOrder: 11,
    isFeaturedInitially: false,
    sidebarFeatured: true,
    attractionCount: 6,
    popularSpots: ['Bengre Sand Spit & Estuary', 'Sultan Battery Gurupura Ferry', 'Netravati Riverfront Walk', 'Pavanje River Mangroves'],
    tagline: 'Quiet Estuaries, Mangrove Canals & Sunset Cruises'
  },
  {
    id: 'shopping',
    title: 'Shopping & Markets',
    slug: 'shopping',
    description: 'Cashew outlets, silk, spices & markets.',
    fullDescription: 'Take home authentic flavours of the coast: freshly roasted export-grade cashews, aromatic coastal spices, traditional Mangalore red tiles, and handcrafted silk saris.',
    icon: 'ShoppingBag',
    image: 'https://images.unsplash.com/photo-1488459716781-31db52582fe9?w=800&q=80&auto=format&fit=crop',
    imageAlt: 'Colourful spice market with fresh local produce and cashews',
    displayOrder: 12,
    isFeaturedInitially: false,
    sidebarFeatured: true,
    attractionCount: 8,
    popularSpots: ['Hampankatta Commercial Centre', 'Central Market Spices', 'Bolwar Cashew Factory Outlets', 'Car Street Traditional Souvenirs'],
    tagline: 'Premium Cashews, Coastal Spices & Artisan Crafts'
  },
  {
    id: 'wellness-ayurveda',
    title: 'Wellness & Ayurveda',
    slug: 'wellness-ayurveda',
    description: 'Coastal ayurvedic retreats & spas.',
    fullDescription: 'Rejuvenate mind and body with authentic coastal Ayurvedic therapies, classical herbal oil massage (Abhyanga), coastal yoga retreats, and naturopathy healing.',
    icon: 'HeartPulse',
    image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=800&q=80&auto=format&fit=crop',
    imageAlt: 'Traditional herbal Ayurvedic treatment and holistic wellness setting',
    displayOrder: 13,
    isFeaturedInitially: false,
    sidebarFeatured: true,
    attractionCount: 6,
    popularSpots: ['Coastal Ayurveda Stays', 'Abhyanga Herbal Massage Centers', 'Beachside Sunrise Yoga', 'Pilikula Herbal Gardens'],
    tagline: 'Holistic Healing, Herbal Therapies & Ocean Air'
  },
  {
    id: 'nearby-getaways',
    title: 'Nearby Getaways',
    slug: 'nearby-getaways',
    description: 'Udupi, St. Mary’s, Moodabidri, Bekal.',
    fullDescription: 'Mangalore is your gateway to coastal Karnataka’s greatest treasures: the basalt columns of St. Mary’s Island, Jain monoliths of Karkala, and the stone fortress of Bekal.',
    icon: 'MapPin',
    image: 'https://images.unsplash.com/photo-1501854140801-50d01698950b?w=800&q=80&auto=format&fit=crop',
    imageAlt: 'St. Mary’s Island volcanic basalt rocks and turquoise sea',
    displayOrder: 14,
    isFeaturedInitially: false,
    sidebarFeatured: true,
    attractionCount: 10,
    popularSpots: ['St. Mary’s Basalt Islands (Udupi)', 'Moodabidri 1000 Pillar Jain Temple', 'Karkala Gommateshwara Monolith', 'Bekal Fort Seaside Ramparts'],
    tagline: 'Island Basalts, Ancient Monoliths & Fortress Vistas'
  },
  {
    id: 'museums-science',
    title: 'Museums & Science',
    slug: 'museums-science',
    description: 'Pilikula Regional Science Centre & Museum.',
    fullDescription: 'Explore regional archaeology, maritime artifacts, coins from Vijayanagara and British eras, and modern 3D full-dome astronomical shows at the Swami Vivekananda Planetarium.',
    icon: 'Atom',
    image: 'https://images.unsplash.com/photo-1566127444979-b3d2b654e3d7?w=800&q=80&auto=format&fit=crop',
    imageAlt: 'Museum gallery with historical artifacts and scientific exhibits',
    displayOrder: 15,
    isFeaturedInitially: false,
    sidebarFeatured: false,
    attractionCount: 4,
    popularSpots: ['Swami Vivekananda 3D Planetarium', 'Pilikula Regional Science Centre', 'Srimanthi Bai Memorial Govt Museum'],
    tagline: 'Heritage Antiquities, Astronomy & Hands-on Science'
  },
  {
    id: 'parks-family',
    title: 'Parks & Family Attractions',
    slug: 'parks-family',
    description: 'Kadri Park, Pilikula lake & fun zones.',
    fullDescription: 'Spend delightful family afternoons at musical fountain parks, scenic boating lakes, shaded seaside promenades, and child-friendly amusement zones.',
    icon: 'Smile',
    image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&q=80&auto=format&fit=crop',
    imageAlt: 'Family enjoying peaceful park promenade and lake views',
    displayOrder: 16,
    isFeaturedInitially: false,
    sidebarFeatured: false,
    attractionCount: 6,
    popularSpots: ['Kadri Park Musical Fountain', 'Pilikula Lake Boating', 'Tannirbhavi Tree Park', 'Gandhi Park Light Fountain'],
    tagline: 'Shaded Lawns, Musical Fountains & Lake Boating'
  },
  {
    id: 'arts-heritage',
    title: 'Arts & Local Heritage',
    slug: 'arts-heritage',
    description: 'Artisan village, pottery & brass crafts.',
    fullDescription: 'Witness Master artisans preserving indigenous crafts: traditional bell metal casting, hand-thrown pottery, cane weaving, and wood carvings inside traditional Guthu houses.',
    icon: 'Palette',
    image: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?w=800&q=80&auto=format&fit=crop',
    imageAlt: 'Artisan handcrafting traditional pottery and decorative ceramics',
    displayOrder: 17,
    isFeaturedInitially: false,
    sidebarFeatured: false,
    attractionCount: 5,
    popularSpots: ['Pilikula Artisan Village', 'Traditional Tulu Guthu House', 'Bell Metal Craft Guilds', 'Handloom Weaving Centres'],
    tagline: 'Guthu Manor Architecture, Bell Metal & Ancient Crafts'
  },
  {
    id: 'scenic-spots',
    title: 'Photography & Scenic Spots',
    slug: 'scenic-spots',
    description: 'Bengre rivermouth, Kaup & cliff sunsets.',
    fullDescription: 'Capture awe-inspiring coastal landscapes: dramatic rock formations crashing with sea spray, glowing orange horizon sunsets, and lighthouse panoramic viewpoints.',
    icon: 'Camera',
    image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=800&q=80&auto=format&fit=crop',
    imageAlt: 'Dramatic coastal cliffs and ocean viewpoint at golden hour',
    displayOrder: 18,
    isFeaturedInitially: false,
    sidebarFeatured: false,
    attractionCount: 7,
    popularSpots: ['Someshwara Rudra Shile Rocks', 'Kaup Lighthouse Rock Promontory', 'Bengre Estuary Sunset Point', 'Sultan Battery Watchtower Terrace'],
    tagline: 'Golden Hour Horizons, Rocky Bluffs & Lighthouse Panoramas'
  },
  {
    id: 'places-to-stay',
    title: 'Places to Stay',
    slug: 'places-to-stay',
    description: 'Beachfront resorts, heritage hotels & stays.',
    fullDescription: 'Handpicked accommodation options across Mangalore and surrounding coasts: boutique beachfront cottages, heritage townhotels, and plantation homestays.',
    icon: 'BedDouble',
    image: 'https://images.unsplash.com/photo-1566665797739-1674de7a421a?w=800&q=80&auto=format&fit=crop',
    imageAlt: 'Comfortable coastal resort room with natural light and view',
    displayOrder: 19,
    isFeaturedInitially: false,
    sidebarFeatured: false,
    attractionCount: 8,
    popularSpots: ['Ullal Beachfront Luxury Resorts', 'City Heritage Business Hotels', 'Mulki Riverview Eco Cottages', 'Plantation Homestays'],
    tagline: 'Seaside Cottages, River Stays & Luxury Comfort'
  },
  {
    id: 'travel-essentials',
    title: 'Travel Essentials',
    slug: 'travel-essentials',
    description: 'Transit guide, climate, permits & tips.',
    fullDescription: 'Everything you need to navigate Mangalore smoothly: local bus routes, airport taxi pre-paid services, weather advisories, seasonal clothing tips, and emergency contacts.',
    icon: 'FileText',
    image: 'https://images.unsplash.com/photo-1524850011238-e3d235c7d4c9?w=800&q=80&auto=format&fit=crop',
    imageAlt: 'Travel route map, tourist guide notes, and transportation passes',
    displayOrder: 20,
    isFeaturedInitially: false,
    sidebarFeatured: false,
    attractionCount: 5,
    popularSpots: ['Mangalore City Bus Routes', 'Prepaid Airport & Station Taxis', 'Climate & Monsoon Advisories', 'Temple Dress Code Etiquette'],
    tagline: 'Transit Guides, Local Etiquette & Smart Travel Tips'
  }
]

// ── Detailed Attractions Database ──────────────────────────────
export const mangaloreAttractions = [
  // ── Beaches ──
  {
    id: 'panambur-beach',
    name: 'Panambur Beach',
    category: 'beaches',
    slug: 'panambur-beach',
    tagline: 'The Epicentre of Coastal Water Sports, Kite Festivals & Ocean Sunsets',
    image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=900&q=80&auto=format&fit=crop',
    gallery: [
      'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=900&q=80&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=900&q=80&auto=format&fit=crop'
    ],
    overview: 'Panambur Beach is Mangalore’s premier recreational beach, globally recognized for its spotless shoreline, certified professional lifeguards, and vibrant beach festivals. Located right next to the New Mangalore Port breakwaters, the beach offers wide golden sands and gentle waves ideal for families and adventure seekers alike.',
    history: 'Historically linked to Mangalore’s transformation into a major shipping harbor in the 1970s, Panambur was systematically developed as a model public beach with strict safety standards and certified lifeguard squads.',
    location: 'Panambur, NH 66, 10 km north of Mangalore City Center.',
    howToReach: 'Regular city buses (Routes 2, 2A, 15) depart every 5 minutes from the State Bank bus stand. Pre-paid taxis and auto-rickshaws take approximately 20 minutes from the central railway station.',
    bestTimeToVisit: 'October to March. Early mornings are best for peace and jogging; 4:30 PM to 7:00 PM for water sports and glowing sunsets.',
    timings: 'Beach open 24 hours. Water sports and food kiosks operate from 8:00 AM to 7:30 PM daily.',
    entryFee: 'Free entry for all visitors. Vehicle parking: ₹20 for 2-wheelers, ₹50 for cars. Water sports priced individually (₹250–₹750).',
    thingsToDo: [
      'Ride thrilling jet skis and high-speed banana boat rides',
      'Attend the world-renowned International Kite Festival (annual winter event)',
      'Enjoy scenic camel and horse rides along the surfline',
      'Sample coastal beach snacks like roasted corn, Mangalore churmuri and tender coconut'
    ],
    facilities: [
      'Trained professional lifeguards on continuous duty',
      'Clean shower blocks, changing rooms, and public restrooms',
      'Designated paved parking for over 500 cars and tourist coaches',
      'Night-lit paved beach promenade with shaded seating gazebos'
    ],
    visitorTips: [
      'Swim strictly within the designated red-and-yellow safety flags.',
      'Swimming is strictly prohibited during the rough monsoon months (June to August).',
      'Visit on weekdays to avoid weekend evening crowds.'
    ],
    faqs: [
      { q: 'Is Panambur Beach safe for families with children?', a: 'Yes, Panambur is renowned as one of the safest beaches on the Konkan coast due to its dedicated lifeguard patrol and clearly demarcated safe swimming zones.' },
      { q: 'Are water sports available all year round?', a: 'Water sports operate from mid-September to May. They are paused during the heavy monsoon season for safety.' }
    ],
    relatedPackageId: 1
  },
  {
    id: 'tannirbhavi-beach',
    name: 'Tannirbhavi Beach & Tree Park',
    category: 'beaches',
    slug: 'tannirbhavi-beach',
    tagline: 'Secluded Coastal Pine Groves & Scenic River Ferry Crossing',
    image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=900&q=80&auto=format&fit=crop',
    gallery: [
      'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=900&q=80&auto=format&fit=crop',
      '/src/assets/cat-beaches.jpg'
    ],
    overview: 'Tannirbhavi Beach is a more tranquil, uncrowded alternative to Panambur, famous for its lush coastal casuarina and pine Tree Park, wooden gazebos, and the picturesque traditional ferry ride from Sultan Battery across the Gurupura River.',
    history: 'Originally an isolated fishing spit between the Gurupura River and the Arabian Sea, Tannirbhavi gained modern road connectivity via the Kulur Bridge, while retaining its beloved vintage ferryboat passage.',
    location: 'Tannirbhavi, 12 km from Hampankatta, Mangalore.',
    howToReach: 'Cross from Sultan Battery via the passenger ferry (₹10, 5 mins) or drive via Kulur along Tannirbhavi Beach Road.',
    bestTimeToVisit: 'October to February, especially during early mornings and late afternoons.',
    timings: 'Tree Park: 9:00 AM – 6:00 PM; Beach: Open daylight hours till 8:00 PM.',
    entryFee: 'Free beach entry. Tree Park entry: ₹20 adults, ₹10 children.',
    thingsToDo: [
      'Take the iconic Sultan Battery riverboat ferry crossing',
      'Stroll through the 15-hectare coastal botanical Tree Park with herbal gardens',
      'Watch fishing boats return through the rivermouth channel at sunset'
    ],
    facilities: ['Parking area', 'Tree Park shaded paths', 'Lifeguard stations', 'Restrooms at Tree Park'],
    visitorTips: ['The Gurupura ferry ride is an authentic local experience not to be missed.'],
    faqs: [
      { q: 'How often do the Sultan Battery ferries run?', a: 'Ferries operate continuously every 10–15 minutes from 6:30 AM to 7:30 PM daily.' }
    ],
    relatedPackageId: 1
  },
  {
    id: 'someshwara-beach',
    name: 'Someshwara Beach & Rudra Shile',
    category: 'beaches',
    slug: 'someshwara-beach',
    tagline: 'Ancient Cliffside Temple & Majestic Giant Sea Rocks',
    image: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=900&q=80&auto=format&fit=crop',
    gallery: [
      'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=900&q=80&auto=format&fit=crop'
    ],
    overview: 'Famous for its massive monolithic black granite boulders called "Rudra Shile" rising out of the Arabian Sea, and the ancient Someshwara Shiva Temple perched atop the cliff overlooking the waves.',
    history: 'The hilltop Someshwara Temple dates back to the reign of Queen Abbakka of Ullal in the 16th century, representing one of coastal Karnataka’s oldest sea shrines.',
    location: 'Ullal / Someshwara, 13 km south of Mangalore.',
    howToReach: 'Take city bus Route 42 or 44 from Mangalore State Bank, or a 25-minute taxi drive.',
    bestTimeToVisit: 'November to February during sunset.',
    timings: 'Temple: 6:00 AM – 1:00 PM & 5:00 PM – 8:00 PM. Beach: Daylight hours.',
    entryFee: 'Free entry.',
    thingsToDo: [
      'Photograph the dramatic Rudra Shile sea boulders',
      'Visit the ancient Someshwara Shiva Temple on the cliff',
      'Experience uninterrupted panoramic views of the southern Arabian coastline'
    ],
    facilities: ['Temple parking', 'Viewing pavilions', 'Local refreshments'],
    visitorTips: ['Swimming is extremely dangerous here due to strong undercurrents around the boulders. Admire the sea from safe rock vantage points.'],
    faqs: [
      { q: 'Is swimming permitted at Someshwara Beach?', a: 'Swimming is strictly discouraged due to treacherous undertows and submerged rocky shelves.' }
    ],
    relatedPackageId: 1
  },

  // ── Temples ──
  {
    id: 'kudroli-gokarnanatheshwara',
    name: 'Kudroli Gokarnanatheshwara Temple',
    category: 'temples',
    slug: 'kudroli-gokarnanatheshwara',
    tagline: 'Grand Consecration of Sri Narayana Guru & Epic Dasara Celebrations',
    image: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=900&q=80&auto=format&fit=crop',
    gallery: [
      'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=900&q=80&auto=format&fit=crop'
    ],
    overview: 'Conceived and consecrated in 1912 by the great social reformer Sri Narayana Guru, Kudroli Temple is an architectural masterpiece of Chola-style golden gopurams, sprawling marble courtyards, and the epic host of the world-famous Mangalore Dasara festival.',
    history: 'Built to ensure equal worship rights for all sections of society regardless of caste, the temple was completely renovated in 1991 into its current magnificent golden Rajasthani and Chola architectural glory.',
    location: 'Kudroli, 3 km from Mangalore Central Railway Station.',
    howToReach: 'Auto-rickshaw from city center takes less than 10 minutes. Accessible via all major city bus routes stopping at Ladyhill / Kudroli.',
    bestTimeToVisit: 'All year round; Navaratri / Mangalore Dasara (September/October) is an unmissable spectacle of millions of fairy lights.',
    timings: '6:00 AM to 1:00 PM and 4:00 PM to 8:30 PM daily.',
    entryFee: 'Free entry. Special Archana / Darshan tokens available at counter.',
    thingsToDo: [
      'Admire the intricately sculpted 60-ft Rajagopuram and Navadurga idols',
      'Participate in the grand evening Deeparadhana (lamp ceremony)',
      'Witness the miraculous Mangalore Dasara procession featuring tableau and Pili Vesha dancers'
    ],
    facilities: ['Spacious paved courtyard', 'Drinking water', 'Shoe counter', 'Restrooms', 'Prasada dining hall'],
    visitorTips: ['Dress modestly (traditional or covered attire) as per temple custom.'],
    faqs: [
      { q: 'Is photography permitted inside the temple?', a: 'Photography is allowed in the outer courtyard and gopuram areas, but restricted inside the sanctum sanctorum.' }
    ],
    relatedPackageId: 1
  },
  {
    id: 'mangaladevi-temple',
    name: 'Mangaladevi Temple, Bolar',
    category: 'temples',
    slug: 'mangaladevi-temple',
    tagline: 'The 9th-Century Sacred Shrine That Gave Mangalore Its Name',
    image: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=900&q=80&auto=format&fit=crop',
    gallery: [
      'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=900&q=80&auto=format&fit=crop'
    ],
    overview: 'Dating back to the 9th century during the reign of King Kundavarma of the Alupa dynasty, this historic wooden Kerala-style temple is dedicated to Goddess Mangaladevi, from whom the city of Mangaluru derives its name.',
    history: 'Legend recounts that Princess Parimala of Malabar renounced her royal life to become a disciple of Matsyendranath and was revered as Mangaladevi.',
    location: 'Bolar, 4 km south of Mangalore City Center.',
    howToReach: 'Direct city buses (Routes 27, 27A) ply from State Bank directly to Mangaladevi Temple gate.',
    bestTimeToVisit: 'Morning hours (6:00 AM – 9:00 AM) or during Navaratri celebrations.',
    timings: '6:00 AM to 1:00 PM and 4:00 PM to 8:30 PM.',
    entryFee: 'Free entry.',
    thingsToDo: [
      'Explore the ancient wooden pillar carvings and sanctum',
      'Learn about the Alupa dynasty origins of the city',
      'Seek blessings for prosperity and harmonious marriages'
    ],
    facilities: ['Parking area', 'Shoe stand', 'Traditional flower & puja stalls'],
    visitorTips: ['Combine with a visit to nearby Sultan Battery and Old Bunder port.'],
    faqs: [
      { q: 'What is the connection between this temple and Mangalore’s name?', a: 'Mangaluru is named after the presiding deity Mangaladevi ("Mangala-Ooru" meaning the town of Mangala).' }
    ],
    relatedPackageId: 1
  },

  // ── Food ──
  {
    id: 'neer-dosa',
    name: 'Neer Dosa & Coastal Curries',
    category: 'food',
    slug: 'neer-dosa',
    tagline: 'Feather-Light Rice Crepes That Melt on Your Tongue',
    image: 'https://images.unsplash.com/photo-1610057099443-fde8c4d50f91?w=900&q=80&auto=format&fit=crop',
    gallery: ['https://images.unsplash.com/photo-1610057099443-fde8c4d50f91?w=900&q=80&auto=format&fit=crop'],
    overview: 'Neer Dosa (literally "Water Dosa" in Tulu) is coastal Karnataka’s signature culinary wonder: ultra-thin, delicate rice crepes prepared without fermentation, served hot on banana leaves alongside fiery Kundapur chicken curry, fresh coconut chutney, or jaggery coconut milk.',
    history: 'Originating from the Bunt and Goud Saraswat Brahmin communities of coastal Kanara, Neer Dosa is treasured for its minimalist pure ingredients and instant preparation.',
    location: 'Available across all iconic Mangalore dining establishments.',
    howToReach: 'Famous eateries: Hotel Narayana (Bunder), Giri Manja’s (Car Street), Machali (Ocean Pearl Road), and Woodlands.',
    bestTimeToVisit: 'Breakfast (7:00 AM – 11:00 AM) or dinner (7:00 PM – 10:30 PM).',
    timings: 'Standard restaurant hours.',
    entryFee: 'Average price: ₹60–₹120 per plate.',
    thingsToDo: [
      'Taste Neer Dosa with traditional Mangalorean Kori Gassi (Chicken Curry)',
      'Try the sweet variation with freshly grated coconut and melted organic jaggery',
      'Learn the unique batter swirling technique using a heavy cast-iron tawa'
    ],
    facilities: ['Family dining halls', 'AC & non-AC seating', 'Vegetarian and non-vegetarian specialties'],
    visitorTips: ['For the crispiest and softest combination, eat immediately as soon as served off the pan.'],
    faqs: [
      { q: 'Is Neer Dosa gluten-free?', a: 'Yes, traditional Neer Dosa contains only soaked raw rice, water, and a pinch of salt.' }
    ],
    relatedPackageId: 1
  },
  {
    id: 'mangalore-buns',
    name: 'Mangalore Buns (Banana Puris)',
    category: 'food',
    slug: 'mangalore-buns',
    tagline: 'Sweet, Fluffy Golden Banana Delicacies of Coastal Karnataka',
    image: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=900&q=80&auto=format&fit=crop',
    gallery: ['/src/assets/cat-food.jpg'],
    overview: 'Mangalore Buns are mildly sweet, fluffy, deep-fried round flatbreads made from ripe local Cavendish or Elakki bananas, wheat flour, and a dash of ground cumin, fermented overnight to create a pillowy texture.',
    history: 'A culinary invention of the Udupi Brahmin cooking heritage, created to deliciously utilize abundant local banana harvests.',
    location: 'All traditional Mangalore and Udupi tiffin rooms and breakfast cafes.',
    howToReach: 'Famous spots: Hotel New Chitra (Car Street), Janatha Deluxe (K.S. Rao Road), Taj Mahal Cafe (Car Street).',
    bestTimeToVisit: 'Morning breakfast (7:30 AM – 10:30 AM) and evening tea-time (4:00 PM – 6:30 PM).',
    timings: 'Standard breakfast cafe hours.',
    entryFee: 'Average price: ₹40–₹70 for two pieces with coconut chutney and sambar.',
    thingsToDo: [
      'Pair freshly fried buns with spicy coastal coconut chutney',
      'Enjoy with a steaming cup of authentic South Indian filter coffee'
    ],
    facilities: ['Quick service cafes', 'Takeaway counters'],
    visitorTips: ['Best enjoyed hot and puffed up within minutes of frying.'],
    faqs: [
      { q: 'Are Mangalore Buns sweet or spicy?', a: 'They have a pleasant mild sweetness from natural ripe bananas, perfectly balanced by savory cumin and spicy chutney.' }
    ],
    relatedPackageId: 1
  },

  // ── Culture ──
  {
    id: 'yakshagana',
    name: 'Yakshagana Folk Theatre',
    category: 'culture',
    slug: 'yakshagana',
    tagline: 'Epic Classical Dance-Drama of Coastal Karnataka',
    image: 'https://images.unsplash.com/photo-1609137144813-7d9921338f24?w=900&q=80&auto=format&fit=crop',
    gallery: ['https://images.unsplash.com/photo-1609137144813-7d9921338f24?w=900&q=80&auto=format&fit=crop'],
    overview: 'Yakshagana is a vibrant 500-year-old performing art combining dance, music, improvised dialogues, high-energy stage acrobatics, and elaborate regal costumes with towering headdresses (Muguta) and intricate facial makeup.',
    history: 'Rooted in the Bhakti movement of medieval Tulunadu, Yakshagana troupes (Mela) perform all-night theatrical epics from the Mahabharata and Ramayana in temple courtyards.',
    location: 'Kudroli, Kadri, Kateel, and town halls across South Kanara.',
    howToReach: 'Performances staged regularly during the winter season (November to May) at temple open-air arenas.',
    bestTimeToVisit: 'November to May (winter and spring season).',
    timings: 'Traditional Bayalata performances run overnight (9:00 PM to dawn); modern indoor versions run 2.5 to 3 hours.',
    entryFee: 'Most temple-sponsored performances are completely free for the public.',
    thingsToDo: [
      'Watch the fascinating 3-hour Chowki makeup process backstage',
      'Experience the electrifying beat of the Chande drum and Maddale',
      'Visit the Pilikula Heritage Village to see authentic costume exhibits'
    ],
    facilities: ['Seating pavilions', 'Cultural guides'],
    visitorTips: ['Even if you do not speak Tulu or Kannada, the sheer visual power, music, and mime are universally gripping.'],
    faqs: [
      { q: 'What is the difference between Tenkutittu and Badagutittu styles?', a: 'Mangalore follows Tenkutittu style, distinguished by high-pitched Chenda rhythms, circular dance spins, and Carnatic musical influences.' }
    ],
    relatedPackageId: 1
  },

  // ── History ──
  {
    id: 'sultan-battery',
    name: 'Sultan Battery Watchtower',
    category: 'history',
    slug: 'sultan-battery',
    tagline: 'Tipu Sultan’s 1784 Black-Stone Naval Watchtower',
    image: 'https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?w=900&q=80&auto=format&fit=crop',
    gallery: ['https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?w=900&q=80&auto=format&fit=crop'],
    overview: 'Perched strategically on the banks of the Gurupura River, Sultan Battery is a mini-fortress constructed from black laterite stone by Tipu Sultan in 1784 to prevent British warships from entering the river channel.',
    history: 'Built during the Anglo-Mysore wars, the watchtower featured underground storage vaults for gunpowder and cannon embrasures providing 360-degree firing coverage over the river estuary.',
    location: 'Boloor, 4 km from Mangalore City Center.',
    howToReach: 'City bus Route 16 from State Bank bus stand terminates at Sultan Battery.',
    bestTimeToVisit: '4:30 PM to 6:30 PM for sunset views and river breezes.',
    timings: 'Open daily 9:00 AM – 7:00 PM.',
    entryFee: 'Free entry.',
    thingsToDo: [
      'Climb the stairs to the top terrace for panoramic rivermouth views',
      'Hop onto the passenger ferry to Tannirbhavi Beach across the river',
      'Spot passing traditional wooden fishing trawlers and migratory sea birds'
    ],
    facilities: ['Ferry jetty', 'Paved riverfront path', 'Rest benches', 'Local snack kiosks'],
    visitorTips: ['Take the ferry across to Tannirbhavi Tree Park for a complete half-day outing.'],
    faqs: [
      { q: 'Can you go inside the watchtower?', a: 'Visitors can climb the external stone stairs to the upper open cannon deck.' }
    ],
    relatedPackageId: 1
  }
]

// ── Practical Travel Information Blocks ────────────────────────
export const travelInfoBlocks = [
  {
    id: 'best-time',
    title: 'Best Time to Visit',
    subtitle: 'October – February',
    badge: 'Peak Season',
    icon: 'Calendar',
    link: '/explore-mangalore/travel-essentials#best-time',
    description: 'Pleasant tropical winter with clear sunny skies, refreshing sea breezes, and vibrant cultural festivities like Mangalore Dasara and Karavali Utsav.'
  },
  {
    id: 'how-to-reach',
    title: 'How to Reach',
    subtitle: 'By Air, Train & Road',
    badge: 'Transit Hub',
    icon: 'Car',
    link: '/explore-mangalore/travel-essentials#how-to-reach',
    description: 'Direct flights to Mangalore International Airport (IXE), twin railway terminals (Central & Junction), and scenic 4-lane highways connecting Bangalore and Goa.'
  },
  {
    id: 'stay-options',
    title: 'Stay Options',
    subtitle: 'Hotels, Resorts & Homestays',
    badge: 'Verified Stays',
    icon: 'BedDouble',
    link: '/explore-mangalore/places-to-stay',
    description: 'Choose from luxury beachfront resorts at Malpe and Ullal, comfortable boutique business hotels in Hampankatta, or serene river and plantation homestays.'
  },
  {
    id: 'travel-guide',
    title: 'Travel Guide & Itineraries',
    subtitle: 'One-day, Weekend & Extended',
    badge: 'Expert Curated',
    icon: 'BookOpen',
    link: '/explore-mangalore/travel-essentials#itineraries',
    description: 'Customizable day-by-day itineraries covering city heritage trails, coastal water sports, temple pilgrimage circuits, and food lover trails.'
  }
]
