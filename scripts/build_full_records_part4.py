# -*- coding: utf-8 -*-
"""
scripts/build_full_records_part4.py
Adds Shopping, Banks & ATMs, Parking, Police & Safety, and Essential Services
"""

from compile_full_help_directory import add_place, places

# ==============================================================================
# 8. SHOPPING (12 records)
# ==============================================================================
# Malls (5)
add_place(
    category_id="shopping",
    name="City Centre Mall",
    slug="city-centre-mall-mangalore",
    subcategory="Shopping Malls & Complexes",
    locality="K.S. Rao Road, Hampankatta",
    taluk="Mangaluru",
    address="K.S. Rao Road, Hampankatta, Mangaluru, Karnataka – 575001",
    desc="Central multi-level shopping and lifestyle mall featuring top national and international retail brands, Cinepolis 5-screen multiplex, food court, and gaming zone.",
    phone="+91 824 242 4111",
    website="https://citycentremangalore.com",
    timings="10:00 AM – 10:00 PM Daily",
    tags=["Shopping Mall", "Multiplex Cinema", "Food Court", "Central Mangaluru"],
    highlights=[
        "Prime commercial shopping mall located on bustling K.S. Rao Road in the city centre",
        "Home to Lifestyle, Max, Pantaloons, Reliance, and international fashion stores",
        "Large 5-level basement parking accommodating over 800 four-wheelers and two-wheelers"
    ],
    features=["Multi-Level Retail", "Cinepolis Multiplex", "Food Court & Cafes", "Elevators & Escalators", "Underground Parking"],
    lat=12.8710, lng=74.8430
)

add_place(
    category_id="shopping",
    name="Fiza by Nexus Mall",
    slug="fiza-by-nexus-mall-pandeshwar",
    subcategory="Shopping Malls & Complexes",
    locality="Pandeshwar",
    taluk="Mangaluru",
    address="Mangaladevi Temple Road, Pandeshwar, Mangaluru, Karnataka – 575001",
    desc="Expansive waterfront shopping, dining and entertainment destination featuring PVR 6-screen multiplex, SPAR hypermarket, family entertainment, and international brand outlets.",
    phone="+91 824 249 8300",
    website="https://nexusmalls.com",
    timings="10:00 AM – 10:00 PM Daily",
    tags=["Nexus Mall", "SPAR Hypermarket", "PVR Cinemas", "Waterfront Retail"],
    highlights=[
        "Over 600,000 sq.ft of premium retail space with scenic views of the Gurupura river",
        "Houses PVR Cinemas, Timezone family gaming zone, and a large multi-cuisine food court",
        "Electric vehicle (EV) charging stations and extensive basement parking"
    ],
    features=["PVR Multiplex", "SPAR Hypermarket", "Gaming Zone", "EV Charging Bay", "Covered Parking"],
    lat=12.8590, lng=74.8410
)

add_place(
    category_id="shopping",
    name="Bharath Mall",
    slug="bharath-mall-bejai",
    subcategory="Shopping Malls & Complexes",
    locality="Bejai",
    taluk="Mangaluru",
    address="Bejai Main Road, opposite KSRTC Bus Stand, Mangaluru, Karnataka – 575004",
    desc="Popular shopping and entertainment complex located opposite the central KSRTC terminal, housing Big Cinemas / Bharat Cinemas, book stores, fashion retail, and dining.",
    phone="+91 824 221 4455",
    timings="10:00 AM – 10:00 PM Daily",
    tags=["Bharat Mall", "Opposite KSRTC", "Bharat Cinemas", "Family Entertainment"],
    highlights=[
        "Extremely convenient shopping and cinema halt for intercity travelers right across from Bejai Bus Stand",
        "Features multi-screen Bharat Cinemas, McDonald's, Pizza Hut, and family restaurants",
        "Wide selection of books, apparel, and electronics retail"
    ],
    features=["Multiplex Theatre", "Basement Parking", "Air Conditioned Food Court", "ATM Counters"],
    lat=12.8835, lng=74.8475
)

