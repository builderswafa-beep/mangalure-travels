# -*- coding: utf-8 -*-
"""
scripts/build_full_records.py
Populates all categories and writes src/data/visitorHelpCenterData.js
"""

from compile_full_help_directory import add_place, places, categories, helplines

# ==============================================================================
# 1. BUS STANDS (12 records)
# ==============================================================================
add_place(
    category_id="bus-stands",
    name="Mangaluru KSRTC Bus Stand — Bejai",
    slug="mangaluru-ksrtc-bus-stand-bejai",
    subcategory="KSRTC Intercity Terminals",
    locality="Bejai / Ballalbagh",
    taluk="Mangaluru",
    address="Bejai Main Road, Lalbagh / Bejai, Mangaluru, Karnataka – 575004",
    desc="Major KSRTC bus terminal used for government-operated intercity and long-distance passenger services across Karnataka, Goa, Kerala, and Maharashtra.",
    phone="+91 824 221 1243",
    website="https://ksrtc.karnataka.gov.in",
    timings="24 Hours Active",
    tags=["KSRTC Terminal", "Intercity Express", "Airavat Services", "24/7 Connectivity"],
    highlights=[
        "Origin for Airavat Club Class, Rajahamsa, and Non-AC Sleepers to Bengaluru and Mysuru",
        "Direct daily buses to Hubballi, Belagavi, Panaji, Kozhikode, and Tirupati",
        "Computerized booking counters and digital reservation assistance"
    ],
    features=["Waiting Halls", "Cloak Room & Luggage Desk", "Drinking Water & Toilets", "Prepaid Auto & Taxi Stand"],
    lat=12.8838, lng=74.8465
)

add_place(
    category_id="bus-stands",
    name="State Bank Bus Stand",
    slug="state-bank-bus-stand",
    subcategory="City & Suburban Stands",
    locality="State Bank, Hampankatta",
    taluk="Mangaluru",
    address="State Bank Circle, Maidan Road, Hampankatta, Mangaluru, Karnataka – 575001",
    desc="Important central bus boarding and interchange point for city and private bus services heading to northern and southern suburbs.",
    phone="+91 824 242 4112",
    timings="5:00 AM – 11:00 PM Daily",
    tags=["City Bus Hub", "Suburban Interchange", "Private Buses", "Central Transit"],
    highlights=[
        "Prime departure terminus for buses heading towards Surathkal, Panambur, Ullal, and Kadri",
        "Interchange terminal between city local buses and taluk express services",
        "Direct walking proximity to Mangaluru Central Railway Station and Central Market"
    ],
    features=["Multiple Bus Bays", "Passenger Shelters", "Kiosk Counters", "City Bus Frequency Boards"],
    lat=12.8631, lng=74.8392
)

add_place(
    category_id="bus-stands",
    name="Mangaluru Service Bus Stand",
    slug="mangaluru-service-bus-stand",
    subcategory="City & Suburban Stands",
    locality="State Bank",
    taluk="Mangaluru",
    address="Near State Bank Maidan, Hampankatta, Mangaluru, Karnataka – 575001",
    desc="Bus terminal serving local and inter-town private bus connections across Dakshina Kannada and Udupi corridors.",
    phone="+91 824 242 4112",
    timings="5:30 AM – 10:30 PM",
    tags=["Private Bus Terminal", "Inter-Town Express", "Regional Routes"],
    highlights=[
        "Dedicated bays for private express buses connecting Mangaluru to Udupi, Karkala, and Kundapura",
        "Suburban services to Kateel, Kinnigoli, and Bajpe"
    ],
    features=["Ticket Booking Counters", "Passenger Seating", "Tea Stalls", "Newspaper Kiosks"],
    lat=12.8625, lng=74.8398
)

