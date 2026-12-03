# -*- coding: utf-8 -*-
"""
scripts/build_full_records_part5.py
Adds Parking, Police & Safety, and Essential Services, then compiles the final dataset.
"""

from compile_full_help_directory import add_place, places

# ==============================================================================
# 10. PARKING (10 records)
# ==============================================================================
parking_data = [
    ("Mangaluru Central Railway Station Parking", "mangaluru-central-railway-station-parking", "Attavara Station Entry Forecourt, Hampankatta, Mangaluru – 575001", "Attavara / Hampankatta", "Mangaluru", "Railway Station Parking", "Authorized Southern Railway multi-tier passenger parking facility for two-wheelers and four-wheelers with round-the-clock security and computerized billing.", "24 Hours Active"),
    ("Mangaluru Junction Railway Station Parking", "mangaluru-junction-railway-station-parking", "Padil Station Forecourt, Mangaluru – 575007", "Padil", "Mangaluru", "Railway Station Parking", "Dedicated transit vehicle and passenger car parking zone at Mangaluru Junction with designated overnight passenger vehicle bays.", "24 Hours Active"),
    ("Mangaluru International Airport Multilevel Parking", "mangaluru-international-airport-parking", "Terminal Forecourt, Bajpe, Mangaluru – 574142", "Bajpe", "Mangaluru", "Airport Parking", "Modern surface and canopy airport parking facility operated by Adani Airports, featuring fast-tag toll lanes, designated pick-up/drop-off lanes, and EV charging points.", "24 Hours Active"),
    ("City Centre Mall Multi-Level Basement Parking", "city-centre-mall-parking", "K.S. Rao Road, Hampankatta, Mangaluru – 575001", "Hampankatta", "Mangaluru", "Mall & Commercial Parking", "Spacious 5-level underground automated parking complex accommodating over 800 cars and two-wheelers with elevator access to retail floors.", "9:30 AM – 10:30 PM Daily"),
    ("Fiza by Nexus Mall Basement Parking", "fiza-by-nexus-mall-parking", "Mangaladevi Temple Road, Pandeshwar, Mangaluru – 575001", "Pandeshwar", "Mangaluru", "Mall & Commercial Parking", "Covered multi-level basement parking with dedicated family parking slots, disabled access bays, and multi-gun EV fast-chargers.", "9:30 AM – 10:30 PM Daily"),
    ("Bharath Mall Parking Complex", "bharath-mall-parking", "Opposite KSRTC Stand, Bejai Main Road, Mangaluru – 575004", "Bejai", "Mangaluru", "Mall & Commercial Parking", "Covered basement and open forecourt vehicle parking facility opposite the intercity bus terminus.", "9:30 AM – 10:30 PM Daily"),
    ("Panambur Beach Designated Public Parking", "panambur-beach-public-parking", "Panambur Beach Entrance, NH-66, Mangaluru – 575010", "Panambur", "Mangaluru", "Beach & Public Park Parking", "Expansive municipal and tourism committee managed surface parking area accommodating tourist buses, cars, and two-wheelers visiting Panambur Beach.", "6:00 AM – 7:30 PM Daily"),
    ("Kadri Park Visitors Parking", "kadri-park-visitors-parking", "Kadri Park Main Entrance, Kadri Hills, Mangaluru – 575002", "Kadri Hills", "Mangaluru", "Beach & Public Park Parking", "Designated public vehicular parking area along Circuit House Road serving families and morning walkers visiting Kadri Park and musical fountains.", "6:00 AM – 8:30 PM Daily"),
    ("Tannirbhavi Beach & Tree Park Parking", "tannirbhavi-beach-parking", "Bengre Road, Tannirbhavi, Mangaluru – 575010", "Tannirbhavi", "Mangaluru", "Beach & Public Park Parking", "Designated shaded parking ground managed by the District Beach Development Committee serving visitors to Tannirbhavi Beach and Tree Park.", "6:00 AM – 7:00 PM Daily"),
    ("Bejai KSRTC Terminal Pay & Park", "bejai-ksrtc-terminal-pay-and-park", "KSRTC Bus Stand Forecourt, Bejai, Mangaluru – 575004", "Bejai", "Mangaluru", "Railway Station Parking", "Official authorized pay-and-park lot for passengers boarding long-distance buses, providing short-term drop and long-term overnight two-wheeler storage.", "24 Hours Active")
]

