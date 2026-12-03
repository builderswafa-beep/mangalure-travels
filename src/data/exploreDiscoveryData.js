// ============================================================================
// exploreDiscoveryData.js — Verified Events, Nearby Destinations & Itineraries
// Strictly adheres to Part 2–7 and Part 11 accuracy rules:
// - No invented dates, timings, ticket prices, phone numbers, organisers, or ratings
// - Mangaluru / Dakshina Kannada separated from neighbouring districts & states
// ============================================================================

import realDasaraKudroliImg from '../assets/real_dasara_kudroli.jpg'
import realKambalaImg from '../assets/real_kambala.jpg'
import realKudroliTempleImg from '../assets/real_kudroli_temple.jpg'
import realStAloysiusChapelImg from '../assets/real_st_aloysius_chapel.jpg'
import realBekalFortImg from '../assets/real_bekal_fort.jpg'
import realUdupiMalpeImg from '../assets/real_udupi_malpe.jpg'
import realMurudeshwarImg from '../assets/real_murudeshwar.jpg'
import realCoorgHillsImg from '../assets/real_coorg_hills.jpg'

import realPanamburBeachImg from '../assets/real_panambur_beach.jpg'
import realTannirbhaviBeachImg from '../assets/real_tannirbhavi_beach.jpg'
import realSultanBatteryImg from '../assets/real_sultan_battery.jpg'
import coastalSunsetLandscapeImg from '../assets/coastal-sunset-landscape.jpg'
import discoverCoastalLighthouseImg from '../assets/discover-coastal-lighthouse.jpg'
import discoverBeachSunsetImg from '../assets/discover-beach-sunset.jpg'
import discoverPanamburImg from '../assets/real_panambur_beach.jpg'
import discoverSultanBatteryImg from '../assets/real_sultan_battery.jpg'
import introCoastalFortImg from '../assets/intro_coastal_fort_clean.jpg'
import waterfallCleanImg from '../assets/journal/waterfall_clean.jpg'
import guideTravelJournalBeachImg from '../assets/guide-travel-journal-beach-hd.jpg'
import interestCultureImg from '../assets/interest_culture.jpg'

