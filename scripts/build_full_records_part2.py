# -*- coding: utf-8 -*-
"""
scripts/build_full_records_part2.py
Adds Airport, Ports & Ferry, Hospitals, and Colleges & Universities
"""

from compile_full_help_directory import add_place, places

# ==============================================================================
# 4. AIRPORT (1 record)
# ==============================================================================
add_place(
    category_id="airport",
    name="Mangaluru International Airport (IXE)",
    slug="mangaluru-international-airport-ixe",
    subcategory="Airport Terminal & Overview",
    locality="Kenjar / Bajpe",
    taluk="Mangaluru",
    address="Kenjar, Bajpe, Mangaluru, Karnataka – 574142",
    desc="International coastal airport with hilltop tabletop runway serving Mangaluru and coastal Karnataka. Connects passengers to domestic metros and international Gulf destinations.",
    phone="+91 824 222 0400",
    website="https://mangaluru.adaniairports.com/",
    flight_status="https://mangaluru.adaniairports.com/en/flight-status",
    timings="24 Hours Operational",
    tags=["IATA Code: IXE", "International Airport", "Adani Airports", "Tabletop Runway", "Air Cargo Terminal"],
    highlights=[
        "Direct flights to Dubai, Doha, Abu Dhabi, Muscat, Kuwait, Bahrain, and Dammam",
        "High-frequency domestic non-stop flights to Mumbai, Bengaluru, Hyderabad, Delhi, and Chennai",
        "Operates modern integrated passenger terminal with aerobridges, duty-free retail, and lounge facilities",
        "Official flight status tracker available at mangaluru.adaniairports.com"
    ],
    features=[
        "Prepaid Taxi Counters & App Cab Bays",
        "KSRTC Airport FlyBus Shuttles",
        "ATMs & Currency Exchange Desks",
        "Duty-Free & Regional Souvenir Stores",
        "Baby Care Rooms & Wheelchair Assistance",
        "Multi-Level Vehicle Parking with EV Charging"
    ],
    lat=12.9613, lng=74.8900
)

# ==============================================================================
# 5. PORTS & FERRY (4 records)
# ==============================================================================
add_place(
    category_id="ports-and-ferry",
    name="New Mangalore Port Authority (NMPA)",
    slug="new-mangalore-port-authority-nmpa",
    subcategory="Commercial Ports",
    locality="Panambur",
    taluk="Mangaluru",
    address="Panambur, Mangaluru, Dakshina Kannada, Karnataka – 575010",
    desc="Major commercial deep-water all-weather port on the Karnataka coast, handling maritime cargo, petroleum products, LPG, iron ore, and international cruise ships.",
    phone="+91 824 240 7341",
    website="https://newmangaloreport.gov.in/",
    timings="Commercial Shipping 24/7 | Port Administrative Office: 9:30 AM – 5:30 PM",
    tags=["Major Sea Port", "Maritime Hub", "NMPA Panambur", "Cruise Ship Berth"],
    highlights=[
        "Premier seaport of Karnataka with 16 deep-draft berths and dedicated container terminals",
        "Modern international cruise terminal hosting luxury ocean liners during winter cruise seasons",
        "Industrial gateway connecting the coastal hinterland and Western Ghats to global sea lanes"
    ],
    features=["Customs & Immigration Terminal", "Deep Draft Berths", "Cargo Handling Infrastructure", "High Security Gated Access"],
    lat=12.9345, lng=74.8123
)

add_place(
    category_id="ports-and-ferry",
    name="Fishing Harbour — Mangaluru",
    slug="fishing-harbour-mangaluru",
    subcategory="Traditional Fishing Harbours",
    locality="Bunder / Old Port",
    taluk="Mangaluru",
    address="Old Port Road, Bunder, Mangaluru, Karnataka – 575001",
    desc="Historic fishing and marine landing wharf on the Gurupura River estuary, serving as the nucleus of Mangaluru’s traditional coastal fishing economy and wholesale trade.",
    timings="4:00 AM – 2:00 PM (Peak morning auction hours)",
    tags=["Old Port", "Fishing Wharf", "Fish Auction", "Traditional Marine Trade"],
    highlights=[
        "Berthing jetty for hundreds of traditional mechanized trawlers and purse-seine fishing boats",
        "Vibrant early morning wholesale auctions of fresh mackerel, seer fish, pomfret, prawns, and squid",
        "Historic maritime site in continuous operation since pre-colonial merchant eras"
    ],
    features=["Fish Landing Jetty", "Ice Plants & Cold Storage", "Wholesale Auction Platforms", "Traditional Boat Workshops"],
    lat=12.8580, lng=74.8340
)