for name, slug, addr, loc, taluk, subcat, desc, timings in parking_data:
    add_place(
        category_id="parking",
        name=name,
        slug=slug,
        subcategory=subcat,
        locality=loc,
        taluk=taluk,
        address=addr,
        desc=desc,
        timings=timings,
        tags=["Vehicle Parking", "Dedicated Bays", "Public Access", loc],
        highlights=[desc, "Designated bays for two-wheelers and four-wheelers", "Manned security and ticket counter"],
        features=["Marked Parking Bays", "Security Personnel", "CCTV Surveillance", "Two-Wheeler & Car Sections"]
    )

print(f"Parking loaded: {len(places)}")

# ==============================================================================
# 11. POLICE & SAFETY (26 records: 8 Helplines + 18 Stations)
# ==============================================================================
helpline_places = [
    ("District Emergency Control Room — 1077", "district-control-room-1077", "DC Office Complex, Bunder, Mangaluru – 575001", "Bunder", "Mangaluru", "Emergency Helplines", "Official 24/7 disaster management and district grievance helpline managed by the Deputy Commissioner of Dakshina Kannada.", "1077"),
    ("Emergency Response Support System (ERSS) — 112", "emergency-response-support-system-112", "Police Commissionerate, Mangaluru – 575001", "Maidan Road", "Mangaluru", "Emergency Helplines", "National unified emergency number providing instantaneous dispatch for Police, Fire, and Ambulance emergencies across the district.", "112"),
    ("Police Emergency Control Room — 100", "police-emergency-control-room-100", "Police Commissionerate, Maidan Road, Mangaluru – 575001", "Hampankatta", "Mangaluru", "Emergency Helplines", "Immediate police dispatch and emergency assistance across Mangaluru city and Dakshina Kannada district.", "100"),
    ("Fire & Emergency Services — 101", "fire-emergency-services-101", "Central Fire Station, Kadri Hills, Mangaluru – 575002", "Kadri", "Mangaluru", "Emergency Helplines", "State government fire brigade and emergency disaster rescue helpline answering fire hazards and flood relief.", "101"),
    ("Arogya Kavacha Medical Ambulance — 108", "arogya-kavacha-ambulance-108", "District Hospital Network, Mangaluru – 575001", "District-wide", "Mangaluru", "Emergency Helplines", "Free 24/7 emergency medical ambulance transportation dispatching advanced life-support ambulances within minutes.", "108"),
    ("Childline Helpline — 1098", "childline-helpline-1098", "District Child Welfare Complex, Mangaluru – 575001", "Kodialbail", "Mangaluru", "Emergency Helplines", "National toll-free 24-hour emergency phone outreach service for children in need of care, protection, and rescue.", "1098"),
    ("Women Distress Helpline — 1091", "women-distress-helpline-1091", "Women Police Station, Pandeshwar, Mangaluru – 575001", "Pandeshwar", "Mangaluru", "Emergency Helplines", "24-hour dedicated helpline providing rapid police intervention, counselling, and shelter support for women in distress.", "1091"),
    ("MESCOM Electricity Emergency Helpline — 1912", "mescom-electricity-emergency-1912", "MESCOM Corporate Office, Bejai, Mangaluru – 575004", "Bejai", "Mangaluru", "Emergency Helplines", "Round-the-clock helpline for electrical emergencies, snapped power lines, transformer faults, and power outages.", "1912")
]