// ── PART 2 & 3: EVENTS & FESTIVALS ──────────────────────────────────────────
export const DISCOVERY_EVENTS = [
  {
    id: 'event-mangalore-dasara',
    slug: 'mangalore-dasara',
    title: 'Mangalore Dasara (Navaratri Mahotsava)',
    shortTitle: 'Mangalore Dasara',
    category: 'Cultural Festival',
    filterTags: ['Festivals', 'Temple Events'],
    season: 'September – October (typical period; annual dates require verification)',
    duration: 'Approximately 10 days, subject to the official annual schedule.',
    location: 'Mangaluru, Karnataka',
    shortIntro:
      'Mangalore Dasara is a major Navaratri celebration in Mangaluru, known for temple festivities, traditional performances, colourful decorations and religious processions.',
    description:
      'A major cultural celebration in Mangaluru featuring Navaratri festivities, decorated temples, religious processions and traditional cultural performances.',
    aboutFestival:
      'Mangalore Dasara is one of the most prominent cultural and religious celebrations in coastal Karnataka. Centred around Navaratri traditions and illuminated city streets, it brings together devotional rituals, traditional folk arts such as Hulivesha (tiger dance), and vibrant processions across Mangaluru.',
    highlights: [
      'Navaratri celebrations',
      'Temple decorations',
      'Traditional cultural performances',
      'Processions and festive atmosphere',
    ],
    scheduleNote:
      'Dates follow the annual lunar calendar. Please check official temple and district announcements for confirmed yearly schedules.',
    image: realDasaraKudroliImg,
    gallery: [realKudroliTempleImg, interestCultureImg],
  },
  {
    id: 'event-kambala',
    slug: 'kambala',
    title: 'Traditional Royal Kambala (Buffalo Race)',
    shortTitle: 'Traditional Royal Kambala',
    category: 'Traditional Sport / Cultural Event',
    filterTags: ['Cultural Events', 'Festivals'],
    season: 'Season generally runs from November to March. Individual event dates vary.',
    duration: 'Event durations vary by local venue and annual calendar.',
    location: 'Coastal Karnataka, including locations around Dakshina Kannada and Udupi.',
    shortIntro:
      'Kambala is a traditional buffalo race associated with the agricultural and cultural heritage of coastal Karnataka. Events are conducted at different venues during the season.',
    description:
      'Kambala is a traditional buffalo race associated with the agricultural and cultural heritage of coastal Karnataka. Events are conducted at different venues during the season.',
    aboutFestival:
      'Rooted in the agrarian thanksgiving traditions of Tulu Nadu, Kambala takes place on specially prepared slush tracks in rural and semi-urban venues across coastal Karnataka. Pairs of trained buffaloes sprint down parallel mud tracks accompanied by traditional folk music and community gatherings.',
    highlights: [
      'Traditional slush-track buffalo racing',
      'Agrarian thanksgiving heritage of coastal Karnataka',
      'Regional folk atmosphere and rural venues',
      'Multiple seasonal meets across Dakshina Kannada and Udupi',
    ],
    scheduleNote:
      'Individual Kambala dates and venues vary each season; verify with official district Kambala committee announcements before travelling.',
    image: realKambalaImg,
    gallery: [realDasaraKudroliImg],
  },
  {
    id: 'event-kite-festival',
    slug: 'international-kite-festival-panambur',
    title: 'International Kite Festival Panambur',
    shortTitle: 'International Kite Festival Panambur',
    category: 'Beach / Cultural Event',
    filterTags: ['Cultural Events'],
    season: 'Dates vary by edition. Check official announcements for the relevant year.',
    duration: 'Subject to edition schedule when organised.',
    location: 'Panambur Beach, Mangaluru, Karnataka',
    shortIntro:
      'A kite-flying event associated with Panambur Beach, featuring colourful kites and beachside activities when organised.',
    description:
      'A kite-flying event associated with Panambur Beach, featuring colourful kites and beachside activities when organised.',
    aboutFestival:
      'Hosted along the wide sandy shoreline of Panambur Beach when organised, the International Kite Festival showcases creative, large-format kites and brings coastal visitors together along the Arabian Sea beachfront.',
    highlights: [
      'Colourful artistic kites along the coastline',
      'Beachside cultural atmosphere at Panambur',
      'Open oceanfront setting',
      'Community gathering when scheduled',
    ],
    scheduleNote:
      'Dates vary by edition and are not fixed every January. Confirm official announcements for the relevant year before planning.',
    image: guideTravelJournalBeachImg,
    gallery: [discoverPanamburImg, coastalSunsetLandscapeImg],
  },
]