add_place(
    category_id="ports-and-ferry",
    name="Bunder Harbour Area",
    slug="bunder-harbour-area",
    subcategory="Traditional Fishing Harbours",
    locality="Bunder",
    taluk="Mangaluru",
    address="Port Road, Bunder Waterfront, Mangaluru, Karnataka – 575001",
    desc="Traditional harbour and maritime commercial area along the riverfront, bustling with coastal wooden dhows, spice warehouses, dried fish sheds, and historic merchant trading houses.",
    timings="6:00 AM – 8:00 PM",
    tags=["Maritime Heritage", "Commercial Wharves", "Coastal Cargo Docks"],
    highlights=[
        "Traditional trade link connecting Mangaluru with Lakshadweep islands via wooden cargo vessels",
        "Surrounded by historic tiled warehouses and coastal commodity trading lanes",
        "Reflects the living maritime port heritage of coastal Karnataka"
    ],
    features=["Cargo Docks", "Spice Warehouses", "Merchant Houses", "Riverfront Access"],
    lat=12.8595, lng=74.8355
)

add_place(
    category_id="ports-and-ferry",
    name="Sultan Battery to Tannirbhavi Passenger Ferry",
    slug="sultan-battery-tannirbhavi-passenger-ferry",
    subcategory="Passenger Ferry Crossings",
    locality="Boloor / Sultan Battery",
    taluk="Mangaluru",
    address="Sultan Battery Ferry Jetty, Boloor, Mangaluru, Karnataka – 575003",
    desc="Confirmed passenger river ferry operating across the scenic Gurupura River, transporting pedestrians and two-wheelers between Tipu Sultan’s watchtower and Tannirbhavi Beach / Tree Park.",
    phone="+91 824 245 1200",
    timings="6:30 AM – 7:30 PM Daily (Subject to monsoon weather advisories)",
    entryFee="Nominal municipal passenger ticket (₹10 – ₹20)",
    tags=["Passenger Ferry", "River Crossing", "Tannirbhavi Shortcut", "Scenic Waterway"],
    highlights=[
        "Cuts travel time between Sultan Battery and Tannirbhavi Beach to just 4 minutes",
        "Scenic water transit with panoramic views of mangrove riverbanks and fishing boats",
        "Direct landing next to Tannirbhavi Tree Park recreation zone"
    ],
    features=["Passenger Jetty", "Lifejackets on Board", "Two-Wheeler Transport Bay", "Ticket Counter"],
    lat=12.8885, lng=74.8210
)

# ==============================================================================
# 6. HOSPITALS (24 records)
# ==============================================================================
# Government Hospitals (8)
add_place(
    category_id="hospitals",
    name="Wenlock District Hospital",
    slug="wenlock-district-hospital",
    subcategory="Government Hospitals",
    locality="Hampankatta",
    taluk="Mangaluru",
    address="K.S. Rao Road / Maidan Road, Hampankatta, Mangaluru, Karnataka – 575001",
    desc="Historic 1000+ bed district-level government referral hospital providing free and subsidized multi-speciality medical care, emergency trauma services, and specialized inpatient care.",
    phone="+91 824 242 3570",
    timings="Casualty & Emergency: 24/7 | OPD: 9:00 AM – 1:00 PM, 2:00 PM – 4:30 PM",
    tags=["District Hospital", "Govt Tertiary Care", "24/7 Trauma Care", "Free Medical Services"],
    highlights=[
        "One of Karnataka's largest government healthcare institutions, established in 1848",
        "Attached as a premier clinical teaching hospital to Kasturba Medical College (KMC)",
        "Equipped with multi-bed ICU units, burns centre, dialysis unit, and district blood bank"
    ],
    features=["24/7 Emergency & Trauma", "Blood Bank", "Diagnostic Laboratories", "Government Jan Aushadhi Pharmacy"],
    lat=12.8672, lng=74.8420
)