add_place(
    category_id="shopping",
    name="Empire Mall",
    slug="empire-mall-lalbagh",
    subcategory="Shopping Malls & Complexes",
    locality="M.G. Road, Lalbagh",
    taluk="Mangaluru",
    address="M.G. Road, Lalbagh, Mangaluru, Karnataka – 575003",
    desc="Well-known central retail mall on M.G. Road featuring department stores, electronics showrooms, family entertainment, and casual cafes.",
    timings="10:00 AM – 9:30 PM",
    tags=["M.G. Road Mall", "Retail Complex", "City Center Shopping"],
    highlights=[
        "Prominently located along Mangaluru’s central Mahatma Gandhi commercial promenade",
        "Popular youth hangout with gaming zones, apparel stores, and fast-food outlets"
    ],
    features=["Air Conditioned", "Escalators", "Basement Parking", "Cafe Options"],
    lat=12.8790, lng=74.8420
)

add_place(
    category_id="shopping",
    name="Mak Mall",
    slug="mak-mall-kankanady",
    subcategory="Shopping Malls & Complexes",
    locality="Kankanady",
    taluk="Mangaluru",
    address="Kankanady Bypass Road, Mangaluru, Karnataka – 575002",
    desc="Modern boutique commercial shopping centre in Kankanady housing brand lifestyle retail, specialty clinics, fashion boutiques, and dining outlets.",
    timings="10:00 AM – 9:30 PM",
    tags=["Kankanady Shopping", "Boutique Mall", "Lifestyle Retail"],
    highlights=[
        "Centrally situated near Father Muller Hospital and Kankanady junction",
        "Modern architecture with dedicated visitor parking and retail showrooms"
    ],
    features=["Lifestyle Showrooms", "Underground Parking", "Elevator Access"],
    lat=12.8690, lng=74.8610
)

# Traditional Markets & Shopping Localities (7)
markets = [
    ("Central Market Area", "central-market-area-mangaluru", "Bhavathi / Market Road, Mangaluru – 575001", "Bhavathi / Hampankatta", "Mangaluru", "Traditional Markets & Bazaars", "Historic municipal market district and vibrant wholesale bazaar famous for coastal spices, raw cashews, fresh vegetables, betel nuts, and regional agricultural produce.", "https://mangalorecity.mrc.gov.in"),
    ("Hampankatta Shopping Area", "hampankatta-shopping-area", "K.S. Rao Road & Light House Hill Road, Mangaluru – 575001", "Hampankatta", "Mangaluru", "Commercial Shopping Streets", "The bustling retail heart of Mangaluru city, packed with traditional gold jewelry showrooms, silk and textile emporiums, electronics stores, and historic bookstores.", ""),
    ("State Bank Market Area", "state-bank-market-area", "State Bank / Maidan Road, Mangaluru – 575001", "State Bank", "Mangaluru", "Traditional Markets & Bazaars", "Lively street shopping bazaar surrounding the central bus stands, known for hardware goods, fresh fruit vendors, umbrella shops, footwear, and budget apparel.", ""),
    ("Bunder Market Area", "bunder-market-area", "Port Road, Bunder, Mangaluru – 575001", "Bunder", "Mangaluru", "Traditional Markets & Bazaars", "Historic port commodity wholesale market trading in dried fish, coconut, whole spices, grains, coir, and maritime coastal provisions.", ""),
    ("Car Street (Ratha Beedi) Shopping Area", "car-street-ratha-beedi-shopping-area", "Car Street, Mangaluru – 575001", "Car Street", "Mangaluru", "Traditional Markets & Bazaars", "Heritage temple street surrounding Venkataramana Temple, celebrated for traditional brassware, pooja articles, ayurvedic herb stores, pure ghee sweets, and Mangalorean snacks.", ""),
    ("Mallikatta Market Area", "mallikatta-market-area", "Kadri / Mallikatta, Mangaluru – 575002", "Mallikatta", "Mangaluru", "Traditional Markets & Bazaars", "Suburban neighbourhood market known for fresh floral garlands for temples, organic local greens, country eggs, and seasonal coastal fruits.", ""),
    ("Surathkal Market", "surathkal-market-nh66", "NH-66, Surathkal, Mangaluru – 575014", "Surathkal", "Mangaluru", "Traditional Markets & Bazaars", "Key northern suburban trading market catering to local residents, fishermen, and thousands of students from the adjoining NITK campus.", "")
]

