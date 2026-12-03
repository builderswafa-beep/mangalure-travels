# -*- coding: utf-8 -*-
"""
scripts/build_full_records_part3.py
Adds Colleges & Universities, Shopping, and Banks & ATMs
"""

from compile_full_help_directory import add_place, places

# ==============================================================================
# 7. COLLEGES & UNIVERSITIES (60 records)
# ==============================================================================

# A. Universities (7)
add_place(
    category_id="colleges-and-universities",
    name="Mangalore University",
    slug="mangalore-university-konaje",
    subcategory="Universities",
    locality="Mangalagangotri, Konaje",
    taluk="Mangaluru",
    address="Mangalagangotri Campus, Konaje, Mangaluru, Karnataka – 574199",
    desc="Premier public state university established in 1980, sprawling across 350 acres on the scenic Mangalagangotri hills, overseeing higher education and research across coastal Karnataka.",
    phone="+91 824 228 7276",
    website="https://mangaloreuniversity.ac.in",
    timings="9:30 AM – 5:30 PM (Mon–Sat)",
    tags=["State University", "Mangalagangotri", "Postgraduate Studies", "NAAC 'A' Grade"],
    highlights=[
        "Jurisdiction spanning Dakshina Kannada, Udupi, and Kodagu districts with 200+ affiliated colleges",
        "25+ postgraduate departments in arts, science, commerce, education, and management",
        "Home to Microtron Centre, Yakshagana Information Centre, and extensive botanical gardens"
    ],
    features=["Central Library", "University Hostels", "Sports Stadium", "Computer Centre"],
    lat=12.8180, lng=74.9270
)

add_place(
    category_id="colleges-and-universities",
    name="National Institute of Technology Karnataka (NITK)",
    slug="nitk-surathkal",
    subcategory="Universities",
    locality="Srinivasnagar, Surathkal",
    taluk="Mangaluru",
    address="NH-66, Srinivasnagar, Surathkal, Mangaluru, Karnataka – 575025",
    desc="Institute of National Importance under the Ministry of Education, Government of India. Celebrated globally for top-tier undergraduate, master's, and doctoral programmes in engineering and science.",
    phone="+91 824 247 4000",
    website="https://www.nitk.ac.in",
    timings="9:00 AM – 5:30 PM",
    tags=["Institute of National Importance", "Top 15 NIRF", "NITK Campus", "Surathkal"],
    highlights=[
        "One of India's premier engineering institutes with a unique coastal campus having its own beach and lighthouse",
        "Ranked among India's top technical universities with world-class faculty and global alumni network",
        "Advanced research centres in artificial intelligence, materials, coastal hydraulics, and renewable energy"
    ],
    features=["State-of-the-art Labs", "Private Beach Access", "Sports Pavilions", "Hostel Complexes"],
    lat=13.0108, lng=74.7937
)

add_place(
    category_id="colleges-and-universities",
    name="NITTE (Deemed to be University)",
    slug="nitte-deemed-to-be-university",
    subcategory="Universities",
    locality="Deralakatte",
    taluk="Mangaluru",
    address="Medical Sciences Complex, Deralakatte, Mangaluru, Karnataka – 575018",
    desc="Multi-disciplinary Deemed-to-be University accredited with NAAC 'A+' Grade, offering world-class higher education in medicine, dental sciences, pharmacy, nursing, and physiotherapy.",
    phone="+91 824 220 4300",
    website="https://nitte.edu.in",
    timings="8:30 AM – 5:00 PM",
    tags=["Deemed University", "NAAC A+", "Healthcare Sciences", "Nitte Group"],
    highlights=[
        "Top-ranked higher education institution globally listed in Times Higher Education impact rankings",
        "Associated with the 1200-bed KSHEMA teaching hospital for comprehensive clinical training",
        "Sprawling green health sciences campus at Deralakatte"
    ],
    features=["Research Centres", "Modern Auditoriums", "Student Hostels", "Transport Network"],
    lat=12.8160, lng=74.8860
)