add_place(
    category_id="hospitals",
    name="Government Lady Goschen Hospital",
    slug="government-lady-goschen-hospital",
    subcategory="Government Hospitals",
    locality="Maidan Road, Hampankatta",
    taluk="Mangaluru",
    address="Maidan Road, Near State Bank, Hampankatta, Mangaluru, Karnataka – 575001",
    desc="Historic government women's and maternity hospital dedicated to maternal healthcare, obstetrics, gynaecology, and advanced newborn neonatal intensive care (NICU).",
    phone="+91 824 242 4057",
    timings="24 Hours Maternity & Emergency Care",
    tags=["Maternity Hospital", "Women Healthcare", "Govt NICU Centre", "24/7 Labour Ward"],
    highlights=[
        "Premier public women's hospital serving Dakshina Kannada, Udupi, and north Kerala",
        "Modern multi-storey maternal healthcare wing with state-of-the-art Neonatal Intensive Care",
        "Free institutional deliveries and comprehensive mother-child welfare programmes"
    ],
    features=["Labour Theatres", "Neonatal ICU", "Ultrasound Diagnostics", "Maternal Nutrition Counselling"],
    lat=12.8650, lng=74.8410
)

add_place(
    category_id="hospitals",
    name="ESI Hospital",
    slug="esi-hospital-mangalore",
    subcategory="Government Hospitals",
    locality="Shivabagh / Kadri Hills",
    taluk="Mangaluru",
    address="Shivabagh Road, Kadri Hills, Mangaluru, Karnataka – 575002",
    desc="Employees' State Insurance Corporation (ESIC) hospital providing outpatient, inpatient, and subsidized secondary healthcare services to insured workers and their families.",
    phone="+91 824 221 1612",
    timings="OPD: 9:00 AM – 4:00 PM | Emergency: 24 Hours",
    tags=["ESI Healthcare", "Social Security Medical", "Inpatient Care"],
    highlights=[
        "Comprehensive health benefits for factory and industrial employees under ESIC scheme",
        "Inpatient wards, maternity care, and diagnostic laboratory facilities"
    ],
    features=["OPD Consultations", "Pharmacy", "Minor OT", "Ambulance Facility"],
    lat=12.8790, lng=74.8620
)

add_place(
    category_id="hospitals",
    name="Government Taluk Hospital, Puttur",
    slug="government-taluk-hospital-puttur",
    subcategory="Taluk & Rural Hospitals",
    locality="Puttur",
    taluk="Puttur",
    address="Combined Hospital Road, Puttur Town, Dakshina Kannada, Karnataka – 574201",
    desc="Primary government taluk hospital providing general medicine, maternal delivery, emergency trauma, and inpatient healthcare for Puttur taluk residents.",
    phone="+91 8251 230 240",
    timings="Emergency: 24/7 | OPD: 9:00 AM – 4:00 PM",
    tags=["Taluk Hospital", "Govt Healthcare", "Emergency Casualty", "Puttur Health"],
    highlights=[
        "100-bed government taluk healthcare facility with dedicated casualty unit",
        "Specialized maternity, paediatric, and general surgical services"
    ],
    features=["24/7 Casualty", "Maternity Wing", "Generic Pharmacy", "Laboratory"],
    lat=12.7680, lng=75.2010
)

add_place(
    category_id="hospitals",
    name="Government Taluk Hospital, Sullia",
    slug="government-taluk-hospital-sullia",
    subcategory="Taluk & Rural Hospitals",
    locality="Sullia",
    taluk="Sullia",
    address="Main Road, Near KSRTC Stand, Sullia, Dakshina Kannada, Karnataka – 574239",
    desc="Government taluk hospital providing general medical care, emergency services, anti-snake venom treatment, and maternal facilities for the Western Ghats foothill region.",
    phone="+91 8257 220 234",
    timings="Emergency: 24/7 | OPD: 9:00 AM – 4:00 PM",
    tags=["Sullia Taluk Hospital", "Rural Health", "Emergency Care"],
    highlights=[
        "Key public healthcare centre serving remote hilly villages of Sullia taluk",
        "Round-the-clock emergency casualty and maternal delivery wards"
    ],
    features=["Emergency Ward", "Maternity Unit", "Free Medicines", "Ambulance"],
    lat=12.5650, lng=75.3910
)