add_place(
    category_id="bus-stands",
    name="KSRTC Bus Stand — Bantwal / B.C. Road",
    slug="ksrtc-bus-stand-bantwal-bc-road",
    subcategory="Taluk Passenger Stations",
    locality="B.C. Road",
    taluk="Bantwal",
    address="B.C. Road Junction, NH-75, Bantwal, Dakshina Kannada, Karnataka – 574211",
    desc="Confirmed passenger bus terminal connecting Bantwal taluk to Mangaluru, Bengaluru, Dharmasthala, and the Western Ghats corridor.",
    phone="+91 8255 232 444",
    timings="24 Hours Active",
    tags=["Taluk Terminal", "NH-75 Hub", "KSRTC Services", "Bantwal Transport"],
    highlights=[
        "Key junction on the Mangaluru–Bengaluru National Highway 75",
        "Frequent feeder buses to Polali, Farangipete, and rural Bantwal"
    ],
    features=["Covered Platform", "Ticket Counters", "Public Convenience", "Auto Rickshaw Stand"],
    lat=12.8765, lng=75.0345
)

add_place(
    category_id="bus-stands",
    name="KSRTC Bus Stand — Puttur",
    slug="ksrtc-bus-stand-puttur",
    subcategory="Taluk Passenger Stations",
    locality="Main Road, Puttur",
    taluk="Puttur",
    address="Main Road, Near Town Police Station, Puttur, Dakshina Kannada, Karnataka – 574201",
    desc="Major passenger bus terminal in Puttur providing direct KSRTC connections to Bengaluru, Mysuru, Kasaragod, Mangaluru, and Sullia.",
    phone="+91 8251 230 422",
    timings="24 Hours Active",
    tags=["Puttur Terminal", "Interstate Routes", "KSRTC Depot Link"],
    highlights=[
        "Direct express services to Mysuru via Madikeri",
        "Frequent shuttle buses connecting Puttur to Uppinangady and Subrahmanya"
    ],
    features=["Waiting Concourse", "KSRTC Reservation Desk", "Snack Stalls", "Restrooms"],
    lat=12.7667, lng=75.2045
)

add_place(
    category_id="bus-stands",
    name="KSRTC Bus Stand — Sullia",
    slug="ksrtc-bus-stand-sullia",
    subcategory="Taluk Passenger Stations",
    locality="Gandhinagar",
    taluk="Sullia",
    address="Gandhinagar, Sullia, Dakshina Kannada, Karnataka – 574239",
    desc="Key transit bus terminal in Sullia connecting coastal Karnataka through the Ghats to Coorg, Mysuru, and Bengaluru.",
    phone="+91 8257 220 333",
    timings="24 Hours Active",
    tags=["Western Ghats Transit", "Sullia Terminal", "Coorg Route Hub"],
    highlights=[
        "Crucial halting station for hill-route buses to Madikeri and Kushalnagar",
        "Direct local buses to Kukke Sri Subrahmanya Temple"
    ],
    features=["Platform Bays", "Booking Office", "Drinking Water", "Passenger Benches"],
    lat=12.5642, lng=75.3892
)

add_place(
    category_id="bus-stands",
    name="Belthangady Bus Stand",
    slug="belthangady-bus-stand",
    subcategory="Taluk Passenger Stations",
    locality="Main Road, Belthangady",
    taluk="Belthangady",
    address="Main Road, Belthangady Town, Dakshina Kannada, Karnataka – 574214",
    desc="Taluk passenger bus stand serving travellers visiting Dharmasthala pilgrim centre, Ujire, and surrounding Western Ghats foothills.",
    phone="+91 8256 232 022",
    timings="5:00 AM – 10:30 PM",
    tags=["Belthangady Hub", "Dharmasthala Corridor", "Taluk Transit"],
    highlights=[
        "Continuous bus connectivity to Dharmasthala Manjunatha Temple (16 km)",
        "Connections to Ujire, Charmadi Ghat, and Chikmagalur"
    ],
    features=["Passenger Shelters", "Bus Schedule Displays", "Local Shops", "Taxi Point"],
    lat=12.9892, lng=75.2589
)