add_place(
    category_id="colleges-and-universities",
    name="Yenepoya (Deemed to be University)",
    slug="yenepoya-deemed-to-be-university",
    subcategory="Universities",
    locality="Deralakatte",
    taluk="Mangaluru",
    address="University Road, Deralakatte, Mangaluru, Karnataka – 575018",
    desc="First private deemed-to-be university in Dakshina Kannada, accredited with NAAC 'A+' Grade, known for excellence in health sciences, dental surgery, stem cell research, and biotechnology.",
    phone="+91 824 220 6000",
    website="https://yenepoya.edu.in",
    timings="8:30 AM – 5:00 PM",
    tags=["Deemed University", "NAAC A+", "Medical & Dental", "Stem Cell Research"],
    highlights=[
        "State-of-the-art Yenepoya Research Centre with advanced proteomics and molecular biology labs",
        "Pioneering undergraduate and postgraduate programmes across 10 constituent colleges",
        "Extensive international academic collaborations and student exchange programmes"
    ],
    features=["Simulated Clinical Lab", "Robotic Surgical Training", "Indoor Stadium", "Digital Libraries"],
    lat=12.8130, lng=74.8820
)

add_place(
    category_id="colleges-and-universities",
    name="Srinivas University",
    slug="srinivas-university-mangalore",
    subcategory="Universities",
    locality="Mukka & Pandeshwar",
    taluk="Mangaluru",
    address="Srinivas Campus, Mukka, Surathkal & Pandeshwar, Mangaluru, Karnataka – 574146",
    desc="Private state university offering professional higher education programmes spanning engineering, medicine, allied health sciences, aviation, management, and hotel management.",
    phone="+91 824 247 7456",
    website="https://srinivasuniversity.edu.in",
    timings="9:00 AM – 5:00 PM",
    tags=["Private University", "Professional Education", "Multi-Campus"],
    highlights=[
        "Comprehensive academic portfolio of 15+ constituent institutes across two major campuses",
        "Strong focus on industry-collaborative degrees and international internships",
        "Dedicated campuses at coastal Mukka and central Pandeshwar"
    ],
    features=["Aviation Training Labs", "Clinical Training Hospital", "Hostels", "Campus Placement Cell"],
    lat=13.0190, lng=74.7900
)

add_place(
    category_id="colleges-and-universities",
    name="St Aloysius (Deemed to be University)",
    slug="st-aloysius-deemed-to-be-university",
    subcategory="Universities",
    locality="Light House Hill Road, Kodialbail",
    taluk="Mangaluru",
    address="Light House Hill Road, Kodialbail, Mangaluru, Karnataka – 575003",
    desc="Historic 144-year-old Jesuit institution conferred Deemed-to-be University status in 2024. Celebrated globally for academic excellence, humanities, science research, and social justice.",
    phone="+91 824 244 9700",
    website="https://staloysius.edu.in",
    timings="8:30 AM – 5:00 PM",
    tags=["Deemed University", "Est. 1880", "Jesuit Heritage", "NAAC A++"],
    highlights=[
        "Home to the world-famous St. Aloysius Chapel with 19th-century Italian frescoes by Br. Antonio Moscheni",
        "Distinguished alumni including Union Ministers, Supreme Court judges, corporate leaders, and scientists",
        "Premier undergraduate, postgraduate, and research programmes in arts, sciences, and management"
    ],
    features=["Historic Heritage Campus", "Aloysian Herbarium", "Aloyseum Museum", "Advanced Research Centres"],
    lat=12.8725, lng=74.8450
)