add_place(
    category_id="hospitals",
    name="Government Taluk Hospital, Bantwal",
    slug="government-taluk-hospital-bantwal",
    subcategory="Taluk & Rural Hospitals",
    locality="B.C. Road",
    taluk="Bantwal",
    address="B.C. Road, Bantwal, Dakshina Kannada, Karnataka – 574211",
    desc="100-bed government taluk healthcare institution serving Bantwal taluk with round-the-clock trauma care, maternity services, and multi-speciality outpatient departments.",
    phone="+91 8255 232 230",
    timings="Emergency: 24/7 | OPD: 9:00 AM – 4:00 PM",
    tags=["Bantwal Health", "100-Bed Govt Hospital", "B.C. Road Hospital"],
    highlights=[
        "Strategically located near NH-75 junction for rapid highway trauma response",
        "Equipped with modern neonatal care, dialysis unit, and general surgery wards"
    ],
    features=["24/7 Highway Trauma Care", "Maternity Wards", "Dialysis Unit", "Govt Diagnostic Lab"],
    lat=12.8750, lng=75.0320
)

add_place(
    category_id="hospitals",
    name="Government Taluk Hospital, Belthangady",
    slug="government-taluk-hospital-belthangady",
    subcategory="Taluk & Rural Hospitals",
    locality="Belthangady",
    taluk="Belthangady",
    address="Main Road, Belthangady Town, Dakshina Kannada, Karnataka – 574214",
    desc="Government community hospital providing essential medical care, paediatric treatment, maternity delivery, and emergency aid for Belthangady taluk.",
    phone="+91 8256 232 110",
    timings="Emergency: 24/7 | OPD: 9:00 AM – 4:00 PM",
    tags=["Belthangady Hospital", "Govt Facility", "Rural Care"],
    highlights=[
        "Public referral centre serving rural and pilgrim communities of the taluk",
        "Dedicated maternity care and free government pharmacy"
    ],
    features=["24/7 Casualty", "Inpatient Wards", "Pharmacy", "Ambulance"],
    lat=12.9880, lng=75.2570
)

add_place(
    category_id="hospitals",
    name="Community Health Centre, Moodbidri",
    slug="community-health-centre-moodbidri",
    subcategory="Taluk & Rural Hospitals",
    locality="Moodbidri",
    taluk="Moodbidri",
    address="Near Bus Stand, Moodbidri Town, Dakshina Kannada, Karnataka – 574227",
    desc="Government secondary healthcare facility providing outpatient medical treatment, maternity delivery, and emergency care for Moodbidri taluk residents.",
    phone="+91 8258 236 240",
    timings="Emergency: 24/7 | OPD: 9:00 AM – 4:00 PM",
    tags=["CHC Moodbidri", "Public Clinic", "Emergency Station"],
    highlights=[
        "Secondary referral health centre for Jain Kashi heritage town",
        "Emergency first response and government immunisation centre"
    ],
    features=["Outpatient Clinics", "Labour Room", "Govt Pharmacy", "Vaccination Centre"],
    lat=13.0680, lng=74.9950
)

# Private & Medical College Hospitals (16)
add_place(
    category_id="hospitals",
    name="Kasturba Medical College (KMC) Hospital — Ambedkar Circle",
    slug="kmc-hospital-ambedkar-circle",
    subcategory="Multispeciality Hospitals",
    locality="Hampankatta",
    taluk="Mangaluru",
    address="Jyothi Circle / Ambedkar Circle, Hampankatta, Mangaluru, Karnataka – 575001",
    desc="NABH-accredited premier private multispeciality hospital providing comprehensive tertiary clinical care, cardiac surgery, advanced oncology, and critical care medicine.",
    phone="+91 824 244 4590",
    website="https://www.manipalhospitals.com/mangalore/",
    timings="Emergency & Trauma: 24/7 | OPD: 8:00 AM – 7:00 PM",
    tags=["NABH Accredited", "Manipal Health", "Cardiac Science", "24/7 Super Speciality"],
    highlights=[
        "Premier tertiary medical destination with advanced cath lab and surgical ICUs",
        "Full spectrum of specialities including neurology, orthopaedics, gastroenterology, and robotic surgery",
        "24-hour in-house blood bank, high-end radiology, and emergency response fleet"
    ],
    features=["24/7 Emergency & Cardiac Care", "Advanced Cath Lab", "Multi-Bed ICUs", "In-House 24/7 Pharmacy", "Valet Parking"],
    lat=12.8710, lng=74.8480
)

