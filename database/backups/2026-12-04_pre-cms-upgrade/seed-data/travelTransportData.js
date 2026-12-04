// ============================================================================
// travelTransportData.js — Verified Mangalore Transport Information Centre Data
// Covers 4 Primary Corridors: Roadways, Railways, Airways, Waterways & Ports
// Zero fabricated train/bus numbers, schedules, or discontinued flight routes.
// ============================================================================

import roadHighwayImg from '../assets/service-cab-transport.jpg'
import centralStationImg from '../assets/real_mangalore_central_station.jpg'
import airportImg from '../assets/real_mangalore_airport.jpg'
import sultanBatteryImg from '../assets/real_sultan_battery.jpg'
import panamburPortBeachImg from '../assets/real_panambur_beach.jpg'

export const transportHubPillars = [
  {
    id: 'roadways',
    slug: 'roadways',
    title: 'Roadways',
    subtitle: 'National highways, regional city/district connectivity, KSRTC & city bus terminals, and major road junctions.',
    ctaLabel: 'Explore Road Connectivity',
    path: '/travel-journal/transport/roadways',
    image: roadHighwayImg,
    imageAlt: 'Road transport connectivity across Mangaluru highways and coastal routes',
    badge: 'Highways & Buses'
  },
  {
    id: 'railways',
    slug: 'railways',
    title: 'Railways',
    subtitle: 'Mangaluru Central (MAQ), Mangaluru Junction (MAJN), Surathkal, and Western Ghats railway corridors.',
    ctaLabel: 'View Railway Information',
    path: '/travel-journal/transport/railways',
    image: centralStationImg,
    imageAlt: 'Mangaluru Central Railway Station exterior facade and concourse',
    badge: 'Rail Stations & Corridors'
  },
  {
    id: 'airways',
    slug: 'airways',
    title: 'Airways',
    subtitle: 'Mangaluru International Airport (IXE) at Bajpe, ground airport transfers, and official airline resources.',
    ctaLabel: 'Airport Information',
    path: '/travel-journal/transport/airways',
    image: airportImg,
    imageAlt: 'Mangaluru International Airport IXE arrival concourse at Bajpe',
    badge: 'Airport IXE'
  },
  {
    id: 'waterways',
    slug: 'waterways',
    title: 'Waterways & Ship Transport',
    subtitle: 'New Mangalore Port (NMPT), Old Mangalore Port (Bunder), cruise operations, and estuary passenger ferries.',
    ctaLabel: 'Explore Port and Ferry Services',
    path: '/travel-journal/transport/waterways',
    image: sultanBatteryImg,
    imageAlt: 'Gurupura estuary riverfront near Sultan Battery and Boloor ferry dock',
    badge: 'Ports & Local Ferries'
  }
]