add_place(
    category_id="bus-stands",
    name="Moodbidri KSRTC Bus Stand",
    slug="moodbidri-ksrtc-bus-stand",
    subcategory="Taluk Passenger Stations",
    locality="Near Bus Stand Circle",
    taluk="Moodbidri",
    address="Alva's Road / Near Bus Stand Circle, Moodbidri, Dakshina Kannada – 574227",
    desc="Confirmed passenger terminal serving the Jain Kashi heritage route, Alva's education campus, Karkala, and Mangaluru.",
    phone="+91 8258 236 411",
    timings="5:30 AM – 10:30 PM",
    tags=["Heritage Route Bus Stand", "Moodbidri Transit", "Education Corridor"],
    highlights=[
        "Direct buses to Thousand Pillar Basadi and regional Jain heritage centres",
        "Heavy student commuter connectivity to Alva's and MITE campuses"
    ],
    features=["Covered Bays", "Enquiry Counter", "Restrooms", "Canteen"],
    lat=13.0694, lng=74.9961
)

add_place(
    category_id="bus-stands",
    name="Kadaba Bus Stand",
    slug="kadaba-bus-stand",
    subcategory="Taluk Passenger Stations",
    locality="Main Market Road",
    taluk="Kadaba",
    address="Main Market Road, Kadaba Town, Dakshina Kannada, Karnataka – 574221",
    desc="Passenger transit terminal serving the newly formed Kadaba taluk, connecting local agricultural villages to Puttur and Sullia.",
    timings="6:00 AM – 9:30 PM",
    tags=["Kadaba Taluk Stand", "Rural Connectivity", "Local Passenger Halt"],
    highlights=[
        "Direct connecting buses to Subrahmanya, Uppinangady, and Dharmasthala",
        "Focal passenger point for Kadaba town market"
    ],
    features=["Passenger Seating", "Bus Bay", "Local Auto Stand"],
    lat=12.7845, lng=75.3120
)

add_place(
    category_id="bus-stands",
    name="Ullal Bus Stand",
    slug="ullal-bus-stand",
    subcategory="City & Suburban Stands",
    locality="Rani Abbakka Circle",
    taluk="Ullal",
    address="Rani Abbakka Circle, Ullal Town, Dakshina Kannada, Karnataka – 575020",
    desc="Suburban private and city bus station serving Ullal town, historic Sayyid Madani Dargah, Someshwara Beach, and local colleges.",
    timings="5:30 AM – 10:00 PM",
    tags=["Ullal Terminal", "Coastal Bus Hub", "Suburban Line"],
    highlights=[
        "High-frequency Route 44/42 connectivity to State Bank every 5 minutes",
        "Immediate access to Ullal Beach and Rani Abbakka heritage sites"
    ],
    features=["Bus Shelters", "Nearby Tea Stalls", "Auto Stand"],
    lat=12.8021, lng=74.8512
)

add_place(
    category_id="bus-stands",
    name="Mulki Bus Stand",
    slug="mulki-bus-stand",
    subcategory="Taluk Passenger Stations",
    locality="Karnad / Bappanadu",
    taluk="Mulki",
    address="NH-66 Junction, Karnad, Mulki, Dakshina Kannada, Karnataka – 574154",
    desc="Transit passenger stop on the NH-66 coastal highway serving northern Dakshina Kannada, Bappanadu Temple, and surfing destinations.",
    timings="5:30 AM – 10:30 PM",
    tags=["NH-66 Highway Stop", "Mulki Coastal Hub", "Pilgrim Transit"],
    highlights=[
        "Stop for both express highway buses and local city buses from Mangaluru",
        "Walking distance to Bappanadu Durga Parameshwari Temple"
    ],
    features=["Highway Shelter Bay", "Ticket Booking Office", "Refreshment Kiosks"],
    lat=13.0945, lng=74.7961
)

add_place(
    category_id="bus-stands",
    name="KSRTC Mangaluru Central Depot",
    slug="ksrtc-mangaluru-central-depot",
    subcategory="KSRTC Intercity Terminals",
    locality="Bejai",
    taluk="Mangaluru",
    address="Behind KSRTC Bus Stand, Bejai, Mangaluru, Karnataka – 575004",
    desc="Administrative division and fleet maintenance headquarters for KSRTC Mangaluru. Note: Public passenger boarding is handled at the adjacent Bejai Passenger Bus Stand.",
    phone="+91 824 221 1243",
    website="https://ksrtc.karnataka.gov.in",
    timings="Administrative: 9:30 AM – 5:30 PM | Depot: 24/7",
    tags=["KSRTC Depot", "Administrative Office", "Fleet Maintenance"],
    highlights=[
        "Central divisional workshop and crew staging centre",
        "Public enquiries for chartered buses and institutional passes"
    ],
    features=["Divisional Office", "Enquiry Counter", "Pass Issuing Centre"],
    lat=12.8845, lng=74.8475
)