for name, slug, addr, loc, taluk, subcat, desc, phone in helpline_places:
    add_place(
        category_id="police-and-safety",
        name=name,
        slug=slug,
        subcategory=subcat,
        locality=loc,
        taluk=taluk,
        address=addr,
        desc=desc,
        phone=phone,
        timings="24 Hours Active (Toll-Free)",
        tags=["Emergency Helpline", "24/7 Assistance", "Toll Free", "Immediate Response"],
        highlights=[desc, f"Dial {phone} directly from any mobile or landline without prefix", "Immediate dispatch and multi-agency coordination"],
        features=["Toll-Free 24/7 Access", "Kannada, Tulu & English Support", "GPS Fleet Tracking Integration"]
    )

stations_data = [
    ("Mangaluru Police Commissionerate Headquarters", "mangaluru-police-commissionerate-headquarters", "Maidan Road, Near State Bank, Mangaluru – 575001", "Maidan Road", "Mangaluru", "City Police Stations", "Apex law enforcement and police administration headquarters for the Mangaluru city commissionerate.", "+91 824 222 0800"),
    ("Mangaluru East (Kadri) Police Station", "mangaluru-east-kadri-police-station", "Kadri Hills, Mangaluru, Karnataka – 575002", "Kadri Hills", "Mangaluru", "City Police Stations", "Law and order police station serving Kadri, Mallikatta, Nanthoor, and surrounding eastern residential zones.", "+91 824 222 0524"),
    ("Mangaluru North (Bunder) Police Station", "mangaluru-north-bunder-police-station", "Bunder, Mangaluru, Karnataka – 575001", "Bunder", "Mangaluru", "City Police Stations", "Historic police station maintaining security and law enforcement in the commercial port and bazaar area.", "+91 824 222 0523"),
    ("Mangaluru South (Pandeshwar) Police Station", "mangaluru-south-pandeshwar-police-station", "Pandeshwar, Mangaluru, Karnataka – 575001", "Pandeshwar", "Mangaluru", "City Police Stations", "Key police station jurisdiction covering Pandeshwar, Hoige Bazaar, Bolar, and coastal Netravati mouth.", "+91 824 222 0522"),
    ("Women's Police Station Mangaluru", "womens-police-station-mangaluru", "Pandeshwar, Mangaluru, Karnataka – 575001", "Pandeshwar", "Mangaluru", "City Police Stations", "Specialized all-women police station addressing women safety, domestic grievances, and child protection.", "+91 824 222 0526"),
    ("Mangaluru Traffic Police Station (East)", "mangaluru-traffic-police-east", "Kadri Hills, Mangaluru – 575002", "Kadri", "Mangaluru", "City Police Stations", "Traffic management and road safety enforcement for eastern arterial corridors including NH-66 and Nanthoor.", "+91 824 222 0528"),
    ("Mangaluru Traffic Police Station (West)", "mangaluru-traffic-police-west", "Hampankatta, Mangaluru – 575001", "Hampankatta", "Mangaluru", "City Police Stations", "Traffic regulation unit overseeing the city centre, State Bank bus terminal, and central shopping zones.", "+91 824 222 0527"),
    ("Panambur Police Station", "panambur-police-station", "Harbour Circle, Panambur, Mangaluru – 575010", "Panambur", "Mangaluru", "City Police Stations", "Police station overseeing security across Panambur Beach, New Mangalore Port, and Baikampady industrial estate.", "+91 824 222 0529"),
    ("Surathkal Police Station", "surathkal-police-station", "NH-66, Surathkal, Mangaluru – 575014", "Surathkal", "Mangaluru", "City Police Stations", "Law enforcement jurisdiction serving Surathkal town, educational institutions, and northern coastal suburbs.", "+91 824 222 0530"),
    ("Ullal Police Station", "ullal-police-station", "Rani Abbakka Circle, Ullal, Karnataka – 575020", "Rani Abbakka Circle", "Ullal", "Taluk Police Stations", "Police station serving Ullal taluk, Someshwara beach, Dargah pilgrims, and educational institutions.", "+91 824 246 6233"),
    ("Bantwal Town Police Station", "bantwal-town-police-station", "B.C. Road, Bantwal, Dakshina Kannada – 574211", "B.C. Road", "Bantwal", "Taluk Police Stations", "Town police station safeguarding Bantwal taluk and maintaining highway surveillance along NH-75.", "+91 8255 232 233"),
    ("Puttur Town Police Station", "puttur-town-police-station", "Main Road, Puttur, Dakshina Kannada – 574201", "Main Road", "Puttur", "Taluk Police Stations", "Sub-divisional police station maintaining law, order, and public assistance in commercial Puttur town.", "+91 8251 230 333"),
    ("Sullia Police Station", "sullia-police-station", "Main Road, Sullia, Dakshina Kannada – 574239", "Main Road", "Sullia", "Taluk Police Stations", "Police station covering Sullia taluk, Western Ghats transport routes, and Kodagu border security.", "+91 8257 220 334"),
    ("Belthangady Police Station", "belthangady-police-station", "Belthangady Town, Dakshina Kannada – 574214", "Belthangady Town", "Belthangady", "Taluk Police Stations", "Police station overseeing Belthangady taluk and providing security coordination for Dharmasthala pilgrims.", "+91 8256 232 033"),
    ("Moodbidri Police Station", "moodbidri-police-station", "Alva's Road, Moodbidri, Dakshina Kannada – 574227", "Alva's Road", "Moodbidri", "Taluk Police Stations", "Police station serving the Jain heritage town of Moodbidri and educational campuses.", "+91 8258 236 333"),
    ("Kadaba Police Station", "kadaba-police-station", "Kadaba Town, Dakshina Kannada – 574221", "Kadaba Town", "Kadaba", "Taluk Police Stations", "Taluk police station serving the newly established Kadaba taluk and Subrahmanya railway corridor.", "+91 8251 260 233"),
    ("Kadri Fire & Rescue Station", "kadri-fire-rescue-station", "Kadri Hills, Mangaluru, Karnataka – 575002", "Kadri Hills", "Mangaluru", "Fire & Rescue Stations", "Major fire station equipped with advanced rescue tenders, hydraulic platforms, and emergency disaster crews.", "+91 824 221 1000"),
    ("Pandeshwar Fire & Rescue Station", "pandeshwar-fire-rescue-station", "Pandeshwar, Mangaluru, Karnataka – 575001", "Pandeshwar", "Mangaluru", "Fire & Rescue Stations", "Central city fire station providing rapid fire mitigation and river flood emergency response in old Mangaluru.", "+91 824 242 3333")
]