export const transportRoadwaysData = {
  title: 'Roadways & Bus Connectivity in Mangaluru',
  subtitle: 'Verified National Highway corridors, KSRTC and city bus terminals, key city road junctions, and local transit options.',
  image: roadHighwayImg,
  imageAlt: 'Coastal highway and passenger road transit network in Dakshina Kannada',
  imageAttribution: 'MangaloreTravells Regional Transit Archive',
  lastVerified: 'Oct 2026',
  overview:
    'Mangaluru sits at the western meeting point of four key National Highways connecting Kerala and coastal Karnataka with the Western Ghats foothills and Mysuru–Bengaluru plateau. Public KSRTC state services, high-frequency private city/express buses, and metered city auto-rickshaws anchor road mobility across the district.',
  regionalConnectivity: [
    {
      corridor: 'Northern Coast (NH-66 North)',
      destinations: ['Udupi', 'Kundapura', 'Karwar', 'Goa'],
      notes: 'Divided coastal highway passing Kulur, Surathkal, and Mulki along the Arabian Sea belt.'
    },
    {
      corridor: 'Southern Coast (NH-66 South)',
      destinations: ['Kasaragod', 'Kannur'],
      notes: 'Exits south via Pumpwell, Thokkottu, and Talapady Karnataka–Kerala border post.'
    },
    {
      corridor: 'Inland Plains & Foothills (NH-75 / NH-73 / NH-169 / NH-275 Link)',
      destinations: ['Bantwal', 'Puttur', 'Sullia', 'Moodbidri', 'Belthangady', 'Dharmasthala', 'Kukke Subrahmanya'],
      notes: 'Primary Dakshina Kannada taluk and temple towns linked via BC Road, Moodbidri, and Mani.'
    },
    {
      corridor: 'Ghat Crossings to Interior Karnataka',
      destinations: ['Hassan', 'Sakleshpur', 'Bengaluru', 'Madikeri', 'Mysuru'],
      notes: 'Routes cross via Shiradi Ghat (NH-75), Charmadi Ghat (NH-73), or Sampaje–Madikeri corridor (joining NH-275 east of Bantwal/Mani).'
    }
  ],
  highways: [
    {
      number: 'NH 66',
      route: 'Panvel – Goa – Karwar – Udupi – Mangaluru – Kasaragod – Kochi',
      connectingTowns: 'Surathkal, Kulur, Kottara, Nanthoor, Pumpwell, Thokkottu, Talapady',
      importance: 'Primary north–south coastal spine serving Udupi, Uttara Kannada, Goa, and North Kerala.',
      directThroughMangaluru: 'Direct corridor through city limits'
    },
    {
      number: 'NH 75',
      route: 'Mangaluru (Nanthoor) – Bantwal (BC Road) – Uppinangady – Sakleshpur – Hassan – Bengaluru',
      connectingTowns: 'Padil, Farangipete, BC Road, Kalladka, Uppinangady, Nelyadi',
      importance: 'Key passenger and freight trunk route across Shiradi Ghat connecting the coast to Bengaluru.',
      directThroughMangaluru: 'Starts directly in Mangaluru'
    },
    {
      number: 'NH 73',
      route: 'Mangaluru / BC Road – Bantwal – Punjalkatte – Belthangady – Ujire – Charmadi – Tumakuru',
      connectingTowns: 'BC Road, Belthangady, Ujire, Kottigehara, Mudigere',
      importance: 'Connects Dakshina Kannada plantation & Dharmasthala belt over scenic Charmadi Ghat.',
      directThroughMangaluru: 'Connects eastward from Bantwal / BC Road'
    },
    {
      number: 'NH 169',
      route: 'Mangaluru (Nanthoor) – Vamanjoor – Moodbidri – Karkala – Kudremukh / Sringeri – Shivamogga',
      connectingTowns: 'Bikarnakatte, Kulashekara, Vamanjoor, Moodbidri, Karkala',
      importance: 'Links coastal Mangaluru with Jain Kashi Moodbidri and central Malnad hill districts.',
      directThroughMangaluru: 'Starts directly in Mangaluru'
    },
    {
      number: 'NH 275 (Regional Onward Link)',
      route: 'Bantwal (Mani Junction) – Puttur – Sullia – Madikeri – Mysuru – Bengaluru',
      connectingTowns: 'Puttur, Bellare/Sullia approach, Sampaje, Madikeri, Kushalnagar, Mysuru',
      importance: 'Essential onward southern highland highway reached via NH-75 up to Bantwal/Mani Junction east of Mangaluru.',
      directThroughMangaluru: 'Joined via NH-75 east at Mani / Bantwal (not inside Mangaluru city)'
    }
  ],
  busTerminals: [
    {
      name: 'KSRTC Bus Stand, Bejai',
      role: 'Primary State Intercity Bus Terminal',
      location: 'Bejai Main Road, Mangaluru',
      connectivity: 'Day and night KSRTC buses to Bengaluru, Mysuru, Madikeri, Hubballi, Goa, Dharmasthala, Kukke, and major coastal cities.',
      mapLink: 'https://www.google.com/maps/search/?api=1&query=KSRTC+Bus+Stand+Bejai+Mangaluru'
    },
    {
      name: 'State Bank (Hampankatta) City Bus Terminus',
      role: 'Central City & Local Bus Hub',
      location: 'Bunder / Old Port Edge beside Clock Tower',
      connectivity: 'Origin point for city private & KSRTC urban buses across Panambur, Surathkal, Tannirbhavi road, Ullal, Vamanjoor, Bajpe, and Kateel.',
      mapLink: 'https://www.google.com/maps/search/?api=1&query=State+Bank+Bus+Terminus+Mangaluru'
    },
    {
      name: 'Private Intercity Coach Boarding Hubs (Lalbagh / KPT / Pumpwell)',
      role: 'Overnight Private Intercity Sleeper & Seater Pickups',
      location: 'Lalbagh, MG Road / Ballalbagh, KPT Junction & Pumpwell',
      connectivity: 'Major overnight coach operators heading to Bengaluru, Mumbai, Pune, Hyderabad, and Ernakulam board passengers along approved agency offices.',
      mapLink: 'https://www.google.com/maps/search/?api=1&query=Pumpwell+Mangaluru'
    },
    {
      name: 'Taluk Bus Terminals (BC Road, Puttur, Moodbidri, Belthangady, Sullia)',
      role: 'District & Rural Feeder Bus Stands',
      location: 'Taluk Headquarters across Dakshina Kannada',
      connectivity: 'Coordinate inland town exchanges linking Dharmasthala, Kukke Subrahmanya, Karkala, and remote Western Ghats village buses.',
      mapLink: 'https://www.google.com/maps/search/?api=1&query=BC+Road+Bus+Stand+Bantwal'
    }
  ],
  majorJunctions: [
    { name: 'Pumpwell (Mahaveer Circle)', type: 'Major Highway Interchange', detail: 'Southern NH-66 gateway connecting Ullal/Kerala route with NH-75 Padil/Bantwal spur and Kankanady.' },
    { name: 'Nanthoor Circle', type: 'Major Highway Convergence', detail: 'Key intersection uniting NH-66 coastal bypass, NH-75 toward BC Road, and NH-169 toward Moodbidri.' },
    { name: 'State Bank & Hampankatta', type: 'Urban Transit Core', detail: 'Central retail & city bus terminus hub close to Mangaluru Central Railway Station (MAQ).' },
    { name: 'Kankanady', type: 'City Transit Hub', detail: 'Hospital/commercial corridor linking Pumpwell, Bendoorwell, and Mangaluru Central approach roads.' },
    { name: 'Bejai & Lalbagh', type: 'Intercity Transit Spine', detail: 'Connects KSRTC Bejai Terminal, MG Road, and northern NH-66 exit.' },
    { name: 'Kottara Chowki & Kulur', type: 'Northern NH-66 Nodes', detail: 'Major northern arterial junctions serving Panambur Port, Tannirbhavi port road turnoff, and Surathkal.' },
    { name: 'Kulashekara & Padil', type: 'Eastern Exit Corridors', detail: 'Eastern approach corridors toward Vamanjoor/Pilikula/Moodbidri (Kulashekara) and Mangaluru Junction MAJN/BC Road (Padil).' },
    { name: 'Surathkal', type: 'Suburban North Junction', detail: 'Suburban educational & coastal bus stop near NITK campus and Surathkal Railway Station.' },
    { name: 'Thokkottu & Talapady', type: 'Southern Corridors', detail: 'Thokkottu serves Ullal/Someshwara turnoff and Deralakatte; Talapady marks the Karnataka–Kerala border highway gate.' },
    { name: 'BC Road (Bantwal Cross)', type: 'District Highway Junction', detail: 'Principal inland hub splitting east toward Dharmasthala/Belthangady (NH-73) and Puttur/Bengaluru (NH-75).' }
  ],
  localTransit: [
    { mode: 'KSRTC Public Buses', info: 'Intercity & express state services booked online at ksrtc.in or KSRTC Bejai counters.' },
    { mode: 'Private City & Taluk Buses', info: 'High-frequency daytime routes connecting neighbourhoods around State Bank; pay fare in cash or supported UPI.' },
    { mode: 'Auto-Rickshaws', info: 'Mangaluru city auto-rickshaws commonly run on digital fare meters during daytime hours.' },
    { mode: 'Cabs, Intercity Taxis & Airport Transfers', info: 'Local day-hire cabs, prepaid airport taxis at IXE, and app-based rides connect all city terminals.' }
  ],
  officialLinks: [
    { label: 'KSRTC Official Booking & Enquiry', url: 'https://ksrtc.in' },
    { label: 'NHAI Highway Information', url: 'https://nhai.gov.in' },
    { label: 'Dakshina Kannada District Official Portal', url: 'https://dk.nic.in' }
  ]
}