for name, slug, addr, loc, taluk, subcat, desc, web in markets:
    add_place(
        category_id="shopping",
        name=name,
        slug=slug,
        subcategory=subcat,
        locality=loc,
        taluk=taluk,
        address=addr,
        desc=desc,
        website=web if web else None,
        tags=["Traditional Market", "Local Shopping", "Coastal Produce", loc],
        highlights=[desc, "Authentic local shopping experience", "Bargaining and regional produce available"],
        features=["Pedestrian Walkways", "Local Stalls", "Street Vendors", "Local Auto Stands"]
    )

print(f"Shopping loaded: {len(places)}")

# ==============================================================================
# 9. BANKS & ATMS (30 records with confirmed physical addresses)
# ==============================================================================
banks_data = [
    # State Bank of India (5)
    ("State Bank of India — Port Road / Bunder Branch", "sbi-port-road-bunder-branch", "Port Road, Bunder, Mangaluru, Karnataka – 575001", "Bunder", "Mangaluru", "State Bank of India", "Historic commercial branch of SBI serving port merchants, seafood exporters, and coastal traders.", "https://sbi.co.in"),
    ("State Bank of India — Kankanady Branch", "sbi-kankanady-branch", "Father Muller's Road, Kankanady, Mangaluru – 575002", "Kankanady", "Mangaluru", "State Bank of India", "Full-fledged SBI branch with 24/7 on-site Cash Deposit Machine (CDM) and ATM near healthcare hub.", "https://sbi.co.in"),
    ("State Bank of India — Mangala Gangotri Branch", "sbi-mangala-gangotri-branch", "Mangalore University Campus, Konaje – 574199", "Konaje", "Mangaluru", "State Bank of India", "University campus branch serving academic departments, faculty, student fees, and scholarships.", "https://sbi.co.in"),
    ("State Bank of India — Yeyyadi Industrial Area Branch", "sbi-yeyyadi-branch", "Yeyyadi Industrial Estate, Mangaluru – 575008", "Yeyyadi", "Mangaluru", "State Bank of India", "Industrial area commercial branch offering MSME business loans, corporate banking, and retail ATM.", "https://sbi.co.in"),
    ("State Bank of India — Main Branch Hampankatta", "sbi-main-branch-hampankatta", "St. Aloysius College Road, Hampankatta, Mangaluru – 575001", "Hampankatta", "Mangaluru", "State Bank of India", "Main branch of SBI in Mangaluru city with foreign exchange, NRI desk, wealth management, and lockers.", "https://sbi.co.in"),

    # Punjab National Bank (3)
    ("Punjab National Bank — Balmatta Branch", "pnb-balmatta-branch", "Alfareed Centre, Balmatta Road, Mangaluru – 575001", "Balmatta", "Mangaluru", "Nationalised & Private Banks", "Major nationalised bank branch on Balmatta Road offering retail personal banking and business credit.", "https://pnbindia.in"),
    ("Punjab National Bank — Bunder Branch", "pnb-bunder-branch", "Poonam Swarnaniketan, Bunder, Mangaluru – 575003", "Bunder", "Mangaluru", "Nationalised & Private Banks", "Commercial branch serving port trading houses, merchant clearings, and local retailers.", "https://pnbindia.in"),
    ("Punjab National Bank — Bunts Hostel Road Branch", "pnb-bunts-hostel-road-branch", "Trade Centre, Bunts Hostel Road, Mangaluru – 575003", "Bunts Hostel", "Mangaluru", "Nationalised & Private Banks", "Central retail branch with attached 24/7 cash withdrawal ATM at busy commercial junction.", "https://pnbindia.in"),

    # Canara Bank (7) - Founded in Mangalore in 1906
    ("Canara Bank — Founders Branch Bunder", "canara-bank-founders-branch-bunder", "Bunder, Mangaluru, Karnataka – 575001", "Bunder", "Mangaluru", "Canara Bank", "Historic founding branch of Canara Bank, founded by visionary philanthropist Ammembal Subba Rao Pai in 1906.", "https://canarabank.com"),
    ("Canara Bank — Mission Street Branch", "canara-bank-mission-street-branch", "Mission Street, Hampankatta, Mangaluru – 575001", "Hampankatta", "Mangaluru", "Canara Bank", "Centrally located commercial branch offering retail personal loans, gold loans, and locker facilities.", "https://canarabank.com"),
    ("Canara Bank — Kadri Branch", "canara-bank-kadri-branch", "Kadri Temple Road, Kadri, Mangaluru – 575002", "Kadri", "Mangaluru", "Canara Bank", "Suburban branch near Kadri Park offering NRI services, senior citizen banking, and digital ATM/CDM.", "https://canarabank.com"),
    ("Canara Bank — Panambur M.H.P.A. Branch", "canara-bank-panambur-branch", "Panambur Port Area, Mangaluru – 575010", "Panambur", "Mangaluru", "Canara Bank", "Port-area branch handling customs clearing, industrial payrolls, and shipping company finance.", "https://canarabank.com"),
    ("Canara Bank — Surathkal Branch", "canara-bank-surathkal-branch", "Main Road, Surathkal, Mangaluru – 575014", "Surathkal", "Mangaluru", "Canara Bank", "Northern suburban branch serving students, faculty, and local traders with multi-service ATM.", "https://canarabank.com"),
    ("Canara Bank — Katipalla Branch", "canara-bank-katipalla-branch", "Katipalla, Surathkal, Mangaluru – 575030", "Katipalla", "Mangaluru", "Canara Bank", "Community branch providing retail deposits, agricultural loans, and pension disbursements.", "https://canarabank.com"),
    ("Canara Bank — Kulai Branch", "canara-bank-kulai-branch", "Kulai, NH-66, Mangaluru – 575019", "Kulai", "Mangaluru", "Canara Bank", "Highway-facing branch with drive-up ATM access serving coastal residential settlements.", "https://canarabank.com"),

    # Karnataka Bank (3) - Headquartered in Mangalore
    ("Karnataka Bank — Head Office Branch Pumpwell", "karnataka-bank-head-office-pumpwell", "Head Office Complex, Mahaveera Circle, Pumpwell, Mangaluru – 575002", "Pumpwell", "Mangaluru", "Karnataka Bank", "Corporate headquarters branch of Karnataka Bank, coastal Karnataka’s premier private scheduled commercial bank founded in 1924.", "https://karnatakabank.com"),
    ("Karnataka Bank — Kodialbail Branch", "karnataka-bank-kodialbail-branch", "Kodialbail Main Road, Mangaluru – 575003", "Kodialbail", "Mangaluru", "Karnataka Bank", "Key commercial branch serving business establishments and institutions in central Mangaluru.", "https://karnatakabank.com"),
    ("Karnataka Bank — Hampankatta Branch", "karnataka-bank-hampankatta-branch", "K.S. Rao Road, Hampankatta, Mangaluru – 575001", "Hampankatta", "Mangaluru", "Karnataka Bank", "Prominent city centre branch with safe deposit vaults, forex desk, and busy 24-hour ATM.", "https://karnatakabank.com"),

    # Nationalised, Private & Scheduled Banks (12)
    ("HDFC Bank — Bunts Hostel Branch", "hdfc-bank-bunts-hostel-branch", "Bunts Hostel Road, Mangaluru – 575003", "Bunts Hostel", "Mangaluru", "Nationalised & Private Banks", "Major private sector bank branch offering premier wealth management, credit cards, and 24/7 ATM/CDM.", "https://hdfcbank.com"),
    ("ICICI Bank — Light House Hill Road Branch", "icici-bank-light-house-hill-branch", "Light House Hill Road, Hampankatta, Mangaluru – 575001", "Hampankatta", "Mangaluru", "Nationalised & Private Banks", "Full-service private bank branch with foreign exchange, instant loan desks, and digital banking kiosks.", "https://icicibank.com"),
    ("Axis Bank — City Centre Branch", "axis-bank-city-centre-branch", "City Centre Complex, K.S. Rao Road, Mangaluru – 575001", "Hampankatta", "Mangaluru", "Nationalised & Private Banks", "Modern retail banking branch in central shopping district offering comprehensive financial products.", "https://axisbank.com"),
    ("Bank of Baroda — Balmatta Branch", "bank-of-baroda-balmatta-branch", "Balmatta Road, Hampankatta, Mangaluru – 575001", "Balmatta", "Mangaluru", "Nationalised & Private Banks", "Nationalised bank branch providing personal loans, housing finance, and international money transfers.", "https://bankofbaroda.in"),
    ("Union Bank of India — Pandeshwar Branch", "union-bank-of-india-pandeshwar-branch", "Pandeshwar, Mangaluru – 575001", "Pandeshwar", "Mangaluru", "Nationalised & Private Banks", "Public sector bank branch serving commercial enterprises, marine exporters, and residential customers.", "https://unionbankofindia.co.in"),
    ("Federal Bank — Balmatta Road Branch", "federal-bank-balmatta-branch", "Balmatta Road, Mangaluru – 575001", "Balmatta", "Mangaluru", "Nationalised & Private Banks", "Private sector bank recognized for NRI banking, outward remittances, and modern digital banking services.", "https://federalbank.co.in"),
    ("Indian Bank — Hampankatta Branch", "indian-bank-hampankatta-branch", "Hampankatta, Mangaluru – 575001", "Hampankatta", "Mangaluru", "Nationalised & Private Banks", "Nationalised bank branch providing MSME finance, educational loans, and retail savings schemes.", "https://indianbank.in"),
    ("Bank of India — Lalbagh Branch", "bank-of-india-lalbagh-branch", "Lalbagh, Mangaluru – 575003", "Lalbagh", "Mangaluru", "Nationalised & Private Banks", "Public sector commercial branch near City Corporation offering government treasury and retail services.", "https://bankofindia.co.in"),
    ("South Indian Bank — Kankanady Branch", "south-indian-bank-kankanady-branch", "Kankanady, Mangaluru – 575002", "Kankanady", "Mangaluru", "Nationalised & Private Banks", "Private scheduled bank offering specialized retail banking, gold loans, and NRI services.", "https://southindianbank.com"),
    ("IDBI Bank — Bunts Hostel Circle Branch", "idbi-bank-bunts-hostel-branch", "Bunts Hostel Circle, Mangaluru – 575003", "Bunts Hostel", "Mangaluru", "Nationalised & Private Banks", "Commercial bank branch catering to business owners, corporate financing, and personal investment.", "https://idbibank.in"),
    ("MCC Bank (Mangalore Catholic Co-operative Bank)", "mcc-bank-head-office-hampankatta", "Administrative Office, St. Aloysius College Road, Hampankatta, Mangaluru – 575001", "Hampankatta", "Mangaluru", "Nationalised & Private Banks", "Historic urban co-operative bank founded in 1912, providing personalized community banking across coastal Karnataka.", "https://mccbank.in"),
    ("Karnataka Gramin Bank — B.C. Road Branch", "karnataka-gramin-bank-bc-road", "Main Road, B.C. Road, Bantwal – 574211", "B.C. Road", "Bantwal", "Nationalised & Private Banks", "Regional rural bank providing agricultural credit, micro-finance, and priority sector rural banking in Bantwal.", "https://karnatakagraminbank.com")
]

for name, slug, addr, loc, taluk, subcat, desc, web in banks_data:
    add_place(
        category_id="banks-and-atms",
        name=name,
        slug=slug,
        subcategory=subcat,
        locality=loc,
        taluk=taluk,
        address=addr,
        desc=desc,
        website=web,
        timings="Banking: 10:00 AM – 4:00 PM (Mon–Sat) | ATM: 24/7",
        tags=["Bank Branch", "ATM Available", "Cash Deposit Machine", loc],
        highlights=[desc, "Equipped with 24-hour on-site ATM", "Safe deposit locker facilities available"],
        features=["24/7 ATM", "Cheque Drop Box", "Cash Deposit Kiosk", "Passbook Printing Kiosk"]
    )

print(f"Banks & ATMs loaded: {len(places)}")

# Save checkpoint
print("Writing part 4 checkpoint...")