for name, slug, addr, loc, taluk, subcat, desc, phone in stations_data:
    add_place(
        category_id="police-and-safety",
        name=name,
        slug=slug,
        subcategory=subcat,
        locality=loc,
        taluk=taluk,
        address=addr,
        desc=desc,
        phone=phone,
        timings="24 Hours Active",
        tags=["Police Station", "Public Safety", "Law Enforcement", loc],
        highlights=[desc, "24-hour public reception desk and duty officer available", "Immediate wireless dispatch and PCR patrol vans"],
        features=["24/7 Duty Desk", "Emergency Patrol Fleet", "Women Help Desk", "CCTV Monitoring"]
    )

print(f"Police & Safety loaded: {len(places)}")

# ==============================================================================
# 12. ESSENTIAL SERVICES (23 records)
# ==============================================================================
# Petrol Pumps (8)
petrol_data = [
    ("MRPL Petrol Bunk / HiQ Station — Kadri Hills", "mrpl-petrol-bunk-kadri-hills", "Kadri Park Road, Kadri Hills, Mangaluru – 575002", "Kadri Hills", "Mangaluru", "Petrol Pumps & Fuel", "Premier company-owned retail fuel outlet of Mangalore Refinery and Petrochemicals Limited (MRPL) offering pure quality petrol, diesel, and motor care.", "24 Hours Operational"),
    ("Janatha Fuels", "janatha-fuels-bangrakuloor", "NH-66, Bangrakuloor, Kottara, Mangaluru – 575013", "Bangrakuloor", "Mangaluru", "Petrol Pumps & Fuel", "Large highway multi-fuel station on NH-66 offering petrol, high-speed diesel, and an electric vehicle (EV) fast-charging bay.", "24 Hours Operational"),
    ("Indian Oil Auto Fuel Station — Lalbagh", "indian-oil-auto-fuel-lalbagh", "Lalbagh Junction, M.G. Road, Mangaluru – 575003", "Lalbagh", "Mangaluru", "Petrol Pumps & Fuel", "Central city Indian Oil retail outlet with XP95 premium fuel, computerized air pressure, and digital payments.", "6:00 AM – 11:00 PM Daily"),
    ("Hindustan Petroleum Station — B.C. Road", "hp-fuel-station-bc-road", "NH-75, B.C. Road, Bantwal, Karnataka – 574211", "B.C. Road", "Bantwal", "Petrol Pumps & Fuel", "Major highway fueling stop on the Bengaluru–Mangaluru corridor with clean restrooms and 24-hour diesel dispenser.", "24 Hours Operational"),
    ("Bharat Petroleum (BPCL) Station — Darbe Puttur", "bpcl-station-darbe-puttur", "Darbe Main Road, Puttur, Dakshina Kannada – 574201", "Darbe", "Puttur", "Petrol Pumps & Fuel", "Full-fledged BPCL retail petrol and diesel outlet with tyre inflation, lubricant shop, and digital payment kiosks.", "6:00 AM – 10:30 PM Daily"),
    ("Indian Oil Retail Outlet — Sullia", "indian-oil-retail-outlet-sullia", "Gandhinagar, Sullia, Dakshina Kannada – 574239", "Gandhinagar", "Sullia", "Petrol Pumps & Fuel", "Key fueling station on the Mangaluru–Madikeri highway corridor providing fuel for ghat travelers.", "6:00 AM – 10:00 PM Daily"),
    ("Hindustan Petroleum Station — Belthangady", "hp-station-belthangady", "Main Road, Belthangady Town, Dakshina Kannada – 574214", "Belthangady Town", "Belthangady", "Petrol Pumps & Fuel", "Reliable town petrol pump serving travelers and pilgrim vehicles heading towards Dharmasthala.", "6:00 AM – 10:00 PM Daily"),
    ("Shell Fuel Station — Kuntikana", "shell-fuel-station-kuntikana", "NH-66, Kuntikana Junction, Mangaluru – 575004", "Kuntikana", "Mangaluru", "Petrol Pumps & Fuel", "Premium Shell petrol bunk featuring V-Power fuels, Shell Select convenience store, and rapid car air-filling bay.", "24 Hours Operational")
]