add_place(
    category_id="hospitals",
    name="KMC Hospital — Attavar",
    slug="kmc-hospital-attavar",
    subcategory="Medical College Hospitals",
    locality="Attavar",
    taluk="Mangaluru",
    address="Attavar, Mangaluru, Dakshina Kannada, Karnataka – 575001",
    desc="600-bed clinical teaching and research hospital affiliated with Kasturba Medical College, offering subsidized super-speciality care and dedicated cancer treatment wings.",
    phone="+91 824 244 5858",
    website="https://manipal.edu/kmc-mangalore.html",
    timings="Emergency: 24/7 | OPD: 8:30 AM – 5:00 PM",
    tags=["Teaching Hospital", "Cancer Treatment", "KMC Attavar", "Tertiary Care"],
    highlights=[
        "Comprehensive Oncology Centre with linear accelerator radiation therapy and chemotherapy units",
        "Extensive community healthcare outreach and subsidized super-speciality clinics",
        "Historic medical college campus with 70+ years of clinical excellence"
    ],
    features=["Radiation Oncology", "Dialysis Centre", "Advanced Radiology (CT/MRI)", "Medical Student Teaching Wards"],
    lat=12.8635, lng=74.8460
)

add_place(
    category_id="hospitals",
    name="Father Muller Medical College Hospital",
    slug="father-muller-medical-college-hospital",
    subcategory="Medical College Hospitals",
    locality="Kankanady",
    taluk="Mangaluru",
    address="Father Muller Road, Kankanady, Mangaluru, Karnataka – 575002",
    desc="Celebrated 1250-bed charitable multispeciality teaching hospital founded in 1880, renowned for compassionate patient care, cardiac surgery, oncology, and leprosy care.",
    phone="+91 824 223 8000",
    website="https://fathermuller.edu.in",
    timings="Emergency: 24/7 | OPD: 8:30 AM – 5:00 PM",
    tags=["140+ Years Heritage", "1250-Bed Hospital", "Charitable Healthcare", "Medical College Campus"],
    highlights=[
        "Comprehensive tertiary healthcare campus spanning all major medical and surgical disciplines",
        "Father Muller Oncology Centre and Heart Institute with advanced cardiac catheterization labs",
        "Extensive charitable subsidies for economically disadvantaged patients"
    ],
    features=["NABH & NABL Accredited", "24/7 Blood Bank & Emergency", "Dialysis & Organ Transplant", "Multi-Storey Parking"],
    lat=12.8680, lng=74.8630
)

add_place(
    category_id="hospitals",
    name="A.J. Hospital & Research Centre",
    slug="aj-hospital-and-research-centre",
    subcategory="Medical College Hospitals",
    locality="Kuntikana",
    taluk="Mangaluru",
    address="NH-66, Kuntikana, Mangaluru, Karnataka – 575004",
    desc="State-of-the-art super-speciality hospital and medical research institute, recognized for advanced organ transplantation, comprehensive oncology, and robotic surgery.",
    phone="+91 824 222 5555",
    website="https://www.ajhospital.in",
    timings="Emergency & Trauma: 24/7 | OPD: 8:30 AM – 6:00 PM",
    tags=["Organ Transplant Centre", "Comprehensive Cancer Care", "Robotic Surgery", "NH-66 Location"],
    highlights=[
        "Pioneering multi-organ transplant centre for kidney, liver, and cardiac surgeries",
        "A.J. Cancer Institute equipped with PET-CT and advanced TrueBeam radiotherapy",
        "Strategically located along the NH-66 highway with dedicated helipad and trauma resuscitation team"
    ],
    features=["24/7 Trauma Care", "Organ Transplant ICU", "PET-CT Scan", "Ambulance Air Evacuation", "Basement Parking"],
    lat=12.8980, lng=74.8560
)

add_place(
    category_id="hospitals",
    name="Indiana Hospital & Heart Institute",
    slug="indiana-hospital-heart-institute",
    subcategory="Multispeciality Hospitals",
    locality="Pumpwell / Mahaveer Circle",
    taluk="Mangaluru",
    address="Pumpwell Junction, NH-66, Mangaluru, Karnataka – 575002",
    desc="Super-speciality hospital with premier focus on interventional cardiology, cardiothoracic surgery, paediatric heart care, and acute highway trauma resuscitation.",
    phone="+91 824 288 0880",
    website="https://indianahospital.in",
    timings="24 Hours Active Emergency & Cardiac Care",
    tags=["Heart Institute", "Interventional Cardiology", "Pumpwell Hub", "NABH Accredited"],
    highlights=[
        "Over 25,000 successful cardiac interventions and open-heart surgeries",
        "Comprehensive paediatric cardiology unit treating congenital heart disorders",
        "Located at Pumpwell highway interchange for rapid accident and cardiac response"
    ],
    features=["24/7 Cath Lab", "Cardiac ICU (CCU)", "Emergency Ambulance Network", "High-End Diagnostics"],
    lat=12.8655, lng=74.8710
)