print(f"Bus stands loaded: {len(places)}")

# ==============================================================================
# 2. CITY BUS ROUTES & CORRIDORS (7 records)
# ==============================================================================
add_place(
    category_id="city-bus-routes",
    name="Mangaluru City Bus Network Overview",
    slug="mangaluru-city-bus-network-overview",
    subcategory="City Hub Overview",
    locality="State Bank Terminus",
    taluk="Mangaluru",
    address="State Bank Central Bus Terminus, Hampankatta, Mangaluru, Karnataka – 575001",
    desc="Comprehensive metropolitan city bus system operating over 300 private and KSRTC city buses connecting State Bank to beaches, educational hubs, and coastal suburbs.",
    phone="+91 824 242 4112",
    timings="5:00 AM – 11:00 PM Daily",
    tags=["City Transit", "Commuter Network", "High Frequency"],
    highlights=[
        "State Bank acts as the prime departure point for 90% of city routes",
        "Colour-coded bus numbers with bilingual Kannada & English destination boards",
        "Average headway of 3 to 7 minutes on all trunk arterial routes"
    ],
    features=["Central Dispersal Bay", "Passenger Information", "City Bus Pass Counters"]
)

add_place(
    category_id="city-bus-routes",
    name="Corridor 1: State Bank ↔ Surathkal / NITK via Panambur",
    slug="corridor-state-bank-surathkal-nitk",
    subcategory="Northern Coastal Corridors",
    locality="State Bank to Surathkal (NH-66)",
    taluk="Mangaluru",
    address="Arterial NH-66 Corridor via Lalbagh, Ladyhill, Kulur, Panambur Beach, Baikampady & Surathkal",
    desc="High-density coastal corridor connecting central Mangaluru to New Mangalore Port, Panambur Beach, industrial zones, and the National Institute of Technology Karnataka (NITK).",
    timings="5:30 AM – 10:30 PM (Every 3–5 mins)",
    tags=["Route 15 Series", "Panambur Beach Access", "NITK Campus Link"],
    highlights=[
        "Includes prominent City Bus Route 15, 15A, 15B, and 15C",
        "Direct drop-off at Panambur Beach entrance and Baikampady Industrial Area",
        "Key transit stops at Lalbagh, Ladyhill (Brahmashri Narayana Guru Circle), and Kulur Bridge"
    ],
    features=["Frequent Express Frequency", "Low Floor Buses Available", "Direct Beach Connection"]
)

add_place(
    category_id="city-bus-routes",
    name="Corridor 2: State Bank ↔ Ullal & Someshwara via Thokkottu",
    slug="corridor-state-bank-ullal-someshwara",
    subcategory="Southern & Taluk Corridors",
    locality="State Bank to Ullal",
    taluk="Ullal",
    address="Southern Corridor via Morgan's Gate, Jeppu, Netravati Bridge, Thokkottu, Ullal Dargah & Someshwara",
    desc="Vital commuter corridor linking city centre across Netravati River to Ullal town, Queen Abbakka heritage fort, Someshwara Beach, and educational clusters.",
    timings="6:00 AM – 10:00 PM (Every 5 mins)",
    tags=["Route 42/44 Series", "Netravati Bridge", "Someshwara Beach Link"],
    highlights=[
        "Includes popular Route 42, 44, and 44A",
        "Connects to Seyyid Madani Dargah at Ullal and scenic rocky Someshwara Beach",
        "Major transfer junction at Thokkottu for medical college campuses"
    ],
    features=["River Bridge Crossing", "Frequent Student Services", "Beach & Shrine Connectivity"]
)