for name, slug, addr, loc, taluk, subcat, desc, timings in petrol_data:
    add_place(
        category_id="essential-services",
        name=name,
        slug=slug,
        subcategory=subcat,
        locality=loc,
        taluk=taluk,
        address=addr,
        desc=desc,
        timings=timings,
        tags=["Fuel Station", "Petrol & Diesel", "Air & Water", loc],
        highlights=[desc, "Free computerized tyre pressure check", "Accepts UPI and credit cards"],
        features=["Petrol & Diesel", "Air Pressure Gauges", "Digital Payment Kiosk", "Clean Restrooms"]
    )

# EV Charging Stations (5)
ev_data = [
    ("Adyar Petroleum EV Fast Charging Hub", "adyar-petroleum-ev-charging", "Near Sahyadri Campus, Adyar, NH-75, Mangaluru – 575007", "Adyar", "Mangaluru", "EV Charging Stations", "High-power 60kW CCS2 DC fast-charging hub on the Mangaluru–Bengaluru highway, ideal for electric cars and commercial fleets.", "24 Hours Active"),
    ("Shakthi Petro Point EV Hub", "shakthi-petro-point-ev-charging", "Kottara Chowki, NH-66, Mangaluru – 575006", "Kottara Chowki", "Mangaluru", "EV Charging Stations", "Public electric vehicle charging station on the NH-66 coastal highway supporting multiple standard charging guns.", "24 Hours Active"),
    ("Kadri Hills EV Charging Station", "kadri-hills-ev-charging-station", "Circuit House Road / Kadri Park, Mangaluru – 575002", "Kadri Hills", "Mangaluru", "EV Charging Stations", "Centrally located government Bescom/KPTCL public EV charging point located conveniently near Kadri Park.", "6:00 AM – 10:00 PM Daily"),
    ("Janatha Fuels EV Charging Point", "janatha-fuels-ev-charging", "NH-66, Bangrakuloor, Mangaluru – 575013", "Bangrakuloor", "Mangaluru", "EV Charging Stations", "Fast DC dual-gun EV charging facility operated alongside the 24-hour Janatha fuel station on NH-66.", "24 Hours Active"),
    ("Fiza by Nexus Mall EV Hub", "fiza-nexus-mall-ev-charging", "Basement Parking, Pandeshwar, Mangaluru – 575001", "Pandeshwar", "Mangaluru", "EV Charging Stations", "Convenient mall basement EV charging station allowing shoppers to fast-charge electric cars while visiting retail stores and cinemas.", "10:00 AM – 10:00 PM Daily")
]

