// ============================================================================
// discoverLocationsData.js — Verified Discover Mangalore Location Detail Data
// Location-specific, factual, category-appropriate records.
// No invented timings, ticket prices, contact numbers, or unverified facilities.
// ============================================================================

import realKudroliTempleImg from '../assets/real_kudroli_temple.jpg'
import realDasaraKudroliImg from '../assets/real_dasara_kudroli.jpg'
import realSultanBatteryImg from '../assets/real_sultan_battery.jpg'
import introCoastalFortImg from '../assets/intro_coastal_fort_clean.jpg'
import realPilikulaParkImg from '../assets/real_pilikula_park.jpg'
import realPilikulaBotanicalImg from '../assets/real_pilikula_botanical.jpg'
import realPilikulaScienceImg from '../assets/real_pilikula_science.jpg'
import coastalSunsetLandscapeImg from '../assets/coastal-sunset-landscape.jpg'
import guideTravelJournalBeachImg from '../assets/guide-travel-journal-beach-hd.jpg'
import discoverBeachSunsetImg from '../assets/discover-beach-sunset.jpg'
import discoverCoastalLighthouseImg from '../assets/discover-coastal-lighthouse.jpg'
import realStAloysiusChapelImg from '../assets/real_st_aloysius_chapel.jpg'
import realPanamburBeachImg from '../assets/real_panambur_beach.jpg'
import realTannirbhaviBeachImg from '../assets/real_tannirbhavi_beach.jpg'