add_place(
    category_id="city-bus-routes",
    name="Corridor 3: State Bank ↔ Mangaladevi & Bolar Circuit",
    slug="corridor-state-bank-mangaladevi-bolar",
    subcategory="Southern & Taluk Corridors",
    locality="Hampankatta to Bolar",
    taluk="Mangaluru",
    address="Heritage City Loop via Hampankatta, Hoige Bazaar, Bolar, Mangaladevi Temple & Mulihithlu",
    desc="Short-distance urban heritage shuttle connecting the central shopping markets to the historic 9th-century Mangaladevi Temple, tile factories, and Bunder wharves.",
    timings="6:00 AM – 9:30 PM (Every 5–8 mins)",
    tags=["Route 27 Series", "Temple Shuttle", "Bolar Tile Heritage"],
    highlights=[
        "Most direct public transit to Mangaladevi Temple",
        "Passes historic Mangalore tile works and Hoige Bazaar fish trading lanes",
        "Continuous service during Navaratri Dasara festival"
    ],
    features=["City Circular Route", "Direct Temple Drop", "Market Connectivity"]
)

add_place(
    category_id="city-bus-routes",
    name="Corridor 4: State Bank ↔ Kadri, Vamanjoor & Pilikula",
    slug="corridor-state-bank-kadri-vamanjoor-pilikula",
    subcategory="City Hub Overview",
    locality="State Bank to Vamanjoor",
    taluk="Mangaluru",
    address="Eastern Corridor via Mallikatta, Kadri Manjunatha Temple, Nanthoor, Bikarnakatte, Vamanjoor & Pilikula",
    desc="Popular tourism and educational corridor connecting central district to Kadri Park, Kadri Manjunatha Temple, St. Joseph Engineering College, and Pilikula Nisargadhama eco-park.",
    timings="6:00 AM – 10:00 PM (Every 6 mins)",
    tags=["Route 3 Series", "Pilikula Access", "Kadri Temple Route"],
    highlights=[
        "Includes City Bus Route 3, 3A, and 3B",
        "Direct transit to Pilikula Biological Zoo, Heritage Village, and Science Centre",
        "Passes major healthcare centres in Mallikatta and Kadri"
    ],
    features=["Eco-Tourism Access", "Student Pass Accepted", "Leisure Park Transit"]
)

add_place(
    category_id="city-bus-routes",
    name="Corridor 5: State Bank ↔ Kankanady, Pumpwell & Deralakatte Hub",
    slug="corridor-state-bank-deralakatte-health-hub",
    subcategory="University & Medical Routes",
    locality="State Bank to Deralakatte",
    taluk="Mangaluru",
    address="Medical Corridor via Kankanady, Pumpwell, Thokkottu, KSHEMA, Yenepoya & Kanachur",
    desc="High-frequency academic and hospital corridor connecting Mangaluru city centre to the massive medical college and university cluster at Deralakatte and Mangalore University (Konaje).",
    timings="5:30 AM – 10:30 PM (Every 4 mins)",
    tags=["Route 51 Series", "Medical Hub Express", "Mangalore University Link"],
    highlights=[
        "Includes Route 51, 51A, and 51B running continuously throughout the day",
        "Direct access to Father Muller Hospital, KSHEMA Hospital, and Yenepoya Medical College",
        "Express extensions reach Mangalore University Campus at Mangalagangotri"
    ],
    features=["Dedicated Student Bays", "24/7 Hospital Accessibility", "High Passenger Volume"]
)

add_place(
    category_id="city-bus-routes",
    name="Airport Connectivity Shuttle Services",
    slug="airport-connectivity-shuttle-services",
    subcategory="Airport Shuttle Connectivity",
    locality="Central Station to Bajpe",
    taluk="Mangaluru",
    address="Airport Corridor: Mangaluru Central Railway Station / Bejai KSRTC Stand to Mangaluru International Airport (IXE)",
    desc="Dedicated KSRTC airport shuttle services and app-based feeder connectivity running between Mangaluru central stations, hotels, and the hilltop Bajpe Airport terminal.",
    phone="+91 824 222 0400",
    timings="Coordinated with airline flight schedules",
    tags=["Airport Shuttle", "FlyBus", "Bajpe Transit", "Luggage Friendly"],
    highlights=[
        "KSRTC non-stop air-conditioned Volvo/Electric shuttles connecting Bejai Bus Stand and Central Station to Airport",
        "Flight-aligned departure slots with spacious luggage compartments",
        "Affordable public alternative to private airport taxis"
    ],
    features=["AC Coach Service", "Luggage Racks", "Flight Schedule Synchronization", "Digital Tickets"]
)

