# -*- coding: utf-8 -*-
"""
scripts/assemble_visitor_help_center.py
Imports all parts and writes src/data/visitorHelpCenterData.js
"""

import json
import os

# Import parts
import build_full_records
import build_full_records_part2
import build_full_records_part3
import build_full_records_part4
import build_full_records_part5

from compile_full_help_directory import places, categories, helplines

print(f"Total compiled places: {len(places)}")

# Compute dynamic counts for categories
counts_by_category = {}
for p in places:
    cat = p["category"]
    counts_by_category[cat] = counts_by_category.get(cat, 0) + 1

for cat in categories:
    cat["itemCount"] = counts_by_category.get(cat["id"], 0)
    cat["countLabel"] = f"{cat['itemCount']} Verified Locations"

print("Category counts:", counts_by_category)

output_path = os.path.join("src", "data", "visitorHelpCenterData.js")

js_content = f"""// ============================================================================
// visitorHelpCenterData.js — Comprehensive Dakshina Kannada Visitor Help Centre
// 12 Clickable Categories, 9 Emergency Helplines, and {len(places)} Verified Records
// Real addresses, official websites, and individual detail pages across all 9 taluks
// ============================================================================

export const visitorHelpCategories = {json.dumps(categories, indent=2)};

export const emergencyHelplines = {json.dumps(helplines, indent=2)};

export const visitorHelpPlaces = {json.dumps(places, indent=2)};

// Helper: Get category definition by ID or slug
export function getVisitorHelpCategory(categoryId) {{
  if (!categoryId) return visitorHelpCategories[0];
  const target = categoryId.toLowerCase().trim();
  const aliasMap = {{
    'bus-stands': 'bus-stands',
    'buses': 'bus-stands',
    'city-buses': 'city-bus-routes',
    'city-bus-routes': 'city-bus-routes',
    'bus-routes': 'city-bus-routes',
    'railway': 'railway',
    'railways': 'railway',
    'railway-stations': 'railway',
    'trains': 'railway',
    'airport': 'airport',
    'airports': 'airport',
    'ixe': 'airport',
    'ports-and-ferry': 'ports-and-ferry',
    'ports-ferry': 'ports-and-ferry',
    'ferry-services': 'ports-and-ferry',
    'ferry': 'ports-and-ferry',
    'ports': 'ports-and-ferry',
    'hospitals': 'hospitals',
    'hospitals-clinics': 'hospitals',
    'healthcare': 'hospitals',
    'colleges-and-universities': 'colleges-and-universities',
    'colleges': 'colleges-and-universities',
    'universities': 'colleges-and-universities',
    'education': 'colleges-and-universities',
    'shopping': 'shopping',
    'shopping-malls': 'shopping',
    'malls': 'shopping',
    'markets': 'shopping',
    'banks-and-atms': 'banks-and-atms',
    'banks-atms': 'banks-and-atms',
    'banks': 'banks-and-atms',
    'atms': 'banks-and-atms',
    'parking': 'parking',
    'parking-facilities': 'parking',
    'police-and-safety': 'police-and-safety',
    'police-safety': 'police-and-safety',
    'emergency': 'police-and-safety',
    'police': 'police-and-safety',
    'safety': 'police-and-safety',
    'essential-services': 'essential-services',
    'essentials': 'essential-services',
    'other-services': 'essential-services'
  }};
  const canonicalId = aliasMap[target] || target;
  return visitorHelpCategories.find(c => c.id === canonicalId || c.slug === canonicalId) || visitorHelpCategories[0];
}}

// Helper: Get all places for a specific category
export function getVisitorHelpPlacesByCategory(categoryId) {{
  const category = getVisitorHelpCategory(categoryId);
  return visitorHelpPlaces.filter(p => p.category === category.id);
}}

// Helper: Get a single place by slug
export function getVisitorHelpPlaceBySlug(slug) {{
  if (!slug) return null;
  const target = slug.toLowerCase().trim();
  return visitorHelpPlaces.find(p => p.slug === target || p.id === target) || null;
}}

// Helper: Filter places within a category
export function filterVisitorHelpPlaces(categoryId, {{ subCategory = 'All', searchQuery = '', taluk = 'all' }} = {{}}) {{
  let list = getVisitorHelpPlacesByCategory(categoryId);

  if (subCategory && subCategory !== 'All') {{
    list = list.filter(p => p.subCategory === subCategory || (p.tags && p.tags.includes(subCategory)));
  }}

  if (taluk && taluk !== 'all') {{
    const tLower = taluk.toLowerCase().trim();
    list = list.filter(p => (p.taluk && p.taluk.toLowerCase() === tLower) || (p.locality && p.locality.toLowerCase().includes(tLower)));
  }}

  if (searchQuery && searchQuery.trim()) {{
    const q = searchQuery.toLowerCase().trim();
    list = list.filter(p =>
      p.name.toLowerCase().includes(q) ||
      (p.locality && p.locality.toLowerCase().includes(q)) ||
      (p.subCategory && p.subCategory.toLowerCase().includes(q)) ||
      (p.address && p.address.toLowerCase().includes(q)) ||
      (p.description && p.description.toLowerCase().includes(q))
    );
  }}

  return list;
}}
"""

with open(output_path, "w", encoding="utf-8") as f:
    f.write(js_content)

print(f"Successfully generated {output_path} with {len(places)} records!")