add_place(
    category_id="hospitals",
    name="Unity Hospital",
    slug="unity-hospital-mangalore",
    subcategory="Multispeciality Hospitals",
    locality="Highlands / Falnir",
    taluk="Mangaluru",
    address="Highlands, Falnir, Mangaluru, Karnataka – 575002",
    desc="Established private multispeciality hospital recognized for surgical excellence, minimal access surgery, emergency trauma care, and patient-centric healthcare.",
    phone="+91 824 424 5555",
    website="https://unityhospital.in",
    timings="Emergency: 24/7 | OPD: 8:30 AM – 6:00 PM",
    tags=["Surgical Excellence", "Laparoscopic Surgery", "Unity Care", "Private Hospital"],
    highlights=[
        "Over 40 years of service in coastal Karnataka's healthcare landscape",
        "Specialized centres for orthopaedics, minimally invasive laparoscopic surgery, and critical care",
        "Centrally located in the pleasant residential area of Highlands"
    ],
    features=["Modular Operation Theatres", "24/7 Emergency Casualty", "Critical Care Units", "Diagnostic Lab"],
    lat=12.8640, lng=74.8550
)

add_place(
    category_id="hospitals",
    name="S.C.S. Hospital",
    slug="scs-hospital-mangalore",
    subcategory="Multispeciality Hospitals",
    locality="Bendoorwell",
    taluk="Mangaluru",
    address="Main Road, Bendoorwell, Mangaluru, Karnataka – 575002",
    desc="One of Mangaluru’s earliest private multispeciality surgical hospitals, providing orthopaedic trauma, general surgery, gynaecology, and intensive care.",
    phone="+91 824 243 9999",
    timings="Emergency: 24/7 | OPD: 9:00 AM – 5:30 PM",
    tags=["Orthopaedic Care", "Private Hospital", "Bendoorwell Landmark"],
    highlights=[
        "Renowned reputation in trauma surgery and joint replacement procedures",
        "Round-the-clock emergency casualty and surgical teams"
    ],
    features=["Emergency Wards", "ICU Facility", "Diagnostic X-Ray & Lab", "In-House Pharmacy"],
    lat=12.8715, lng=74.8540
)

add_place(
    category_id="hospitals",
    name="Yenepoya Medical College Hospital",
    slug="yenepoya-medical-college-hospital",
    subcategory="Medical College Hospitals",
    locality="Deralakatte",
    taluk="Mangaluru",
    address="University Road, Deralakatte, Mangaluru, Karnataka – 575018",
    desc="1000-bed university teaching hospital affiliated with Yenepoya (Deemed to be University), offering advanced super-speciality care, oncology, and organ transplant services.",
    phone="+91 824 220 4668",
    website="https://yenepoya.edu.in",
    timings="Emergency: 24/7 | OPD: 8:30 AM – 4:30 PM",
    tags=["University Hospital", "1000-Bed Campus", "Yenepoya Health", "Subsidized Tertiary Care"],
    highlights=[
        "Comprehensive multi-speciality medical campus serving rural and urban Dakshina Kannada",
        "Equipped with advanced robotic surgery, stem cell research, and cancer treatment centres",
        "Subsidized and free medical treatments under social healthcare trusts"
    ],
    features=["24/7 Casualty & Trauma", "Robotic Surgical System", "Bone Marrow Transplant Unit", "Campus Blood Bank"],
    lat=12.8120, lng=74.8810
)