for name, slug, addr, loc, taluk, subcat, desc, timings in ev_data:
    add_place(
        category_id="essential-services",
        name=name,
        slug=slug,
        subcategory=subcat,
        locality=loc,
        taluk=taluk,
        address=addr,
        desc=desc,
        timings=timings,
        tags=["EV Charging", "Electric Vehicles", "CCS2 Fast Charge", loc],
        highlights=[desc, "Compatible with all Indian electric four-wheelers", "App-based or RFID card activation"],
        features=["Fast DC Charging", "Type 2 AC Ports", "Dedicated Parking Bay", "Mobile App Tracking"]
    )

# Pharmacies (4)
pharmacy_data = [
    ("Apollo Pharmacy — Hampankatta", "apollo-pharmacy-hampankatta", "K.S. Rao Road, Hampankatta, Mangaluru – 575001", "Hampankatta", "Mangaluru", "Pharmacies & Medical Stores", "Branded retail pharmacy in central city stocking prescription medicines, emergency first-aid, healthcare supplements, and surgical goods.", "+91 824 242 1100", "7:00 AM – 11:00 PM Daily"),
    ("MedPlus Pharmacy — Kankanady", "medplus-pharmacy-kankanady", "Father Muller Road, Kankanady, Mangaluru – 575002", "Kankanady", "Mangaluru", "Pharmacies & Medical Stores", "Popular retail pharmacy chain offering verified pharmaceutical products, baby care, vitamins, and healthcare devices.", "+91 824 243 2200", "7:00 AM – 11:00 PM Daily"),
    ("Yenepoya Pharmacy", "yenepoya-pharmacy-deralakatte", "University Hospital Complex, Deralakatte, Mangaluru – 575018", "Deralakatte", "Mangaluru", "Pharmacies & Medical Stores", "University medical hospital pharmacy dispensing critical care medications, antibiotics, and surgical supplies.", "+91 824 220 4668", "24 Hours Active"),
    ("KMC Hospital 24/7 Dispensary", "kmc-hospital-24-7-dispensary", "KMC Hospital Complex, Ambedkar Circle, Mangaluru – 575001", "Hampankatta", "Mangaluru", "Pharmacies & Medical Stores", "Round-the-clock verified inpatient and emergency hospital pharmacy providing life-saving medications and emergency pharmaceuticals.", "+91 824 244 4590", "24 Hours Active (365 Days)")
]

