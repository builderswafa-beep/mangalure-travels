# -*- coding: utf-8 -*-
"""
build_visitor_help_center.py
Compiles 12 categories of verified Dakshina Kannada Visitor Help Centre data
and writes src/data/visitorHelpCenterData.js
"""

import json

categories = [
    {
        "id": "bus-stands",
        "slug": "bus-stands",
        "title": "Bus Stands",
        "subtitle": "(KSRTC & Regional Terminals)",
        "icon": "Bus",
        "color": "#073B35",
        "category": "transport",
        "summary": "Central KSRTC intercity terminals, private service bus stands, and municipal passenger bus stations across Dakshina Kannada.",
        "subcategories": ["All", "KSRTC Intercity Terminals", "City & Suburban Stands", "Taluk Passenger Stations"],
        "bannerEyebrow": "PASSENGER ROAD TRANSPORT",
        "bannerTitle": "Bus Stands Across Dakshina Kannada",
        "bannerDesc": "Confirmed passenger boarding terminals connecting Mangaluru city, taluks, and interstate destinations."
    },
    {
        "id": "city-bus-routes",
        "slug": "city-bus-routes",
        "title": "City Bus Routes",
        "subtitle": "(Network & Key Corridors)",
        "icon": "Navigation",
        "color": "#1E6B52",
        "category": "transport",
        "summary": "Mangaluru’s extensive city and suburban bus network connecting State Bank, Bejai, Surathkal, and university clusters.",
        "subcategories": ["All", "City Hub Overview", "Northern Coastal Corridors", "Southern & Taluk Corridors", "University & Medical Routes", "Airport Shuttle Connectivity"],
        "bannerEyebrow": "COMMUTER CONNECTIVITY",
        "bannerTitle": "Mangaluru City Bus Network & Corridors",
        "bannerDesc": "Reliable route corridors connecting major boarding junctions without fictional or unverified timetables."
    },
    {
        "id": "railway",
        "slug": "railway",
        "title": "Railway",
        "subtitle": "(Stations & Junctions)",
        "icon": "Train",
        "color": "#0F4C3A",
        "category": "transport",
        "summary": "Confirmed railway stations and junctions in Dakshina Kannada under Southern and Konkan Railway divisions.",
        "subcategories": ["All", "City Terminals & Junctions", "Konkan Railway Stations", "Taluk Passenger Stations"],
        "bannerEyebrow": "RAIL NETWORK",
        "bannerTitle": "Railway Stations in Dakshina Kannada",
        "bannerDesc": "Main railway terminals and regional passenger halts across the district with station codes and connectivity facts."
    },
    {
        "id": "airport",
        "slug": "airport",
        "title": "Airport",
        "subtitle": "(Mangaluru International - IXE)",
        "icon": "Plane",
        "color": "#135846",
        "category": "transport",
        "summary": "Mangaluru International Airport (IXE) at Bajpe — coastal Karnataka’s premier international aviation gateway.",
        "subcategories": ["All", "Airport Terminal & Overview", "Flight Status & Operations", "Ground Transportation & Transfers"],
        "bannerEyebrow": "AVIATION GATEWAY",
        "bannerTitle": "Mangaluru International Airport (IXE)",
        "bannerDesc": "Official passenger information, live flight status portal, facilities, and confirmed ground transportation links."
    },
    {
        "id": "ports-and-ferry",
        "slug": "ports-and-ferry",
        "title": "Ports & Ferry",
        "subtitle": "(Harbours & Passenger Ferries)",
        "icon": "Anchor",
        "color": "#08483B",
        "category": "transport",
        "summary": "New Mangalore Port Authority (NMPA), historic Bunder fishing docks, and scenic river passenger ferries.",
        "subcategories": ["All", "Commercial Ports", "Traditional Fishing Harbours", "Passenger Ferry Crossings"],
        "bannerEyebrow": "MARITIME & RIVER CROSSINGS",
        "bannerTitle": "Ports, Harbours & Ferry Services",
        "bannerDesc": "Commercial shipping hubs, traditional fish landing wharves, and confirmed passenger river crossings."
    },
    {
        "id": "hospitals",
        "slug": "hospitals",
        "title": "Hospitals",
        "subtitle": "(Govt, Private & Teaching)",
        "icon": "HeartPulse",
        "color": "#C0392B",
        "category": "healthcare",
        "summary": "Comprehensive healthcare directory spanning government district hospitals, teaching hospitals, and super-speciality centres.",
        "subcategories": ["All", "Government Hospitals", "Medical College Hospitals", "Multispeciality Hospitals", "Taluk & Rural Hospitals"],
        "bannerEyebrow": "MEDICAL INFRASTRUCTURE",
        "bannerTitle": "Hospitals & Medical Care in Dakshina Kannada",
        "bannerDesc": "Recognised healthcare facilities with confirmed campus addresses, referral status, and round-the-clock emergency care."
    },
    {
        "id": "colleges-and-universities",
        "slug": "colleges-and-universities",
        "title": "Colleges & Universities",
        "subtitle": "(Higher Education & Professional)",
        "icon": "GraduationCap",
        "color": "#4B0082",
        "category": "education",
        "summary": "Dakshina Kannada’s celebrated educational ecosystem including premier universities, engineering institutes, and degree colleges.",
        "subcategories": ["All", "Universities", "Engineering Colleges", "Medical & Dental Colleges", "Degree & Autonomous Colleges"],
        "bannerEyebrow": "EDUCATION CAPITAL",
        "bannerTitle": "Colleges & Universities in Dakshina Kannada",
        "bannerDesc": "Accredited universities, engineering colleges, medical institutes, and historic arts and science colleges."
    },
    {
        "id": "shopping",
        "slug": "shopping",
        "title": "Shopping",
        "subtitle": "(Malls, Markets & Bazaars)",
        "icon": "ShoppingBag",
        "color": "#C71585",
        "category": "shopping",
        "summary": "Modern multi-level shopping malls alongside traditional coastal fish, spice, and heritage cashew markets.",
        "subcategories": ["All", "Shopping Malls & Complexes", "Traditional Markets & Bazaars", "Commercial Shopping Streets"],
        "bannerEyebrow": "RETAIL & COASTAL MARKETS",
        "bannerTitle": "Shopping Malls & Traditional Bazaars",
        "bannerDesc": "Centres for lifestyle shopping, regional cashews, Mangalorean spices, handlooms, and fresh coastal produce."
    },
    {
        "id": "banks-and-atms",
        "slug": "banks-and-atms",
        "title": "Banks & ATMs",
        "subtitle": "(Physical Branches & ATMs)",
        "icon": "Building2",
        "color": "#2E8B57",
        "category": "banking",
        "summary": "Confirmed physical branches and banking offices of major public, private, and coastal regional banks.",
        "subcategories": ["All", "State Bank of India", "Canara Bank", "Karnataka Bank", "Nationalised & Private Banks"],
        "bannerEyebrow": "FINANCIAL SERVICES",
        "bannerTitle": "Bank Branches & ATMs Across the District",
        "bannerDesc": "Verified physical bank branches with exact street addresses across Mangaluru and taluk centres."
    },
    {
        "id": "parking",
        "slug": "parking",
        "title": "Parking",
        "subtitle": "(Transit & Public Parking)",
        "icon": "Car",
        "color": "#D4AF55",
        "category": "parking",
        "summary": "Designated parking facilities at railway stations, airport, shopping malls, and popular coastal attractions.",
        "subcategories": ["All", "Railway Station Parking", "Airport Parking", "Mall & Commercial Parking", "Beach & Public Park Parking"],
        "bannerEyebrow": "VEHICLE PARKING",
        "bannerTitle": "Confirmed Parking Facilities",
        "bannerDesc": "Verified parking areas with designated vehicle bays at major transport hubs and public destinations."
    },
    {
        "id": "police-and-safety",
        "slug: 'police-and-safety",
        "title": "Police & Safety",
        "subtitle": "(Stations & Emergency Helplines)",
        "icon": "ShieldCheck",
        "color": "#1B365D",
        "category": "safety",
        "summary": "Official police stations, commissionerate offices, fire stations, and 24/7 emergency response numbers.",
        "subcategories": ["All", "Emergency Helplines", "City Police Stations", "Taluk Police Stations", "Fire & Rescue Stations"],
        "bannerEyebrow": "LAW ENFORCEMENT & EMERGENCIES",
        "bannerTitle": "Police, Safety & Emergency Helplines",
        "bannerDesc": "Immediate emergency contacts, district control room, police stations, and women/child protection units."
    },
    {
        "id": "essential-services",
        "slug": "essential-services",
        "title": "Essential Services",
        "subtitle": "(Fuel, EV, Pharmacies & Toilets)",
        "icon": "Zap",
        "color": "#D97706",
        "category": "essentials",
        "summary": "Fuel bunks, EV charging points, 24/7 pharmacies, public comfort stations, and official tourist facilitation centres.",
        "subcategories": ["All", "Petrol Pumps & Fuel", "EV Charging Stations", "Pharmacies & Medical Stores", "Public Restrooms & Tourist Info"],
        "bannerEyebrow": "DAILY ESSENTIALS",
        "bannerTitle": "Essential Facilities & Utilities",
        "bannerDesc": "Confirmed public utilities, fuel stations, electric vehicle charging hubs, and traveler assistance desks."
    }
]

helplines = [
    {"number": "1077", "label": "District Control Room", "description": "Deputy Commissioner Disaster & District Grievance Cell", "priority": "High"},
    {"number": "112", "label": "ERSS All-in-One Helpline", "description": "Single emergency response for Police, Fire and Ambulance", "priority": "Critical"},
    {"number": "100", "label": "Police Control Room", "description": "Immediate police intervention and crime reporting", "priority": "Critical"},
    {"number": "101", "label": "Fire & Rescue Services", "description": "Emergency fire tenders and rescue operations", "priority": "Critical"},
    {"number": "108", "label": "Arogya Kavacha Ambulance", "description": "Free government emergency medical transportation", "priority": "Critical"},
    {"number": "1098", "label": "Child Helpline", "description": "National emergency child rescue and protection service", "priority": "High"},
    {"number": "1091", "label": "Women Helpline", "description": "Toll-free 24-hour distress support for women", "priority": "High"},
    {"number": "1912", "label": "MESCOM Electricity Helpline", "description": "Power outages, broken lines and electrical emergencies", "priority": "Medium"},
    {"number": "1093", "label": "Coastal Security Police", "description": "Maritime distress, offshore emergencies and coastal patrol", "priority": "High"}
]

print("Base definitions ready")