add_place(
    category_id="colleges-and-universities",
    name="Manipal Academy of Higher Education (MAHE) — Mangaluru Campus",
    slug="mahe-mangalore-campus",
    subcategory="Universities",
    locality="Light House Hill Road, Hampankatta",
    taluk="Mangaluru",
    address="Light House Hill Road, Hampankatta, Mangaluru, Karnataka – 575001",
    desc="Prestigious constituent medical and dental campus of MAHE (Institution of Eminence), housing Kasturba Medical College (KMC) Mangaluru and Manipal College of Dental Sciences.",
    phone="+91 824 244 5858",
    website="https://manipal.edu/kmc-mangalore.html",
    timings="8:30 AM – 5:00 PM",
    tags=["Institution of Eminence", "MAHE Mangaluru", "KMC & MCODS", "Global Ranking"],
    highlights=[
        "Consistently ranked among the top 10 medical colleges in India by NIRF",
        "Clinical partnerships with Wenlock District Hospital, Lady Goschen, and KMC Hospital Attavar",
        "Attracts international students and researchers across clinical specialities"
    ],
    features=["World-Class Anatomy Museum", "High-Fidelity Simulation Labs", "Central Medical Library"],
    lat=12.8718, lng=74.8465
)

# B. Engineering Colleges (15)
engineering_colleges = [
    ("A.J. Institute of Engineering & Technology (AJIET)", "aj-institute-of-engineering-technology", "NH-66, Kottara Chowki, Mangaluru – 575006", "Kottara Chowki", "Mangaluru", "Modern AICTE-approved engineering college offering computer science, artificial intelligence, electronics, and mechanical engineering programmes.", "https://ajiet.edu.in"),
    ("Bearys Institute of Technology (BIT)", "bearys-institute-of-technology", "Lands End, Innoli, Mangaluru – 574153", "Innoli / Boliyar", "Mangaluru", "Green architecture engineering campus overlooking the Netravati River, dedicated to sustainable technological education and innovation.", "https://bitmangalore.edu.in"),
    ("Canara Engineering College", "canara-engineering-college", "Benjanapadavu, Bantwal Taluk – 574219", "Benjanapadavu", "Bantwal", "Premier engineering institution founded by Canara High School Association, known for academic discipline and high campus placement records.", "https://canaraengineering.in"),
    ("P.A. College of Engineering (PACE)", "pa-college-of-engineering", "Nadupadavu, Kairangala, Mangaluru – 574153", "Nadupadavu", "Mangaluru", "NBA-accredited engineering college affiliated with VTU, offering computer science, biotechnology, robotics, and civil engineering.", "https://pace.edu.in"),
    ("Sahyadri College of Engineering & Management", "sahyadri-college-of-engineering-management", "Sahyadri Campus, Adyar, Mangaluru – 575007", "Adyar", "Mangaluru", "Autonomous engineering institution on the Netravati riverfront, celebrated for student innovation, robotics, startups, and campus placements.", "https://sahyadri.edu.in"),
    ("St Joseph Engineering College (SJEC)", "st-joseph-engineering-college", "Vamanjoor / Thiruvail, Mangaluru – 575028", "Vamanjoor", "Mangaluru", "Autonomous Catholic engineering institution accredited by NBA, known for academic excellence, state-of-the-art laboratories, and research.", "https://sjec.ac.in"),
    ("Shree Devi Institute of Technology", "shree-devi-institute-of-technology", "Kenjar, Airport Road, Mangaluru – 574142", "Kenjar", "Mangaluru", "Engineering college located near Mangaluru International Airport, offering engineering, MCA, and MBA programmes.", "https://sdit.ac.in"),
    ("Srinivas Institute of Technology (SIT)", "srinivas-institute-of-technology", "Srinivas Campus, Valachil, Farangipete, Mangaluru – 574143", "Valachil", "Mangaluru", "Large engineering institution on the Mangaluru–Bantwal highway offering diverse B.E., M.Tech, and doctoral engineering specialisations.", "https://sitmng.ac.in"),
    ("Yenepoya Institute of Technology", "yenepoya-institute-of-technology", "NH-169, Thodar, Moodbidri – 574225", "Thodar", "Moodbidri", "Engineering institute of the Yenepoya group, offering industry-aligned engineering degree courses in computer science, IoT, and mechanical.", "https://yit.edu.in"),
    ("Alva's Institute of Engineering & Technology (AIET)", "alvas-institute-of-engineering-technology", "Shobhavana Campus, Mijar, Moodbidri – 574225", "Mijar", "Moodbidri", "Premier engineering college of Alva's Education Foundation, renowned for high academic standards, sports patronage, and mega placement drives.", "https://aiet.org.in"),
    ("Mangalore Institute of Technology & Engineering (MITE)", "mangalore-institute-of-technology-engineering", "Badaga Mijar, Moodbidri – 574225", "Mijar", "Moodbidri", "Autonomous engineering college on a 70-acre campus with Bosch, Siemens, and KPIT industry innovation centres.", "https://mite.ac.in"),
    ("SDM Institute of Technology (SDMIT)", "sdm-institute-of-technology", "Ujire, Belthangady Taluk – 574240", "Ujire", "Belthangady", "Engineering institution established by SDM Educational Society under the leadership of Dr. D. Veerendra Heggade in the Western Ghats foothills.", "https://sdmit.in"),
    ("Vivekananda College of Engineering & Technology (VCET)", "vivekananda-college-of-engineering-puttur", "Nehru Nagar, Puttur – 574203", "Nehru Nagar", "Puttur", "Eminent engineering college in Puttur offering quality technical education and innovation culture in Dakshina Kannada's agricultural belt.", "https://vcetputtur.ac.in"),
    ("Karavali Institute of Technology", "karavali-institute-of-technology", "Karavali Gardens, Neermarga, Mangaluru – 575029", "Neermarga", "Mangaluru", "Established engineering and technical college affiliated with VTU offering undergraduate degree courses across disciplines.", "https://karavalicollege.ac.in"),
    ("KVG College of Engineering", "kvg-college-of-engineering-sullia", "Kurunjibag, Sullia – 574327", "Kurunjibag", "Sullia", "Pioneering engineering college founded in 1986 in Sullia, providing technical education to rural and regional students.", "https://kvgengg.com")
]