export const transportRailwaysData = {
  title: 'Railways & Train Stations in Mangaluru',
  subtitle: 'Verified overview of Mangaluru Central (MAQ), Mangaluru Junction (MAJN), Surathkal, Subrahmanya Road, and major Konkan & Ghat rail corridors.',
  image: centralStationImg,
  imageAlt: 'Mangaluru Central Railway Station building facade',
  imageAttribution: 'MangaloreTravells Archive',
  lastVerified: 'Oct 2026',
  overview:
    'Mangaluru serves as a vital coastal rail crossroads linking the Southern Railway Malabar/Kerala broad-gauge network, the Konkan Railway corridor north toward Goa and Mumbai, and the scenic Western Ghats inland rail corridor climbing via Sakleshpur to Hassan, Mysuru, and Bengaluru.',
  stations: [
    {
      name: 'Mangaluru Central Railway Station',
      code: 'MAQ',
      location: 'Hampankatta / Attavar Border, Central City',
      image: centralStationImg,
      connectivity: 'Origin/terminus station for coastal Kerala trains (Kannur, Kozhikode, Ernakulam, Thiruvananthapuram, Chennai) as well as day/overnight trains toward Madgaon/Mumbai and Bengaluru (check NTES for active services).',
      facilities: 'Retiring rooms, waiting lounges, digital reservation counters, cloakroom/parcel office, prepaid auto/taxi access.',
      localAccess: 'Directly walkable to Hampankatta and minutes from State Bank city bus terminus.',
      mapLink: 'https://www.google.com/maps/search/?api=1&query=Mangaluru+Central+Railway+Station'
    },
    {
      name: 'Mangaluru Junction Railway Station',
      code: 'MAJN',
      location: 'Padil / Kankanady East Edge (~5 km from Hampankatta)',
      image: null,
      connectivity: 'Key through-junction handling north–south Konkan Railway trains bypassing central terminal reversal alongside Hassan/Bengaluru Ghat routes.',
      facilities: 'Passenger waiting halls, refreshment stalls, auto & cab stand outside station forecourt.',
      localAccess: 'Located near Padil / Kankanady road corridors; served by local autos, KSRTC feeder services, and NH-75 city buses.',
      mapLink: 'https://www.google.com/maps/search/?api=1&query=Mangaluru+Junction+Railway+Station'
    },
    {
      name: 'Surathkal Railway Station',
      code: 'SL',
      location: 'Surathkal, Northern Suburban Belt',
      image: null,
      connectivity: 'Key suburban Konkan Railway stop serving NITK campus, Mulki area, and northern coastal travellers.',
      facilities: 'Basic passenger shelters, ticket counter, nearby NH-66 bus stop.',
      localAccess: 'Short auto ride from Surathkal town junction along NH-66.',
      mapLink: 'https://www.google.com/maps/search/?api=1&query=Surathkal+Railway+Station'
    },
    {
      name: 'Subrahmanya Road Railway Station',
      code: 'SBHR',
      location: 'Nettana (~12 km from Kukke Subrahmanya)',
      image: null,
      connectivity: 'Foothills railhead along the Mangaluru Junction – Sakleshpur – Hassan – Bengaluru Ghat railway line serving Kukke pilgrims.',
      facilities: 'Station waiting shelter, feeder bus bay right outside exit.',
      localAccess: 'KSRTC feeder buses and shared local taxis run continuously toward Kukke Subrahmanya temple town.',
      mapLink: 'https://www.google.com/maps/search/?api=1&query=Subrahmanya+Road+Railway+Station'
    },
    {
      name: 'Bantwal Railway Station',
      code: 'BNTL',
      location: 'BC Road / Bantwal area',
      image: null,
      connectivity: 'District rail stop along the Mangaluru–Hassan broad-gauge line serving Bantwal and nearby Belthangady taluk passengers.',
      facilities: 'Basic passenger platform, ticket counter.',
      localAccess: 'Located close to BC Road highway transport junction.',
      mapLink: 'https://www.google.com/maps/search/?api=1&query=Bantwal+Railway+Station'
    }
  ],
  corridors: [
    { name: 'Konkan Railway Corridor', path: 'Mangaluru → Surathkal → Udupi → Karwar → Madgaon (Goa) → Ratnagiri → Mumbai' },
    { name: 'Southern Malabar Corridor', path: 'Mangaluru Central → Kasaragod → Kannur → Kozhikode → Shoranur → Ernakulam / Chennai / Thiruvananthapuram' },
    { name: 'Western Ghats Inland Corridor', path: 'Mangaluru Junction → Bantwal → Subrahmanya Road → Sakleshpur → Hassan → Mysuru / Bengaluru' }
  ],
  officialLinks: [
    { label: 'National Train Enquiry System (Live Schedule)', url: 'https://enquiry.indianrail.gov.in' },
    { label: 'IRCTC Official Ticket Booking', url: 'https://www.irctc.co.in' },
    { label: 'Konkan Railway Corporation Ltd.', url: 'https://konkanrailway.com' }
  ]
}

