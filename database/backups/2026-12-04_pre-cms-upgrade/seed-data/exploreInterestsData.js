// ============================================================================
// exploreInterestsData.js — Verified Explore by Interest Data for Dakshina Kannada
// Exact 6 Categories, Deduplicated Records, Accurate Imagery / Neutral Placeholders
// No fabricated prices, timings, ratings, coordinates, or event schedules.
// ============================================================================

import interestCultureImg from '../assets/interest_culture.jpg'
import interestActivitiesImg from '../assets/interest_activities.jpg'
import discoverPilikulaImg from '../assets/real_pilikula_botanical.jpg'
import interestShoppingImg from '../assets/interest_shopping.jpg'
import coastalSunsetLandscapeImg from '../assets/coastal-sunset-landscape.jpg'
import introCoastalFortImg from '../assets/intro_coastal_fort_clean.jpg'
import discoverSultanBatteryImg from '../assets/real_sultan_battery.jpg'
import discoverPanamburImg from '../assets/real_panambur_beach.jpg'
import discoverBeachSunsetImg from '../assets/discover-beach-sunset.jpg'
import discoverCoastalLighthouseImg from '../assets/discover-coastal-lighthouse.jpg'
import discoverKudroliImg from '../assets/real_kudroli_temple.jpg'
import eventDasaraImg from '../assets/real_dasara_kudroli.jpg'
import realKambalaImg from '../assets/real_kambala.jpg'
import realStAloysiusChapelImg from '../assets/real_st_aloysius_chapel.jpg'
import realThousandPillarBasadiImg from '../assets/real_thousand_pillar_basadi.jpg'
import realTannirbhaviBeachImg from '../assets/real_tannirbhavi_beach.jpg'

export const INTEREST_CATEGORIES = [
  {
    id: 'culture-festivals',
    slug: 'culture-festivals',
    title: 'Culture & Festivals',
    subtitle: 'Living Traditions, Folk Arts & Heritage of Dakshina Kannada',
    icon: 'Theater',
    heroImage: interestCultureImg,
    image: interestCultureImg,
    description:
      'Discover the living traditions, folk performances, cultural celebrations and heritage of Dakshina Kannada.',
    subcategories: [
      'All',
      'Cultural Traditions',
      'Festivals & Events',
      'Cultural & Heritage Destinations',
    ],
  },
  {
    id: 'things-to-do',
    slug: 'things-to-do',
    title: 'Things to Do & Activities',
    subtitle: 'Outdoor Adventures, Water Activities & Trekking',
    icon: 'Compass',
    heroImage: interestActivitiesImg,
    image: interestActivitiesImg,
    description:
      'Explore outdoor adventures, water activities, trekking and recreational experiences across Dakshina Kannada.',
    subcategories: [
      'All',
      'Water Activities',
      'Trekking & Forts',
      'Pilikula Experiences',
      'Cultural Experiences',
    ],
  },
  {
    id: 'nature-wildlife',
    slug: 'nature-wildlife',
    title: 'Nature & Wildlife',
    subtitle: 'Waterfalls, Hills, Forests & River Landscapes',
    icon: 'Leaf',
    heroImage: discoverPilikulaImg,
    image: discoverPilikulaImg,
    description:
      'Discover natural landscapes, waterfalls, hills, forests, wildlife and green spaces across Dakshina Kannada.',
    subcategories: [
      'All',
      'Wildlife & Botanical Parks',
      'Waterfalls & Hills',
      'Ghats & River Landscapes',
      'Wildlife Sanctuary',
    ],
  },
  {
    id: 'shopping-markets',
    slug: 'shopping-markets',
    title: 'Shopping & Markets',
    subtitle: 'Malls, Traditional Bazaars & Coastal Specialities',
    icon: 'ShoppingBag',
    heroImage: interestShoppingImg,
    image: interestShoppingImg,
    description:
      'Explore traditional markets, shopping streets, malls and local shopping experiences in Dakshina Kannada.',
    subcategories: [
      'All',
      'Malls',
      'Traditional Shopping Areas',
      'Local Shopping Interests',
    ],
  },
  {
    id: 'photography-spots',
    slug: 'photography-spots',
    title: 'Photography Spots',
    subtitle: 'Coastal Horizons, Heritage Architecture & Western Ghats',
    icon: 'Camera',
    heroImage: coastalSunsetLandscapeImg,
    image: coastalSunsetLandscapeImg,
    description:
      'Discover scenic locations, coastal views, historic architecture, waterfalls and natural landscapes suitable for photography.',
    subcategories: [
      'All',
      'Coastal & River Photography',
      'Heritage Photography',
      'Nature Photography',
    ],
  },
  {
    id: 'hidden-gems',
    slug: 'hidden-gems',
    title: 'Hidden Gems',
    subtitle: 'Quieter Natural Locations & Lesser-Known Heritage',
    icon: 'Sparkles',
    heroImage: introCoastalFortImg,
    image: introCoastalFortImg,
    description:
      'Discover distinctive local destinations, quieter natural locations and lesser-known heritage experiences across Dakshina Kannada.',
    subcategories: [
      'All',
      'Hill Forts & Peaks',
      'Sacred Caves & Hills',
      'Lesser-Known Heritage',
    ],
  },
]