for name, slug, addr, loc, taluk, desc, web in engineering_colleges:
    add_place(
        category_id="colleges-and-universities",
        name=name,
        slug=slug,
        subcategory="Engineering Colleges",
        locality=loc,
        taluk=taluk,
        address=addr,
        desc=desc,
        website=web,
        tags=["Engineering College", "VTU Affiliated / Autonomous", "B.Tech & M.Tech", loc],
        highlights=[desc, "Recognized by AICTE, New Delhi", "Campus placement and training facilities"],
        features=["Computing Labs", "Engineering Workshops", "Auditoriums", "Student Hostels"]
    )

# C. Medical & Dental Colleges (8)
medical_dental_colleges = [
    ("A.J. Institute of Medical Sciences (AJIMS)", "aj-institute-of-medical-sciences", "Kuntikana, Mangaluru – 575004", "Kuntikana", "Mangaluru", "Medical & Dental Colleges", "Premier private medical college offering MBBS, MD, MS, and super-speciality medical education attached to A.J. Hospital.", "https://ajims.edu.in"),
    ("Father Muller Medical College", "father-muller-medical-college", "Kankanady, Mangaluru – 575002", "Kankanady", "Mangaluru", "Medical & Dental Colleges", "Top-tier medical college with 140+ years of charitable healing heritage, offering undergraduate MBBS and postgraduate programmes.", "https://fathermuller.edu.in"),
    ("Yenepoya Medical College", "yenepoya-medical-college", "University Road, Deralakatte, Mangaluru – 575018", "Deralakatte", "Mangaluru", "Medical & Dental Colleges", "Constituent medical college of Yenepoya University providing high-calibre medical, surgical, and super-speciality training.", "https://yenepoya.edu.in"),
    ("Kanachur Institute of Medical Sciences", "kanachur-institute-of-medical-sciences", "Natekal, Deralakatte, Mangaluru – 575018", "Natekal", "Mangaluru", "Medical & Dental Colleges", "Modern medical college offering MBBS degree programmes recognized by the National Medical Commission (NMC).", "https://kanachurims.com"),
    ("Srinivas Institute of Medical Sciences & Research Centre", "srinivas-institute-of-medical-sciences", "Srinivas Campus, Mukka, Surathkal – 574146", "Mukka", "Mangaluru", "Medical & Dental Colleges", "Recognized medical college on the northern NH-66 corridor offering MBBS and allied healthcare education.", "https://srinivasgroup.com"),
    ("KVG Medical College", "kvg-medical-college-sullia", "Kurunjibag, Sullia – 574327", "Kurunjibag", "Sullia", "Medical & Dental Colleges", "Recognized medical college in Sullia providing medical education and tertiary healthcare to rural coastal Karnataka.", "https://kvgmc.com"),
    ("A.J. Institute of Dental Sciences", "aj-institute-of-dental-sciences", "Kuntikana, Mangaluru – 575004", "Kuntikana", "Mangaluru", "Medical & Dental Colleges", "Leading dental college offering BDS and MDS degrees in oral surgery, prosthodontics, orthodontics, and periodontics.", "https://ajids.edu.in"),
    ("Srinivas Institute of Dental Sciences", "srinivas-institute-of-dental-sciences", "Mukka, Surathkal, Mangaluru – 574146", "Mukka", "Mangaluru", "Medical & Dental Colleges", "Recognized dental education institute offering comprehensive undergraduate and postgraduate dental programmes.", "https://srinivasgroup.com")
]