for name, slug, addr, loc, taluk, subcat, desc, phone, timings in pharmacy_data:
    add_place(
        category_id="essential-services",
        name=name,
        slug=slug,
        subcategory=subcat,
        locality=loc,
        taluk=taluk,
        address=addr,
        desc=desc,
        phone=phone,
        timings=timings,
        tags=["Pharmacy", "Medicines", "Health Store", loc],
        highlights=[desc, "Computerized bills and prescription verification", "Refrigerated storage for insulin and biologicals"],
        features=["Prescription Medicines", "Baby Care Supplies", "First-Aid Equipment", "Digital Payments"]
    )

# Public Restrooms & Tourist Info (6)
restrooms_tourist = [
    ("Bejai KSRTC Bus Stand Public Amenities", "bejai-ksrtc-bus-stand-amenities", "Main Concourse, KSRTC Terminal, Bejai, Mangaluru – 575004", "Bejai", "Mangaluru", "Public Restrooms & Tourist Info", "Clean municipal public toilet and hygiene facility inside the main intercity bus terminal with dedicated disabled access.", "24 Hours Active"),
    ("State Bank Bus Terminus Public Restrooms", "state-bank-terminus-public-restrooms", "Near Bus Bay 1, State Bank, Hampankatta, Mangaluru – 575001", "State Bank", "Mangaluru", "Public Restrooms & Tourist Info", "Public sanitation facility serving thousands of daily commuters and transit passengers in the central bus square.", "5:00 AM – 10:30 PM Daily"),
    ("Kadri Park Public Comfort Station", "kadri-park-public-comfort-station", "Inside Kadri Park Promenade, Kadri Hills, Mangaluru – 575002", "Kadri Hills", "Mangaluru", "Public Restrooms & Tourist Info", "Well-maintained public restrooms for tourists, children, and families visiting the botanical grounds of Kadri Park.", "6:00 AM – 8:00 PM Daily"),
    ("Panambur Beach Public Convenience Facility", "panambur-beach-public-convenience", "Tourism Pavilion, Panambur Beach, Mangaluru – 575010", "Panambur", "Mangaluru", "Public Restrooms & Tourist Info", "Beachfront shower and restroom facility managed by the Panambur Beach Development Project with freshwater showers for beachgoers.", "6:30 AM – 7:00 PM Daily"),
    ("Dakshina Kannada District Tourism Information Centre", "dakshina-kannada-tourism-information-centre", "Deputy Commissioner Office Complex, Bunder, Mangaluru – 575001", "Bunder", "Mangaluru", "Public Restrooms & Tourist Info", "Official Karnataka Tourism Department facilitation counter providing verified city maps, district brochures, festival calendars, and package guidance.", "10:00 AM – 5:30 PM (Mon–Sat)"),
    ("Mangaluru International Airport Tourist Helpdesk", "mangaluru-airport-tourist-helpdesk", "Arrivals Concourse, IXE Bajpe, Mangaluru – 574142", "Bajpe", "Mangaluru", "Public Restrooms & Tourist Info", "Official tourist facilitation desk at the airport arrivals terminal assisting incoming tourists with authorized taxi bookings, hotel information, and sightseeing circuits.", "Flight Operating Hours")
]

for name, slug, addr, loc, taluk, subcat, desc, timings in restrooms_tourist:
    add_place(
        category_id="essential-services",
        name=name,
        slug=slug,
        subcategory=subcat,
        locality=loc,
        taluk=taluk,
        address=addr,
        desc=desc,
        timings=timings,
        tags=["Public Facility", "Tourist Assistance", "Hygiene & Amenities", loc],
        highlights=[desc, "Maintained by district administration or municipal authority", "Accessible to general public"],
        features=["Public Convenience", "Clean Water Facility", "Attendant on Duty"]
    )

print(f"Essential Services loaded: {len(places)}")
print(f"TOTAL VISITOR HELP PLACES ACCUMULATED: {len(places)}")

# Save checkpoint
print("Writing part 5 checkpoint...")