export const transportAirwaysData = {
  title: 'Airways & Mangaluru International Airport (IXE)',
  subtitle: 'Airport overview, ground transfers, connectivity scope, and official live flight links for IXE at Bajpe.',
  image: airportImg,
  imageAlt: 'Mangaluru International Airport IXE terminal at Bajpe',
  imageAttribution: 'MangaloreTravells Archive',
  lastVerified: 'Oct 2026',
  airportName: 'Mangaluru International Airport',
  iataCode: 'IXE',
  location: 'Bajpe / Kenjar Hilltop (~13–15 km northeast of central Mangaluru)',
  mapLink: 'https://www.google.com/maps/search/?api=1&query=Mangaluru+International+Airport',
  overview:
    'Operated atop Bajpe’s tabletop plateau northeast of the city, Mangaluru International Airport (IXE) serves Coastal Karnataka, Udupi, Manipal, and northern Kasaragod districts with integrated domestic and international terminal operations.',
  connectivity: {
    domestic:
      'Operates regular domestic connections linking Mangaluru with major Indian hubs such as Bengaluru, Mumbai, Delhi, Hyderabad, Chennai, Pune, and coastal hops (always verify active seasonal carrier routes via official airline/airport pages before booking).',
    international:
      'Focuses predominantly on direct Middle East / Gulf connections (including Dubai, Abu Dhabi, Doha, Dammam, Muscat, Bahrain, and Kuwait corridors—check live airline schedules).'
  },
  groundAccess: [
    { mode: 'Road Approach', detail: 'Connected via Bondel–Kavoor–Padavinangady–Bajpe Airport Road to central city wards and NH-66/NH-169 bypass routes.' },
    { mode: 'Airport Bus / Shuttle', detail: 'KSRTC AC airport shuttle & Bajpe corridor buses connect the terminal area with KSRTC Bejai, State Bank, and Udupi/Manipal corridors (confirm departure timings locally).' },
    { mode: 'Prepaid Taxi & App Cabs', detail: 'Licensed airport taxi booths and designated app-cab pickup lanes operate outside the Arrivals concourse.' }
  ],
  facilities: [
    'Integrated domestic & international arrivals/departures concourse',
    'Currency exchange desks, ATMs, and telecom SIM help counters',
    'Food court, café outlets, medical aid kiosk & tourist information support',
    'Designated short-term drop-off and multi-vehicle parking bays'
  ],
  officialLinks: [
    { label: 'Mangaluru International Airport Official Portal', url: 'https://www.mangaluruairport.com' },
    { label: 'Airports Authority of India (AAI)', url: 'https://www.aai.aero' }
  ]
}