for name, slug, addr, loc, taluk, subcat, desc, web in medical_dental_colleges:
    add_place(
        category_id="colleges-and-universities",
        name=name,
        slug=slug,
        subcategory=subcat,
        locality=loc,
        taluk=taluk,
        address=addr,
        desc=desc,
        website=web,
        tags=["Medical & Dental", "NMC / DCI Recognized", "Clinical Training", loc],
        highlights=[desc, "Full-fledged teaching hospital attached", "Advanced clinical diagnostic laboratories"],
        features=["Clinical Teaching Wards", "Anatomy Museums", "Digital Pathology", "Hostel Facilities"]
    )

# D. Degree & Autonomous Colleges (30 starter records from prompt)
degree_colleges = [
    ("University College, Hampankatta", "university-college-hampankatta", "Hampankatta, Mangaluru – 575001", "Hampankatta", "Mangaluru", "Historic constituent college of Mangalore University established in 1868, offering degree programmes in arts, science, and commerce.", "https://universitycollegemangalore.com"),
    ("University Evening College", "university-evening-college-mangalore", "Hampankatta, Mangaluru – 575001", "Hampankatta", "Mangaluru", "Constituent evening degree college of Mangalore University enabling working professionals and students to pursue graduation.", "https://mangaloreuniversity.ac.in"),
    ("St Agnes College (Autonomous)", "st-agnes-college-mangalore", "Bendore, Mangaluru – 575002", "Bendore", "Mangaluru", "Centenary women's higher education institution founded in 1920, recognized with NAAC 'A+' Grade for empowerment and academic excellence.", "https://stagnescollege.edu.in"),
    ("Canara College", "canara-college-mangalore", "M.G. Road, Kodialbail, Mangaluru – 575003", "Kodialbail", "Mangaluru", "Prestigious degree college founded in 1973 by Canara High School Association, renowned for commerce, science, and management.", "https://canaracollege.com"),
    ("Besant Women's College", "besant-womens-college-mangalore", "M.G. Road, Kodialbail, Mangaluru – 575003", "Kodialbail", "Mangaluru", "Pioneering women's degree college in central Mangaluru dedicated to women's higher education and career development.", "https://bwc.besant.edu.in"),
    ("Besant Evening College", "besant-evening-college-mangalore", "M.G. Road, Kodialbail, Mangaluru – 575003", "Kodialbail", "Mangaluru", "Established evening college offering undergraduate and postgraduate commerce and management degree programmes.", "https://bec.besant.edu.in"),
    ("Government First Grade College — Car Street", "government-first-grade-college-car-street", "Car Street, Mangaluru – 575001", "Car Street", "Mangaluru", "Prominent public degree college serving thousands of students in the heart of Mangaluru's cultural temple precinct.", "https://gfgc.kar.nic.in/carstreet"),
    ("Govinda Dasa College", "govinda-dasa-college-surathkal", "Surathkal, Mangaluru – 575014", "Surathkal", "Mangaluru", "Premier degree college founded in 1967 in northern Mangaluru, offering arts, science, commerce, and computer applications.", "https://govindadasacollege.edu.in"),
    ("SDM College of Business Management", "sdm-college-of-business-management", "M.G. Road, Kodialbail, Mangaluru – 575003", "Kodialbail", "Mangaluru", "Top-tier business education institution under SDM Educational Society, offering specialized BBM, B.Com, and BCA degrees.", "https://sdmcbm.ac.in"),
    ("Vijaya College — Mulki", "vijaya-college-mulki", "Karnad, Mulki, Dakshina Kannada – 574154", "Karnad", "Mulki", "Celebrated rural coastal degree college established in 1963, providing quality undergraduate education in arts, science, and commerce.", "https://vijayacollegemulki.edu.in"),
    ("Milagres College", "milagres-college-hampankatta", "Hampankatta, Mangaluru – 575001", "Hampankatta", "Mangaluru", "Catholic degree college in central Mangaluru offering undergraduate programmes in commerce, management, and hotel management.", "https://milagrescollege.edu.in"),
    ("Sharada College", "sharada-college-talapady", "Devinagar, Talapady, Mangaluru – 575023", "Talapady", "Mangaluru", "Degree institution of the Sharada Educational Institutions offering quality arts, commerce, and management degree courses.", "https://sharada.org"),
    ("School of Social Work, Roshni Nilaya", "school-of-social-work-roshni-nilaya", "Father Muller Road, Valencia, Mangaluru – 575002", "Valencia", "Mangaluru", "Pioneering autonomous institute of social work established in 1960, globally celebrated for social work education, psychology, and counselling.", "https://roshninilaya.org"),
    ("Sri Ramakrishna College", "sri-ramakrishna-college-mangalore", "Bunts Hostel Circle, Mangaluru – 575003", "Bunts Hostel", "Mangaluru", "Degree college located at Bunts Hostel Circle offering commerce, computer applications, and business administration programmes.", "https://srkcmangalore.org"),
    ("Manel Srinivas Nayak Institute of Management (MSNIM)", "msnim-bondel-mangalore", "Bondel, Mangaluru – 575008", "Bondel", "Mangaluru", "Premier management education and research institute affiliated with Mangalore University, offering MBA and executive programmes.", "https://msnim.edu.in"),
    ("St Raymond's College", "st-raymonds-college-vamanjoor", "Vamanjoor, Mangaluru – 575028", "Vamanjoor", "Mangaluru", "Degree college run by the Bethany Educational Society in Vamanjoor, offering undergraduate commerce and arts education.", "https://straymondscollege.edu.in"),
    ("St Philomena College — Puttur", "st-philomena-college-puttur", "Darbe, Puttur, Dakshina Kannada – 574202", "Darbe", "Puttur", "Premier autonomous degree college in Puttur established in 1958, accredited with NAAC 'A' Grade, known for science and commerce.", "https://spcputtur.ac.in"),
    ("Vivekananda College — Puttur", "vivekananda-college-puttur", "Tenkila, Puttur, Dakshina Kannada – 574201", "Tenkila", "Puttur", "Prestigious higher education institution under Vivekananda Vidyavardhaka Sangha, offering multi-stream undergraduate degrees.", "https://vcputtur.ac.in"),
    ("Nehru Memorial College — Sullia", "nehru-memorial-college-sullia", "Kurunjibag, Sullia, Dakshina Kannada – 574327", "Kurunjibag", "Sullia", "Established rural degree college in Sullia providing higher education opportunities in arts, science, and commerce.", "https://nmcsullia.edu.in"),
    ("Alva's College — Moodbidri", "alvas-college-moodbidri", "Vidyagiri, Moodbidri, Dakshina Kannada – 574227", "Vidyagiri", "Moodbidri", "Celebrated mega educational institution with 20,000+ students, renowned nationwide for excellence in academics, sports, and cultural arts.", "https://alvascollege.com"),
    ("Sri Dhavala College — Moodbidri", "sri-dhavala-college-moodbidri", "Moodbidri, Dakshina Kannada – 574227", "Moodbidri", "Moodbidri", "Established degree college affiliated with Mangalore University, providing undergraduate commerce, management, and arts education.", "https://dhavala.edu.in"),
    ("Sri Mahaveera College — Moodbidri", "sri-mahaveera-college-moodbidri", "Kodangallu, Moodbidri, Dakshina Kannada – 574197", "Kodangallu", "Moodbidri", "Historic degree institution founded in 1965 by Academy of General Education, Manipal, offering degree courses in coastal Jain Kashi.", "https://srimahaveeracollege.com"),
    ("Sacred Heart College — Madanthyar", "sacred-heart-college-madanthyar", "Madanthyar, Belthangady Taluk – 574224", "Madanthyar", "Belthangady", "Catholic degree college in rural Belthangady taluk offering undergraduate and postgraduate programmes in commerce and arts.", "https://sacredheartcollegemadanthyar.org"),
    ("Sri Gokarnanatheshwara College", "sri-gokarnanatheshwara-college-gandhinagar", "Gandhinagar, Mangaluru – 575003", "Gandhinagar", "Mangaluru", "Eminent degree college founded by the Billawa community leadership, offering degree education in arts, commerce, and computer science.", "https://gokarnanatheshwaracollege.com"),
    ("St Thomas College — Belthangady", "st-thomas-college-belthangady", "Belthangady Town, Dakshina Kannada – 574214", "Belthangady", "Belthangady", "Degree college providing higher education opportunities to students across the agrarian Belthangady and Western Ghats foothills.", "https://stthomascollege.org"),
    ("Sri Venkataramana Swamy (SVS) College — Bantwal", "svs-college-bantwal", "Bantwal Town, Dakshina Kannada – 574211", "Bantwal Town", "Bantwal", "Premier degree college in Bantwal taluk established in 1968, known for academic excellence in commerce, arts, and science.", "https://svscollegebantwal.org"),
    ("Dr. K. Shivarama Karanth GFGC — Bellare", "dr-k-shivarama-karanth-gfgc-bellare", "Bellare, Sullia Taluk, Dakshina Kannada – 574212", "Bellare", "Sullia", "Government first grade college named in honor of Jnanapeetha laureate Dr. K. Shivarama Karanth, serving rural Sullia students.", "https://gfgc.kar.nic.in/bellare"),
    ("AIMS First Grade College — Kadaba", "aims-first-grade-college-kadaba", "Kadaba Town, Dakshina Kannada – 574221", "Kadaba", "Kadaba", "Recognized degree college serving the newly formed Kadaba taluk, offering undergraduate degree education in commerce and management.", "https://aimskadaba.org"),
    ("Ambika Mahavidyalaya — Puttur", "ambika-mahavidyalaya-puttur", "Bappalige, Puttur, Dakshina Kannada – 574201", "Bappalige", "Puttur", "Degree college run by the Nattoja Foundation in Puttur, offering value-oriented higher education in commerce and science.", "https://ambikagroup.com"),
    ("Government First Grade College — Puttur", "government-first-grade-college-puttur", "Bettampady / Puttur, Dakshina Kannada – 574259", "Bettampady", "Puttur", "Government first grade degree college providing accessible public higher education in arts, science, and commerce in Puttur taluk.", "https://gfgc.kar.nic.in/puttur")
]

for name, slug, addr, loc, taluk, desc, web in degree_colleges:
    add_place(
        category_id="colleges-and-universities",
        name=name,
        slug=slug,
        subcategory="Degree & Autonomous Colleges",
        locality=loc,
        taluk=taluk,
        address=addr,
        desc=desc,
        website=web,
        tags=["Degree College", "Mangalore University Affiliated", "B.Com / B.Sc / BA", loc],
        highlights=[desc, "Accredited undergraduate programs", "Active student forums and cultural wings"],
        features=["Degree Classrooms", "Computer Labs", "College Library", "Sports & NSS Grounds"]
    )

print(f"Colleges & Universities loaded: {len(places)}")

# Save checkpoint
print("Writing part 3 checkpoint...")
