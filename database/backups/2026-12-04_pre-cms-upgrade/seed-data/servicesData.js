// Centralized Data Source for MangaloreTravells Core Services (8 Core Services)
// Supporting authentic photographs, outline icons, slugs, URLs, and highlights.
import sightseeingImg from '../assets/service-local-sightseeing.jpg'
import customizedImg from '../assets/service-customized-packages.jpg'
import familyImg from '../assets/service-family-group.jpg'
import weekendImg from '../assets/service-weekend-getaways.jpg'
import pilgrimageImg from '../assets/service-pilgrimage.jpg'
import adventureImg from '../assets/service-adventure-nature.jpg'
import cabImg from '../assets/service-cab-transport.jpg'
import hotelImg from '../assets/service-hotel-resort.jpg'

export const servicesData = [
  {
    id: '01',
    displayOrder: 1,
    title: 'Local Sightseeing Tours',
    description: 'Explore Mangalore, Udupi and nearby attractions.',
    fullDescription: 'Comprehensive guided and customized city excursions across Mangalore and Udupi — covering ancient temples, historic tiles heritage, scenic river viewpoints, and clean coastal beaches.',
    icon: 'MapPin',
    slug: 'local-sightseeing',
    url: '/packages',
    image: sightseeingImg,
    imageAlt: 'Authentic coastal Karnataka sightseeing destination with coconut palms and pristine beach at sunset',
    highlights: ['Mangaladevi & Kadri Manjunatha Temples', 'Panambur & Tannirbhavi Beaches', 'Udupi Sri Krishna Matha', 'Sultan Battery Watchtower'],
    isActive: true
  },
  {
    id: '02',
    displayOrder: 2,
    title: 'Customized Tour Packages',
    description: 'Personalized trips based on your interests and budget.',
    fullDescription: 'Tailor-made itineraries curated around your pace and preferences — whether seeking relaxing plantation retreats, coastal getaways, or cultural circuits.',
    icon: 'Luggage',
    slug: 'customized-tours',
    url: '/packages#customize-package',
    image: customizedImg,
    imageAlt: 'Lush green rolling tea and coffee plantations in Western Ghats mist',
    highlights: ['Flexible Departure & Stops', 'Handpicked Boutique Stays', 'Custom Duration (1 to 7+ Days)', 'Dedicated Travel Coordinator'],
    isActive: true
  },
  {
    id: '03',
    displayOrder: 3,
    title: 'Family & Group Tours',
    description: 'Well-planned travel for families, friends and groups.',
    fullDescription: 'Comfortable, spacious group travel logistics designed for multi-generational families, alumni reunions, and large groups with curated dining and stay arrangements.',
    icon: 'Users',
    slug: 'family-group-tours',
    url: '/packages',
    image: familyImg,
    imageAlt: 'Group of friends and family enjoying sunset on coastal beach',
    highlights: ['Tempo Traveller & Coach Options', 'Child & Senior Friendly Itineraries', 'Interconnecting Family Suites', 'Dedicated Group Tour Escort'],
    isActive: true
  },
  {
    id: '04',
    displayOrder: 4,
    title: 'Weekend Getaways',
    description: 'Short and refreshing holidays from Mangalore.',
    fullDescription: 'Quick 1 to 3 day rejuvenating escapes into misty hill retreats, serene coffee plantations, and unspoiled coastal stretches within easy driving distance.',
    icon: 'Calendar',
    slug: 'weekend-getaways',
    url: '/packages',
    image: weekendImg,
    imageAlt: 'Wooden ocean pier and sea walk during glowing sunset',
    highlights: ['Coorg Coffee Country', 'Chikmagalur Peaks & Waterfalls', 'Gokarna Beach Weekend', 'Bekal Fort Scenic Escape'],
    isActive: true
  },
  {
    id: '05',
    displayOrder: 5,
    title: 'Pilgrimage & Spiritual Tours',
    description: 'Temple visits, religious destinations and cultural experiences.',
    fullDescription: 'Sacred circuits across South Kanara and Malenadu temples, ensuring seamless special darshan assistance, authentic satvik dining, and comfortable transit.',
    icon: 'Landmark',
    slug: 'pilgrimage-tours',
    url: '/packages',
    image: pilgrimageImg,
    imageAlt: 'Authentic South Indian Dravidian temple gopuram illuminated at dusk',
    highlights: ['Dharmasthala & Kukke Subramanya', 'Murudeshwar & Kollur Mookambika', 'Sringeri & Horanadu Shrines', 'Kateel Durgaparameshwari Temple'],
    isActive: true
  },
  {
    id: '06',
    displayOrder: 6,
    title: 'Adventure & Nature Tours',
    description: 'Trekking, waterfalls, hill stations and wildlife experiences.',
    fullDescription: 'High-energy outdoor journeys through rainforest trails, gushing waterfall cascades, biodiversity hotspots, and mountain ridge treks across the Western Ghats.',
    icon: 'Mountain',
    slug: 'adventure-nature-tours',
    url: '/packages',
    image: adventureImg,
    imageAlt: 'Western Ghats waterfall cascading through lush rainforest gorge and rocks',
    highlights: ['Kudremukh & Mullayanagiri Treks', 'Agumbe Rainforest Canopy Walks', 'Netrani Island Scuba Diving', 'Jog Falls Gorge Adventure'],
    isActive: true
  },
  {
    id: '07',
    displayOrder: 7,
    title: 'Cab & Transportation',
    description: 'Reliable local and outstation travel with comfortable vehicles.',
    fullDescription: 'Modern, well-maintained fleet ranging from executive sedans and premium SUVs to 12-26 seater Tempo Travellers with courteous, experienced local chauffeurs.',
    icon: 'Car',
    slug: 'cab-transportation',
    url: '/packages',
    image: cabImg,
    imageAlt: 'White SUV vehicle traveling on scenic highway through coastal mountains',
    highlights: ['Mangalore Airport (IXE) Pickups', 'Outstation Ghat Section Specialists', 'Clean Sanitized AC Vehicles', 'Transparent Pricing & No Hidden Tolls'],
    isActive: true
  },
  {
    id: '08',
    displayOrder: 8,
    title: 'Hotel & Resort Booking',
    description: 'Accommodation assistance to suit your travel plans.',
    fullDescription: 'Trusted partnerships with premier beach resorts, heritage boutique properties, cozy coffee plantation homestays, and business hotels across the region.',
    icon: 'Bed',
    slug: 'hotel-resort-booking',
    url: '/packages',
    image: hotelImg,
    imageAlt: 'Luxury modern hotel and resort bedroom with plush bedding and ambient lighting',
    highlights: ['Beachfront Coastal Cottages', 'Eco-Luxury Treehouses & Villas', 'Verified Budget & Family Stays', 'Complimentary Breakfast Upgrades'],
    isActive: true
  },
  {
    id: '09',
    displayOrder: 9,
    title: 'Honeymoon & Couple Tours',
    description: 'Romantic holidays and personalized couple experiences.',
    fullDescription: 'Intimate escapes featuring private luxury cottages, candlelit beach dinners, misty mountain homestays, and tranquil nature walks tailored for couples.',
    icon: 'Heart',
    slug: 'honeymoon-couple-tours',
    url: '/packages',
    image: sightseeingImg,
    imageAlt: 'Couple sitting on beach watching sunset over peaceful golden waves',
    highlights: ['Private Jacuzzi Plantation Stays', 'Sunset Cliffside Dining', 'Romantic Malpe Sea Walk', 'Couples Spa & Wellness Retreats'],
    isActive: true
  },
  {
    id: '10',
    displayOrder: 10,
    title: 'Educational & Student Tours',
    description: 'Organized sightseeing and learning trips for students.',
    fullDescription: 'Educational excursions focusing on biodiversity conservation, coastal geography, marine archaeology, port infrastructure, and temple architecture.',
    icon: 'GraduationCap',
    slug: 'student-tours',
    url: '/packages',
    image: adventureImg,
    imageAlt: 'Group of young students with backpacks walking along tropical scenic path',
    highlights: ['Mangalore Port & Marine Visits', 'Agumbe Rainforest Research Base', 'Pilikula Heritage & Science Center', 'Geological Excursions to St. Mary’s'],
    isActive: true
  },
  {
    id: '11',
    displayOrder: 11,
    title: 'Corporate & Group Outings',
    description: 'Team outings, retreats and corporate travel arrangements.',
    fullDescription: 'Comprehensive off-site team retreats, leadership getaways, and team-building adventures at premier coastal and plantation resorts with AV facilities.',
    icon: 'Briefcase',
    slug: 'corporate-outings',
    url: '/packages',
    image: familyImg,
    imageAlt: 'Corporate professionals in business attire walking together at modern conference venue',
    highlights: ['End-to-End Conference Logistics', 'Team Building Beach Activities', 'Exclusive Resort Buyouts', 'Executive Airport Transfers'],
    isActive: true
  },
  {
    id: '12',
    displayOrder: 12,
    title: 'Travel Planning & Assistance',
    description: 'Destination guidance, itinerary planning and complete travel support.',
    fullDescription: 'Local destination experts assisting with season timing, train/flight connections, local cuisine recommendations, permits, and 24/7 on-trip helpline.',
    icon: 'Compass',
    slug: 'travel-planning',
    url: '/packages',
    image: customizedImg,
    imageAlt: 'Detailed travel map with route marker and red push pin',
    highlights: ['Personalized Day-by-Day Route Plans', 'Local Coastal Cuisine Guide', 'Weather & Road Condition Alerts', '24/7 Dedicated Trip Coordinator'],
    isActive: true
  }
]
