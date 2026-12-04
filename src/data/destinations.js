// Destinations data for MangaloreTravells carousel
// Using verified, exact-location photography.

import mangalorePanamburImg from '../assets/real_panambur_beach.jpg'
import udupiMalpeImg from '../assets/nearby/udupi-malpe.webp'
import coorgRajasSeatImg from '../assets/nearby/coorg-rajas-seat-alt.webp'
import chikmagalurMullayanagiriImg from '../assets/nearby/chikmagalur-mullayanagiri.jpg'
import gokarnaOmBeachImg from '../assets/nearby/gokarna-om-beach.jpg'
import goaPalolemImg from '../assets/verified/goa-palolem-beach.jpg'

export const destinations = [
  {
    id: 'mangalore',
    name: 'Mangalore',
    tagline: 'Where the Sea Meets the Hills',
    description:
      'A vibrant port city nestled between the Western Ghats and the Arabian Sea — rich in culture, cuisine, and coastal grandeur.',
    state: 'Karnataka',
    // Mangalore coastal scene
    bgImage:
      mangalorePanamburImg,
    thumbImage:
      mangalorePanamburImg,
    accentColor: '#4a7fa5',
    packages: ['Coastal Weekend', 'Heritage Trail', 'Seafood & Culture'],
  },
  {
    id: 'udupi',
    name: 'Udupi',
    tagline: 'The Sacred Shore',
    description:
      'Home to the Krishna Matha temple, pristine beaches, and the birthplace of a legendary culinary tradition that spans the globe.',
    state: 'Karnataka',
    // Indian temple / coastal Karnataka
    bgImage:
      udupiMalpeImg,
    thumbImage:
      udupiMalpeImg,
    accentColor: '#7a5c3a',
    packages: ['Temple Circuit', 'Island Hopping', 'Culinary Journey'],
  },
  {
    id: 'coorg',
    name: 'Coorg',
    tagline: 'Scotland of India',
    description:
      'Mist-laden coffee estates, cascading waterfalls, and rolling hills carpeted in emerald — Coorg is nature at its most cinematic.',
    state: 'Karnataka',
    // Raja's Seat viewpoint, Madikeri (Coorg)
    bgImage:
      coorgRajasSeatImg,
    thumbImage:
      coorgRajasSeatImg,
    accentColor: '#3d6b45',
    packages: ['Coffee Trail', 'Waterfall Escape', 'Coorg Expedition'],
  },
  {
    id: 'chikmagalur',
    name: 'Chikmagalur',
    tagline: 'Amongst the Clouds',
    description:
      'Trek through spice-scented forests and sip freshly brewed coffee above the clouds — Chikmagalur is where the air itself refreshes.',
    state: 'Karnataka',
    // Misty mountain with greenery
    bgImage:
      chikmagalurMullayanagiriImg,
    thumbImage:
      chikmagalurMullayanagiriImg,
    accentColor: '#5a7a52',
    packages: ['Peak Trek', 'Plantation Stay', 'Waterfalls & Peaks'],
  },
  {
    id: 'gokarna',
    name: 'Gokarna',
    tagline: 'The Sacred Beach Town',
    description:
      'Ancient temples meet bohemian beach culture along India\'s most beautiful stretch of untouched coastline. Spirit and sea in harmony.',
    state: 'Karnataka',
    // Pristine beach / Indian ocean coast
    bgImage:
      gokarnaOmBeachImg,
    thumbImage:
      gokarnaOmBeachImg,
    accentColor: '#c97c3a',
    packages: ['Beach Retreat', 'Temple & Tide', 'Hidden Coves'],
  },
  {
    id: 'goa',
    name: 'Goa',
    tagline: 'Golden Sands & Colonial Charm',
    description:
      'Sun-drenched shores, Portuguese baroque architecture, and an effortlessly laid-back rhythm — Goa is a sensory masterpiece.',
    state: 'Goa',
    // Goa beach sunset
    bgImage:
      goaPalolemImg,
    thumbImage:
      goaPalolemImg,
    accentColor: '#a07840',
    packages: ['Beach Week', 'Heritage Goa', 'Goa Uncovered'],
  },
]