export const DISCOVER_LOCATIONS_MAP = {
  'panambur-beach': {
    id: 'panambur-beach',
    slug: 'panambur-beach',
    name: 'Panambur Beach',
    primaryCategory: 'beaches',
    categoryTitle: 'Beaches',
    eyebrow: 'BEACH',
    locality: 'Panambur, Mangaluru',
    taluk: 'Mangaluru',
    district: 'Dakshina Kannada, Karnataka',
    isVerified: true,
    shortDesc:
      'Panambur Beach is a popular coastal destination in Mangaluru, known for its sandy shoreline and Arabian Sea views.',
    fullDesc:
      'Panambur Beach is a popular coastal destination in Mangaluru, known for its sandy shoreline and Arabian Sea views. Located near the New Mangalore Port area along NH 66, its wide beach stretch attracts families, evening walkers, and visitors looking for open ocean views.',
    image: realPanamburBeachImg,
    gallery: [
      realPanamburBeachImg,
      realTannirbhaviBeachImg,
      discoverBeachSunsetImg,
    ],
    highlights: [
      { title: 'Beach shoreline', icon: 'Waves' },
      { title: 'Arabian Sea views', icon: 'Sun' },
      { title: 'Coastal atmosphere', icon: 'Compass' },
      { title: 'Beach activities, where currently available', icon: 'Sparkles' },
    ],
    whatToExperience: [
      'Walk along the broad sandy Arabian Sea shoreline.',
      'Watch coastal waves and ships anchored off New Mangalore Port.',
      'Enjoy the open evening coastal atmosphere with family and friends.',
    ],
    quickFacts: [
      { label: 'Location', value: 'Panambur, Mangaluru, Dakshina Kannada, Karnataka' },
      { label: 'Category', value: 'Beach' },
      { label: 'Coastline', value: 'Arabian Sea' },
    ],
    coordinates: { lat: 12.9467, lng: 74.8038 },
    nearbyPlaces: [
      {
        name: 'Tannirbhavi Beach',
        category: 'Beach',
        slug: 'tannirbhavi-beach',
        image: realTannirbhaviBeachImg,
      },
      {
        name: 'Sultan Battery',
        category: 'Heritage',
        slug: 'sultan-battery',
        image: realSultanBatteryImg,
      },
      {
        name: 'Surathkal Beach and Lighthouse',
        category: 'Beach & Lighthouse',
        slug: 'surathkal-beach-and-lighthouse',
        image: discoverCoastalLighthouseImg,
      },
    ],
  },

  'kudroli-gokarnanatheshwara': {
    id: 'kudroli-gokarnanatheshwara',
    slug: 'kudroli-gokarnanatheshwara',
    name: 'Kudroli Gokarnanatheshwara Temple',
    primaryCategory: 'temples',
    categoryTitle: 'Temples & Heritage',
    eyebrow: 'TEMPLES & HERITAGE',
    locality: 'Kudroli, Mangaluru',
    taluk: 'Mangaluru',
    district: 'Dakshina Kannada, Karnataka',
    isVerified: true,
    shortDesc:
      'Kudroli Gokarnanatheshwara Temple is a prominent temple in Mangaluru, established by Narayana Guru in 1912 and known for its distinctive architecture and Navaratri celebrations.',
    fullDesc:
      'Dedicated to Lord Gokarnanatheshwara (Shiva), the temple at Kudroli was consecrated in 1912 under the guidance of social reformer and spiritual leader Narayana Guru. Renovated in Chola-Dravidian architectural style with towering golden-hued gopurams and spacious marble courtyards, it is the central venue for Mangaluru Dasara celebrations.',
    image: realKudroliTempleImg,
    gallery: [
      realKudroliTempleImg,
      realDasaraKudroliImg,
    ],
    highlights: [
      { title: 'Ornate temple architecture', icon: 'Landmark' },
      { title: 'Temple complex', icon: 'Sparkles' },
      { title: 'Cultural significance', icon: 'Camera' },
      { title: 'Mangaluru Dasara celebrations', icon: 'Users' },
    ],
    whatToExperience: [
      'Admire the towering golden-hued gopurams and sculpted pillars.',
      'Walk through the spacious marble courtyard and surrounding shrines.',
      'Experience the illuminated temple grounds during Navaratri and Mangaluru Dasara.',
    ],
    quickFacts: [
      { label: 'Location', value: 'Kudroli, Mangaluru, Dakshina Kannada, Karnataka' },
      { label: 'Category', value: 'Temples & Heritage' },
      { label: 'Established', value: '1912 (Consecrated by Narayana Guru)' },
    ],
    coordinates: { lat: 12.8767, lng: 74.8361 },
    nearbyPlaces: [
      {
        name: 'Sultan Battery',
        category: 'Heritage',
        slug: 'sultan-battery',
        image: realSultanBatteryImg,
      },
      {
        name: 'Panambur Beach',
        category: 'Beach',
        slug: 'panambur-beach',
        image: coastalSunsetLandscapeImg,
      },
      {
        name: 'St Aloysius Chapel',
        category: 'Cultural Heritage',
        slug: 'st-aloysius-chapel',
        image: realStAloysiusChapelImg,
      },
    ],
  },

  'sultan-battery': {
    id: 'sultan-battery',
    slug: 'sultan-battery',
    name: 'Sultan Battery',
    primaryCategory: 'heritage-historic',
    categoryTitle: 'Heritage',
    eyebrow: 'HERITAGE',
    locality: 'Boloor, Mangaluru',
    taluk: 'Mangaluru',
    district: 'Dakshina Kannada, Karnataka',
    isVerified: true,
    shortDesc:
      "Sultan Battery is a historic watchtower in Mangaluru associated with Tipu Sultan's period and situated near the Gurupura River.",
    fullDesc:
      "Built in 1784 during Tipu Sultan's period using dressed black laterite stones, Sultan Battery stands near the mouth of the Gurupura River in Boloor. Constructed as a coastal watchtower and artillery battery to monitor maritime approaches, it remains a preserved historic landmark with panoramic riverfront views.",
    image: realSultanBatteryImg,
    gallery: [
      realSultanBatteryImg,
      introCoastalFortImg,
    ],
    highlights: [
      { title: 'Historic watchtower', icon: 'Landmark' },
      { title: 'Stone architecture', icon: 'ShieldCheck' },
      { title: 'River surroundings', icon: 'Waves' },
      { title: 'Heritage significance', icon: 'Compass' },
    ],
    whatToExperience: [
      'Examine the 18th-century black laterite stone masonry and battlements.',
      'Enjoy elevated views across the Gurupura River toward Tannirbhavi.',
      'Explore the historic coastal defence architecture at Boloor.',
    ],
    quickFacts: [
      { label: 'Location', value: 'Boloor, Mangaluru, Dakshina Kannada, Karnataka' },
      { label: 'Category', value: 'Heritage' },
      { label: 'Historical Period', value: '1784 (Tipu Sultan period)' },
    ],
    coordinates: { lat: 12.8942, lng: 74.8236 },
    nearbyPlaces: [
      {
        name: 'Kudroli Gokarnanatheshwara Temple',
        category: 'Temples & Heritage',
        slug: 'kudroli-gokarnanatheshwara',
        image: realKudroliTempleImg,
      },
      {
        name: 'Tannirbhavi Beach',
        category: 'Beach',
        slug: 'tannirbhavi-beach',
        image: realTannirbhaviBeachImg,
      },
      {
        name: 'Panambur Beach',
        category: 'Beach',
        slug: 'panambur-beach',
        image: coastalSunsetLandscapeImg,
      },
    ],
  },

  'pilikula-nisargadhama': {
    id: 'pilikula-nisargadhama',
    slug: 'pilikula-nisargadhama',
    name: 'Pilikula Nisargadhama',
    primaryCategory: 'nature-parks',
    categoryTitle: 'Nature & Recreation',
    eyebrow: 'NATURE & RECREATION',
    locality: 'Mudushedde, Mangaluru',
    taluk: 'Mangaluru',
    district: 'Dakshina Kannada, Karnataka',
    isVerified: true,
    shortDesc:
      'Pilikula Nisargadhama is a nature and recreation destination near Mangaluru, with attractions connected to nature, biodiversity and recreation.',
    fullDesc:
      'Pilikula Nisargadhama in Mudushedde, Mangaluru is an integrated eco-education, biodiversity, and cultural complex. It brings together the Pilikula Biological Park, botanical garden and arboretum, Regional Science Centre, Heritage Village, and lakefront recreational grounds in a green hillock setting.',
    image: realPilikulaBotanicalImg,
    gallery: [
      realPilikulaBotanicalImg,
      realPilikulaScienceImg,
    ],
    highlights: [
      { title: 'Nature surroundings', icon: 'Leaf' },
      { title: 'Biological Park', icon: 'Compass' },
      { title: 'Regional heritage attractions', icon: 'Landmark' },
      { title: 'Recreational spaces', icon: 'Sparkles' },
    ],
    whatToExperience: [
      'Visit the Pilikula Biological Park and botanical arboretum.',
      'Explore traditional Tulunadu crafts at Pilikula Heritage Village.',
      'Visit the Pilikula Regional Science Centre and enjoy the green lakeside setting.',
    ],
    quickFacts: [
      { label: 'Location', value: 'Mudushedde, Mangaluru, Dakshina Kannada, Karnataka' },
      { label: 'Category', value: 'Nature & Recreation' },
      { label: 'Key Zones', value: 'Biological Park, Arboretum, Science Centre & Heritage Village' },
    ],
    coordinates: { lat: 12.9275, lng: 74.8965 },
    nearbyPlaces: [
      {
        name: 'Kudroli Gokarnanatheshwara Temple',
        category: 'Temples & Heritage',
        slug: 'kudroli-gokarnanatheshwara',
        image: realKudroliTempleImg,
      },
      {
        name: 'St Aloysius Chapel',
        category: 'Cultural Heritage',
        slug: 'st-aloysius-chapel',
        image: realStAloysiusChapelImg,
      },
      {
        name: 'Sultan Battery',
        category: 'Heritage',
        slug: 'sultan-battery',
        image: realSultanBatteryImg,
      },
    ],
  },
}

export function getDiscoverLocationBySlug(slug) {
  if (!slug) return null
  const normalized = slug.toLowerCase().trim()
  if (normalized === 'kudroli-temple') return DISCOVER_LOCATIONS_MAP['kudroli-gokarnanatheshwara']
  if (normalized === 'panambur') return DISCOVER_LOCATIONS_MAP['panambur-beach']
  if (normalized === 'pilikula') return DISCOVER_LOCATIONS_MAP['pilikula-nisargadhama']
  if (normalized === 'sultan-battery-watchtower') return DISCOVER_LOCATIONS_MAP['sultan-battery']
  return DISCOVER_LOCATIONS_MAP[normalized] || null
}