// ── PART 4 & 5: NEARBY DESTINATIONS ──────────────────────────────────────────
export const NEARBY_DESTINATIONS = [
  {
    id: 'nearby-udupi-malpe',
    slug: 'udupi-malpe',
    name: 'Udupi & Malpe',
    location: 'Udupi District, Karnataka',
    distanceFromMangaluru: 'Approximately 58 km',
    duration: 'Full day or overnight',
    bestTime: 'October to March',
    transport: 'NH 66 road route, Udupi railway station and intercity buses',
    howToReach: 'From Mangaluru, NH 66 provides the road and intercity bus connection toward Udupi and Malpe. Udupi has a railway station on the Konkan Railway line; local transport is available for Malpe Beach.',
    travelTips: [
      'Check sea conditions before entering the water.',
      'St. Mary’s Island ferry operations are weather and season dependent.',
      'Temple visits may require advance confirmation of darshan rules.',
      'Allow separate time for Udupi town and Malpe Beach.',
    ],
    about:
      'Udupi is closely associated with the Krishna temple tradition and vegetarian cuisine of coastal Karnataka, while Malpe is known for its working harbour and accessible Arabian Sea beach.',
    description:
      "Explore Udupi's coastal atmosphere, beaches and nearby attractions, including Malpe Beach.",
    fullIntro:
      'Udupi is a coastal destination known for its temples, local cuisine and nearby beaches. Malpe Beach offers a popular seaside experience along the Arabian Sea.',
    placesToExplore: [
      {
        name: 'Malpe Beach',
        location: 'Malpe, Udupi District',
        note: 'Popular Arabian Sea shoreline in Udupi District with coastal views and harbour activity.',
      },
      {
        name: 'Udupi Sri Krishna Matha',
        location: 'Udupi, Udupi District',
        note: 'Historic temple complex in Udupi known for its spiritual heritage and traditional Udupi cuisine.',
      },
      {
        name: 'St. Mary’s Islands',
        location: 'Off the coast near Malpe',
        note: 'Basalt rock formations and island scenery reached by authorised ferry services when operating.',
      },
      {
        name: 'Kaup Beach and Lighthouse',
        location: 'Kaup, Udupi District',
        note: 'A coastal beach and lighthouse area south of Udupi.',
      },
    ],
    image: realUdupiMalpeImg,
    imageAlt: 'Coastal destination view of Udupi and Malpe',
    gallery: [],
    mapsQuery: 'Udupi and Malpe Beach, Udupi District, Karnataka',
  },
  {
    id: 'nearby-bekal-fort',
    slug: 'bekal-fort',
    name: 'Bekal Fort',
    location: 'Kasaragod District, Kerala',
    distanceFromMangaluru: 'Approximately 65 km',
    duration: 'Half day or day trip',
    bestTime: 'October to March',
    transport: 'NH 66 road route and Kasaragod-area rail connections',
    howToReach: 'Bekal can be reached by road on NH 66 from Mangaluru. Kasaragod and Bekal Fort stations provide the nearest rail connections, followed by local road transport.',
    travelTips: [
      'Check opening hours and ticket information before visiting.',
      'Carry drinking water and sun protection for exposed ramparts.',
      'Use designated walkways around the fort structures.',
      'Confirm monsoon access and weather conditions.',
    ],
    about:
      'Bekal Fort is a large laterite coastal fort with sweeping views of the Arabian Sea. Its stepped ramparts, observation points and open shoreline make it one of the principal heritage attractions of northern Kerala.',
    description:
      'Visit the historic Bekal Fort overlooking the Arabian Sea and enjoy its coastal surroundings.',
    fullIntro:
      'Bekal Fort is a prominent 17th-century coastal fortification in Kasaragod District, Kerala. Built on a headland jutting into the Arabian Sea, its laterite stone ramparts and watchtowers offer wide ocean views.',
    placesToExplore: [
      {
        name: 'Bekal Fort Ramparts',
        location: 'Bekal, Kasaragod District',
        note: 'Historic laterite stone walls, observation tower, and coastal sea bastions.',
      },
      {
        name: 'Bekal Beach Park & Shoreline',
        note: 'Adjacent coastal stretch overlooking the fort walls and Arabian Sea.',
      },
    ],
    image: realBekalFortImg,
    imageAlt: 'Bekal Fort in Kasaragod District, Kerala',
    gallery: [],
    mapsQuery: 'Bekal Fort, Kasaragod District, Kerala',
  },
  {
    id: 'nearby-murudeshwar',
    slug: 'murudeshwar',
    name: 'Murudeshwar',
    location: 'Uttara Kannada District, Karnataka',
    distanceFromMangaluru: 'Approximately 155 km',
    duration: 'Full day or overnight',
    bestTime: 'October to March',
    transport: 'NH 66 road route and Murdeshwar railway station',
    howToReach: 'Murudeshwar is accessible by NH 66 and intercity buses from Mangaluru. Murdeshwar railway station is on the Konkan Railway line and is the nearest rail stop for local travel.',
    travelTips: [
      'Temple rules and photography restrictions may apply in some areas.',
      'Plan beach visits around local sea conditions.',
      'Allow time for the gopura and seafront approach.',
      'Confirm elevator or viewing arrangements locally.',
    ],
    about:
      'Murudeshwar lies on the Uttara Kannada coast, combining a prominent temple complex with a large Shiva statue and views across the Arabian Sea.',
    description:
      'Discover the famous coastal destination known for its Shiva statue, temple and Arabian Sea views.',
    fullIntro:
      'Situated on a scenic coastal promontory in Uttara Kannada District, Murudeshwar is renowned for its towering Shiva statue, the coastal Murudeshwara Temple gopuram, and panoramic Arabian Sea surroundings.',
    placesToExplore: [
      {
        name: 'Murudeshwara Shiva Statue',
        note: 'Colossal seated statue overlooking the Arabian Sea shoreline.',
      },
      {
        name: 'Murudeshwara Temple & Raja Gopura',
        note: 'Coastal temple complex positioned on Kanduka Hill surrounded by sea views.',
      },
      {
        name: 'Murudeshwar Beach',
        note: 'Sandy beachfront bordering the temple headland.',
      },
    ],
    image: realMurudeshwarImg,
    imageAlt: 'Murudeshwar coastal temple and Shiva statue',
    gallery: [],
    mapsQuery: 'Murudeshwar Temple, Uttara Kannada, Karnataka',
  },
  {
    id: 'nearby-coorg-madikeri',
    slug: 'coorg-madikeri',
    name: 'Coorg / Madikeri',
    location: 'Kodagu District, Karnataka',
    distanceFromMangaluru: 'Approximately 135 km',
    duration: '2–3 days',
    bestTime: 'October to May',
    transport: 'Road and intercity bus services via the Western Ghats',
    howToReach: 'Madikeri is reached by road from Mangaluru through the Western Ghats. No single direct passenger rail station serves Madikeri; road or bus connections are the standard approach.',
    travelTips: [
      'Monsoon travel requires caution on ghat roads.',
      'Book plantation stays and guided estate visits in advance.',
      'Carry a light jacket because hill temperatures vary.',
      'Use local transport and avoid restricted plantation access.',
    ],
    about:
      'Madikeri is the principal town of Kodagu, set among forested hills and coffee estates. The wider region is known for cool weather, plantation landscapes and access to hill viewpoints.',
    description:
      'Explore the green hills, coffee-growing region and scenic landscapes of Kodagu.',
    fullIntro:
      'Madikeri and the wider Kodagu (Coorg) region sit amidst the lush Western Ghats of Karnataka, known for misty hill ridges, coffee plantations, and cool highland landscapes.',
    placesToExplore: [
      {
        name: 'Madikeri Hill Landscapes',
        note: 'Highland town framed by Western Ghats valleys and misty viewpoints.',
      },
      {
        name: 'Kodagu Coffee-Growing Region',
        note: 'Scenic estate-lined hill roads and forested mountain slopes across Kodagu District.',
      },
    ],
    image: realCoorgHillsImg,
    imageAlt: 'Green hill landscape in Kodagu District',
    gallery: [],
    mapsQuery: 'Madikeri, Kodagu District, Karnataka',
  },
]