add_place(
    category_id="hospitals",
    name="K.S. Hegde Medical Academy (KSHEMA) Hospital",
    slug="kshema-hospital-deralakatte",
    subcategory="Medical College Hospitals",
    locality="Deralakatte",
    taluk="Mangaluru",
    address="Medical Sciences Complex, Deralakatte, Mangaluru, Karnataka – 575018",
    desc="1200-bed super-speciality hospital and medical teaching institution of Nitte (Deemed to be University), recognized for neurology, cardiac surgery, and oncology.",
    phone="+91 824 220 4490",
    website="https://kshema.nitte.edu.in",
    timings="Emergency: 24/7 | OPD: 8:30 AM – 5:00 PM",
    tags=["Nitte University", "KSHEMA Health", "1200 Beds", "NABH Accredited"],
    highlights=[
        "NABH-accredited tertiary medical institution with advanced Leela Narayan Shetty Cancer Centre",
        "Leading craniofacial surgery, neurosurgery, and comprehensive paediatric care units",
        "Large-scale rural satellite health clinic network across coastal Karnataka"
    ],
    features=["Super-Speciality ICUs", "Linear Accelerator Radiotherapy", "24/7 Emergency & Trauma", "Fleet of Mobile Ambulances"],
    lat=12.8150, lng=74.8850
)

add_place(
    category_id="hospitals",
    name="Kanachur Institute of Medical Sciences Hospital",
    slug="kanachur-institute-of-medical-sciences-hospital",
    subcategory="Medical College Hospitals",
    locality="Natekal / Deralakatte",
    taluk="Mangaluru",
    address="University Road, Natekal, Deralakatte, Mangaluru, Karnataka – 575018",
    desc="Modern medical college hospital providing multi-speciality clinical care, intensive care, general surgery, and community health programmes for the southern corridor.",
    phone="+91 824 288 8000",
    website="https://kanachurims.com",
    timings="Emergency: 24/7 | OPD: 8:30 AM – 4:30 PM",
    tags=["Medical College Hospital", "Natekal Campus", "Community Care"],
    highlights=[
        "Extensive inpatient wards and modern surgical suites serving Deralakatte, Ullal, and Konaje",
        "24-hour emergency casualty, trauma response, and clinical diagnostics"
    ],
    features=["24/7 Emergency Unit", "ICU & NICU", "Diagnostic Imaging", "Blood Storage Centre"],
    lat=12.8050, lng=74.8890
)

add_place(
    category_id="hospitals",
    name="Srinivas Institute of Medical Sciences & Research Centre Hospital",
    slug="srinivas-institute-of-medical-sciences-hospital",
    subcategory="Medical College Hospitals",
    locality="Mukka / Surathkal",
    taluk="Mangaluru",
    address="Srinivas Campus, Mukka, Surathkal, Mangaluru, Karnataka – 574146",
    desc="Large-scale multi-speciality medical college hospital located on the NH-66 northern coastal corridor, providing tertiary medical, trauma, and maternal healthcare.",
    phone="+91 824 247 7456",
    website="https://srinivasgroup.com",
    timings="Emergency: 24/7 | OPD: 8:30 AM – 4:30 PM",
    tags=["Mukka Hospital", "Northern NH-66 Care", "Medical College Hospital"],
    highlights=[
        "Serves as the prime tertiary hospital for northern Mangaluru suburbs, Mulki, and Surathkal",
        "Specialized trauma care, round-the-clock emergency resuscitation, and ICU facilities"
    ],
    features=["24/7 Highway Emergency Response", "Modern Operation Theatres", "Dialysis Unit", "In-House Pharmacy"],
    lat=13.0180, lng=74.7890
)

add_place(
    category_id="hospitals",
    name="KVG Medical College & Hospital",
    slug="kvg-medical-college-hospital-sullia",
    subcategory="Medical College Hospitals",
    locality="Kurunjibag",
    taluk="Sullia",
    address="Kurunjibag, Sullia, Dakshina Kannada, Karnataka – 574327",
    desc="Major rural medical college and tertiary teaching hospital in Sullia, providing advanced inpatient, surgical, and emergency care for Western Ghats and rural communities.",
    phone="+91 8257 232 404",
    website="https://kvgmc.com",
    timings="Emergency: 24/7 | OPD: 8:30 AM – 4:30 PM",
    tags=["Sullia Medical College", "Rural Super Speciality", "KVG Campus"],
    highlights=[
        "Premier teaching hospital serving the eastern taluks of Dakshina Kannada and Kodagu district",
        "Equipped with multi-speciality surgical departments, ICU, and blood bank"
    ],
    features=["24/7 Emergency & Casualty", "ICU Facilities", "Diagnostic Radiology", "Blood Bank"],
    lat=12.5680, lng=75.3950
)