export const EXPLORE_INTEREST_ITEMS = [
  // ==========================================================================
  // 1. CULTURE & FESTIVALS
  // ==========================================================================
  // Cultural Traditions
  {
    id: 'cult-yakshagana',
    slug: 'yakshagana-coastal-dance-drama',
    name: 'Yakshagana',
    primaryCategory: 'culture-festivals',
    secondaryCategories: [],
    subcategory: 'Cultural Traditions',
    locality: 'Mangaluru, Puttur, Sullia & across Dakshina Kannada',
    taluk: 'Dakshina Kannada',
    district: 'Dakshina Kannada',
    description:
      'Traditional coastal Karnataka dance-drama combining elaborate costumes, rhythmic chende percussion, improvised dialogue, and mythological storytelling.',
    fullDesc:
      'Yakshagana is the signature classical folk theatre of coastal Karnataka. Performed traditionally from dusk to dawn by touring repertory troupes (melas), the Tenkuthittu style prevalent in Dakshina Kannada is noted for vigorous footwork, ornate headgear (mundasu), and live accompaniment by the maddale, chende, and bhagavatha (lead singer).',
    culturalSignificance:
      'Preserves centuries of oral epics, Tulu and Kannada poetic traditions, and hereditary costume craftsmanship across temples and cultural sabhas in Dakshina Kannada.',
    whatToExperience: [
      'Observe the intricate hand-painted facial makeup and ornate crowns.',
      'Listen to the live Bhagavatha vocals paired with Chende and Maddale drums.',
      'Attend a scheduled indoor auditorium or temple-ground performance during the winter-summer season.',
    ],
    image: interestCultureImg,
    isVerified: true,
    categoryTitle: 'Culture & Festivals',
  },
  {
    id: 'cult-bhoota-kola',
    slug: 'bhoota-kola-daiva-nema',
    name: 'Bhoota Kola / Daiva Nema',
    primaryCategory: 'culture-festivals',
    secondaryCategories: [],
    subcategory: 'Cultural Traditions',
    locality: 'Villages & Daivasthanas across Dakshina Kannada',
    taluk: 'Dakshina Kannada',
    district: 'Dakshina Kannada',
    description:
      'Traditional Tulu spirit-worship ritual featuring ceremonial music, sacred ornaments, fire torches, and community blessings.',
    fullDesc:
      'Bhoota Kola (or Daiva Nema) is an ancient animistic and folk-spiritual tradition indigenous to Tulu Nadu. Held at village shrines (Daivasthanas) and ancestral manor houses (Guthu Mane), the ritual honours guardian spirits (Daivas) who mediate community justice and bestow blessings.',
    culturalSignificance:
      'A foundational pillar of Tulu heritage uniting agrarian communities, folk musicians, and ritual artists in nocturnal ceremonial gatherings.',
    whatToExperience: [
      'Witness traditional Tembere drumming and Paddana oral ballads.',
      'Respect local shrine etiquette, dress modestly, and follow photography guidelines set by hosts.',
    ],
    image: null,
    isVerified: true,
    categoryTitle: 'Culture & Festivals',
  },
  {
    id: 'cult-kambala',
    slug: 'kambala-traditional-buffalo-racing',
    name: 'Kambala',
    primaryCategory: 'culture-festivals',
    secondaryCategories: [],
    subcategory: 'Cultural Traditions',
    locality: 'Various rural tracks across Dakshina Kannada',
    taluk: 'Dakshina Kannada',
    district: 'Dakshina Kannada',
    description:
      'Traditional slush-track buffalo racing rooted in the agrarian thanksgiving heritage of coastal Karnataka.',
    fullDesc:
      'Kambala is an annual traditional buffalo race held in flooded paddy-field tracks (kare) across Dakshina Kannada. Originally an offering of gratitude to deities for a bountiful harvest, pairs of specially trained buffaloes sprint down parallel mud tracks guided by a runner.',
    culturalSignificance:
      'Showcases the deep bond between Tuluva farming communities and livestock, celebrated with folk music and rural gatherings.',
    whatToExperience: [
      'See traditional categories such as Kane Halage, Adda Halage, Hagga, and Negilu.',
      'Observe the festive rural fair atmosphere around officially scheduled district Kambala venues.',
    ],
    image: realKambalaImg,
    isVerified: true,
    categoryTitle: 'Culture & Festivals',
  },
  {
    id: 'cult-hulivesha',
    slug: 'hulivesha-pili-nalike',
    name: 'Hulivesha / Pili Nalike',
    primaryCategory: 'culture-festivals',
    secondaryCategories: [],
    subcategory: 'Cultural Traditions',
    locality: 'Mangaluru and surrounding towns',
    taluk: 'Mangaluru',
    district: 'Dakshina Kannada',
    description:
      'Energetic tiger-dance folk tradition performed across Mangaluru during Navaratri, Dasara, and Ashtami celebrations.',
    fullDesc:
      'Hulivesha (or Pili Nalike in Tulu) is an iconic folk art where performers are painted with vibrant tiger stripes and perform acrobatic, rhythmic dances to the thunderous beat of the tashe and dolu drums.',
    culturalSignificance:
      'Honours Goddess Sharada and Goddess Durga, whose mount is the tiger, turning city streets and temple courtyards into stages of living folk expression.',
    whatToExperience: [
      'Watch synchronised group choreography, backward flips, and traditional tashe percussion during festival days.',
    ],
    image: null,
    isVerified: true,
    categoryTitle: 'Culture & Festivals',
  },
  {
    id: 'cult-nagaradhane',
    slug: 'nagaradhane-serpent-worship',
    name: 'Nagaradhane',
    primaryCategory: 'culture-festivals',
    secondaryCategories: [],
    subcategory: 'Cultural Traditions',
    locality: 'Sacred groves (Nagabanas) across Dakshina Kannada',
    taluk: 'Dakshina Kannada',
    district: 'Dakshina Kannada',
    description:
      'Traditional serpent worship practised in sacred groves (Nagabanas) and temples throughout Dakshina Kannada.',
    fullDesc:
      'Nagaradhane is one of the oldest spiritual traditions of coastal Karnataka, centred on reverence for serpent deities (Nagas) as protectors of ecology, water sources, and family lineage. Sacred groves (Nagabanas) preserve native biodiversity alongside carved stone Naga idols.',
    culturalSignificance:
      'Links spiritual reverence directly to forest and biodiversity conservation in the coastal belt.',
    whatToExperience: [
      'Learn about sacred Nagabanas and regional rituals such as Nagamandala and Ashlesha Bali.',
    ],
    image: null,
    isVerified: true,
    categoryTitle: 'Culture & Festivals',
  },
  {
    id: 'cult-tulu-folk-arts',
    slug: 'tulu-folk-arts-traditional-performances',
    name: 'Tulu Folk Arts & Traditional Performances',
    primaryCategory: 'culture-festivals',
    secondaryCategories: [],
    subcategory: 'Cultural Traditions',
    locality: 'Dakshina Kannada District',
    taluk: 'Dakshina Kannada',
    district: 'Dakshina Kannada',
    description:
      'Rich repertoire of regional folk traditions including Paddanas, Aati Kalenja, Kangilu, and traditional percussion ensembles.',
    fullDesc:
      'Beyond Yakshagana and Kambala, Dakshina Kannada preserves seasonal folk arts such as Aati Kalenja (monsoon folk dance), Kangilu, Karaga, and Paddanas (sung folk epics in Tulu). These performances reflect agricultural cycles, monsoon folklore, and community storytelling.',
    culturalSignificance:
      'Maintains living oral literature and seasonal rural customs passed down across generations.',
    whatToExperience: [
      'Explore folk art showcases at Pilikula Heritage Village and district cultural festivals.',
    ],
    image: null,
    isVerified: true,
    categoryTitle: 'Culture & Festivals',
  },

  // Festivals & Events
  {
    id: 'fest-mangaluru-dasara',
    slug: 'mangaluru-dasara-kudroli',
    name: 'Mangaluru Dasara',
    primaryCategory: 'culture-festivals',
    secondaryCategories: [],
    subcategory: 'Festivals & Events',
    locality: 'Kudroli Gokarnanatheshwara Temple, Mangaluru',
    taluk: 'Mangaluru',
    district: 'Dakshina Kannada',
    description:
      'Grand annual Navaratri celebration centred at Kudroli Gokarnanatheshwara Temple, known for illuminated streets, Navadurga idols, and processions.',
    fullDesc:
      'Mangaluru Dasara is the city’s largest annual cultural and religious festival, centred around Kudroli Gokarnanatheshwara Temple. Initiated in its modern grand form by Janardhana Poojary, the festival features the installation of Navadurga and Sharada Devi idols, illuminated city avenues, and a grand concluding procession.',
    culturalSignificance:
      'Brings together Hulivesha troupes, cultural tableaux, and visitors from across coastal Karnataka.',
    whatToExperience: [
      'Visit the illuminated Kudroli temple complex during the annual Navaratri season (dates follow the lunar calendar).',
      'Check official temple announcements for confirmed annual dates.',
    ],
    image: eventDasaraImg,
    isVerified: true,
    categoryTitle: 'Culture & Festivals',
  },
  {
    id: 'fest-kambala-events',
    slug: 'kambala-events-dakshina-kannada',
    name: 'Kambala Events',
    primaryCategory: 'culture-festivals',
    secondaryCategories: [],
    subcategory: 'Festivals & Events',
    locality: 'Moodabidri, Bantwal, Puttur, Belthangady & Mulki venues',
    taluk: 'Dakshina Kannada',
    district: 'Dakshina Kannada',
    description:
      'Seasonal traditional Kambala events hosted at designated rural venues across Dakshina Kannada.',
    fullDesc:
      'During the traditional post-monsoon Kambala season, local committees across Dakshina Kannada — including Moodabidri (Koti Chennaya Jodukare), Bantwal, Puttur, Belthangady, and Mulki — host day-and-night buffalo racing meets.',
    culturalSignificance:
      'Each venue carries local historical patronage and draws large community attendance.',
    whatToExperience: [
      'Verify official district Kambala committee schedules before planning a visit.',
    ],
    image: realKambalaImg,
    isVerified: true,
    categoryTitle: 'Culture & Festivals',
  },
  {
    id: 'fest-polali-chendu',
    slug: 'polali-chendu-utsava',
    name: 'Polali Chendu Utsava',
    primaryCategory: 'culture-festivals',
    secondaryCategories: [],
    subcategory: 'Festivals & Events',
    locality: 'Polali, Bantwal Taluk',
    taluk: 'Bantwal',
    district: 'Dakshina Kannada',
    description:
      'Centuries-old annual festival at Sri Rajarajeshwari Temple in Polali featuring a traditional ceremonial leather-ball game.',
    fullDesc:
      'Polali Chendu is a unique annual temple festival at the historic Polali Rajarajeshwari Temple on the banks of the Phalguni (Gurupura) River. Held over multiple days during the annual jathre, hundreds of participants play a symbolic leather-ball game (chendu) representing the triumph of good over evil.',
    culturalSignificance:
      'One of the most distinctive temple-linked community traditions in Dakshina Kannada.',
    whatToExperience: [
      'Observe the traditional Chendu festival grounds adjacent to Polali Temple during the annual festival period.',
    ],
    image: null,
    isVerified: true,
    categoryTitle: 'Culture & Festivals',
  },
  {
    id: 'fest-karavali-utsav',
    slug: 'karavali-utsav-mangaluru',
    name: 'Karavali Utsav',
    primaryCategory: 'culture-festivals',
    secondaryCategories: [],
    subcategory: 'Festivals & Events',
    locality: 'Mangaluru (Karavali Utsav Grounds & Panambur)',
    taluk: 'Mangaluru',
    district: 'Dakshina Kannada',
    description:
      'District cultural festival organised in Mangaluru showcasing coastal music, dance, handicrafts, and regional exhibitions.',
    fullDesc:
      'Karavali Utsav is an annual cultural and arts festival supported by the Dakshina Kannada district administration. It typically includes stage performances, youth cultural competitions, handicraft stalls, and coastal food exhibitions.',
    culturalSignificance:
      'Serves as a district-wide platform for regional artists, artisans, and cultural groups.',
    whatToExperience: [
      'Check official Dakshina Kannada district administration announcements for confirmed annual dates and venues.',
    ],
    image: null,
    isVerified: true,
    categoryTitle: 'Culture & Festivals',
  },
  {
    id: 'fest-laksha-deepotsava',
    slug: 'dharmasthala-laksha-deepotsava',
    name: 'Dharmasthala Laksha Deepotsava',
    primaryCategory: 'culture-festivals',
    secondaryCategories: [],
    subcategory: 'Festivals & Events',
    locality: 'Dharmasthala, Belthangady Taluk',
    taluk: 'Belthangady',
    district: 'Dakshina Kannada',
    description:
      'Annual festival of lights at Sri Kshetra Dharmasthala accompanied by literary and religious conferences.',
    fullDesc:
      'Laksha Deepotsava is celebrated annually in the Kartika month at Dharmasthala. Alongside illuminating the temple complex with oil lamps, the event hosts the Sarva Dharma Sammelana (all-religion conference) and Sahitya Sammelana (literary conference).',
    culturalSignificance:
      'Blends devotional heritage with interfaith dialogue, literature, and traditional cultural performances.',
    whatToExperience: [
      'Consult official Sri Kshetra Dharmasthala announcements for annual Kartika festival dates.',
    ],
    image: null,
    isVerified: true,
    categoryTitle: 'Culture & Festivals',
  },
  {
    id: 'fest-kodial-teru',
    slug: 'kodial-teru-car-street',
    name: 'Kodial Teru',
    primaryCategory: 'culture-festivals',
    secondaryCategories: [],
    subcategory: 'Festivals & Events',
    locality: 'Car Street (Rathabeedi), Mangaluru',
    taluk: 'Mangaluru',
    district: 'Dakshina Kannada',
    description:
      'Historic annual temple chariot festival (Rathotsava) of Sri Venkataramana Temple on Car Street, Mangaluru.',
    fullDesc:
      'Kodial Teru is the grand annual Car Festival of Sri Venkataramana Temple in Car Street (Rathabeedi), Mangaluru. Highlighted by the towering wooden Brahma Ratha drawn through the historic street and the vibrant Okuli colour celebration, it is a cornerstone of GSB and Mangalorean cultural life.',
    culturalSignificance:
      'Preserves centuries of temple chariot craftsmanship, bhajan traditions, and historic Car Street community heritage.',
    whatToExperience: [
      'Visit Car Street during the annual Magha month festival week as announced by Sri Venkataramana Temple.',
    ],
    image: null,
    isVerified: true,
    categoryTitle: 'Culture & Festivals',
  },

  // Cultural & Heritage Destinations
  {
    id: 'dest-st-aloysius-chapel',
    slug: 'st-aloysius-chapel',
    name: 'St Aloysius Chapel',
    primaryCategory: 'culture-festivals',
    secondaryCategories: ['photography-spots'],
    interestSubcategories: { 'photography-spots': 'Heritage Photography' },
    subcategory: 'Cultural & Heritage Destinations',
    locality: 'Kodialbail, Mangaluru',
    taluk: 'Mangaluru',
    district: 'Dakshina Kannada',
    description:
      'Historic 19th-century chapel on Lighthouse Hill renowned for its walls and vaulted ceilings covered in frescoes by Italian Jesuit artist Antonio Moscheni.',
    fullDesc:
      'Built in 1880 and painted between 1899 and 1900 by Bro. Antonio Moscheni S.J., St Aloysius Chapel is one of India’s finest heritage monuments of ecclesiastical art. Almost every surface of the interior is adorned with frescoes and oil-on-canvas paintings.',
    culturalSignificance:
      'A landmark of Mangaluru’s architectural, educational, and artistic heritage.',
    photographySubject:
      'Neoclassical exterior facade, tall arched windows, and campus surroundings (note: interior photography rules are regulated by chapel authorities).',
    whatToExperience: [
      'Admire the vaulted ceiling paintings and detailed biblical frescoes.',
      'Combine with a visit to the nearby Aloyseum museum on the same campus.',
    ],
    image: realStAloysiusChapelImg,
    isVerified: true,
    categoryTitle: 'Culture & Festivals',
  },
  {
    id: 'dest-thousand-pillar-basadi',
    slug: 'thousand-pillar-basadi',
    name: 'Thousand Pillar Basadi',
    primaryCategory: 'culture-festivals',
    secondaryCategories: ['photography-spots'],
    interestSubcategories: { 'photography-spots': 'Heritage Photography' },
    subcategory: 'Cultural & Heritage Destinations',
    locality: 'Moodabidri',
    taluk: 'Moodbidri',
    district: 'Dakshina Kannada',
    description:
      '15th-century Jain temple (Saavira Kambada Basadi) famous for its intricately carved stone pillars, no two of which are identical.',
    fullDesc:
      'Officially known as Tribhuvana Tilaka Chudamani Basadi, the Thousand Pillar Basadi in Moodabidri was constructed in 1430 CE. Its spacious pillared halls, sloping stone roofs adapted to heavy coastal monsoons, and towering Manastambha pillar showcase Vijayanagara-era coastal stone artistry.',
    culturalSignificance:
      'Central monument of Dakshina Kannada’s Jain heritage, earning Moodabidri the title "Jain Kashi".',
    photographySubject:
      'Ornate carved stone pillars, granite mandapa bays, sloping stone eaves, and the monolithic Manastambha in the outer courtyard.',
    whatToExperience: [
      'Examine the unique carvings on the stone pillars in the Bhairadevi Mantapa.',
      'Observe the distinctive coastal Karnataka stone roof architecture.',
    ],
    image: realThousandPillarBasadiImg,
    isVerified: true,
    categoryTitle: 'Culture & Festivals',
  },
  {
    id: 'dest-sultan-battery',
    slug: 'sultan-battery',
    name: 'Sultan Battery',
    primaryCategory: 'culture-festivals',
    secondaryCategories: ['photography-spots'],
    interestSubcategories: { 'photography-spots': 'Heritage Photography' },
    subcategory: 'Cultural & Heritage Destinations',
    locality: 'Boloor, Mangaluru',
    taluk: 'Mangaluru',
    district: 'Dakshina Kannada',
    description:
      '18th-century black laterite stone watchtower built by Tipu Sultan overlooking the Gurupura River and Arabian Sea mouth.',
    fullDesc:
      'Constructed in 1784 by Tipu Sultan using dressed black laterite stones, Sultan Battery served as a strategic coastal watchtower and artillery battery guarding the entrance to the Gurupura River.',
    culturalSignificance:
      'Preserved ASI-protected monument reflecting Mangaluru’s 18th-century maritime defence history.',
    photographySubject:
      'Circular crenellated stone ramparts, cannons, arched recesses, and sweeping views across the Gurupura River toward Tannirbhavi.',
    whatToExperience: [
      'Walk along the upper ramparts overlooking the river mouth.',
      'Observe the black stone masonry and historic cannon placements.',
    ],
    image: discoverSultanBatteryImg,
    isVerified: true,
    categoryTitle: 'Culture & Festivals',
  },
  {
    id: 'dest-pilikula-heritage-village',
    slug: 'pilikula-heritage-village',
    name: 'Pilikula Heritage Village',
    primaryCategory: 'culture-festivals',
    secondaryCategories: ['photography-spots'],
    interestSubcategories: { 'photography-spots': 'Heritage Photography' },
    subcategory: 'Cultural & Heritage Destinations',
    locality: 'Mudushedde, Mangaluru',
    taluk: 'Mangaluru',
    district: 'Dakshina Kannada',
    description:
      'Living cultural complex within Pilikula Nisargadhama showcasing traditional Tulunadu architecture, artisan workshops, and rural crafts.',
    fullDesc:
      'Pilikula Heritage Village recreates and preserves the traditional lifestyle of Dakshina Kannada, featuring artisan workshops for pottery, bamboo weaving, wood carving, and handloom alongside heritage structures.',
    culturalSignificance:
      'Supports local artisans and demonstrates traditional coastal building techniques and crafts.',
    photographySubject:
      'Laterite and tiled-roof heritage buildings, artisan craft demonstrations, and shaded courtyard pathways.',
    whatToExperience: [
      'Watch live demonstrations of terracotta pottery, bamboo craft, and handloom weaving.',
      'Explore the adjoining Guthu Mane manor house.',
    ],
    image: null,
    isVerified: true,
    categoryTitle: 'Culture & Festivals',
  },
  {
    id: 'dest-guthu-mane-pilikula',
    slug: 'guthu-mane-pilikula',
    name: 'Guthu Mane',
    primaryCategory: 'culture-festivals',
    secondaryCategories: [],
    subcategory: 'Cultural & Heritage Destinations',
    locality: 'Pilikula, Mudushedde',
    taluk: 'Mangaluru',
    district: 'Dakshina Kannada',
    description:
      'Authentic reconstruction of a traditional Tulunadu feudal manor house featuring courtyard architecture, carved timber, and agricultural relics.',
    fullDesc:
      'Guthu Mane at Pilikula showcases the architectural layout of a traditional Tuluva manor house, complete with a central open courtyard (chavadi), carved wooden pillars, granary rooms, and displays of historical household and farming implements.',
    culturalSignificance:
      'Preserves vernacular Tulunadu domestic architecture and agrarian social history.',
    whatToExperience: [
      'Tour the central courtyard, wooden balconies, and exhibits of traditional copperware and agricultural tools.',
    ],
    image: null,
    isVerified: true,
    categoryTitle: 'Culture & Festivals',
  },
  {
    id: 'dest-manjusha-museum',
    slug: 'manjusha-museum-dharmasthala',
    name: 'Manjusha Museum',
    primaryCategory: 'culture-festivals',
    secondaryCategories: [],
    subcategory: 'Cultural & Heritage Destinations',
    locality: 'Dharmasthala, Belthangady Taluk',
    taluk: 'Belthangady',
    district: 'Dakshina Kannada',
    description:
      'Renowned museum in Dharmasthala housing rare palm-leaf manuscripts, antique sculptures, terracotta, metalwork, and vintage artefacts.',
    fullDesc:
      'Established under the patronage of Dr. D. Veerendra Heggade, the Manjusha Museum near Sri Kshetra Dharmasthala preserves thousands of antiquities, ancient coins, palm-leaf manuscripts, traditional musical instruments, and religious art from Karnataka.',
    culturalSignificance:
      'One of the finest private heritage museums in coastal Karnataka.',
    whatToExperience: [
      'View centuries-old manuscripts, Chola and Hoysala style bronzes, and regional folk artefacts.',
    ],
    image: null,
    isVerified: true,
    categoryTitle: 'Culture & Festivals',
  },
  {
    id: 'dest-world-konkani-centre',
    slug: 'world-konkani-centre',
    name: 'World Konkani Centre',
    primaryCategory: 'culture-festivals',
    secondaryCategories: [],
    subcategory: 'Cultural & Heritage Destinations',
    locality: 'Shaktinagar, Mangaluru',
    taluk: 'Mangaluru',
    district: 'Dakshina Kannada',
    description:
      'Premier cultural, museum, and research complex in Shaktinagar dedicated to Konkani language, literature, and heritage.',
    fullDesc:
      'Located at Konkani Gaon in Shaktinagar, the World Konkani Centre features a dedicated museum, reference library, Hall of Fame, and convention auditoriums celebrating Konkani-speaking communities and coastal heritage.',
    culturalSignificance:
      'Serves as an international hub for Konkani linguistic and cultural preservation.',
    whatToExperience: [
      'Visit the Konkani cultural museum, Hall of Fame gallery, and research library.',
    ],
    officialUrl: 'https://www.vishwakonkani.org/',
    image: null,
    isVerified: true,
    categoryTitle: 'Culture & Festivals',
  },
  {
    id: 'dest-srimanthi-bai-museum',
    slug: 'srimanthi-bai-memorial-government-museum',
    name: 'Srimanthi Bai Memorial Government Museum',
    primaryCategory: 'culture-festivals',
    secondaryCategories: [],
    subcategory: 'Cultural & Heritage Destinations',
    locality: 'Bejai, Mangaluru',
    taluk: 'Mangaluru',
    district: 'Dakshina Kannada',
    description:
      'Government museum in Bejai housed in the historic 19th-century Bejai Hill estate, displaying regional sculptures, manuscripts, and antiques.',
    fullDesc:
      'Commonly known as the Bejai Museum, the Srimanthi Bai Memorial Government Museum was donated by Col. V.R. Mirajkar in memory of his mother. Its galleries exhibit ancient stone sculptures, wooden carvings, coins, porcelain, and regional historical artefacts.',
    culturalSignificance:
      'Mangaluru’s primary state-run archaeological and historical museum.',
    whatToExperience: [
      'Explore galleries of Jain and Hindu stone sculptures, antique porcelain, and regional manuscripts.',
    ],
    image: null,
    isVerified: true,
    categoryTitle: 'Culture & Festivals',
  },
  {
    id: 'dest-aloyseum',
    slug: 'aloyseum-mangaluru',
    name: 'Aloyseum',
    primaryCategory: 'culture-festivals',
    secondaryCategories: [],
    subcategory: 'Cultural & Heritage Destinations',
    locality: 'St Aloysius Campus, Kodialbail, Mangaluru',
    taluk: 'Mangaluru',
    district: 'Dakshina Kannada',
    description:
      'Historic museum on the St Aloysius campus showcasing colonial-era relics, vintage vehicles, natural history specimens, and regional art.',
    fullDesc:
      'Founded over a century ago and recently modernised, Aloyseum preserves an eclectic collection spanning Mangaluru’s educational history, vintage transport (including Mangaluru’s first car), old coins, stamps, minerals, and ecclesiastical heritage.',
    culturalSignificance:
      'Documents over 140 years of Mangaluru’s social, scientific, and educational evolution.',
    whatToExperience: [
      'See historic photographs of old Mangaluru, vintage automobiles, and rare numismatic collections.',
    ],
    image: null,
    isVerified: true,
    categoryTitle: 'Culture & Festivals',
  },
  {
    id: 'dest-venur-gomateshwara',
    slug: 'venur-gomateshwara',
    name: 'Venur Gomateshwara',
    primaryCategory: 'culture-festivals',
    secondaryCategories: ['photography-spots'],
    interestSubcategories: { 'photography-spots': 'Heritage Photography' },
    subcategory: 'Cultural & Heritage Destinations',
    locality: 'Venur, Belthangady Taluk',
    taluk: 'Belthangady',
    district: 'Dakshina Kannada',
    description:
      '38-foot monolithic stone statue of Lord Bahubali (Gomateshwara) erected in 1604 CE on the banks of the Gurupura River.',
    fullDesc:
      'Commissioned by Timmanna Ajila of the Ajila dynasty in 1604 CE, the monolithic statue of Lord Bahubali at Venur stands 38 feet tall inside a serene stone enclosure overlooking the Phalguni (Gurupura) River, surrounded by ancient Jain Basadis.',
    culturalSignificance:
      'One of Karnataka’s four historic monolithic Bahubali statues and a key centre of Dakshina Kannada’s Jain heritage.',
    photographySubject:
      'The 38-foot monolithic Bahubali statue, surrounding stone colonnades, and adjacent historic Basadis in Venur.',
    whyWorthDiscovering:
      'Far quieter than larger pilgrimage hubs, Venur offers serene riverfront Jain heritage and 17th-century stone architecture.',
    whatToExperience: [
      'Visit the monolithic Bahubali enclosure and explore the neighbouring Shantinatha Basadi.',
    ],
    image: null,
    isVerified: true,
    categoryTitle: 'Culture & Festivals',
  },
  // Note: Kudroli Temple is also included in Heritage Photography via secondary category or dedicated photography link
  {
    id: 'dest-kudroli-gokarnanatheshwara',
    slug: 'kudroli-gokarnanatheshwara',
    name: 'Kudroli Gokarnanatheshwara Temple',
    primaryCategory: 'temples',
    secondaryCategories: ['photography-spots'],
    interestSubcategories: { 'photography-spots': 'Heritage Photography' },
    subcategory: 'Heritage Architecture',
    locality: 'Kudroli, Mangaluru',
    taluk: 'Mangaluru',
    district: 'Dakshina Kannada',
    description:
      'Iconic golden-gopura temple in Kudroli consecrated by Narayana Guru in 1912 and celebrated for its ornate Dravidian-style towers.',
    fullDesc:
      'Dedicated to Lord Gokarnanatheshwara (Shiva), the Kudroli temple features towering sculpted gopurams, golden roof accents, spacious marble courtyards, and serves as the focal point of Mangaluru Dasara.',
    photographySubject:
      'Multi-tiered golden-hued gopurams, symmetrical temple courtyard, and traditional coconut-palm backdrop.',
    whatToExperience: [
      'Observe the ornate gopuram architecture and peaceful temple complex.',
    ],
    image: discoverKudroliImg,
    isVerified: true,
    categoryTitle: 'Temples & Heritage',
  },

  // ==========================================================================
  // 2. THINGS TO DO & ACTIVITIES (Separate from destination listings)
  // ==========================================================================
  {
    id: 'act-surfing-mulki',
    slug: 'activity-surfing-mulki',
    name: 'Surfing — Mulki',
    primaryCategory: 'things-to-do',
    secondaryCategories: [],
    subcategory: 'Water Activities',
    locality: 'Mulki, Dakshina Kannada',
    taluk: 'Mulki',
    district: 'Dakshina Kannada',
    description:
      'Ocean surfing along Mulki’s coastal beaches, recognised as one of India’s earliest surfing hubs.',
    fullDesc:
      'Mulki is widely recognised for its consistent coastal swells and welcoming sandy beach breaks suitable for beginners and experienced surfers alike. Visitors interested in surfing should coordinate directly with local licensed surf schools for current sea conditions and equipment.',
    whatToExperience: [
      'Learn basic paddling and wave-riding fundamentals with local surf instructors when sea conditions permit.',
    ],
    image: interestActivitiesImg,
    isVerified: true,
    categoryTitle: 'Things to Do & Activities',
  },
  {
    id: 'act-kayaking-mulki',
    slug: 'activity-kayaking-mulki-shambhavi',
    name: 'Kayaking — Mulki & Shambhavi River Backwaters',
    primaryCategory: 'things-to-do',
    secondaryCategories: [],
    subcategory: 'Water Activities',
    locality: 'Mulki & Shambhavi River Backwaters',
    taluk: 'Mulki',
    district: 'Dakshina Kannada',
    description:
      'Flat-water kayaking through scenic backwater channels along the Shambhavi River near Mulki, where available.',
    fullDesc:
      'The calm backwaters of the Shambhavi River near Mulki offer peaceful paddling routes bordered by coconut groves and mangrove stretches, subject to local operator availability and tidal conditions.',
    whatToExperience: [
      'Paddle along quiet river bends and observe coastal birdlife (subject to local operator confirmation).',
    ],
    image: null,
    isVerified: true,
    categoryTitle: 'Things to Do & Activities',
  },
  {
    id: 'act-sup-mulki',
    slug: 'activity-stand-up-paddleboarding-mulki',
    name: 'Stand-Up Paddleboarding — Mulki',
    primaryCategory: 'things-to-do',
    secondaryCategories: [],
    subcategory: 'Water Activities',
    locality: 'Mulki (Subject to operator confirmation)',
    taluk: 'Mulki',
    district: 'Dakshina Kannada',
    description:
      'Stand-up paddleboarding on calm backwater stretches in Mulki, subject to local operator confirmation and weather.',
    fullDesc:
      'Stand-up paddleboarding (SUP) is offered seasonally on calm estuarine waters in the Mulki area. Visitors should confirm availability, safety gear, and tidal suitability directly with local operators.',
    whatToExperience: [
      'Enjoy balanced flat-water paddling in calm backwater zones when available.',
    ],
    image: null,
    isVerified: true,
    categoryTitle: 'Things to Do & Activities',
  },
  {
    id: 'act-trek-gadaikallu',
    slug: 'activity-trekking-gadaikallu-jamalabad',
    name: 'Trekking — Gadaikallu / Jamalabad Fort',
    primaryCategory: 'things-to-do',
    secondaryCategories: [],
    subcategory: 'Trekking & Forts',
    locality: 'Belthangady Taluk',
    taluk: 'Belthangady',
    district: 'Dakshina Kannada',
    description:
      'Steep stone-stepped hill trek ascending the granite monolith of Jamalabad Fort (Gadaikallu) in Belthangady.',
    fullDesc:
      'The trek to Gadaikallu (Jamalabad Fort) climbs rock-cut stone steps carved into a dramatic granite outcrop. Trekkers pass fortified gateways and stone walls to reach the summit plateau overlooking the Belthangady valley.',
    whatToExperience: [
      'Ascend historic stone steps and explore the summit fort ruins and water tanks.',
      'Carry adequate drinking water and check local forest/entry guidelines before starting.',
    ],
    image: null,
    isVerified: true,
    categoryTitle: 'Things to Do & Activities',
  },
  {
    id: 'act-trek-bandaje',
    slug: 'activity-trekking-bandaje-falls',
    name: 'Trekking — Bandaje Falls',
    primaryCategory: 'things-to-do',
    secondaryCategories: [],
    subcategory: 'Trekking & Forts',
    locality: 'Belthangady Region',
    taluk: 'Belthangady',
    district: 'Dakshina Kannada',
    description:
      'Western Ghats forest and grassland trek leading to the remote Bandaje Arbi waterfall in Belthangady.',
    fullDesc:
      'Bandaje Falls is accessed via a scenic trail through Western Ghats shola forests and rolling grasslands in Belthangady taluk. Forest department permissions and local guide requirements apply depending on the season.',
    whatToExperience: [
      'Trek through Western Ghats grasslands and forest trails; verify Forest Department permit rules prior to travel.',
    ],
    image: null,
    isVerified: true,
    categoryTitle: 'Things to Do & Activities',
  },
  {
    id: 'act-trek-ballarayanadurga',
    slug: 'activity-trekking-ballarayanadurga-fort',
    name: 'Trekking — Ballarayanadurga Fort',
    primaryCategory: 'things-to-do',
    secondaryCategories: [],
    subcategory: 'Trekking & Forts',
    locality: 'Belthangady Region',
    taluk: 'Belthangady',
    district: 'Dakshina Kannada',
    description:
      'Ridge-line trek to the 17th-century Hoysala/Nayaka hill fort ruins of Ballarayanadurga in the Western Ghats.',
    fullDesc:
      'Situated high in the Western Ghats on the Dakshina Kannada–Chikkamagaluru border ridge, Ballarayanadurga Fort rewards trekkers with expansive mist-covered valley vistas and historic stone ramparts. Check Forest Department permissions before trekking.',
    whatToExperience: [
      'Walk along the historic ridge fort walls overlooking Western Ghats valleys.',
    ],
    image: null,
    isVerified: true,
    categoryTitle: 'Things to Do & Activities',
  },
  {
    id: 'act-boating-pilikula',
    slug: 'activity-boating-pilikula-lake',
    name: 'Boating — Pilikula Lake',
    primaryCategory: 'things-to-do',
    secondaryCategories: [],
    subcategory: 'Pilikula Experiences',
    locality: 'Pilikula, Mudushedde, Mangaluru',
    taluk: 'Mangaluru',
    district: 'Dakshina Kannada',
    description:
      'Leisure boating on the calm freshwater lake inside Pilikula Nisargadhama, subject to current availability.',
    fullDesc:
      'Pilikula Lake offers pedal and row boating surrounded by wooded parkland inside Pilikula Nisargadhama. Boating operations are managed by the park authorities and are subject to daily maintenance and weather conditions.',
    whatToExperience: [
      'Enjoy a peaceful boat ride around the tree-lined lake when operational.',
    ],
    image: discoverPilikulaImg,
    isVerified: true,
    categoryTitle: 'Things to Do & Activities',
  },
  {
    id: 'act-visit-pilikula-zoo',
    slug: 'activity-visit-pilikula-biological-park',
    name: 'Visit Pilikula Biological Park',
    primaryCategory: 'things-to-do',
    secondaryCategories: [],
    subcategory: 'Pilikula Experiences',
    locality: 'Pilikula, Mudushedde, Mangaluru',
    taluk: 'Mangaluru',
    district: 'Dakshina Kannada',
    description:
      'Explore the spacious zoological park featuring native Western Ghats fauna in naturalistic enclosures.',
    fullDesc:
      'Pilikula Biological Park is a major conservation and wildlife education centre in Dakshina Kannada, home to tigers, leopards, king cobras, and native bird species in large wooded enclosures.',
    whatToExperience: [
      'Walk the shaded zoo circuit and learn about Western Ghats wildlife conservation.',
    ],
    image: null,
    isVerified: true,
    categoryTitle: 'Things to Do & Activities',
  },
  {
    id: 'act-visit-pilikula-science',
    slug: 'activity-visit-pilikula-regional-science-centre',
    name: 'Visit Pilikula Regional Science Centre',
    primaryCategory: 'things-to-do',
    secondaryCategories: [],
    subcategory: 'Pilikula Experiences',
    locality: 'Pilikula, Mudushedde, Mangaluru',
    taluk: 'Mangaluru',
    district: 'Dakshina Kannada',
    description:
      'Interactive science museum and outdoor science park designed for students, families, and curious travellers.',
    fullDesc:
      'The Pilikula Regional Science Centre features hands-on physics, biodiversity, and coastal ecology galleries alongside a manicured outdoor science park.',
    whatToExperience: [
      'Explore interactive science exhibits and outdoor demonstration models.',
    ],
    image: null,
    isVerified: true,
    categoryTitle: 'Things to Do & Activities',
  },
  {
    id: 'act-explore-pilikula-heritage',
    slug: 'activity-explore-pilikula-heritage-village',
    name: 'Explore Pilikula Heritage Village',
    primaryCategory: 'things-to-do',
    secondaryCategories: [],
    subcategory: 'Pilikula Experiences',
    locality: 'Pilikula, Mudushedde, Mangaluru',
    taluk: 'Mangaluru',
    district: 'Dakshina Kannada',
    description:
      'Walk through traditional craft workshops, potteries, and heritage structures celebrating Tulunadu culture.',
    fullDesc:
      'Visitors can spend an afternoon observing traditional artisans crafting terracotta, cane, and handloom textiles while touring the neighbouring Guthu Mane.',
    whatToExperience: [
      'Watch regional artisans at work and browse authentic local crafts.',
    ],
    image: null,
    isVerified: true,
    categoryTitle: 'Things to Do & Activities',
  },
  {
    id: 'act-visit-pilikula-planetarium',
    slug: 'activity-visit-pilikula-planetarium',
    name: 'Visit Pilikula Swami Vivekananda Planetarium',
    primaryCategory: 'things-to-do',
    secondaryCategories: [],
    subcategory: 'Pilikula Experiences',
    locality: 'Pilikula, Mudushedde, Mangaluru',
    taluk: 'Mangaluru',
    district: 'Dakshina Kannada',
    description:
      '3D digital dome planetarium offering astronomy shows and educational space science programmes.',
    fullDesc:
      'Swami Vivekananda Planetarium at Pilikula is India’s first 3D 8K digital planetarium, presenting daily educational astronomy shows for visitors and school groups (check official planetarium counters for show timings).',
    whatToExperience: [
      'Experience immersive dome astronomy shows inside the 3D planetarium.',
    ],
    image: null,
    isVerified: true,
    categoryTitle: 'Things to Do & Activities',
  },
  {
    id: 'act-visit-pilikula-arboretum',
    slug: 'activity-visit-pilikula-arboretum',
    name: 'Visit Pilikula Arboretum',
    primaryCategory: 'things-to-do',
    secondaryCategories: [],
    subcategory: 'Pilikula Experiences',
    locality: 'Pilikula, Mudushedde, Mangaluru',
    taluk: 'Mangaluru',
    district: 'Dakshina Kannada',
    description:
      'Botanical reserve and arboretum conserving rare, endemic, and medicinal flora of the Western Ghats.',
    fullDesc:
      'The Pilikula Arboretum houses hundreds of native Western Ghats tree species, medicinal plants, and shaded walking trails ideal for quiet botanical walks.',
    whatToExperience: [
      'Stroll along quiet forest trails and identify tagged native Western Ghats tree species.',
    ],
    image: null,
    isVerified: true,
    categoryTitle: 'Things to Do & Activities',
  },
  {
    id: 'act-attend-yakshagana',
    slug: 'activity-attend-yakshagana-performance',
    name: 'Attend a Yakshagana Performance',
    primaryCategory: 'things-to-do',
    secondaryCategories: [],
    subcategory: 'Cultural Experiences',
    locality: 'Mangaluru & Dakshina Kannada (When scheduled)',
    taluk: 'Dakshina Kannada',
    district: 'Dakshina Kannada',
    description:
      'Experience a live Tenkuthittu Yakshagana performance at a local cultural hall or temple courtyard when scheduled.',
    fullDesc:
      'Attending a live Yakshagana show is one of the most memorable cultural experiences in Dakshina Kannada. Performances are typically scheduled during the non-monsoon season at Town Hall, Don Bosco Hall, and temple precincts.',
    whatToExperience: [
      'Check local cultural sabha calendars or temple announcements for upcoming shows.',
    ],
    image: interestCultureImg,
    isVerified: true,
    categoryTitle: 'Things to Do & Activities',
  },
  {
    id: 'act-watch-kambala',
    slug: 'activity-watch-kambala-events',
    name: 'Watch Kambala Events',
    primaryCategory: 'things-to-do',
    secondaryCategories: [],
    subcategory: 'Cultural Experiences',
    locality: 'District Kambala Venues (During event season)',
    taluk: 'Dakshina Kannada',
    district: 'Dakshina Kannada',
    description:
      'Witness traditional buffalo racing at recognised rural Kambala venues during the actual winter-spring event season.',
    fullDesc:
      'Kambala events take place during the official post-monsoon season across Dakshina Kannada. Spectators gather around flooded tracks to cheer on traditional racing pairs.',
    whatToExperience: [
      'Confirm official event dates with district Kambala organisers before travelling.',
    ],
    image: null,
    isVerified: true,
    categoryTitle: 'Things to Do & Activities',
  },

  // ==========================================================================
  // 3. NATURE & WILDLIFE
  // ==========================================================================
  {
    id: 'nat-pilikula-bio-park',
    slug: 'pilikula-biological-park',
    name: 'Pilikula Biological Park',
    primaryCategory: 'nature-wildlife',
    secondaryCategories: [],
    subcategory: 'Wildlife & Botanical Parks',
    locality: 'Mudushedde, Mangaluru',
    taluk: 'Mangaluru',
    district: 'Dakshina Kannada',
    description:
      'Accredited zoological park spanning wooded hills in Mudushedde, dedicated to Western Ghats wildlife conservation.',
    fullDesc:
      'Recognised by the Central Zoo Authority, Pilikula Biological Park provides spacious, naturalised habitats for Bengal tigers, leopards, sloth bears, reptiles, and native avian species.',
    naturalFeatures:
      'Wooded lateritic hillslopes, natural shade canopy, and dedicated reptile and aviary zones.',
    whatToExperience: [
      'Observe native Western Ghats fauna and conservation breeding exhibits.',
    ],
    image: null,
    isVerified: true,
    categoryTitle: 'Nature & Wildlife',
  },
  {
    id: 'nat-pilikula-arboretum',
    slug: 'pilikula-arboretum',
    name: 'Pilikula Arboretum',
    primaryCategory: 'nature-wildlife',
    secondaryCategories: ['photography-spots'],
    interestSubcategories: { 'photography-spots': 'Nature Photography' },
    subcategory: 'Wildlife & Botanical Parks',
    locality: 'Mudushedde, Mangaluru',
    taluk: 'Mangaluru',
    district: 'Dakshina Kannada',
    description:
      'Living botanical museum preserving threatened and endemic Western Ghats trees, palms, and medicinal plants.',
    fullDesc:
      'Developed as a conservation sanctuary for regional flora, Pilikula Arboretum features documented collections of rare Western Ghats forest species, bamboo groves, and medicinal herb gardens.',
    naturalFeatures:
      'Dense evergreen and semi-evergreen tree cover supporting butterflies and woodland birds.',
    photographySubject:
      'Canopy-shaded botanical trails, endemic forest flora, and dappled woodland light.',
    whatToExperience: [
      'Walk peaceful nature trails surrounded by labelled native tree species.',
    ],
    image: null,
    isVerified: true,
    categoryTitle: 'Nature & Wildlife',
  },
  {
    id: 'nat-pilikula-lake',
    slug: 'pilikula-lake',
    name: 'Pilikula Lake',
    primaryCategory: 'nature-wildlife',
    secondaryCategories: ['photography-spots'],
    interestSubcategories: { 'photography-spots': 'Nature Photography' },
    subcategory: 'Wildlife & Botanical Parks',
    locality: 'Mudushedde, Mangaluru',
    taluk: 'Mangaluru',
    district: 'Dakshina Kannada',
    description:
      'Scenic freshwater lake nestled amidst lush greenery inside Pilikula Nisargadhama.',
    fullDesc:
      'Pilikula Lake forms the tranquil heart of the Pilikula eco-complex, surrounded by walking paths, lakeside pavilions, and dense tropical foliage.',
    naturalFeatures:
      'Calm freshwater basin bordered by native trees and frequented by waterbirds.',
    photographySubject:
      'Reflections of surrounding tropical greenery and lakeside pavilions on calm waters.',
    whatToExperience: [
      'Stroll along the lakeside promenade and enjoy serene green views.',
    ],
    image: discoverPilikulaImg,
    isVerified: true,
    categoryTitle: 'Nature & Wildlife',
  },
  {
    id: 'nat-bandaje-falls',
    slug: 'bandaje-falls',
    name: 'Bandaje Falls',
    primaryCategory: 'nature-wildlife',
    secondaryCategories: ['photography-spots'],
    interestSubcategories: { 'photography-spots': 'Nature Photography' },
    subcategory: 'Waterfalls & Hills',
    locality: 'Belthangady Region',
    taluk: 'Belthangady',
    district: 'Dakshina Kannada',
    description:
      'Remote Western Ghats waterfall cascading from the Charmadi–Ballarayanadurga ridge in Belthangady taluk.',
    fullDesc:
      'Bandaje Arbi Falls is a striking natural cascade tucked deep within the Western Ghats of Belthangady region. Accessed via forest and grassland trekking routes, it requires adherence to Forest Department regulations.',
    naturalFeatures:
      'High-altitude Western Ghats stream plunging over rocky cliffs amidst shola-grassland terrain.',
    photographySubject:
      'Steep mountain waterfall framed by green Western Ghats ridges and mist.',
    whatToExperience: [
      'Admire the waterfall from safe vantage points along permitted trekking trails.',
    ],
    image: null,
    isVerified: true,
    categoryTitle: 'Nature & Wildlife',
  },
  {
    id: 'nat-gadaikallu-hill',
    slug: 'gadaikallu-hill',
    name: 'Gadaikallu Hill',
    primaryCategory: 'nature-wildlife',
    secondaryCategories: ['photography-spots'],
    interestSubcategories: { 'photography-spots': 'Nature Photography' },
    subcategory: 'Waterfalls & Hills',
    locality: 'Belthangady',
    taluk: 'Belthangady',
    district: 'Dakshina Kannada',
    description:
      'Prominent granite monolith rising above Belthangady, crowned by the historic Jamalabad Fort.',
    fullDesc:
      'Gadaikallu Hill is one of Dakshina Kannada’s most recognisable geological landmarks. Rising steeply from the surrounding foothills, its rocky flanks support hardy hill flora and offer wide views of the Western Ghats.',
    naturalFeatures:
      'Exposed granite monolith surrounded by foothill forests and agricultural valleys.',
    photographySubject:
      'Dramatic granite peak silhouette, rock-cut steps, and sweeping panoramic views across Belthangady.',
    whatToExperience: [
      'Observe the granite formation and valley views from the summit plateau.',
    ],
    image: null,
    isVerified: true,
    categoryTitle: 'Nature & Wildlife',
  },
  {
    id: 'nat-ballarayanadurga',
    slug: 'ballarayanadurga',
    name: 'Ballarayanadurga',
    primaryCategory: 'nature-wildlife',
    secondaryCategories: ['photography-spots'],
    interestSubcategories: { 'photography-spots': 'Nature Photography' },
    subcategory: 'Waterfalls & Hills',
    locality: 'Belthangady Region',
    taluk: 'Belthangady',
    district: 'Dakshina Kannada',
    description:
      'Scenic Western Ghats ridge and historic hill fort offering sweeping views of forested valleys.',
    fullDesc:
      'Ballarayanadurga sits along the Western Ghats crest adjoining Belthangady taluk. Known for rolling grassy slopes, cool mountain winds, and stone fort remnants, it is a prized natural landscape.',
    naturalFeatures:
      'Montane grasslands, shola forest pockets, and dramatic escarpment drop-offs.',
    photographySubject:
      'Mist-draped Western Ghats mountain ridges, grassy slopes, and weathered stone fort walls.',
    whatToExperience: [
      'Experience cool mountain air and panoramic ridge-line scenery (with required forest permits).',
    ],
    image: null,
    isVerified: true,
    categoryTitle: 'Nature & Wildlife',
  },
  {
    id: 'nat-charmadi-ghat',
    slug: 'charmadi-ghat-landscapes',
    name: 'Charmadi Ghat Landscapes',
    primaryCategory: 'nature-wildlife',
    secondaryCategories: ['photography-spots'],
    interestSubcategories: { 'photography-spots': 'Nature Photography' },
    subcategory: 'Ghats & River Landscapes',
    locality: 'Belthangady Region',
    taluk: 'Belthangady',
    district: 'Dakshina Kannada',
    description:
      'Winding Western Ghats mountain pass connecting Dakshina Kannada to the highlands amidst misty peaks and seasonal streams.',
    fullDesc:
      'The Charmadi Ghat stretch ascending from Belthangady taluk is celebrated for lush rainforest valleys, hairpin bends, and misty hill views—especially vibrant during and after the monsoon.',
    naturalFeatures:
      'Tropical evergreen forest slopes, seasonal hillside cascades, and deep valley gorges.',
    photographySubject:
      'Misty mountain valleys, winding ghat road curves, and monsoon-fed hillside streams from safe pull-offs.',
    whatToExperience: [
      'Enjoy scenic mountain vistas along the ghat highway while exercising caution on narrow curves.',
    ],
    image: null,
    isVerified: true,
    categoryTitle: 'Nature & Wildlife',
  },
  {
    id: 'nat-netravathi-river',
    slug: 'netravathi-river-landscapes',
    name: 'Netravathi River Landscapes',
    primaryCategory: 'nature-wildlife',
    secondaryCategories: [],
    subcategory: 'Ghats & River Landscapes',
    locality: 'Bantwal, Uppinangady & Mangaluru Estuaries',
    taluk: 'Dakshina Kannada',
    district: 'Dakshina Kannada',
    description:
      'Lifeline river of Dakshina Kannada flowing from the Western Ghats through Uppinangady and Bantwal to the Arabian Sea.',
    fullDesc:
      'Originating in the Western Ghats, the Netravathi River shapes the geography, agriculture, and coastal estuaries of Dakshina Kannada. From its confluence with the Kumaradhara at Uppinangady to the wide estuarine islands near Mangaluru, its banks offer serene riverine scenery.',
    naturalFeatures:
      'Broad riverine plains, alluvial sandbars, and estuarine mangrove habitats.',
    whatToExperience: [
      'View the river’s expanse from Bantwal, Uppinangady Sangama, and the Netravathi bridge approaches.',
    ],
    image: null,
    isVerified: true,
    categoryTitle: 'Nature & Wildlife',
  },
  {
    id: 'nat-gurupura-river',
    slug: 'gurupura-river-landscapes',
    name: 'Gurupura River Landscapes',
    primaryCategory: 'nature-wildlife',
    secondaryCategories: [],
    subcategory: 'Ghats & River Landscapes',
    locality: 'Gurupura, Polali, Kuloor & Sultan Battery',
    taluk: 'Mangaluru',
    district: 'Dakshina Kannada',
    description:
      'Coastal river (Phalguni) winding past Polali and Gurupura before meeting the Arabian Sea alongside the Netravathi.',
    fullDesc:
      'Also known as the Phalguni River, the Gurupura River meanders across Dakshina Kannada, passing historic temple towns and palm-fringed banks before forming the scenic estuary at Sultan Battery and Tannirbhavi.',
    naturalFeatures:
      'Palm-lined riverbanks, estuarine sandspits, and coastal backwater ecosystems.',
    whatToExperience: [
      'Observe fishing boats and backwater reflections along the Kuloor and Sultan Battery riverfronts.',
    ],
    image: null,
    isVerified: true,
    categoryTitle: 'Nature & Wildlife',
  },
  {
    id: 'nat-pushpagiri-sanctuary',
    slug: 'pushpagiri-wildlife-sanctuary-dk',
    name: 'Pushpagiri Wildlife Sanctuary (Dakshina Kannada Access)',
    primaryCategory: 'nature-wildlife',
    secondaryCategories: [],
    subcategory: 'Wildlife Sanctuary',
    locality: 'Kukke Subrahmanya Forest Checkpost, Kadaba Taluk',
    taluk: 'Kadaba',
    district: 'Dakshina Kannada',
    description:
      'Protected Western Ghats wildlife sanctuary accessed on the Dakshina Kannada side via the Kukke Subrahmanya Forest Department checkpost.',
    fullDesc:
      'Part of the Western Ghats biodiversity hotspot, the Pushpagiri Wildlife Sanctuary borders Dakshina Kannada near Kukke Subrahmanya. The western gateway into the sanctuary and the Kumara Parvatha trailhead is regulated by the Karnataka Forest Department checkpost at Subrahmanya.',
    naturalFeatures:
      'Dense evergreen rainforests, shola-grassland peaks, and habitats of endangered Western Ghats flora and fauna.',
    whatToExperience: [
      'Obtain mandatory Karnataka Forest Department entry permits at Subrahmanya before entering sanctuary trails.',
      'Follow strict plastic-free and seasonal forest access regulations.',
    ],
    image: null,
    isVerified: true,
    categoryTitle: 'Nature & Wildlife',
  },

  // ==========================================================================
  // 4. SHOPPING & MARKETS
  // ==========================================================================
  // Malls
  {
    id: 'shop-city-centre-mall',
    slug: 'city-centre-mall',
    name: 'City Centre Mall',
    primaryCategory: 'shopping-markets',
    secondaryCategories: [],
    subcategory: 'Malls',
    locality: 'K.S. Rao Road, Hampankatta, Mangaluru',
    taluk: 'Mangaluru',
    district: 'Dakshina Kannada',
    description:
      'Major multi-level shopping mall on K.S. Rao Road featuring national retail brands, dining, and a multiplex cinema.',
    fullDesc:
      'Operational in the heart of Hampankatta on K.S. Rao Road, City Centre Mall is one of Mangaluru’s largest modern retail destinations, housing apparel stores, electronics, a food court, and Cinepolis multiplex.',
    whatToExperience: [
      'Browse multi-brand retail, dining outlets, and cinema entertainment in central Mangaluru.',
    ],
    image: null,
    isVerified: true,
    categoryTitle: 'Shopping & Markets',
  },
  {
    id: 'shop-fiza-by-nexus',
    slug: 'fiza-by-nexus-mall',
    name: 'Fiza by Nexus',
    primaryCategory: 'shopping-markets',
    secondaryCategories: [],
    subcategory: 'Malls',
    locality: 'Pandeshwar, Mangaluru',
    taluk: 'Mangaluru',
    district: 'Dakshina Kannada',
    description:
      'Large operational lifestyle mall in Pandeshwar (formerly Forum Fiza Mall) with fashion outlets, hypermarket, food court, and PVR cinema.',
    fullDesc:
      'Located on Pandeshwar Road near Mangaladevi Temple Road, Fiza by Nexus is an active modern shopping complex offering fashion, lifestyle brands, family dining, and multiplex entertainment.',
    whatToExperience: [
      'Explore anchor fashion stores, family entertainment, and dining options in Pandeshwar.',
    ],
    image: null,
    isVerified: true,
    categoryTitle: 'Shopping & Markets',
  },
  {
    id: 'shop-bharath-mall',
    slug: 'bharath-mall',
    name: 'Bharath Mall',
    primaryCategory: 'shopping-markets',
    secondaryCategories: [],
    subcategory: 'Malls',
    locality: 'Bejai, Mangaluru',
    taluk: 'Mangaluru',
    district: 'Dakshina Kannada',
    description:
      'Operational shopping and entertainment centre opposite the Bejai KSRTC Bus Stand, featuring retail anchors and Bharath Cinemas.',
    fullDesc:
      'Conveniently located in Bejai opposite the KSRTC Bus Stand, Bharath Mall is an active retail destination featuring sportswear, supermarket shopping, local eateries, and Bharath Cinemas multiplex.',
    whatToExperience: [
      'Shop for everyday essentials, sportswear, and enjoy local dining in Bejai.',
    ],
    image: null,
    isVerified: true,
    categoryTitle: 'Shopping & Markets',
  },

  // Traditional Shopping Areas
  {
    id: 'shop-central-market',
    slug: 'central-market-mangaluru',
    name: 'Central Market',
    primaryCategory: 'shopping-markets',
    secondaryCategories: [],
    subcategory: 'Traditional Shopping Areas',
    locality: 'Hampankatta / Market Road, Mangaluru',
    taluk: 'Mangaluru',
    district: 'Dakshina Kannada',
    description:
      'Historic wholesale and retail market hub in central Mangaluru known for fresh produce, spices, flowers, and coastal essentials.',
    fullDesc:
      'Central Market has long served as the bustling commercial core of Mangaluru for fresh coastal vegetables, fruits, spices, flowers, and everyday provisions.',
    whatToExperience: [
      'Experience the lively morning trade of coastal produce, flowers, and regional spices.',
    ],
    image: null,
    isVerified: true,
    categoryTitle: 'Shopping & Markets',
  },
  {
    id: 'shop-bunder-market',
    slug: 'bunder-market-mangaluru',
    name: 'Bunder Market',
    primaryCategory: 'shopping-markets',
    secondaryCategories: [],
    subcategory: 'Traditional Shopping Areas',
    locality: 'Bunder, Mangaluru',
    taluk: 'Mangaluru',
    district: 'Dakshina Kannada',
    description:
      'Old port-side wholesale bazaar renowned for spices, coffee, cashews, dry fish, and coastal trading heritage.',
    fullDesc:
      'Adjacent to the Old Mangalore Port, Bunder is Mangaluru’s historic merchant quarter where generations of traders have dealt in spices, cashews, jaggery, rice, and marine produce.',
    whatToExperience: [
      'Walk through historic spice and wholesale lanes near the old harbour.',
    ],
    image: null,
    isVerified: true,
    categoryTitle: 'Shopping & Markets',
  },
  {
    id: 'shop-hampankatta',
    slug: 'hampankatta-shopping-area',
    name: 'Hampankatta Shopping Area',
    primaryCategory: 'shopping-markets',
    secondaryCategories: [],
    subcategory: 'Traditional Shopping Areas',
    locality: 'Hampankatta, Mangaluru',
    taluk: 'Mangaluru',
    district: 'Dakshina Kannada',
    description:
      'Bustling commercial heart of Mangaluru lined with textile showrooms, footwear stores, bakeries, and jewellery shops.',
    fullDesc:
      'Surrounding the historic Clock Tower junction, Hampankatta is Mangaluru’s busiest high-street shopping district for clothing, books, electronics, and iconic local bakeries.',
    whatToExperience: [
      'Stroll the lively streets around Clock Tower and Light House Hill Road.',
    ],
    image: null,
    isVerified: true,
    categoryTitle: 'Shopping & Markets',
  },
  {
    id: 'shop-car-street',
    slug: 'car-street-rathabeedi-mangaluru',
    name: 'Car Street / Rathabeedi',
    primaryCategory: 'shopping-markets',
    secondaryCategories: [],
    subcategory: 'Traditional Shopping Areas',
    locality: 'Car Street (Rathabeedi), Mangaluru',
    taluk: 'Mangaluru',
    district: 'Dakshina Kannada',
    description:
      'Historic temple street famous for traditional jewellery, silk sarees, brassware, puja items, and coastal sweets.',
    fullDesc:
      'Flanking the Sri Venkataramana Temple, Car Street is a cherished cultural and shopping promenade known for traditional gold jewellery stores, festival flowers, brass lamps, and Mangalorean snacks.',
    whatToExperience: [
      'Browse traditional brassware, textiles, and festive sweets along the heritage street.',
    ],
    image: null,
    isVerified: true,
    categoryTitle: 'Shopping & Markets',
  },
  {
    id: 'shop-ks-rao-road',
    slug: 'ks-rao-road-shopping-area',
    name: 'K.S. Rao Road Shopping Area',
    primaryCategory: 'shopping-markets',
    secondaryCategories: [],
    subcategory: 'Traditional Shopping Areas',
    locality: 'K.S. Rao Road, Mangaluru',
    taluk: 'Mangaluru',
    district: 'Dakshina Kannada',
    description:
      'Major city shopping avenue linking Hampankatta and Bunts Hostel with fashion boutiques, malls, and eateries.',
    fullDesc:
      'K.S. Rao Road is one of Mangaluru’s premier commercial corridors, combining modern shopping complexes with established clothing, optical, and lifestyle stores.',
    whatToExperience: [
      'Explore high-street fashion stores and cafes along K.S. Rao Road.',
    ],
    image: null,
    isVerified: true,
    categoryTitle: 'Shopping & Markets',
  },
  {
    id: 'shop-state-bank',
    slug: 'state-bank-commercial-area',
    name: 'State Bank Commercial Area',
    primaryCategory: 'shopping-markets',
    secondaryCategories: [],
    subcategory: 'Traditional Shopping Areas',
    locality: 'State Bank, Mangaluru',
    taluk: 'Mangaluru',
    district: 'Dakshina Kannada',
    description:
      'Busy transit-adjacent commercial hub with hardware, textiles, bookshops, and everyday retail near the city bus terminal.',
    fullDesc:
      'Centered around the State Bank Circle and city bus terminus, this commercial area serves commuters and residents with diverse retail shops, pharmacies, and traditional eateries.',
    whatToExperience: [
      'Convenient stop for travel essentials and local market goods near the main city bus stand.',
    ],
    image: null,
    isVerified: true,
    categoryTitle: 'Shopping & Markets',
  },
  {
    id: 'shop-bc-road-market',
    slug: 'bc-road-market-bantwal',
    name: 'B.C. Road Market',
    primaryCategory: 'shopping-markets',
    secondaryCategories: [],
    subcategory: 'Traditional Shopping Areas',
    locality: 'B.C. Road, Bantwal Taluk',
    taluk: 'Bantwal',
    district: 'Dakshina Kannada',
    description:
      'Primary commercial market centre of Bantwal taluk serving regional towns along the Mangaluru–Bengaluru highway.',
    fullDesc:
      'B.C. Road is the main shopping and transit junction for Bantwal taluk, offering agricultural produce, textiles, bakeries, and daily necessities.',
    whatToExperience: [
      'Browse local produce stalls and taluk market shops in Bantwal.',
    ],
    image: null,
    isVerified: true,
    categoryTitle: 'Shopping & Markets',
  },
  {
    id: 'shop-puttur-market',
    slug: 'puttur-market-area',
    name: 'Puttur Market Area',
    primaryCategory: 'shopping-markets',
    secondaryCategories: [],
    subcategory: 'Traditional Shopping Areas',
    locality: 'Puttur',
    taluk: 'Puttur',
    district: 'Dakshina Kannada',
    description:
      'Vibrant inland market town known for arecanut, cocoa, rubber, cashew trade, and traditional town shopping.',
    fullDesc:
      'Puttur’s main market streets serve as an important commercial hub for eastern Dakshina Kannada, featuring agricultural cooperatives, textile shops, and regional sweet stalls.',
    whatToExperience: [
      'Explore Puttur’s town bazaar near the Mahalingeshwara Temple precinct.',
    ],
    image: null,
    isVerified: true,
    categoryTitle: 'Shopping & Markets',
  },
  {
    id: 'shop-moodabidri-market',
    slug: 'moodabidri-market-area',
    name: 'Moodabidri Market Area',
    primaryCategory: 'shopping-markets',
    secondaryCategories: [],
    subcategory: 'Traditional Shopping Areas',
    locality: 'Moodabidri',
    taluk: 'Moodbidri',
    district: 'Dakshina Kannada',
    description:
      'Historic town market in Moodabidri offering local produce, spices, traditional snacks, and everyday town retail.',
    fullDesc:
      'Located near the bus stand and Jain heritage quarters, Moodabidri’s market area is known for regional agricultural produce, cashew kernels, and local sweets.',
    whatToExperience: [
      'Pick up local snacks and fresh produce while visiting Moodabidri’s heritage sites.',
    ],
    image: null,
    isVerified: true,
    categoryTitle: 'Shopping & Markets',
  },
  {
    id: 'shop-sullia-market',
    slug: 'sullia-market-area',
    name: 'Sullia Market Area',
    primaryCategory: 'shopping-markets',
    secondaryCategories: [],
    subcategory: 'Traditional Shopping Areas',
    locality: 'Sullia',
    taluk: 'Sullia',
    district: 'Dakshina Kannada',
    description:
      'Foothill commercial market of Sullia taluk known for plantation produce, spices, honey, and local goods.',
    fullDesc:
      'Serving the Western Ghats foothill settlements of southern Dakshina Kannada, Sullia’s market area trades in arecanut, pepper, forest honey, and everyday provisions.',
    whatToExperience: [
      'Explore Sullia’s town bazaar for foothill spices and agricultural goods.',
    ],
    image: null,
    isVerified: true,
    categoryTitle: 'Shopping & Markets',
  },

  // Local Shopping Interests
  {
    id: 'shop-int-spices',
    slug: 'mangalorean-spices-shopping',
    name: 'Mangalorean Spices',
    primaryCategory: 'shopping-markets',
    secondaryCategories: [],
    subcategory: 'Local Shopping Interests',
    locality: 'Bunder, Central Market & District Bazaars',
    taluk: 'Dakshina Kannada',
    district: 'Dakshina Kannada',
    description:
      'Aromatic black pepper, cardamom, cloves, tamarind, and traditional coastal masala blends sold across local markets.',
    fullDesc:
      'Dakshina Kannada’s proximity to Western Ghats spice estates and historic coastal ports makes Mangaluru a trusted source for whole spices, dry red chillies, and regional curry powders.',
    whatToExperience: [
      'Look for freshly ground or whole spices in established Bunder and Central Market spice stalls.',
    ],
    image: interestShoppingImg,
    isVerified: true,
    categoryTitle: 'Shopping & Markets',
  },
  {
    id: 'shop-int-cashews',
    slug: 'cashew-products-mangaluru',
    name: 'Cashew Products',
    primaryCategory: 'shopping-markets',
    secondaryCategories: [],
    subcategory: 'Local Shopping Interests',
    locality: 'Mangaluru, Moodabidri & Puttur',
    taluk: 'Dakshina Kannada',
    district: 'Dakshina Kannada',
    description:
      'Export-grade roasted, salted, peppered, and plain cashew kernels—one of Dakshina Kannada’s signature agro-industries.',
    fullDesc:
      'Mangaluru has been a historic centre of India’s cashew processing industry for over a century. Visitors commonly purchase graded whole cashews, spiced cashews, and cashew-based sweets.',
    whatToExperience: [
      'Compare grades and flavours at established cashew retail outlets across Mangaluru and taluk towns.',
    ],
    image: null,
    isVerified: true,
    categoryTitle: 'Shopping & Markets',
  },
  {
    id: 'shop-int-snacks-sweets',
    slug: 'local-snacks-and-sweets',
    name: 'Local Snacks & Sweets',
    primaryCategory: 'shopping-markets',
    secondaryCategories: [],
    subcategory: 'Local Shopping Interests',
    locality: 'Car Street, Hampankatta & District Towns',
    taluk: 'Dakshina Kannada',
    district: 'Dakshina Kannada',
    description:
      'Coastal delicacies such as Mangalore halwa, jackfruit chips, churmuri, patrode ingredients, and traditional savouries.',
    fullDesc:
      'Dakshina Kannada’s confectioneries and traditional sweet marts offer regional favourites including wheat and banana halwa, jackfruit papads (happala), banana chips, and festival savouries.',
    whatToExperience: [
      'Sample freshly prepared coastal sweets and crisp jackfruit snacks.',
    ],
    image: null,
    isVerified: true,
    categoryTitle: 'Shopping & Markets',
  },
  {
    id: 'shop-int-clothing',
    slug: 'traditional-clothing-mangaluru',
    name: 'Traditional Clothing',
    primaryCategory: 'shopping-markets',
    secondaryCategories: [],
    subcategory: 'Local Shopping Interests',
    locality: 'Hampankatta, Car Street & K.S. Rao Road',
    taluk: 'Mangaluru',
    district: 'Dakshina Kannada',
    description:
      'Cotton handloom sarees, silk wedding weaves, mundus, and festive coastal attire.',
    fullDesc:
      'Established textile houses in Hampankatta and Car Street offer coastal cotton weaves suited to humid weather alongside traditional silk sarees and ceremonial garments.',
    whatToExperience: [
      'Browse regional handloom cottons and traditional festive wear.',
    ],
    image: null,
    isVerified: true,
    categoryTitle: 'Shopping & Markets',
  },
  {
    id: 'shop-int-jewellery',
    slug: 'traditional-jewellery-mangaluru',
    name: 'Jewellery',
    primaryCategory: 'shopping-markets',
    secondaryCategories: [],
    subcategory: 'Local Shopping Interests',
    locality: 'Car Street, Hampankatta & Falnir',
    taluk: 'Mangaluru',
    district: 'Dakshina Kannada',
    description:
      'Traditional coastal goldsmith designs, temple jewellery, and contemporary ornaments.',
    fullDesc:
      'Mangaluru’s jewellery districts—especially around Car Street and Hampankatta—are known for traditional South Indian and coastal bridal designs crafted by long-standing jewellers.',
    whatToExperience: [
      'Explore classic coastal gold motifs and silver puja articles.',
    ],
    image: null,
    isVerified: true,
    categoryTitle: 'Shopping & Markets',
  },
  {
    id: 'shop-int-handicrafts',
    slug: 'local-handicrafts-dakshina-kannada',
    name: 'Handicrafts',
    primaryCategory: 'shopping-markets',
    secondaryCategories: [],
    subcategory: 'Local Shopping Interests',
    locality: 'Mangaluru & Pilikula Artisan Village',
    taluk: 'Dakshina Kannada',
    district: 'Dakshina Kannada',
    description:
      'Carved wooden artefacts, brass lamps, Yakshagana-inspired souvenirs, and coastal folk crafts.',
    fullDesc:
      'Regional craft centres and emporiums showcase traditional brassware, rosewood and sandalwood carvings, and folk-inspired decor.',
    whatToExperience: [
      'Look for authentic regional brassware and hand-carved woodwork.',
    ],
    image: null,
    isVerified: true,
    categoryTitle: 'Shopping & Markets',
  },
  {
    id: 'shop-int-terracotta-bamboo',
    slug: 'terracotta-and-bamboo-crafts',
    name: 'Terracotta & Bamboo Crafts',
    primaryCategory: 'shopping-markets',
    secondaryCategories: [],
    subcategory: 'Local Shopping Interests',
    locality: 'Pilikula & Rural Markets across Dakshina Kannada',
    taluk: 'Dakshina Kannada',
    district: 'Dakshina Kannada',
    description:
      'Hand-thrown Mangalore clay cookware, terracotta decor, and woven bamboo baskets and mats.',
    fullDesc:
      'Dakshina Kannada has a deep tradition of clay pottery (used for traditional fish curries and water storage) and functional bamboo and cane weaving crafted by rural artisans.',
    whatToExperience: [
      'Discover eco-friendly terracotta pots and handwoven bamboo utility crafts.',
    ],
    image: null,
    isVerified: true,
    categoryTitle: 'Shopping & Markets',
  },
  {
    id: 'shop-int-pilikula-artisan',
    slug: 'pilikula-artisan-village-products',
    name: 'Traditional Products from Pilikula Artisan Village',
    primaryCategory: 'shopping-markets',
    secondaryCategories: [],
    subcategory: 'Local Shopping Interests',
    locality: 'Pilikula Heritage Village, Mudushedde',
    taluk: 'Mangaluru',
    district: 'Dakshina Kannada',
    description:
      'Authentic handmade pottery, handloom textiles, wooden toys, and cane crafts made directly by resident artisans at Pilikula.',
    fullDesc:
      'The Pilikula Artisan Village provides a dedicated space for traditional craftspeople to produce and sell authentic coastal handicrafts without middlemen.',
    whatToExperience: [
      'Support local artisans by browsing handmade pottery, cane items, and handlooms at Pilikula.',
    ],
    image: null,
    isVerified: true,
    categoryTitle: 'Shopping & Markets',
  },

  // ==========================================================================
  // 5. PHOTOGRAPHY SPOTS (Coastal & River, Heritage, Nature)
  // ==========================================================================
  // Coastal & River Photography (Note: Heritage & Nature photo items link via secondaryCategories!)
  {
    id: 'photo-panambur-beach',
    slug: 'panambur-beach',
    name: 'Panambur Beach',
    primaryCategory: 'beaches',
    secondaryCategories: ['photography-spots'],
    subcategory: 'Coastal & River Photography',
    locality: 'Panambur, Mangaluru',
    taluk: 'Mangaluru',
    district: 'Dakshina Kannada',
    description:
      'Wide sandy Arabian Sea shoreline near New Mangalore Port with coastal waves, beach activities, and open horizon views.',
    fullDesc:
      'Panambur Beach is one of Mangaluru’s most accessible coastal stretches, featuring a broad sandy shore, rolling surf, and views of vessels anchored off the New Mangalore Port.',
    photographySubject:
      'Wide coastal shoreline, breaking Arabian Sea waves, and distant ships anchored near the port horizon.',
    whatToExperience: [
      'Photograph coastal waves, shoreline activity, and broad ocean horizons.',
    ],
    image: discoverPanamburImg,
    isVerified: true,
    categoryTitle: 'Beaches',
  },
  {
    id: 'photo-tannirbhavi-beach',
    slug: 'tannirbhavi-beach',
    name: 'Tannirbhavi Beach',
    primaryCategory: 'beaches',
    secondaryCategories: ['photography-spots'],
    subcategory: 'Coastal & River Photography',
    locality: 'Tannirbhavi, Kasba Bengre, Mangaluru',
    taluk: 'Mangaluru',
    district: 'Dakshina Kannada',
    description:
      'Scenic coastal beach bordered by Casuarina pine groves and the Gurupura River estuary.',
    fullDesc:
      'Situated on the peninsula opposite Sultan Battery, Tannirbhavi Beach combines an expansive Arabian Sea shoreline with shaded Casuarina tree groves and coastal walking paths.',
    photographySubject:
      'Casuarina tree silhouettes, sandy shoreline, and coastal waves along the Arabian Sea.',
    whatToExperience: [
      'Capture coastal landscapes framed by tall Casuarina groves and open sea views.',
    ],
    image: realTannirbhaviBeachImg,
    isVerified: true,
    categoryTitle: 'Beaches',
  },
  {
    id: 'photo-sasihithlu-estuary',
    slug: 'sasihithlu-beach-and-estuary',
    name: 'Sasihithlu Beach and Estuary',
    primaryCategory: 'beaches',
    secondaryCategories: ['photography-spots'],
    subcategory: 'Coastal & River Photography',
    locality: 'Sasihithlu, Mangaluru Taluk',
    taluk: 'Mangaluru',
    district: 'Dakshina Kannada',
    description:
      'Confluence where the Nandini and Shambhavi rivers meet the Arabian Sea along a curving sandbar.',
    fullDesc:
      'Located north of Surathkal, Sasihithlu is noted for its dramatic river-mouth sandspit where calm estuarine waters meet open ocean swells.',
    photographySubject:
      'River-mouth sandbar geometry, calm backwaters meeting Arabian Sea surf, and coastal palm groves.',
    whatToExperience: [
      'Photograph the natural meeting point of river and ocean along the sandspit.',
    ],
    image: null,
    isVerified: true,
    categoryTitle: 'Beaches',
  },
  {
    id: 'photo-surathkal-lighthouse',
    slug: 'surathkal-beach-and-lighthouse',
    name: 'Surathkal Beach and Lighthouse',
    primaryCategory: 'beaches',
    secondaryCategories: ['photography-spots'],
    subcategory: 'Coastal & River Photography',
    locality: 'Surathkal, Mangaluru',
    taluk: 'Mangaluru',
    district: 'Dakshina Kannada',
    description:
      'Iconic red-and-white coastal lighthouse perched on rocky cliffs above Surathkal Beach.',
    fullDesc:
      'The Surathkal Lighthouse stands on a rocky headland overlooking the Arabian Sea and the NITK shoreline, making it one of the most photographed coastal landmarks in Dakshina Kannada.',
    photographySubject:
      'Red-and-white striped lighthouse tower, dark coastal rock formations, and ocean waves.',
    whatToExperience: [
      'Frame the lighthouse against rocky coastal outcrops and crashing waves.',
    ],
    image: discoverCoastalLighthouseImg,
    isVerified: true,
    categoryTitle: 'Beaches',
  },
  {
    id: 'photo-someshwara-rudra-shile',
    slug: 'someshwara-beach-and-rudra-shile',
    name: 'Someshwara Beach and Rudra Shile',
    primaryCategory: 'beaches',
    secondaryCategories: ['photography-spots'],
    subcategory: 'Coastal & River Photography',
    locality: 'Ullal, Dakshina Kannada',
    taluk: 'Ullal',
    district: 'Dakshina Kannada',
    description:
      'Rocky coastal shoreline in Ullal famous for massive black basalt boulders (Rudra Shile) and the cliffside Someshwara Temple.',
    fullDesc:
      'Someshwara Beach in Ullal is characterised by striking dark rock formations jutting into the surf below the historic Someshwara Temple.',
    photographySubject:
      'Dramatic black basalt boulders (Rudra Shile), crashing surf spray, and cliffside temple silhouette.',
    whatToExperience: [
      'Photograph dynamic waves breaking against the dark coastal boulders from safe shore vantage points.',
    ],
    image: null,
    isVerified: true,
    categoryTitle: 'Beaches',
  },
  {
    id: 'photo-mulki-estuary',
    slug: 'mulki-shambhavi-nandini-estuary',
    name: 'Mulki Shambhavi–Nandini Estuary',
    primaryCategory: 'photography-spots',
    secondaryCategories: [],
    subcategory: 'Coastal & River Photography',
    locality: 'Mulki, Dakshina Kannada',
    taluk: 'Mulki',
    district: 'Dakshina Kannada',
    description:
      'Serene estuarine network where the Shambhavi and Nandini rivers wind past coconut groves and fishing boats.',
    fullDesc:
      'The Mulki estuary offers calm, reflective backwater channels dotted with small wooden boats, mangrove fringes, and coastal village life.',
    photographySubject:
      'Calm river reflections, traditional fishing canoes, mangrove edges, and palm-lined riverbanks.',
    whatToExperience: [
      'Capture tranquil backwater compositions along the Shambhavi riverfront.',
    ],
    image: null,
    isVerified: true,
    categoryTitle: 'Photography Spots',
  },
  {
    id: 'photo-bengre-coastal',
    slug: 'bengre-coastal-landscape',
    name: 'Bengre Coastal Landscape',
    primaryCategory: 'photography-spots',
    secondaryCategories: [],
    subcategory: 'Coastal & River Photography',
    locality: 'Kasba Bengre, Mangaluru',
    taluk: 'Mangaluru',
    district: 'Dakshina Kannada',
    description:
      'Narrow coastal sandspit peninsula separating the Gurupura River from the Arabian Sea.',
    fullDesc:
      'Bengre offers dual-water perspectives with the busy fishing harbour and Gurupura River on one side and the open Arabian Sea on the other.',
    photographySubject:
      'Fishing trawlers at the river mouth, coastal breakwaters, and panoramic views back toward Mangaluru city.',
    whatToExperience: [
      'Photograph harbour scenes, breakwaters, and coastal village landscapes.',
    ],
    image: null,
    isVerified: true,
    categoryTitle: 'Photography Spots',
  },

  // ==========================================================================
  // 6. HIDDEN GEMS (Verified lesser-known destinations; Ermayi & Adyar held pending)
  // ==========================================================================
  {
    id: 'gem-gadaikallu',
    slug: 'gadaikallu-jamalabad-fort',
    name: 'Gadaikallu / Jamalabad Fort',
    primaryCategory: 'hidden-gems',
    secondaryCategories: [],
    subcategory: 'Hill Forts & Peaks',
    locality: 'Belthangady',
    taluk: 'Belthangady',
    district: 'Dakshina Kannada',
    description:
      '18th-century granite hill fort built by Tipu Sultan atop a steep monolith in Belthangady, reached by rock-cut steps.',
    fullDesc:
      'Built in 1794 by Tipu Sultan and named in honour of his mother Jamalabi, Jamalabad Fort (locally known as Gadaikallu) sits atop a towering granite outcrop in the Kudremukh foothills of Belthangady.',
    whyWorthDiscovering:
      'Combines rare 18th-century granite-monolith fort architecture with commanding 360-degree views of the Belthangady countryside and Western Ghats.',
    photographySubject:
      'Rock-cut ascent stairs, weathered fort gateways, and panoramic valley vistas.',
    whatToExperience: [
      'Climb the historic stone steps to explore the summit fort ruins and cisterns.',
    ],
    image: null,
    isVerified: true,
    categoryTitle: 'Hidden Gems',
  },
  {
    id: 'gem-narahari-parvatha',
    slug: 'narahari-parvatha-bantwal',
    name: 'Narahari Parvatha',
    primaryCategory: 'hidden-gems',
    secondaryCategories: [],
    subcategory: 'Sacred Caves & Hills',
    locality: 'Bantwal Taluk',
    taluk: 'Bantwal',
    district: 'Dakshina Kannada',
    description:
      'Peaceful hilltop temple dedicated to Lord Sadashiva in Bantwal, featuring stone steps, sacred rock springs, and valley views.',
    fullDesc:
      'Narahari Parvatha is a serene hillock near Panemangalore in Bantwal taluk. Accessed via a flight of stone steps winding up the hill, the summit houses the ancient Sadashiva Temple and natural rock-cut water springs.',
    whyWorthDiscovering:
      'Offers a quiet spiritual hilltop retreat with sweeping views of the Netravathi valley and surrounding arecanut groves, away from crowded city circuits.',
    whatToExperience: [
      'Walk up the stone steps to the hilltop temple and observe the four sacred rock springs (Teerthas).',
    ],
    image: null,
    isVerified: true,
    categoryTitle: 'Hidden Gems',
  },
  {
    id: 'gem-karinje-hill',
    slug: 'karinje-hill-karinjeshwara',
    name: 'Karinje Hill & Karinjeshwara Surroundings',
    primaryCategory: 'hidden-gems',
    secondaryCategories: [],
    subcategory: 'Sacred Caves & Hills',
    locality: 'Karinje, Bantwal Taluk',
    taluk: 'Bantwal',
    district: 'Dakshina Kannada',
    description:
      'Granite hillock in Bantwal housing the ancient Karinjeshwara Shiva and Parvati temples amidst boulders and quiet rural scenery.',
    fullDesc:
      'Located near Vogga in Bantwal taluk, Karinje Hill rises as a striking rocky outcrop with a lower shrine dedicated to Goddess Parvati and a summit shrine dedicated to Lord Shiva (Karinjeshwara), surrounded by natural rock formations.',
    whyWorthDiscovering:
      'Blends dramatic granite boulder geology, sacred temple heritage, and tranquil rural vistas of Bantwal taluk.',
    whatToExperience: [
      'Ascend the stone-stepped path from the Parvati shrine to the hilltop Shiva temple.',
    ],
    image: null,
    isVerified: true,
    categoryTitle: 'Hidden Gems',
  },
  {
    id: 'gem-nellitheertha',
    slug: 'nellitheertha-cave-temple',
    name: 'Nellitheertha Cave Temple',
    primaryCategory: 'hidden-gems',
    secondaryCategories: [],
    subcategory: 'Sacred Caves & Hills',
    locality: 'Neerude, Mangaluru Taluk',
    taluk: 'Mangaluru',
    district: 'Dakshina Kannada',
    description:
      'Ancient Sri Somanatheshwara shrine in Neerude famous for its narrow natural rocky cave leading to a subterranean freshwater pool.',
    fullDesc:
      'Situated in Nellitheertha (Neerude) in Mangaluru taluk, this historic Shiva temple is renowned for its natural rocky cave passage. Due to seasonal water levels and safety, entry into the inner cave is traditionally permitted only during the dry season (typically mid-October to mid-April).',
    whyWorthDiscovering:
      'One of Dakshina Kannada’s rarest natural cave-temple experiences, combining ancient heritage with subterranean rock formations.',
    whatToExperience: [
      'Visit the serene temple complex and verify seasonal cave-entry dates before planning to enter the cave.',
    ],
    image: null,
    isVerified: true,
    categoryTitle: 'Hidden Gems',
  },
  {
    id: 'gem-moodabidri-jain',
    slug: 'lesser-known-jain-heritage-moodabidri',
    name: 'Lesser-Known Jain Heritage Locations in Moodabidri',
    primaryCategory: 'hidden-gems',
    secondaryCategories: [],
    subcategory: 'Lesser-Known Heritage',
    locality: 'Moodabidri',
    taluk: 'Moodbidri',
    district: 'Dakshina Kannada',
    description:
      'Quiet historic Basadis beyond the main Thousand Pillar Basadi, including Guru Basadi, Ammanavara Basadi, and Badaga Basadi.',
    fullDesc:
      'While most visitors see only the Thousand Pillar Basadi, Moodabidri preserves 18 historic Jain Basadis tucked along peaceful lanes. Guru Basadi (home to ancient palm-leaf Dhavala manuscripts) and neighbouring Basadis offer an intimate glimpse into centuries of Jain scholarship and stone craft.',
    whyWorthDiscovering:
      'Provides a quiet, uncrowded architectural walk through Moodabidri’s ancient Jain quarters.',
    whatToExperience: [
      'Stroll the historic lanes around Guru Basadi and observe coastal laterite and stone-carved temple architecture.',
    ],
    image: null,
    isVerified: true,
    categoryTitle: 'Hidden Gems',
  },
  {
    id: 'gem-venur-surroundings',
    slug: 'venur-heritage-surroundings',
    name: 'Venur Heritage Surroundings',
    primaryCategory: 'hidden-gems',
    secondaryCategories: [],
    subcategory: 'Lesser-Known Heritage',
    locality: 'Venur, Belthangady Taluk',
    taluk: 'Belthangady',
    district: 'Dakshina Kannada',
    description:
      'Serene riverfront village heritage in Venur featuring ancient Jain Basadis, historic stone inscriptions, and Gurupura riverbanks.',
    fullDesc:
      'Beyond the 38-foot Bahubali monolith, the village of Venur preserves peaceful stone-built Basadis such as Shantinatha Basadi, Mahalingeshwara Temple, and quiet views along the Phalguni (Gurupura) River.',
    whyWorthDiscovering:
      'Offers slow-paced rural heritage exploration along the Gurupura River far from busy tourist corridors.',
    whatToExperience: [
      'Explore the riverfront heritage shrines and quiet village pathways of Venur.',
    ],
    image: null,
    isVerified: true,
    categoryTitle: 'Hidden Gems',
  },
]