print(f"City bus routes loaded: {len(places)}")

# ==============================================================================
# 3. RAILWAY STATIONS (7 records)
# ==============================================================================
add_place(
    category_id="railway",
    name="Mangaluru Central Railway Station (MAQ)",
    slug="mangaluru-central-railway-station-maq",
    subcategory="City Terminals & Junctions",
    locality="Attavara / Hampankatta",
    taluk="Mangaluru",
    address="Attavara, Hampankatta, Mangaluru, Karnataka – 575001",
    desc="Main terminal railway station in central Mangaluru under Southern Railway (Palakkad Division). Conveniently located in the city centre near commercial areas and hotels.",
    phone="+91 824 242 3133",
    website="https://enquiry.indianrail.gov.in",
    timings="24 Hours Active",
    tags=["Station Code: MAQ", "Southern Railway", "Terminus Station", "Central Location"],
    highlights=[
        "Terminating and originating point for premier trains including Vande Bharat Express, Matsyagandha Express, and West Coast Express",
        "Direct connections to Chennai, Mumbai, Bengaluru, Thiruvananthapuram, and Kozhikode",
        "Walking distance (800m) to State Bank bus terminus and Hampankatta"
    ],
    features=["IRCTC Retiring Rooms", "Executive Lounge", "Escalators & Lifts", "Prepaid Auto Stand", "Digital Reservation Counters"],
    lat=12.8647, lng=74.8431
)

add_place(
    category_id="railway",
    name="Mangaluru Junction Railway Station (MAJN)",
    slug="mangaluru-junction-railway-station-majn",
    subcategory="City Terminals & Junctions",
    locality="Padil / Kankanady",
    taluk="Mangaluru",
    address="Padil, Mangaluru, Dakshina Kannada, Karnataka – 575007",
    desc="Important railway junction on the eastern bypass of Mangaluru serving through-trains on the Konkan Railway network, Goa, Mumbai, and Bengaluru lines.",
    phone="+91 824 243 4566",
    website="https://enquiry.indianrail.gov.in",
    timings="24 Hours Active",
    tags=["Station Code: MAJN", "Konkan Railway Link", "Through-Train Junction", "Southern Railway"],
    highlights=[
        "Primary stopping point for north-south express trains on the Mumbai–Kochi Konkan route bypass",
        "Connection node for Bengaluru Hassan-Mangaluru railway line",
        "Direct access to NH-73 and National Highway 66"
    ],
    features=["Waiting Halls", "IRCTC Refreshment Canteen", "Vehicle Parking", "Taxi & Cab Stand"],
    lat=12.8712, lng=74.8821
)

add_place(
    category_id="railway",
    name="Surathkal Railway Station",
    slug="surathkal-railway-station",
    subcategory="Konkan Railway Stations",
    locality="Surathkal",
    taluk="Mangaluru",
    address="Station Road, Surathkal, Mangaluru, Karnataka – 575014",
    desc="Konkan Railway station serving northern Mangaluru suburbs, National Institute of Technology Karnataka (NITK), and the Baikampady industrial corridor.",
    phone="+91 824 247 5250",
    website="https://konkanrailway.com",
    timings="24 Hours Active",
    tags=["Station Code: SL", "Konkan Railway", "NITK Campus Station"],
    highlights=[
        "Halting point for Konkan passenger and express trains heading to Karwar, Madgaon, and Mumbai",
        "Convenient rail head for pilgrims visiting Kateel Durga Parameshwari Temple (18 km)"
    ],
    features=["Ticket Counters", "Covered Platforms", "Auto Stand", "Tea Stalls"],
    lat=13.0012, lng=74.8012
)