// ── PART 6 & 7: MANGALORE ITINERARIES ────────────────────────────────────────
export const MANGALORE_ITINERARIES = [
  {
    id: 'itinerary-coastal-getaway',
    slug: 'coastal-mangalore-getaway',
    title: 'Coastal Mangalore Getaway',
    duration: '1 Day',
    category: 'Coastal Experience',
    region: 'Mangaluru, Karnataka',
    routeSummary: 'Panambur • Tannirbhavi • Surathkal',
    description:
      'Discover the coastal beauty of Mangaluru with a relaxing beach-focused experience.',
    heroIntro:
      'Beaches, coastal views and a relaxing experience around Mangaluru.',
    image: coastalSunsetLandscapeImg,
    highlights: [
      {
        name: 'Panambur Beach',
        description: 'A popular beach destination in Mangaluru.',
        image: discoverPanamburImg,
      },
      {
        name: 'Tannirbhavi Beach',
        description: 'A coastal beach known for its seaside atmosphere.',
        image: realTannirbhaviBeachImg,
      },
      {
        name: 'Surathkal Beach',
        description: 'A coastal destination near the NITK lighthouse.',
        image: discoverCoastalLighthouseImg,
      },
    ],
  },
  {
    id: 'itinerary-heritage-culture',
    slug: 'heritage-culture-trail',
    title: 'Heritage & Culture Trail',
    duration: '2 Days',
    category: 'Heritage & Culture',
    region: 'Mangaluru & Dakshina Kannada, Karnataka',
    routeSummary: 'St Aloysius Chapel • Moodabidri • Sultan Battery',
    description:
      'Explore the architectural, religious and cultural heritage of Mangaluru and nearby destinations.',
    heroIntro:
      'Explore historic architecture, religious heritage and cultural attractions around Mangaluru and nearby areas.',
    image: realStAloysiusChapelImg,
    highlights: [
      {
        name: 'St Aloysius Chapel',
        description: 'Historic chapel in Kodialbail, Mangaluru, renowned for its frescoed interior.',
        image: realStAloysiusChapelImg,
      },
      {
        name: 'Moodabidri',
        description: 'Historic Jain heritage town in Dakshina Kannada home to the Thousand Pillar Basadi.',
        image: realKudroliTempleImg,
      },
      {
        name: 'Sultan Battery',
        description: '18th-century black laterite watchtower in Boloor, Mangaluru overlooking the Gurupura River.',
        image: discoverSultanBatteryImg,
      },
    ],
  },
  {
    id: 'itinerary-nature-hills',
    slug: 'nature-hills-escape',
    title: 'Nature & Hills Escape',
    duration: '3 Days',
    category: 'Nature & Landscapes',
    region: 'Belthangady & Western Ghats Region, Dakshina Kannada',
    routeSummary: 'Bandaje Falls • Gadaikallu • Charmadi Ghat',
    description:
      'Discover nature, greenery and scenic landscapes in the surrounding region.',
    heroIntro:
      'Discover green landscapes, waterfalls and scenic destinations around the Western Ghats region.',
    image: waterfallCleanImg,
    highlights: [
      {
        name: 'Bandaje Falls',
        description: 'Western Ghats waterfall in the Belthangady region of Dakshina Kannada.',
        image: waterfallCleanImg,
      },
      {
        name: 'Gadaikallu',
        description: 'Granite monolith hill and Jamalabad Fort in Belthangady, Dakshina Kannada.',
        image: introCoastalFortImg,
      },
      {
        name: 'Charmadi Ghat',
        description: 'Scenic Western Ghats mountain pass connecting Dakshina Kannada to the highlands.',
        image: realCoorgHillsImg,
      },
    ],
  },
  {
    id: 'itinerary-coastal-heritage',
    slug: 'coastal-heritage-trail',
    title: 'Coastal Heritage Trail',
    duration: '2 Days',
    category: 'Coastal & Heritage',
    region: 'Mangaluru & Coastal Dakshina Kannada',
    routeSummary: 'Surathkal • Sultan Battery',
    description:
      'Beaches, forts and heritage spots along the Dakshina Kannada coastline.',
    heroIntro:
      'Discover coastal lighthouses, historic stone watchtowers and serene beaches along the Mangaluru shoreline.',
    image: discoverCoastalLighthouseImg,
    highlights: [
      {
        name: 'Surathkal Lighthouse & Beach',
        description: 'Historic coastal lighthouse perched on rocky outcrops above Surathkal Beach.',
        image: discoverCoastalLighthouseImg,
      },
      {
        name: 'Sultan Battery',
        description: '18th-century black laterite watchtower overlooking the Gurupura River mouth.',
        image: discoverSultanBatteryImg,
      },
      {
        name: 'Panambur Coastline',
        description: 'Wide sandy Arabian Sea shoreline near New Mangalore Port.',
        image: discoverPanamburImg,
      },
    ],
  },
  {
    id: 'itinerary-western-ghats',
    slug: 'western-ghats-retreat',
    title: 'Western Ghats Retreat',
    duration: '3 Days',
    category: 'Hills & Nature Trails',
    region: 'Western Ghats & Belthangady Border Region',
    routeSummary: 'Charmadi Ghat • Bisle',
    description:
      'Scenic hills, viewpoints and nature trails across the Western Ghats.',
    heroIntro:
      'Explore misty mountain passes, rainforest valleys and scenic Western Ghats viewpoints.',
    image: realCoorgHillsImg,
    highlights: [
      {
        name: 'Charmadi Ghat',
        description: 'Winding mountain highway and rainforest valley views in Belthangady region.',
        image: realCoorgHillsImg,
      },
      {
        name: 'Bisle Ghat Region',
        description: 'Scenic Western Ghats forest corridor bordering Dakshina Kannada and Hassan.',
        image: waterfallCleanImg,
      },
      {
        name: 'Gadaikallu Foothills',
        description: 'Dramatic granite peak and historic fort ridge in Belthangady.',
        image: introCoastalFortImg,
      },
    ],
  },
]

export function getDiscoveryEventBySlug(slug) {
  return (
    DISCOVERY_EVENTS.find((ev) => ev.slug === slug || ev.id === slug) ||
    null
  )
}

export function getNearbyDestinationBySlug(slug) {
  return (
    NEARBY_DESTINATIONS.find((d) => d.slug === slug || d.id === slug) ||
    null
  )
}

export function getItineraryBySlug(slug) {
  return (
    MANGALORE_ITINERARIES.find((it) => it.slug === slug || it.id === slug) ||
    null
  )
}