// ============================================================================
// UNPUBLISHED / PENDING VERIFICATION RECORDS
// Held out of public verified listings per Accuracy Rules (Section 5, 8, 13)
// ============================================================================
export const UNPUBLISHED_PENDING_VERIFICATION = [
  {
    id: 'pending-ermayi-falls',
    name: 'Ermayi Falls',
    locality: 'Near Kajoor / Mittabagilu / Malavanthige, Belthangady Taluk',
    district: 'Dakshina Kannada',
    reason:
      'Access passes through private plantation land with frequent landowner restrictions and seasonal Dakshina Kannada monsoon bans; not officially managed as a regulated public eco-tourism site.',
  },
  {
    id: 'pending-adyar-falls',
    name: 'Adyar Falls',
    locality: 'Valachil, Adyar, Mangaluru Taluk',
    district: 'Dakshina Kannada',
    reason:
      'Seasonal rain-fed cascade accessed via unpaved trails bordering private plots with no official tourism management, signage, or formal public infrastructure.',
  },
]

export function getInterestCategoryBySlug(slug) {
  return (
    INTEREST_CATEGORIES.find((c) => c.slug === slug || c.id === slug) ||
    INTEREST_CATEGORIES[0]
  )
}

export function getInterestItemsBySlug(slug) {
  const seen = new Set()
  const results = []
  for (const item of EXPLORE_INTEREST_ITEMS) {
    const matchesPrimary = item.primaryCategory === slug
    const matchesSecondary =
      Array.isArray(item.secondaryCategories) &&
      item.secondaryCategories.includes(slug)
    if (matchesPrimary || matchesSecondary) {
      if (!seen.has(item.slug)) {
        seen.add(item.slug)
        const displaySubcategory =
          (item.interestSubcategories && item.interestSubcategories[slug]) ||
          item.subcategory
        results.push({
          ...item,
          displaySubcategory,
        })
      }
    }
  }
  return results
}

export function getInterestItemBySlug(slug) {
  return EXPLORE_INTEREST_ITEMS.find((item) => item.slug === slug) || null
}