export const transportWaterwaysData = {
  title: 'Waterways, Ports & Estuary Ferry Services',
  subtitle: 'Clear operational guide to New Mangalore Port (NMPT), Old Mangalore Port (Bunder), cruise berth facilities, and local Gurupura ferry crossings.',
  image: sultanBatteryImg,
  imageAlt: 'Gurupura River ferry crossing near Sultan Battery watchtower at Boloor',
  imageAttribution: 'MangaloreTravells Maritime & Heritage Desk',
  lastVerified: 'Oct 2026',
  overview:
    'Maritime activity in Mangaluru divides clearly between heavy deep-sea commercial shipping at Panambur, traditional fishing and cargo craft at historic Bunder Old Port, and small passenger river-crossing boats across local estuaries. Regular scheduled coastal passenger liners between Mangaluru and Mumbai/Goa/Kochi are NOT operated.',
  facilities: [
    {
      name: 'New Mangalore Port (NMPT)',
      type: 'Commercial Deep-Water Seaport & Seasonal Cruise Terminal',
      location: 'Panambur, NH-66 North (~10 km from city centre)',
      image: panamburPortBeachImg,
      passengerAvailability: 'Seasonal international/coastal cruise passengers arriving via ticketed cruise liners only; zero daily public ferries.',
      accessRules: 'High-security ISPS customs port zone—general tourist entry is restricted without official port authority permits.',
      connectivity: 'Adjacent to NH-66 highway and Panambur Beach gate.',
      source: 'New Mangalore Port Authority (NMPA)',
      mapLink: 'https://www.google.com/maps/search/?api=1&query=New+Mangalore+Port+Authority+Panambur'
    },
    {
      name: 'Old Mangalore Port (Bunder Harbour)',
      type: 'Historic Fishing Harbour & Coastal Barge / Dhow Wharf',
      location: 'Bunder / Old Port Edge near State Bank',
      image: null,
      passengerAvailability: 'Working fishery landing wharf and traditional timber/cargo dhows (including historical island cargo logistics); not a general tourist passenger ferry hub.',
      accessRules: 'Active fishing auction & cargo dock—observe port safety notices cleanly if strolling adjacent outer roads.',
      connectivity: 'Walkable from State Bank city bus terminus and Mangaluru Central Station.',
      source: 'Karnataka Ports & Fisheries Department Notices',
      mapLink: 'https://www.google.com/maps/search/?api=1&query=Old+Mangalore+Port+Bunder'
    },
    {
      name: 'Sultan Battery – Tannirbhavi Estuary Ferry',
      type: 'Local Passenger River Crossing Service',
      location: 'Boloor (Gurupura Riverfront) ↔ Tannirbhavi Peninsula',
      image: sultanBatteryImg,
      passengerAvailability: 'Public pedestrian & two-wheeler small wooden ferry operating during daylight fair weather (brief ~3–5 minute crossing).',
      accessRules: 'Open to general visitors; crossings may temporarily suspend during rough monsoon currents or high squalls.',
      connectivity: 'Linked by Boloor local autos/buses on city side and Tannirbhavi Tree Park/Blue Flag beach opposite.',
      source: 'Mangaluru Local Estuary Ferry Operations',
      mapLink: 'https://www.google.com/maps/search/?api=1&query=Sultan+Battery+Ferry+Mangaluru'
    }
  ],
  officialLinks: [
    { label: 'New Mangalore Port Authority Official Portal', url: 'https://newmangaloreport.gov.in' },
    { label: 'Karnataka Maritime Board', url: 'https://kmb.karnataka.gov.in' }
  ]
}