add_place(
    category_id="railway",
    name="Bantawala Railway Station",
    slug="bantawala-railway-station",
    subcategory="Taluk Passenger Stations",
    locality="B.C. Road",
    taluk="Bantwal",
    address="Near B.C. Road, Bantwal Taluk, Dakshina Kannada, Karnataka – 574211",
    desc="Passenger railway station serving the Bantwal region on the Mangaluru–Hassan–Bengaluru railway route (South Western Railway division).",
    phone="+91 8255 233 100",
    website="https://enquiry.indianrail.gov.in",
    timings="Operational during train schedules",
    tags=["Station Code: BNTL", "SWR Division", "Bantwal Rail Link"],
    highlights=[
        "Stopping point for Mangaluru–Bengaluru day expresses and Gommateshwara Express",
        "Direct road connection to B.C. Road bus terminal (1.5 km)"
    ],
    features=["Passenger Platform", "Ticket Booking Counter", "Waiting Area"],
    lat=12.8715, lng=75.0310
)

add_place(
    category_id="railway",
    name="Subrahmanya Road Railway Station",
    slug="subrahmanya-road-railway-station",
    subcategory="Taluk Passenger Stations",
    locality="Subrahmanya Road / Netana",
    taluk="Sullia",
    address="Netana, Subrahmanya Road, Sullia Taluk, Dakshina Kannada, Karnataka – 574232",
    desc="Historic railway station nestled at the foothills of the Western Ghats, serving pilgrims travelling to Kukke Sri Subrahmanya Temple (12 km away).",
    phone="+91 8257 281 222",
    website="https://enquiry.indianrail.gov.in",
    timings="24 Hours Active",
    tags=["Station Code: SBHR", "Pilgrim Railhead", "Western Ghats Railway"],
    highlights=[
        "Gateway station for thousands of daily devotees visiting Kukke Subrahmanya Temple",
        "Scenic railway line traversing 50+ tunnels and viaducts through the Shiradi Ghats towards Sakleshpur",
        "KSRTC continuous feeder buses meet every arriving train to transfer passengers to the temple"
    ],
    features=["Pilgrim Waiting Halls", "KSRTC Connecting Bus Bay", "Vegetarian Refreshment Stalls", "Taxi Parking"],
    lat=12.6712, lng=75.5892
)

add_place(
    category_id="railway",
    name="Mulki Railway Station",
    slug="mulki-railway-station",
    subcategory="Konkan Railway Stations",
    locality="Karnad",
    taluk="Mulki",
    address="Karnad, Mulki, Dakshina Kannada, Karnataka – 574154",
    desc="Konkan Railway passenger stop serving the northern coastal taluk of Mulki, Bappanadu Temple, and coastal water sports centres.",
    phone="+91 824 229 0250",
    website="https://konkanrailway.com",
    timings="Operational during train arrivals",
    tags=["Station Code: MULK", "Konkan Railway", "Coastal Halt"],
    highlights=[
        "Halting station for regional Konkan DEMU trains and passenger expresses",
        "Proximity to Shambhavi river kayaking and Sasihithlu estuary"
    ],
    features=["Platform Sheds", "Passenger Seating", "Ticket Office"],
    lat=13.0912, lng=74.8050
)

add_place(
    category_id="railway",
    name="Kabaka Puttur Railway Station",
    slug="kabaka-puttur-railway-station",
    subcategory="Taluk Passenger Stations",
    locality="Kabaka",
    taluk="Puttur",
    address="Kabaka, Puttur Taluk, Dakshina Kannada, Karnataka – 574201",
    desc="Primary railway station serving Puttur town and commercial agricultural hinterland on the Mangaluru–Subrahmanya–Bengaluru railway route.",
    phone="+91 8251 236 100",
    website="https://enquiry.indianrail.gov.in",
    timings="Operational 24/7 during scheduled train movements",
    tags=["Station Code: KBPR", "Puttur Railhead", "Areca Market Access"],
    highlights=[
        "Stopping station for all passenger and express trains operating between Mangaluru Central and Bengaluru",
        "Direct connectivity to Puttur Town commercial centre (3 km)"
    ],
    features=["Passenger Waiting Rooms", "Computerized PRS Booking", "Covered Platform", "Auto Stand"],
    lat=12.7812, lng=75.1895
)

print(f"Railway stations loaded: {len(places)}")

# Save checkpoint
print("Writing intermediate checkpoint...")