add_place(
    category_id="hospitals",
    name="Father Muller Hospital — Thumbay",
    slug="father-muller-hospital-thumbay",
    subcategory="Taluk & Rural Hospitals",
    locality="Thumbay",
    taluk="Bantwal",
    address="Thumbay, Bantwal Taluk, Dakshina Kannada, Karnataka – 574143",
    desc="Rural healthcare hospital unit of Father Muller Charitable Institutions, providing secondary medical care, diagnostics, and emergency treatment for the Bantwal basin.",
    phone="+91 8255 234 327",
    website="https://fathermuller.edu.in",
    timings="Emergency: 24/7 | OPD: 8:30 AM – 5:00 PM",
    tags=["Father Muller Thumbay", "Rural Healthcare", "Bantwal Medical Link"],
    highlights=[
        "Extends quality multi-speciality clinical care to rural communities along the Netravati river",
        "24-hour casualty, maternity wards, and subsidized pharmacy"
    ],
    features=["24/7 Casualty", "Inpatient Wards", "Laboratory", "Pharmacy"],
    lat=12.8710, lng=74.9820
)

add_place(
    category_id="hospitals",
    name="Fr. L. M. Pinto Hospital",
    slug="fr-lm-pinto-hospital-badyar",
    subcategory="Taluk & Rural Hospitals",
    locality="Badyar / Padangady",
    taluk="Belthangady",
    address="Badyar, Padangady Post, Belthangady Taluk, Dakshina Kannada, Karnataka – 574217",
    desc="Established charitable community hospital in rural Belthangady taluk, known for affordable medical care, maternal health, and snake-bite treatment.",
    phone="+91 8256 284 225",
    timings="Emergency: 24/7 | OPD: 8:30 AM – 4:30 PM",
    tags=["Badyar Hospital", "Charitable Hospital", "Belthangady Healthcare"],
    highlights=[
        "Over 80 years of humanitarian medical service to rural farming families in the Western Ghats foothills",
        "Specialized expertise in managing snake-bite emergencies and maternal care"
    ],
    features=["24-Hour Casualty", "Labour Ward", "General Inpatient Wards", "Pharmacy"],
    lat=12.9650, lng=75.2210
)

add_place(
    category_id="hospitals",
    name="Adarsha Hospital — Puttur",
    slug="adarsha-hospital-puttur",
    subcategory="Multispeciality Hospitals",
    locality="Court Hill",
    taluk="Puttur",
    address="Court Hill Road, Puttur, Dakshina Kannada, Karnataka – 574201",
    desc="Prominent private multispeciality hospital in Puttur offering general surgery, cardiology consultations, orthopaedics, and intensive care services.",
    phone="+91 8251 230 405",
    timings="Emergency: 24/7 | OPD: 9:00 AM – 6:00 PM",
    tags=["Puttur Multispeciality", "Private Hospital", "Trauma & ICU"],
    highlights=[
        "Equipped with modern intensive care units and advanced surgical suites in Puttur town",
        "24-hour emergency medical response and diagnostic ultrasound/X-ray"
    ],
    features=["24/7 Casualty", "ICU", "Diagnostic Imaging", "Pharmacy"],
    lat=12.7690, lng=75.2030
)

add_place(
    category_id="hospitals",
    name="Mahaveera Medical Centre — Puttur",
    slug="mahaveera-medical-centre-puttur",
    subcategory="Multispeciality Hospitals",
    locality="Main Road",
    taluk="Puttur",
    address="Main Road, Puttur Town, Dakshina Kannada, Karnataka – 574201",
    desc="Established private healthcare hospital in Puttur providing comprehensive outpatient, inpatient, gynaecology, and paediatric healthcare services.",
    phone="+91 8251 231 150",
    timings="Emergency: 24/7 | OPD: 8:30 AM – 5:30 PM",
    tags=["Puttur Healthcare", "Medical Centre", "Family Health"],
    highlights=[
        "Long-standing clinical practice serving families across Puttur and surrounding rural areas",
        "Full-fledged clinical laboratory and inpatient nursing care"
    ],
    features=["Emergency Facility", "Inpatient Rooms", "Diagnostic Lab", "Pharmacy"],
    lat=12.7650, lng=75.2050
)

print(f"Hospitals loaded: {len(places)}")

# Save checkpoint
print("Writing part 2 checkpoint...")
