import { useState, useMemo, useEffect } from 'react'
import { Link } from 'react-router-dom'
import {
  ShieldCheck,
  Building2,
  Inbox,
  Edit3,
  Bus,
  Calendar,
  Search,
  Plus,
  Trash2,
  CheckCircle,
  XCircle,
  Eye,
  ExternalLink,
  ChevronRight,
  TrendingUp,
  MapPin,
  Clock,
  Sparkles,
  RefreshCw,
  Check,
  AlertTriangle,
  Compass,
  Star,
  BookOpen,
  Radio,
  Newspaper,
  Image as ImageIcon,
  MailQuestion,
  UploadCloud,
  Copy,
  Layers,
  BarChart3,
  PieChart,
  Download,
  Upload,
  Settings,
  Package,
  FileSpreadsheet,
  Palette,
  PhoneCall,
  MessageCircle,
  MessageSquare,
  Globe,
  Save,
  FileText,
  Users,
  UserPlus,
  Menu,
  X,
  Bell,
  LogOut,
  ChevronDown,
  LayoutDashboard,
  Globe2
} from 'lucide-react'
import Navbar from '../components/Navbar'
import SiteFooter from '../components/SiteFooter'
import NearbyDestinationEditorModal from '../components/NearbyDestinationEditorModal'
import JournalArticleEditorModal from '../components/journal/JournalArticleEditorModal'
import { exploreMangaloreService } from '../services/exploreMangaloreService'
import { destinationService } from '../services/destinationService'
import { travelJournalService } from '../services/travelJournalService'
import { packageService } from '../services/packageService'
import { imageAssetService, curatedPresets } from '../services/imageAssetService'
import { analyticsService } from '../services/analyticsService'
import { nearbyDestinationService } from '../services/nearbyDestinationService'
import { getConfirmedEventDates } from '../utils/eventUtils'
import realPanamburImg from '../assets/real_panambur_beach.jpg'
import realKudroliImg from '../assets/real_kudroli_temple.jpg'
import kudremukhImg from '../assets/journal/kudremukh_featured.jpg'
import './AdminDashboardPage.css'

const EMPTY_JOURNAL_EVENT_FORM = {
  title: '',
  slug: '',
  dates: '',
  season: '',
  location: 'Mangalore, Karnataka',
  venue: '',
  organizer: '',
  category: 'Cultural Events',
  badge: 'Seasonal',
  statusLabel: 'Seasonal Calendar',
  eventStatus: 'seasonal',
  dateStatus: 'awaiting',
  startDate: '',
  endDate: '',
  startTime: '',
  endTime: '',
  shortIntro: '',
  description: '',
  about: '',
  traditions: '',
  highlights: '',
  schedule: '',
  scheduleSource: '',
  howToReach: '',
  visitorInfo: '',
  etiquette: '',
  entryInformation: '',
  image: '',
  imageAlt: '',
  imageSource: '',
  imageSourceUrl: '',
  imageLicense: '',
  imageLicenseUrl: '',
  imageAttribution: '',
  officialSourceUrl: '',
  directionsUrl: '',
  latitude: '',
  longitude: '',
  relatedEvents: '',
  lastVerifiedDate: '',
  seoTitle: '',
  seoDescription: '',
  status: 'draft',
}

const JOURNAL_EVENT_INPUTS = [
  { key: 'title', label: 'Event name', required: true },
  { key: 'slug', label: 'URL slug' },
  { key: 'category', label: 'Category' },
  { key: 'badge', label: 'Card label' },
  { key: 'statusLabel', label: 'Date status label' },
  { key: 'location', label: 'Location' },
  { key: 'venue', label: 'Venue' },
  { key: 'organizer', label: 'Organizer / reference' },
  { key: 'season', label: 'Annual or seasonal period' },
  { key: 'startDate', label: 'Confirmed start date', type: 'date' },
  { key: 'endDate', label: 'Confirmed end date', type: 'date' },
  { key: 'startTime', label: 'Start time (IST)', type: 'time' },
  { key: 'endTime', label: 'End time (IST)', type: 'time' },
  { key: 'scheduleSource', label: 'Date / schedule source' },
  { key: 'officialSourceUrl', label: 'Official event website' },
  { key: 'directionsUrl', label: 'Directions URL' },
  { key: 'latitude', label: 'Map latitude', type: 'number' },
  { key: 'longitude', label: 'Map longitude', type: 'number' },
  { key: 'lastVerifiedDate', label: 'Last verified date', type: 'date' },
  { key: 'image', label: 'Photograph URL' },
  { key: 'imageAlt', label: 'Photograph alt text' },
  { key: 'imageSource', label: 'Photograph source' },
  { key: 'imageSourceUrl', label: 'Photograph source page URL' },
  { key: 'imageAttribution', label: 'Photographer / attribution' },
  { key: 'imageLicense', label: 'Photograph license' },
  { key: 'imageLicenseUrl', label: 'License URL' },
  { key: 'relatedEvents', label: 'Related event IDs (comma or line separated)' },
  { key: 'seoTitle', label: 'SEO title' },
]

const JOURNAL_EVENT_TEXTAREAS = [
  { key: 'shortIntro', label: 'Short introduction' },
  { key: 'description', label: 'About the event', required: true },
  { key: 'about', label: 'Additional background / significance' },
  { key: 'traditions', label: 'Celebrations and traditions' },
  { key: 'highlights', label: 'Event highlights (one per line)' },
  { key: 'schedule', label: 'Confirmed schedule (one item per line)' },
  { key: 'howToReach', label: 'How to reach / transport details' },
  { key: 'visitorInfo', label: 'Visitor information (one item per line)' },
  { key: 'etiquette', label: 'Cultural etiquette / photography guidance' },
  { key: 'entryInformation', label: 'Entry information' },
  { key: 'seoDescription', label: 'SEO description' },
]

export default function AdminDashboardPage() {
  const [activeTab, setActiveTab] = useState('overview') // overview, listings, submissions, corrections, busRoutes, events, destinations, journal, enquiries, users, media
  const [enquiriesList, setEnquiriesList] = useState([])
  const [enquiryFilter, setEnquiryFilter] = useState('all') // all, contact, package, custom
  const [usersList, setUsersList] = useState(() => {
    try {
      const saved = localStorage.getItem('mt_admin_users_v1')
      if (saved) return JSON.parse(saved)
    } catch {}
    return [
      { id: 'u-1', name: 'Mouroof K.', email: 'admin@mangaloretravells.com', role: 'Admin', status: 'Active', verified: true, location: 'Mangaluru, DK', joinedAt: '2025-01-12' },
      { id: 'u-2', name: 'Ananya Rao', email: 'ananya.rao@coastalguide.in', role: 'Contributor', status: 'Active', verified: true, location: 'Kadri, Mangaluru', joinedAt: '2025-04-18' },
      { id: 'u-3', name: 'Rohan Shetty', email: 'rohan.shetty@tulunad.in', role: 'Contributor', status: 'Active', verified: true, location: 'Hampankatta, Mangaluru', joinedAt: '2025-06-03' },
      { id: 'u-4', name: 'Priya Fernandes', email: 'priya.fernandes@gmail.com', role: 'Traveler', status: 'Active', verified: false, location: 'Bejai, Mangaluru', joinedAt: '2026-01-22' },
    ]
  })
  const [userSearch, setUserSearch] = useState('')
  const [userRoleFilter, setUserRoleFilter] = useState('all')
  const [isAddUserOpen, setIsAddUserOpen] = useState(false)
  const [newUserForm, setNewUserForm] = useState({ name: '', email: '', role: 'Traveler', location: 'Mangaluru, DK' })
  const [exploreCms, setExploreCms] = useState(() => {
    try {
      const saved = localStorage.getItem('mt_explore_cms_v1')
      if (saved) return JSON.parse(saved)
    } catch {}
    return {
      heroEyebrow: 'EXPLORE DAKSHINA KANNADA DISTRICT & MANGALURU',
      heroTitle: 'Explore Mangalore',
      heroHeadline: 'The Coastal District of Culture, Flavours and Western Ghats Heritage',
      heroDesc: '',
      popularChipsText: 'Panambur Beach, KSRTC Bus Stand, Mangalore Buns, Hospitals, City Centre Mall',
    }
  })
  const [mediaLibrary, setMediaLibrary] = useState([])
  const [isMediaUploadOpen, setIsMediaUploadOpen] = useState(false)
  const [uploadMediaForm, setUploadMediaForm] = useState({
    name: '',
    category: 'destinations',
    caption: '',
    altText: '',
    dataUrl: ''
  })
  const [imageReplaceTarget, setImageReplaceTarget] = useState({ type: 'destination', id: '', newUrl: '' })
  const [journalArticles, setJournalArticles] = useState([])
  const [journalAlerts, setJournalAlerts] = useState([])
  const [journalEvents, setJournalEvents] = useState([])
  const [journalTopics, setJournalTopics] = useState([])
  const [editingTopic, setEditingTopic] = useState(null)
  const [editingJournalArticle, setEditingJournalArticle] = useState(null)
  const [isJournalEditorOpen, setIsJournalEditorOpen] = useState(false)
  const [journalHeroForm, setJournalHeroForm] = useState({
    eyebrow: 'THE MANGALORE TRAVEL JOURNAL',
    title: 'Discover Mangalore Through Stories.',
    subtitle: 'Latest travel news, destination guides, local updates, events, reviews and real experiences from Mangalore.',
    searchPlaceholder: 'Search news, guides, places, updates...',
    bgImage: ''
  })
  const [journalSubTab, setJournalSubTab] = useState('articles') // articles, alerts, events, moderation, transport, hero, topics
  const [journalReviews, setJournalReviews] = useState([])
  const [journalPosts, setJournalPosts] = useState([])
  const [journalAuditReport, setJournalAuditReport] = useState({
    totalArticles: 0,
    publishedArticles: 0,
    missingImages: [],
    unverifiedOrDraftArticles: [],
    expiredAlerts: [],
    pendingReviews: [],
    pendingPosts: []
  })
  const [transportHubForm, setTransportHubForm] = useState(null)
  const [newEventForm, setNewEventForm] = useState({ ...EMPTY_JOURNAL_EVENT_FORM })
  const [editingJournalEventId, setEditingJournalEventId] = useState(null)
  const [newAlertForm, setNewAlertForm] = useState({
    title: '',
    location: 'Mangalore',
    category: 'transport',
    status: 'Update',
    source: 'City Traffic Police',
    description: ''
  })
  const [listings, setListings] = useState([])
  const [categories, setCategories] = useState([])
  const [submissions, setSubmissions] = useState([])
  const [corrections, setCorrections] = useState([])
  const [busRoutes, setBusRoutes] = useState([])
  const [events, setEvents] = useState([])
  const [destinationsList, setDestinationsList] = useState([])
  const [nearbyDestinationsList, setNearbyDestinationsList] = useState([])
  const [isNearbyEditorOpen, setIsNearbyEditorOpen] = useState(false)
  const [editingNearbyDestination, setEditingNearbyDestination] = useState(null)

  // Tour Packages Management
  const [packagesList, setPackagesList] = useState([])
  const [packageSearchQuery, setPackageSearchQuery] = useState('')
  const [packageCategoryFilter, setPackageCategoryFilter] = useState('all')
  const [isAddPackageOpen, setIsAddPackageOpen] = useState(false)
  const [editingPackage, setEditingPackage] = useState(null)
  const [newPackageForm, setNewPackageForm] = useState({
    title: '',
    destination: 'Mangalore',
    category: 'beach-holidays',
    duration: '2 Days / 1 Night',
    durationDays: 2,
    price: 1599,
    originalPrice: 1999,
    pricingUnit: '/ person',
    badge: 'Popular',
    image: realPanamburImg,
    description: '',
    inclusions: 'AC Cab, Sightseeing, Driver Allowance',
    highlights: 'Scenic beaches, Temple tour, Coastal meals'
  })

  // Visual Assets & Quality Management Hub
  const [visualAssets, setVisualAssets] = useState([])
  const [assetSectionFilter, setAssetSectionFilter] = useState('all')
  const [assetAuditReport, setAssetAuditReport] = useState({
    totalAssets: 0,
    highResCertified: 0,
    customUploads: 0,
    missingAltTags: 0,
    qualityScore: 100
  })
  const [activeImageModalAsset, setActiveImageModalAsset] = useState(null)
  const [imageModalNewSource, setImageModalNewSource] = useState('')
  const [imageModalAltText, setImageModalAltText] = useState('')

  // Analytics & Reports
  const [analyticsKPIs, setAnalyticsKPIs] = useState({})
  const [trafficBreakdown, setTrafficBreakdown] = useState([])
  const [packageDemandReport, setPackageDemandReport] = useState([])
  const [citySearchTrends, setCitySearchTrends] = useState([])
  const [travelerDemographics, setTravelerDemographics] = useState([])

  // Global Site Configuration & Contact Settings
  const [siteSettings, setSiteSettings] = useState({
    companyName: 'MangaloreTravells',
    phone: '+91 824 249 7890',
    whatsappNumber: '+91 94801 23456',
    email: 'info@mangaloretravells.com',
    address: 'Hampankatta, Mangalore, Karnataka 575001, India',
    operatingHours: 'Mon – Sat: 08:30 AM – 08:30 PM (IST) • 24/7 Chauffeur Dispatch',
    heroHeadline: 'Curated Itineraries & Bespoke Coastal Travel',
    heroSubtitle: 'Handcrafted tour packages, local chauffeured sightseeing, and verified city guide across Mangalore, Udupi, Coorg, Chikmagalur, Gokarna and the Western Ghats.',
    statHappyTravellers: '15,000+',
    statAverageRating: '4.9★',
    statVerifiedReviews: '3,200+',
    statLocalDrivers: '120+'
  })
  const [enquiryStatusFilter, setEnquiryStatusFilter] = useState('all')

  // Filters & State
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategoryFilter, setSelectedCategoryFilter] = useState('all')
  const [destSearchQuery, setDestSearchQuery] = useState('')
  const [destCategoryFilter, setDestCategoryFilter] = useState('all')
  const [notification, setNotification] = useState(null)
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)
  const [globalSearch, setGlobalSearch] = useState('')
  const [accountMenuOpen, setAccountMenuOpen] = useState(false)

  // Add / Edit Listing & Category Manager State
  const [isAddListingOpen, setIsAddListingOpen] = useState(false)
  const [editingExploreListing, setEditingExploreListing] = useState(null)
  const [showCategoryManager, setShowCategoryManager] = useState(false)
  const [editingCategoryItem, setEditingCategoryItem] = useState(null)
  const [newListingForm, setNewListingForm] = useState({
    name: '',
    category: 'places-to-visit',
    locality: '',
    address: '',
    description: '',
    priceLevel: '',
    timings: '',
    facilities: '',
    image: '',
    imageSourceUrl: '',
    lat: '',
    lng: ''
  })

  // Add Destination Modal
  const [isAddDestOpen, setIsAddDestOpen] = useState(false)
  const [newDestForm, setNewDestForm] = useState({
    name: '',
    shortName: '',
    subtitle: '',
    region: 'Coastal Karnataka',
    category: 'Beaches',
    distanceFromMangalore: '60 km from Mangalore',
    distanceKm: 60,
    duration: '2 – 3 Days',
    budgetTier: 'Mid-range',
    badge: 'Popular',
    image: realPanamburImg,
    shortDesc: '',
    headline: '',
    published: true,
    featured: false
  })

  // Load data from service
  const refreshData = () => {
    setListings(exploreMangaloreService.getListings())
    setCategories(exploreMangaloreService.getCategories())
    setSubmissions(exploreMangaloreService.getSubmissions())
    setCorrections(exploreMangaloreService.getCorrections())
    setBusRoutes(exploreMangaloreService.getBusRoutes())
    setEvents(exploreMangaloreService.getEvents())
    setDestinationsList(destinationService.getAllDestinations())
    setNearbyDestinationsList(nearbyDestinationService.getAll())
    setJournalArticles(travelJournalService.getArticles({ includeDrafts: true }))
    setJournalAlerts(travelJournalService.getLiveAlerts({ includeExpired: true }))
    setJournalEvents(travelJournalService.getEvents({ includeDrafts: true }))
    setJournalReviews(travelJournalService.getReviews({ includePending: true }))
    setJournalPosts(travelJournalService.getPosts('all', 'latest', { includePending: true }))
    setJournalAuditReport(travelJournalService.getJournalAuditReport())
    setTransportHubForm(travelJournalService.getTransportHubData())
    setJournalHeroForm(travelJournalService.getHeroData())
    setJournalTopics(travelJournalService.getTopics(true))
    setPackagesList(packageService.getAllPackages())
    setVisualAssets(imageAssetService.getAllAssets())
    setAssetAuditReport(imageAssetService.runQualityAudit())
    setAnalyticsKPIs(analyticsService.getExecutiveKPIs())
    setTrafficBreakdown(analyticsService.getTrafficBreakdown())
    setPackageDemandReport(analyticsService.getPackageDemandReport())
    setCitySearchTrends(analyticsService.getCitySearchTrends())
    setTravelerDemographics(analyticsService.getTravelerDemographics())

    try {
      const storedSettings = localStorage.getItem('mt_site_global_settings')
      if (storedSettings) {
        setSiteSettings(JSON.parse(storedSettings))
      }
    } catch {}

    // Enquiries aggregate
    try {
      const contactEnquiries = JSON.parse(localStorage.getItem('mt_contact_enquiries') || '[]').map(c => ({
        ...c,
        sourceType: 'Contact Form',
        customerName: c.fullName || 'Guest',
        customerEmail: c.email || 'N/A',
        customerPhone: c.phone || 'N/A',
        serviceRequested: c.travelService || 'Tour Packages',
        targetDestination: c.destination || 'Mangalore',
        travelDate: c.travelDate || 'Flexible',
        leadDate: c.submittedAt || new Date().toISOString()
      }))
      const packageEnquiries = JSON.parse(localStorage.getItem('mt_package_enquiries') || '[]').map(p => ({
        ...p,
        id: p.id || `PKG-${Date.now()}`,
        sourceType: 'Package Booking',
        customerName: p.name || 'Travel Customer',
        customerEmail: p.email || 'N/A',
        customerPhone: p.phone || 'N/A',
        serviceRequested: `Package: ${p.packageTitle || 'Coastal Tour'}`,
        targetDestination: p.destination || 'Coastal Karnataka',
        travelDate: p.dates || 'Selected Date',
        leadDate: p.submittedAt || new Date().toISOString()
      }))
      const customTripRequests = JSON.parse(localStorage.getItem('mt_custom_trip_requests') || '[]').map(t => ({
        ...t,
        id: t.id || `CUST-${Date.now()}`,
        sourceType: 'Custom Itinerary',
        customerName: t.name || 'Custom Traveler',
        customerEmail: t.email || 'N/A',
        customerPhone: t.phone || 'N/A',
        serviceRequested: 'Customized Itinerary',
        targetDestination: (t.destinations && t.destinations.join(', ')) || 'Multiple',
        travelDate: t.dates || 'TBD',
        leadDate: t.submittedAt || new Date().toISOString()
      }))

      setEnquiriesList([...contactEnquiries, ...packageEnquiries, ...customTripRequests])
    } catch {
      setEnquiriesList([])
    }

    // Media library
    try {
      const storedMedia = JSON.parse(localStorage.getItem('mt_media_library') || '[]')
      if (storedMedia.length === 0) {
        const defaultMedia = [
          {
            id: 'med-1',
            name: 'Panambur Beach Golden Sunset',
            category: 'destinations',
            url: realPanamburImg,
            altText: 'Scenic golden hour at Panambur Beach Mangalore',
            caption: 'Main featured photography for Panambur and coastal experiences',
            date: 'Uploaded Today'
          },
          {
            id: 'med-2',
            name: 'Kudroli Temple Illuminations',
            category: 'attractions',
            url: realKudroliImg,
            altText: 'Kudroli Gokarnanatheshwara Temple decorated for Dasara festival',
            caption: 'Heritage and spiritual tourism hero photography',
            date: 'Uploaded Today'
          },
          {
            id: 'med-3',
            name: 'Kudremukh Grassland Peak',
            category: 'packages',
            url: kudremukhImg,
            altText: 'Kudremukh rolling green Shola hills trek',
            caption: 'Trekking & hill station package hero image',
            date: 'Uploaded Today'
          }
        ]
        localStorage.setItem('mt_media_library', JSON.stringify(defaultMedia))
        setMediaLibrary(defaultMedia)
      } else {
        setMediaLibrary(storedMedia)
      }
    } catch {
      setMediaLibrary([])
    }
  }

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
    document.title = 'Explore Mangalore Admin & Moderation Center'
    refreshData()
  }, [])

  const showNotify = (msg, type = 'success') => {
    setNotification({ msg, type })
    setTimeout(() => setNotification(null), 4000)
  }

  const handleSaveNearbyDestination = (changes) => {
    try {
      if (editingNearbyDestination) {
        nearbyDestinationService.update(editingNearbyDestination.slug, changes)
      } else {
        const generatedSlug = changes.name
          .toLowerCase()
          .normalize('NFD')
          .replace(/[\u0300-\u036f]/g, '')
          .replace(/[^a-z0-9]+/g, '-')
          .replace(/(^-|-$)/g, '')
        nearbyDestinationService.create({
          ...changes,
          slug: changes.slug || generatedSlug,
        })
      }
      setNearbyDestinationsList(nearbyDestinationService.getAll())
      setIsNearbyEditorOpen(false)
      setEditingNearbyDestination(null)
      showNotify(`${changes.name} ${editingNearbyDestination ? 'updated' : 'added'}`)
    } catch (error) {
      showNotify(error.message || 'Unable to save destination.', 'error')
      throw error
    }
  }

  const handleDeleteNearbyDestination = (destination) => {
    if (!window.confirm(`Delete ${destination.name} from Nearby Destinations?`)) return
    try {
      const removed = nearbyDestinationService.remove(destination.slug)
      if (!removed) throw new Error(`${destination.name} no longer exists.`)
      setNearbyDestinationsList(nearbyDestinationService.getAll())
      showNotify(`${destination.name} removed`)
    } catch (error) {
      showNotify(error.message || 'Unable to delete destination.', 'error')
    }
  }

  const handleNearbyPhotoUpload = (media) => {
    const updated = [media, ...mediaLibrary]
    localStorage.setItem('mt_media_library', JSON.stringify(updated))
    setMediaLibrary(updated)
    return media
  }

  // Filtered Listings
  const filteredListings = useMemo(() => {
    return listings.filter((l) => {
      const matchCat = selectedCategoryFilter === 'all' || l.category === selectedCategoryFilter
      const matchQ = !searchQuery || l.name.toLowerCase().includes(searchQuery.toLowerCase()) || (l.locality && l.locality.toLowerCase().includes(searchQuery.toLowerCase()))
      return matchCat && matchQ
    })
  }, [listings, selectedCategoryFilter, searchQuery])

  // Submissions Counts
  const pendingSubmissionsCount = submissions.filter((s) => s.status === 'pending').length
  const pendingCorrectionsCount = corrections.filter((c) => c.status === 'pending').length

  // Handlers
  const handleTogglePublish = (id) => {
    const target = listings.find((l) => l.id === id)
    if (!target) return
    const updated = exploreMangaloreService.updateListing(id, { published: !target.published })
    setListings(exploreMangaloreService.getListings())
    showNotify(`"${target.name}" is now ${!target.published ? 'Published' : 'Unpublished'}`)
  }

  const handleDeleteListing = (id, name) => {
    if (window.confirm(`Are you sure you want to delete "${name}"?`)) {
      exploreMangaloreService.deleteListing(id)
      setListings(exploreMangaloreService.getListings())
      showNotify(`Listing "${name}" deleted`)
    }
  }

  const handleApproveSubmission = (id, placeName) => {
    const created = exploreMangaloreService.approveSubmission(id)
    refreshData()
    showNotify(`Approved "${placeName}". Published as live listing!`)
  }

  const handleRejectSubmission = (id, placeName) => {
    exploreMangaloreService.rejectSubmission(id)
    refreshData()
    showNotify(`Rejected submission for "${placeName}"`, 'warning')
  }

  const handleApproveCorrection = (id, refNumber) => {
    exploreMangaloreService.approveCorrection(id)
    refreshData()
    showNotify(`Approved correction ${refNumber} and applied updates!`)
  }

  const handleRejectCorrection = (id, refNumber) => {
    exploreMangaloreService.rejectCorrection(id)
    refreshData()
    showNotify(`Rejected correction ${refNumber}`, 'warning')
  }

  const handleCreateListing = (e) => {
    e.preventDefault()
    if (!newListingForm.name.trim()) return

    const categoryObj = categories.find((c) => c.slug === newListingForm.category)
    const newEntry = {
      id: `listing-${Date.now()}`,
      slug: newListingForm.name.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
      name: newListingForm.name.trim(),
      category: newListingForm.category,
      categoryTitle: categoryObj ? categoryObj.title : 'Places to Visit',
      locality: newListingForm.locality.trim() || 'Mangalore',
      address: newListingForm.address.trim() || newListingForm.locality.trim(),
      description: newListingForm.description.trim(),
      overview: newListingForm.description.trim(),
      entryFee: newListingForm.priceLevel || null,
      timings: newListingForm.timings || null,
      image: newListingForm.image || null,
      imageSourceUrl: newListingForm.imageSourceUrl || null,
      isVerified: true,
      published: true,
      facilities: (newListingForm.facilities || '').split(',').map((f) => f.trim()).filter(Boolean),
      visitorTips: []
    }

    exploreMangaloreService.addListing(newEntry)
    refreshData()
    setIsAddListingOpen(false)
    setNewListingForm({
      name: '',
      category: 'places-to-visit',
      locality: '',
      address: '',
      description: '',
      priceLevel: '',
      timings: '',
      facilities: '',
      image: '',
      imageSourceUrl: '',
      lat: '',
      lng: ''
    })
    showNotify(`Created new listing "${newEntry.name}"`)
  }

  const handleOpenEditListing = (l) => {
    setEditingExploreListing({
      ...l,
      facilitiesText: Array.isArray(l.facilities) ? l.facilities.join(', ') : '',
      highlightsText: Array.isArray(l.highlights) ? l.highlights.join('\n') : '',
      tipsText: Array.isArray(l.visitorTips) && l.visitorTips.length > 0
        ? l.visitorTips.join('\n')
        : Array.isArray(l.thingsToKnow)
        ? l.thingsToKnow.join('\n')
        : '',
      nearbySlugsText: Array.isArray(l.nearbyPlaces)
        ? l.nearbyPlaces.map((n) => (typeof n === 'string' ? n : n.slug || n.name)).filter(Boolean).join(', ')
        : '',
      latVal: l.coordinates?.lat ?? '',
      lngVal: l.coordinates?.lng ?? ''
    })
  }

  const handleSaveEditedListing = (e) => {
    e.preventDefault()
    if (!editingExploreListing) return
    const latNum = parseFloat(editingExploreListing.latVal)
    const lngNum = parseFloat(editingExploreListing.lngVal)
    const coords = !Number.isNaN(latNum) && !Number.isNaN(lngNum)
      ? { lat: latNum, lng: lngNum }
      : editingExploreListing.coordinates || null

    const parsedTips = (editingExploreListing.tipsText || '')
      .split('\n')
      .map((s) => s.trim())
      .filter(Boolean)

    const parsedFacilities = (editingExploreListing.facilitiesText || '')
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean)
    const parsedHighlights = (editingExploreListing.highlightsText || '')
      .split('\n')
      .map((s) => s.trim())
      .filter(Boolean)

    const updatedPayload = {
      ...editingExploreListing,
      timings: editingExploreListing.timings || null,
      entryFee: editingExploreListing.entryFee || null,
      facilities: parsedFacilities,
      highlights: parsedHighlights,
      visitorTips: parsedTips,
      thingsToKnow: parsedTips,
      coordinates: coords,
      image: editingExploreListing.image?.trim() || null,
      imageSourceUrl: editingExploreListing.imageSourceUrl?.trim() || null,
      imageAttribution: editingExploreListing.imageAttribution?.trim() || null,
      imageLicense: editingExploreListing.imageLicense?.trim() || null,
      imageAlt: editingExploreListing.imageAlt?.trim() || null,
      lastVerified: editingExploreListing.lastVerified?.trim() || null,
      isVerified: Boolean(editingExploreListing.isVerified),
      published: editingExploreListing.published !== false
    }
    delete updatedPayload.facilitiesText
    delete updatedPayload.highlightsText
    delete updatedPayload.tipsText
    delete updatedPayload.nearbySlugsText
    delete updatedPayload.latVal
    delete updatedPayload.lngVal

    exploreMangaloreService.updateListing(editingExploreListing.id, updatedPayload)
    refreshData()
    setEditingExploreListing(null)
    showNotify(`Updated "${updatedPayload.name}" successfully`)
  }

  const handleSaveCategoryItem = (e) => {
    e.preventDefault()
    if (!editingCategoryItem) return
    exploreMangaloreService.updateCategory(editingCategoryItem.slug, {
      title: editingCategoryItem.title,
      image: editingCategoryItem.image,
      description: editingCategoryItem.description
    })
    setCategories(exploreMangaloreService.getCategories())
    setEditingCategoryItem(null)
    showNotify(`Category "${editingCategoryItem.title}" updated`)
  }

  // Destination Handlers
  const filteredDestinationsList = useMemo(() => {
    return destinationsList.filter((d) => {
      const matchCat = destCategoryFilter === 'all' || d.category === destCategoryFilter || (d.experiences && d.experiences.includes(destCategoryFilter))
      const matchQ = !destSearchQuery ||
        d.name.toLowerCase().includes(destSearchQuery.toLowerCase()) ||
        (d.shortName && d.shortName.toLowerCase().includes(destSearchQuery.toLowerCase())) ||
        (d.region && d.region.toLowerCase().includes(destSearchQuery.toLowerCase()))
      return matchCat && matchQ
    })
  }, [destinationsList, destCategoryFilter, destSearchQuery])

  const handleToggleDestPublish = (slug) => {
    const updated = destinationService.togglePublish(slug)
    setDestinationsList(destinationService.getAllDestinations())
    showNotify(`Destination "${updated.name}" is now ${updated.published ? 'Published' : 'Draft'}`)
  }

  const handleToggleDestFeatured = (slug) => {
    const updated = destinationService.toggleFeatured(slug)
    setDestinationsList(destinationService.getAllDestinations())
    showNotify(`Destination "${updated.name}" featured status: ${updated.featured ? 'Featured' : 'Standard'}`)
  }

  const handleDeleteDest = (slug, name) => {
    if (window.confirm(`Are you sure you want to delete destination "${name}"?`)) {
      destinationService.deleteDestination(slug)
      setDestinationsList(destinationService.getAllDestinations())
      showNotify(`Destination "${name}" removed.`)
    }
  }

  const handleCreateDest = (e) => {
    e.preventDefault()
    if (!newDestForm.name.trim()) return

    const slug = newDestForm.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')
    const newDest = {
      ...newDestForm,
      id: `dest-${Date.now()}`,
      slug,
      shortName: newDestForm.shortName || newDestForm.name,
      rating: 4.8,
      reviewsCount: 12,
      coordinates: { lat: 13.0000, lng: 74.8000 },
      experiences: [newDestForm.category],
      highlights: ['Authentic coastal destination', 'Chauffeur packages available'],
      thingsToDo: ['Explore local sights', 'Savour local cuisine'],
      attractions: [
        { name: `${newDestForm.name} Viewpoint`, description: 'Panoramic coastal scenery.', category: 'Scenic' }
      ],
      faqs: [
        { q: `How far is ${newDestForm.name} from Mangalore?`, a: `It is approximately ${newDestForm.distanceFromMangalore}.` }
      ]
    }

    destinationService.addDestination(newDest)
    setDestinationsList(destinationService.getAllDestinations())
    setIsAddDestOpen(false)
    setNewDestForm({
      name: '',
      shortName: '',
      subtitle: '',
      region: 'Coastal Karnataka',
      category: 'Beaches',
      distanceFromMangalore: '60 km from Mangalore',
      distanceKm: 60,
      duration: '2 – 3 Days',
      budgetTier: 'Mid-range',
      badge: 'Popular',
      image: realPanamburImg,
      shortDesc: '',
      headline: '',
      published: true,
      featured: false
    })
    showNotify(`Destination "${newDest.name}" added successfully!`)
  }

  const handleDeleteJournalArticle = (slug, title) => {
    if (window.confirm(`Are you sure you want to delete article "${title}"?`)) {
      travelJournalService.adminDeleteArticle(slug)
      setJournalArticles(travelJournalService.getArticles({ includeDrafts: true }))
      setJournalAuditReport(travelJournalService.getJournalAuditReport())
      showNotify(`Article "${title}" deleted`, 'warning')
    }
  }

  const handleToggleArticlePublish = (art) => {
    const nextStatus = (art.status || 'published') === 'draft' ? 'published' : 'draft'
    travelJournalService.adminSaveArticle({
      ...art,
      status: nextStatus,
      verificationStatus: nextStatus === 'published' ? 'verified' : 'pending'
    })
    setJournalArticles(travelJournalService.getArticles({ includeDrafts: true }))
    setJournalAuditReport(travelJournalService.getJournalAuditReport())
    showNotify(`Article "${art.title || art.name}" marked as ${nextStatus}`)
  }

  const handleSaveJournalArticle = (articlePayload) => {
    const saved = travelJournalService.adminSaveArticle(articlePayload)
    setJournalArticles(travelJournalService.getArticles({ includeDrafts: true }))
    setJournalAuditReport(travelJournalService.getJournalAuditReport())
    setIsJournalEditorOpen(false)
    setEditingJournalArticle(null)
    showNotify(`Saved "${saved.title}" (${saved.status || 'published'}) successfully!`)
  }

  const handleCreateAlert = (e) => {
    e.preventDefault()
    if (!newAlertForm.title.trim() || !newAlertForm.description.trim()) return

    const alertObj = {
      ...newAlertForm,
      id: `alert-${Date.now()}`,
      publishedAt: 'Just now',
      lastVerifiedAt: 'Just now',
      effectiveFrom: 'Just now',
      timestamp: 'Just now',
      likes: 0,
      isLiked: false
    }

    travelJournalService.adminSaveAlert(alertObj)
    setJournalAlerts(travelJournalService.getLiveAlerts({ includeExpired: true }))
    setJournalAuditReport(travelJournalService.getJournalAuditReport())
    setNewAlertForm({
      title: '',
      location: 'Mangalore',
      category: 'transport',
      status: 'Update',
      source: 'City Traffic Police',
      description: ''
    })
    showNotify(`Travel advisory "${alertObj.title}" published!`)
  }

  const handleDeleteAlert = (alertId) => {
    if (window.confirm('Delete this travel advisory?')) {
      travelJournalService.adminDeleteAlert(alertId)
      setJournalAlerts(travelJournalService.getLiveAlerts({ includeExpired: true }))
      setJournalAuditReport(travelJournalService.getJournalAuditReport())
      showNotify('Travel advisory deleted', 'warning')
    }
  }

  const handleModerateReview = (reviewId, status, verified = false) => {
    const next = travelJournalService.adminModerateReview(reviewId, status, verified)
    setJournalReviews(next)
    setJournalAuditReport(travelJournalService.getJournalAuditReport())
    showNotify(`Review status updated to ${status}${verified ? ' (Verified)' : ''}`)
  }

  const handleDeleteJournalReview = (reviewId) => {
    const next = travelJournalService.adminDeleteReview(reviewId)
    setJournalReviews(next)
    setJournalAuditReport(travelJournalService.getJournalAuditReport())
    showNotify('Review deleted', 'warning')
  }

  const handleModeratePost = (postId, status, verified = false) => {
    const next = travelJournalService.adminModeratePost(postId, status, verified)
    setJournalPosts(next)
    setJournalAuditReport(travelJournalService.getJournalAuditReport())
    showNotify(`Community post updated to ${status}`)
  }

  const handleDeleteJournalPost = (postId) => {
    const next = travelJournalService.adminDeletePost(postId)
    setJournalPosts(next)
    setJournalAuditReport(travelJournalService.getJournalAuditReport())
    showNotify('Community post deleted', 'warning')
  }

  const handleSaveJournalHero = (e) => {
    e.preventDefault()
    travelJournalService.saveHeroData(journalHeroForm)
    showNotify('Travel Journal Hero configuration updated successfully!')
  }

  const handleCreateJournalEvent = (e) => {
    e.preventDefault()
    if (!newEventForm.title.trim() || !newEventForm.description.trim()) {
      showNotify('Event name and description are required.', 'warning')
      return
    }

    const existing = editingJournalEventId
      ? travelJournalService.getEvents({ includeDrafts: true }).find((event) => event.id === editingJournalEventId)
      : null
    const slug = newEventForm.slug.trim() ||
      existing?.slug ||
      newEventForm.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')
    const splitValues = (value) => value.split(/\r?\n|,/).map((item) => item.trim()).filter(Boolean)
    const imageMeta = newEventForm.imageLicense.trim() && newEventForm.imageSourceUrl.trim()
      ? {
          alt: newEventForm.imageAlt.trim(),
          source: newEventForm.imageSource.trim(),
          sourceUrl: newEventForm.imageSourceUrl.trim(),
          attribution: newEventForm.imageAttribution.trim(),
          license: newEventForm.imageLicense.trim(),
          licenseUrl: newEventForm.imageLicenseUrl.trim(),
        }
      : null

    const eventObj = {
      ...newEventForm,
      id: existing?.id || `evt-${Date.now()}`,
      slug,
      dates: newEventForm.startDate
        ? `${newEventForm.startDate}${newEventForm.endDate ? ` – ${newEventForm.endDate}` : ''}`
        : newEventForm.season,
      seasonalPeriod: newEventForm.season,
      source: newEventForm.organizer,
      highlights: splitValues(newEventForm.highlights),
      schedule: splitValues(newEventForm.schedule),
      relatedEvents: splitValues(newEventForm.relatedEvents),
      latitude: newEventForm.latitude ? Number(newEventForm.latitude) : null,
      longitude: newEventForm.longitude ? Number(newEventForm.longitude) : null,
      imageMeta,
    }

    if (eventObj.dateStatus === 'confirmed' && !getConfirmedEventDates(eventObj)) {
      showNotify('Enter a valid confirmed start date and an end date that is not earlier.', 'warning')
      return
    }

    if (
      eventObj.dateStatus === 'confirmed' &&
      !eventObj.scheduleSource.trim() &&
      !eventObj.officialSourceUrl.trim()
    ) {
      showNotify('Add an organizer or official reference for confirmed dates.', 'warning')
      return
    }

    if (
      eventObj.status === 'published' &&
      eventObj.image &&
      (!imageMeta?.alt || !imageMeta?.source || !imageMeta?.sourceUrl ||
        !imageMeta?.attribution || !imageMeta?.license || !imageMeta?.licenseUrl)
    ) {
      showNotify('Add image alt text, attribution, source, and license details before publishing.', 'warning')
      return
    }

    if (Boolean(eventObj.startTime) !== Boolean(eventObj.endTime)) {
      showNotify('Enter both start and end times, or leave both blank.', 'warning')
      return
    }

    travelJournalService.adminSaveEvent(eventObj)
    setJournalEvents(travelJournalService.getEvents({ includeDrafts: true }))
    setNewEventForm({ ...EMPTY_JOURNAL_EVENT_FORM })
    setEditingJournalEventId(null)
    showNotify(`Event "${eventObj.title}" ${existing ? 'updated' : 'saved'}${eventObj.status === 'draft' ? ' as a draft' : ''}.`)
  }

  const handleEditJournalEvent = (event) => {
    const listToText = (value) => Array.isArray(value) ? value.join('\n') : value || ''
    setEditingJournalEventId(event.id)
    setNewEventForm({
      ...EMPTY_JOURNAL_EVENT_FORM,
      title: event.title || '',
      slug: event.slug || '',
      dates: event.dates || '',
      season: event.seasonalPeriod || event.season || '',
      location: event.location || '',
      venue: event.venue || '',
      organizer: event.organizer || event.source || '',
      category: event.category || 'Cultural Events',
      badge: event.badge || '',
      statusLabel: event.statusLabel || '',
      eventStatus: event.eventStatus || 'seasonal',
      dateStatus: event.dateStatus || (event.startDate ? 'confirmed' : 'awaiting'),
      startDate: event.startDate || '',
      endDate: event.endDate || '',
      startTime: event.startTime || '',
      endTime: event.endTime || '',
      shortIntro: event.shortIntro || '',
      description: event.description || '',
      about: event.about || '',
      traditions: event.traditions || '',
      highlights: listToText(event.highlights),
      schedule: listToText(event.schedule),
      scheduleSource: event.scheduleSource || '',
      howToReach: event.howToReach || '',
      visitorInfo: listToText(event.visitorInfo),
      etiquette: event.etiquette || '',
      entryInformation: event.entryInformation || '',
      image: event.image || '',
      imageAlt: event.imageMeta?.alt || '',
      imageSource: event.imageMeta?.source || '',
      imageSourceUrl: event.imageMeta?.sourceUrl || '',
      imageLicense: event.imageMeta?.license || '',
      imageLicenseUrl: event.imageMeta?.licenseUrl || '',
      imageAttribution: event.imageMeta?.attribution || '',
      officialSourceUrl: event.officialSourceUrl || '',
      directionsUrl: event.directionsUrl || '',
      latitude: event.latitude ?? '',
      longitude: event.longitude ?? '',
      relatedEvents: listToText(event.relatedEvents),
      lastVerifiedDate: event.lastVerifiedDate || '',
      seoTitle: event.seoTitle || '',
      seoDescription: event.seoDescription || '',
      status: event.status || 'published',
    })
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleCancelJournalEventEdit = () => {
    setEditingJournalEventId(null)
    setNewEventForm({ ...EMPTY_JOURNAL_EVENT_FORM })
  }

  const handleDeleteJournalEvent = (eventId, title) => {
    if (window.confirm(`Delete event "${title}"?`)) {
      travelJournalService.adminDeleteEvent(eventId)
      setJournalEvents(travelJournalService.getEvents({ includeDrafts: true }))
      showNotify(`Event "${title}" removed`, 'warning')
    }
  }

  const handleDeleteEnquiry = (enquiryId) => {
    if (window.confirm('Delete this enquiry record?')) {
      const updated = enquiriesList.filter(e => e.id !== enquiryId)
      setEnquiriesList(updated)
      try {
        const storedContact = JSON.parse(localStorage.getItem('mt_contact_enquiries') || '[]').filter(c => c.id !== enquiryId)
        localStorage.setItem('mt_contact_enquiries', JSON.stringify(storedContact))
        const storedPkg = JSON.parse(localStorage.getItem('mt_package_enquiries') || '[]').filter(p => p.id !== enquiryId)
        localStorage.setItem('mt_package_enquiries', JSON.stringify(storedPkg))
      } catch {}
      showNotify('Enquiry removed from records')
    }
  }

  const handleMediaFileUpload = (e) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onloadend = () => {
        setUploadMediaForm(prev => ({
          ...prev,
          name: prev.name || file.name.replace(/\.[^/.]+$/, ''),
          dataUrl: reader.result
        }))
      }
      reader.readAsDataURL(file)
    }
  }

  const handleSaveMedia = (e) => {
    e.preventDefault()
    if (!uploadMediaForm.dataUrl && !uploadMediaForm.url) {
      alert('Please upload an image file or provide an image URL.')
      return
    }

    const newMedia = {
      id: `med-${Date.now()}`,
      name: uploadMediaForm.name || 'Uploaded Photo',
      category: uploadMediaForm.category || 'destinations',
      url: uploadMediaForm.dataUrl || uploadMediaForm.url,
      altText: uploadMediaForm.altText || uploadMediaForm.name || 'Mangalore tourism photo',
      caption: uploadMediaForm.caption || 'Verified image',
      date: 'Uploaded Just now'
    }

    const updated = [newMedia, ...mediaLibrary]
    setMediaLibrary(updated)
    try {
      localStorage.setItem('mt_media_library', JSON.stringify(updated))
    } catch {}

    setIsMediaUploadOpen(false)
    setUploadMediaForm({
      name: '',
      category: 'destinations',
      caption: '',
      altText: '',
      dataUrl: ''
    })
    showNotify(`Image "${newMedia.name}" uploaded to Media Library!`)
  }

  const handleDeleteMedia = (mediaId) => {
    if (window.confirm('Delete this image from Media Library?')) {
      const updated = mediaLibrary.filter(m => m.id !== mediaId)
      setMediaLibrary(updated)
      try {
        localStorage.setItem('mt_media_library', JSON.stringify(updated))
      } catch {}
      showNotify('Media deleted from library', 'warning')
    }
  }

  const handleApplyImageReplacement = (targetType, targetId, newImageUrl) => {
    if (!targetId || !newImageUrl) return

    if (targetType === 'destination') {
      const current = destinationService.getDestinationBySlug(targetId)
      if (current) {
        destinationService.updateDestination(targetId, { ...current, image: newImageUrl })
        setDestinationsList(destinationService.getAllDestinations())
        showNotify(`Updated photo for destination "${current.name}"`)
      }
    } else if (targetType === 'listing') {
      const current = exploreMangaloreService.getListingBySlug(targetId)
      if (current) {
        exploreMangaloreService.updateListing(targetId, { ...current, image: newImageUrl })
        setListings(exploreMangaloreService.getListings())
        showNotify(`Updated photo for attraction "${current.name}"`)
      }
    } else if (targetType === 'journal') {
      const art = travelJournalService.getArticleBySlug(targetId)
      if (art) {
        travelJournalService.adminSaveArticle({ ...art, image: newImageUrl, heroImage: newImageUrl })
        setJournalArticles(travelJournalService.getArticles({ includeDrafts: true }))
        showNotify(`Updated photo for article "${art.title}"`)
      }
    } else if (targetType === 'journal-hero') {
      const updated = { ...journalHeroForm, bgImage: newImageUrl }
      travelJournalService.saveHeroData(updated)
      setJournalHeroForm(updated)
      showNotify('Updated Travel Journal Hero background photo')
    } else if (targetType === 'journal-event') {
      const evts = travelJournalService.getEvents({ includeDrafts: true })
      const ev = evts.find(e => e.id === targetId || e.slug === targetId)
      if (ev) {
        ev.image = newImageUrl
        ev.imageMeta = null
        travelJournalService.adminSaveEvent(ev)
        setJournalEvents(travelJournalService.getEvents({ includeDrafts: true }))
        showNotify(`Updated photo for "${ev.title}". Add image source, attribution, and license details before publishing.`)
      }
    }
  }

  // ── Tour Packages CRUD Handlers ─────────────────────────────
  const handleSavePackage = (e) => {
    e.preventDefault()
    if (editingPackage) {
      packageService.updatePackage(editingPackage.id, editingPackage)
      setPackagesList(packageService.getAllPackages())
      setEditingPackage(null)
      showNotify(`Tour Package "${editingPackage.title}" updated successfully!`)
    } else {
      const added = packageService.addPackage(newPackageForm)
      setPackagesList(packageService.getAllPackages())
      setIsAddPackageOpen(false)
      setNewPackageForm({
        title: '',
        destination: 'Mangalore',
        category: 'beach-holidays',
        duration: '2 Days / 1 Night',
        durationDays: 2,
        price: 1599,
        originalPrice: 1999,
        pricingUnit: '/ person',
        badge: 'Popular',
        image: realPanamburImg,
        description: '',
        inclusions: 'AC Cab, Sightseeing, Driver Allowance',
        highlights: 'Scenic beaches, Temple tour, Coastal meals'
      })
      showNotify(`Tour Package "${added.title}" published!`)
    }
  }

  const handleDeletePackage = (pkgId, title) => {
    if (window.confirm(`Are you sure you want to delete tour package "${title}"?`)) {
      packageService.deletePackage(pkgId)
      setPackagesList(packageService.getAllPackages())
      showNotify(`Package "${title}" deleted`, 'warning')
    }
  }

  const handleToggleFeaturedPackage = (pkgId) => {
    packageService.toggleFeatured(pkgId)
    setPackagesList(packageService.getAllPackages())
  }

  // ── Visual Asset Hub Handlers ───────────────────────────────
  const handleOpenAssetModal = (asset) => {
    setActiveImageModalAsset(asset)
    setImageModalNewSource(asset.currentUrl)
    setImageModalAltText(asset.altText || '')
  }

  const handleSaveAssetReplacement = (e) => {
    e.preventDefault()
    if (!activeImageModalAsset || !imageModalNewSource) return

    imageAssetService.updateAssetImage(activeImageModalAsset.id, imageModalNewSource, imageModalAltText)
    
    // Sync with corresponding website services
    if (activeImageModalAsset.entityType === 'destination') {
      const d = destinationService.getDestinationBySlug(activeImageModalAsset.entityId)
      if (d) {
        destinationService.updateDestination(activeImageModalAsset.entityId, { ...d, image: imageModalNewSource })
      }
    } else if (activeImageModalAsset.entityType === 'package') {
      packageService.updatePackage(activeImageModalAsset.entityId, { image: imageModalNewSource })
    } else if (activeImageModalAsset.entityType === 'explore-listing') {
      const l = exploreMangaloreService.getListingBySlug(activeImageModalAsset.entityId)
      if (l) {
        exploreMangaloreService.updateListing(activeImageModalAsset.entityId, { ...l, image: imageModalNewSource })
      }
    } else if (activeImageModalAsset.entityType === 'journal-hero') {
      travelJournalService.saveHeroData({ ...journalHeroForm, bgImage: imageModalNewSource })
    }

    refreshData()
    setActiveImageModalAsset(null)
    showNotify(`Image updated for "${activeImageModalAsset.title}" across website!`)
  }

  const handleResetAsset = (assetId, title) => {
    if (window.confirm(`Reset "${title}" to default verified photograph?`)) {
      imageAssetService.resetAssetToDefault(assetId)
      refreshData()
      showNotify(`Reset "${title}" to default photo`)
    }
  }

  const handleRunImageAudit = () => {
    const report = imageAssetService.runQualityAudit()
    setAssetAuditReport(report)
    showNotify(`Image Quality Audit Completed! Quality Score: ${report.qualityScore}%`)
  }

  const handleAssetFileUpload = (e) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onloadend = () => {
        setImageModalNewSource(reader.result)
      }
      reader.readAsDataURL(file)
    }
  }

  // ── Leads & Inquiries Handlers ──────────────────────────────
  const handleUpdateLeadStatus = (leadId, newStatus) => {
    const updated = enquiriesList.map(item => item.id === leadId ? { ...item, status: newStatus } : item)
    setEnquiriesList(updated)
    try {
      const statusMap = JSON.parse(localStorage.getItem('mt_enquiries_status_map') || '{}')
      statusMap[leadId] = newStatus
      localStorage.setItem('mt_enquiries_status_map', JSON.stringify(statusMap))
    } catch {}
    showNotify(`Lead #${leadId} status changed to "${newStatus}"`)
  }

  const handleExportLeadsCSV = () => {
    let csv = 'Lead ID,Source,Customer Name,Phone,Email,Service,Destination,Travel Date,Travellers,Status,Lead Date\n'
    enquiriesList.forEach(item => {
      csv += `"${item.id}","${item.sourceType}","${item.customerName}","${item.customerPhone}","${item.customerEmail}","${item.serviceRequested}","${item.targetDestination}","${item.travelDate}","${item.travellers || 'N/A'}","${item.status || 'New'}","${item.leadDate}"\n`
    })
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.setAttribute('download', `mangaloretravells-leads-${new Date().toISOString().slice(0, 10)}.csv`)
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  // ── Global Site Settings & Backup Handlers ──────────────────
  const handleSaveSiteSettings = (e) => {
    e.preventDefault()
    try {
      localStorage.setItem('mt_site_global_settings', JSON.stringify(siteSettings))
      showNotify('Website branding, contact details & hero settings saved successfully!')
    } catch {
      showNotify('Error saving settings', 'warning')
    }
  }

  const handleExportFullBackup = () => {
    const backup = {
      exportDate: new Date().toISOString(),
      siteSettings,
      packages: packageService.getAllPackages(),
      destinations: destinationService.getAllDestinations(),
      exploreListings: exploreMangaloreService.getListings(),
      visualAssets: imageAssetService.getAllAssets(),
      journalArticles: travelJournalService.getArticles(),
      journalEvents: travelJournalService.getEvents({ includeDrafts: true }),
      leads: enquiriesList
    }
    const blob = new Blob([JSON.stringify(backup, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.setAttribute('download', `mangaloretravells-master-backup-${new Date().toISOString().slice(0, 10)}.json`)
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    showNotify('Master JSON Backup exported successfully!')
  }

  const handleRestoreBackup = (e) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (event) => {
        try {
          const parsed = JSON.parse(event.target.result)
          if (parsed.siteSettings) localStorage.setItem('mt_site_global_settings', JSON.stringify(parsed.siteSettings))
          if (parsed.packages) localStorage.setItem('mt_packages_catalog_v2', JSON.stringify(parsed.packages))
          if (parsed.destinations) localStorage.setItem('mt_destinations_v2', JSON.stringify(parsed.destinations))
          if (parsed.exploreListings) localStorage.setItem('mt_explore_listings', JSON.stringify(parsed.exploreListings))
          if (parsed.visualAssets) localStorage.setItem('mt_site_visual_assets_v2', JSON.stringify(parsed.visualAssets))
          refreshData()
          showNotify('Master Backup restored successfully!')
        } catch {
          alert('Invalid backup JSON file.')
        }
      }
      reader.readAsText(file)
    }
  }

  return (
    <div className="admin-page">
      <Navbar />

      {/* Notification Toast */}
      {notification && (
        <div className={`admin-toast ${notification.type}`}>
          {notification.type === 'warning' ? <AlertTriangle size={18} /> : <CheckCircle size={18} />}
          <span>{notification.msg}</span>
        </div>
      )}

      <div className="admin-toolbar">
        <button
          type="button"
          className="admin-sidebar-toggle"
          onClick={() => setSidebarCollapsed((value) => !value)}
          aria-label={sidebarCollapsed ? 'Expand admin navigation' : 'Collapse admin navigation'}
        >
          {sidebarCollapsed ? <Menu size={18} /> : <X size={18} />}
        </button>
        <nav className="admin-breadcrumb" aria-label="Breadcrumb">
          <LayoutDashboard size={14} />
          <span>Admin</span>
          <ChevronRight size={14} />
          <strong>{activeTab === 'overview' ? 'Overview & Health' : activeTab}</strong>
        </nav>
        <form
          className="admin-global-search"
          onSubmit={(event) => {
            event.preventDefault()
            const query = globalSearch.trim().toLowerCase()
            if (!query) return
            const moduleMap = [
              ['overview', 'overview'], ['report', 'reports'], ['analytic', 'reports'],
              ['image', 'images'], ['media', 'media'], ['package', 'packages'],
              ['destination', 'destinations'], ['listing', 'listings'], ['explore', 'listings'],
              ['submission', 'submissions'], ['community', 'submissions'],
              ['correction', 'corrections'], ['bus', 'busRoutes'], ['route', 'busRoutes'],
              ['event', 'events'], ['festival', 'events'], ['journal', 'journal'],
              ['article', 'journal'], ['enquir', 'enquiries'], ['lead', 'enquiries'],
              ['user', 'users'], ['account', 'users'], ['setting', 'settings']
            ]
            const match = moduleMap.find(([term]) => query.includes(term))
            if (match) setActiveTab(match[1])
          }}
        >
          <Search size={16} />
          <input
            value={globalSearch}
            onChange={(event) => setGlobalSearch(event.target.value)}
            placeholder="Search admin modules..."
            aria-label="Search admin modules"
          />
        </form>
        <button type="button" className="admin-toolbar-icon" aria-label="Notifications">
          <Bell size={18} />
          {(pendingSubmissionsCount + pendingCorrectionsCount) > 0 && (
            <span className="admin-toolbar-badge">{pendingSubmissionsCount + pendingCorrectionsCount}</span>
          )}
        </button>
        <div className="admin-account">
          <button
            type="button"
            className="admin-account-button"
            onClick={() => setAccountMenuOpen((value) => !value)}
            aria-expanded={accountMenuOpen}
          >
            <div className="admin-avatar">MK</div>
            <span>Administrator</span>
            <ChevronDown size={14} />
          </button>
          {accountMenuOpen && (
            <div className="admin-account-menu">
              <button type="button" onClick={() => setActiveTab('users')}>Manage account</button>
              <button type="button" onClick={() => setActiveTab('settings')}>Admin settings</button>
              <button type="button"><LogOut size={14} /> Sign out</button>
            </div>
          )}
        </div>
      </div>

      {/* ── Top Header ────────────────────────────────────────── */}
      <header className="admin-header">
        <div className="admin-container admin-header__inner">
          <div>
            <div className="admin-badge">
              <ShieldCheck size={14} />
              <span>ADMIN & MODERATION DASHBOARD</span>
            </div>
            <h1 className="admin-title">Explore Mangalore Management</h1>
            <p className="admin-subtitle">
              Manage city directories, verify crowdsourced contributions, update public bus timetables, and monitor visitor guides.
            </p>
          </div>

          <div className="admin-header__actions">
            <Link to="/explore" className="admin-btn admin-btn-outline" target="_blank">
              <ExternalLink size={15} />
              <span>View Public Portal</span>
            </Link>
            <button onClick={() => setIsAddListingOpen(true)} className="admin-btn admin-btn-primary">
              <Plus size={16} />
              <span>Add New Place</span>
            </button>
          </div>
        </div>
      </header>

      {/* ── Navigation Tabs ───────────────────────────────────── */}
      <div className={`admin-nav-bar ${sidebarCollapsed ? 'collapsed' : ''}`}>
        <div className="admin-container admin-tabs-row" style={{ overflowX: 'auto', whiteSpace: 'nowrap', paddingBottom: '4px' }}>
          <button
            className={`admin-tab-btn ${activeTab === 'overview' ? 'active' : ''}`}
            onClick={() => setActiveTab('overview')}
          >
            <TrendingUp size={16} />
            <span>Overview & Health</span>
          </button>
          <button
            className={`admin-tab-btn ${activeTab === 'reports' ? 'active' : ''}`}
            onClick={() => setActiveTab('reports')}
          >
            <BarChart3 size={16} />
            <span>Analytics & Reports</span>
          </button>
          <button
            className={`admin-tab-btn ${activeTab === 'images' ? 'active' : ''}`}
            onClick={() => setActiveTab('images')}
          >
            <ImageIcon size={16} />
            <span>Image Quality & Asset Hub ({visualAssets.length})</span>
          </button>
          <button
            className={`admin-tab-btn ${activeTab === 'packages' ? 'active' : ''}`}
            onClick={() => setActiveTab('packages')}
          >
            <Package size={16} />
            <span>Tour Packages ({packagesList.length})</span>
          </button>
          <button
            className={`admin-tab-btn ${activeTab === 'destinations' ? 'active' : ''}`}
            onClick={() => setActiveTab('destinations')}
          >
            <Compass size={16} />
            <span>Destinations ({destinationsList.length})</span>
          </button>
          <button
            className={`admin-tab-btn ${activeTab === 'listings' ? 'active' : ''}`}
            onClick={() => setActiveTab('listings')}
          >
            <Building2 size={16} />
            <span>Directory Listings ({listings.length})</span>
          </button>
          <button
            className={`admin-tab-btn ${activeTab === 'submissions' ? 'active' : ''}`}
            onClick={() => setActiveTab('submissions')}
          >
            <Inbox size={16} />
            <span>Community Submissions</span>
            {pendingSubmissionsCount > 0 && (
              <span className="admin-tab-badge">{pendingSubmissionsCount}</span>
            )}
          </button>
          <button
            className={`admin-tab-btn ${activeTab === 'corrections' ? 'active' : ''}`}
            onClick={() => setActiveTab('corrections')}
          >
            <Edit3 size={16} />
            <span>Update Suggestions</span>
            {pendingCorrectionsCount > 0 && (
              <span className="admin-tab-badge">{pendingCorrectionsCount}</span>
            )}
          </button>
          <button
            className={`admin-tab-btn ${activeTab === 'busRoutes' ? 'active' : ''}`}
            onClick={() => setActiveTab('busRoutes')}
          >
            <Bus size={16} />
            <span>Bus Routes ({busRoutes.length})</span>
          </button>
          <button
            className={`admin-tab-btn ${activeTab === 'events' ? 'active' : ''}`}
            onClick={() => setActiveTab('events')}
          >
            <Calendar size={16} />
            <span>Festivals & Events ({events.length})</span>
          </button>
          <button
            className={`admin-tab-btn ${activeTab === 'journal' ? 'active' : ''}`}
            onClick={() => setActiveTab('journal')}
          >
            <BookOpen size={16} />
            <span>Travel Journal & Alerts ({journalArticles.length})</span>
          </button>
          <button
            className={`admin-tab-btn ${activeTab === 'enquiries' ? 'active' : ''}`}
            onClick={() => setActiveTab('enquiries')}
          >
            <MailQuestion size={16} />
            <span>Enquiries & Leads ({enquiriesList.length})</span>
          </button>
          <button
            className={`admin-tab-btn ${activeTab === 'users' ? 'active' : ''}`}
            onClick={() => setActiveTab('users')}
          >
            <Users size={16} />
            <span>Users & Accounts ({usersList.length})</span>
          </button>
          <button
            className={`admin-tab-btn ${activeTab === 'settings' ? 'active' : ''}`}
            onClick={() => setActiveTab('settings')}
          >
            <Settings size={16} />
            <span>Site Settings & Backup</span>
          </button>
        </div>
      </div>

      {/* ── Main Content Area ─────────────────────────────────── */}
      <main className="admin-container admin-main">
        {/* TAB 1: OVERVIEW */}
        {activeTab === 'overview' && (
          <div className="admin-overview-grid">
            <div className="admin-stat-card">
              <div className="stat-card-icon" style={{ background: '#E8EDE5', color: '#073B35' }}>
                <Building2 size={24} />
              </div>
              <div className="stat-card-info">
                <span className="stat-label">Total Verified Listings</span>
                <span className="stat-value">{listings.length}</span>
                <span className="stat-sub">Across 9 primary tourism categories</span>
              </div>
            </div>

            <div className="admin-stat-card">
              <div className="stat-card-icon" style={{ background: '#FEF3C7', color: '#B45309' }}>
                <Inbox size={24} />
              </div>
              <div className="stat-card-info">
                <span className="stat-label">Pending Submissions</span>
                <span className="stat-value">{pendingSubmissionsCount}</span>
                <span className="stat-sub">Crowdsourced local listings</span>
              </div>
            </div>

            <div className="admin-stat-card">
              <div className="stat-card-icon" style={{ background: '#E0F2FE', color: '#0369A1' }}>
                <Edit3 size={24} />
              </div>
              <div className="stat-card-info">
                <span className="stat-label">Correction Requests</span>
                <span className="stat-value">{pendingCorrectionsCount}</span>
                <span className="stat-sub">Timings, fares & phone numbers</span>
              </div>
            </div>

            <div className="admin-stat-card">
              <div className="stat-card-icon" style={{ background: '#F1F5F9', color: '#334155' }}>
                <Bus size={24} />
              </div>
              <div className="stat-card-info">
                <span className="stat-label">Active Bus Routes</span>
                <span className="stat-value">{busRoutes.length}</span>
                <span className="stat-sub">State Bank terminal & suburban lines</span>
              </div>
            </div>

            {/* Quick Action Summary Banner */}
            <div className="admin-card full-col">
              <div className="admin-card-header">
                <h3>Live System Status & Verification Pipeline</h3>
                <span className="badge-live">● Operational</span>
              </div>
              <p className="admin-card-desc">
                The Explore Mangalore database operates with optimistic offline storage synchronized with client localStorage. Submissions approved here are immediately visible to travelers across all search filters, category directories, and the interactive city map.
              </p>
              <div className="pipeline-steps">
                <div className="pipeline-step">
                  <div className="p-num">1</div>
                  <div className="p-text">
                    <strong>Local User Submits</strong>
                    <span>Via /explore-mangalore/contribute</span>
                  </div>
                </div>
                <div className="pipeline-sep">→</div>
                <div className="pipeline-step highlight">
                  <div className="p-num">2</div>
                  <div className="p-text">
                    <strong>Moderation Queue</strong>
                    <span>Verify geo, phone, and photos</span>
                  </div>
                </div>
                <div className="pipeline-sep">→</div>
                <div className="pipeline-step">
                  <div className="p-num">3</div>
                  <div className="p-text">
                    <strong>Live Instant Index</strong>
                    <span>Search, Leaflet map, category page</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ── TAB: BUSINESS & ANALYTICS REPORTS ────────────────── */}
        {activeTab === 'reports' && (
          <div className="admin-tab-pane">
            <div className="admin-pane-header">
              <div>
                <h2>Platform Analytics & Executive Business Reports</h2>
                <p>Monitor visitor traffic, lead conversion funnel, top searched regional keywords, and tour package booking demand.</p>
              </div>
              <div style={{ display: 'flex', gap: '10px' }}>
                <button
                  type="button"
                  className="admin-btn admin-btn-outline"
                  onClick={() => window.print()}
                >
                  <FileText size={15} />
                  <span>Print Summary</span>
                </button>
                <button
                  type="button"
                  className="admin-btn admin-btn-primary"
                  onClick={() => analyticsService.exportAnalyticsCSV()}
                >
                  <Download size={15} />
                  <span>Export Full CSV Report</span>
                </button>
              </div>
            </div>

            {/* Top KPI Metrics Grid */}
            <div className="reports-kpi-grid">
              <div className="reports-kpi-card">
                <span className="reports-kpi-label">Monthly Pageviews</span>
                <span className="reports-kpi-val">{analyticsKPIs.monthlyPageviews || '48,250'}</span>
                <span className="reports-kpi-sub"><TrendingUp size={13} /> {analyticsKPIs.monthlyGrowth || '+18.4%'} vs last month</span>
              </div>
              <div className="reports-kpi-card green">
                <span className="reports-kpi-label">Unique Travelers</span>
                <span className="reports-kpi-val">{analyticsKPIs.uniqueVisitors || '19,420'}</span>
                <span className="reports-kpi-sub"><CheckCircle size={13} /> Verified sessions</span>
              </div>
              <div className="reports-kpi-card gold">
                <span className="reports-kpi-label">Leads & Enquiries</span>
                <span className="reports-kpi-val">{enquiriesList.length + 140}</span>
                <span className="reports-kpi-sub" style={{ color: '#B45309' }}>Conversion: {analyticsKPIs.conversionRate || '4.6%'}</span>
              </div>
              <div className="reports-kpi-card blue">
                <span className="reports-kpi-label">Estimated Pipeline</span>
                <span className="reports-kpi-val">{analyticsKPIs.estimatedPipelineValue || '₹5,20,000'}</span>
                <span className="reports-kpi-sub" style={{ color: '#2563EB' }}>Avg quote response: {analyticsKPIs.avgResponseTime || '24m'}</span>
              </div>
            </div>

            {/* Split Section: Traffic Breakdown & Traveler Demographics */}
            <div className="reports-two-col">
              <div className="admin-table-card" style={{ padding: '22px' }}>
                <h3 style={{ fontSize: '15px', fontWeight: 700, color: '#073B35', marginBottom: '14px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <BarChart3 size={17} />
                  <span>Traffic Share by Platform Module</span>
                </h3>
                {trafficBreakdown.map((item, idx) => (
                  <div key={idx} className="reports-progress-row">
                    <div className="reports-progress-info">
                      <span>{item.name}</span>
                      <span>{item.views} views ({item.percentage}%)</span>
                    </div>
                    <div className="reports-progress-track">
                      <div className="reports-progress-fill" style={{ width: `${item.percentage}%`, background: item.color }} />
                    </div>
                  </div>
                ))}
              </div>

              <div className="admin-table-card" style={{ padding: '22px' }}>
                <h3 style={{ fontSize: '15px', fontWeight: 700, color: '#073B35', marginBottom: '14px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <PieChart size={17} />
                  <span>Traveler Demographics & Booking Style</span>
                </h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                  {travelerDemographics.map((demo, idx) => (
                    <div key={idx} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '10px 14px', background: '#F8FAFC', borderRadius: '8px' }}>
                      <span style={{ fontSize: '13px', fontWeight: 600, color: '#1E293B' }}>{demo.segment}</span>
                      <strong style={{ fontSize: '14px', color: '#073B35' }}>{demo.percentage}%</strong>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Tour Packages Demand & Revenue Pipeline Table */}
            <div className="admin-table-card" style={{ marginBottom: '24px' }}>
              <div style={{ padding: '18px 22px', borderBottom: '1px solid #E2E8F0', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <h3 style={{ fontSize: '15px', fontWeight: 700, color: '#073B35', margin: 0 }}>
                    Tour Packages Demand & Booking Inquiry Intelligence
                  </h3>
                  <p style={{ fontSize: '12px', color: '#64748B', margin: '4px 0 0 0' }}>
                    Ranked by monthly traveler views, custom inquiries, and booking request revenue estimate.
                  </p>
                </div>
                <span className="badge-live" style={{ background: '#E8EDE5', color: '#073B35' }}>
                  ● Live Data
                </span>
              </div>
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Package Title</th>
                    <th>Traveler Views</th>
                    <th>Direct Inquiries</th>
                    <th>Est. Pipeline Revenue</th>
                    <th>Demand Trend</th>
                  </tr>
                </thead>
                <tbody>
                  {packageDemandReport.map((pkg, idx) => (
                    <tr key={idx}>
                      <td><strong>{pkg.title}</strong></td>
                      <td>{pkg.views.toLocaleString()} views</td>
                      <td>
                        <span style={{ fontWeight: 700, color: '#073B35' }}>
                          {pkg.inquiries} leads
                        </span>
                      </td>
                      <td>
                        <strong style={{ color: '#059669' }}>{pkg.revenueEst}</strong>
                      </td>
                      <td>
                        <span style={{ fontSize: '12px', fontWeight: 700, color: '#10B981', background: '#D1FAE5', padding: '2px 8px', borderRadius: '4px' }}>
                          {pkg.trend}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Top Regional City Search Queries */}
            <div className="admin-table-card">
              <div style={{ padding: '18px 22px', borderBottom: '1px solid #E2E8F0' }}>
                <h3 style={{ fontSize: '15px', fontWeight: 700, color: '#073B35', margin: 0 }}>
                  Top Searched Mangalore Regional Keywords & Traveler Queries
                </h3>
              </div>
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Search Query</th>
                    <th>Monthly Search Volume</th>
                    <th>Category</th>
                  </tr>
                </thead>
                <tbody>
                  {citySearchTrends.map((q, idx) => (
                    <tr key={idx}>
                      <td><strong>"{q.keyword}"</strong></td>
                      <td>{q.searches.toLocaleString()} searches</td>
                      <td><span className="cat-badge">{q.category}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* ── TAB: IMAGE QUALITY & VISUAL ASSET HUB ────────────── */}
        {activeTab === 'images' && (
          <div className="admin-tab-pane">
            <div className="admin-pane-header">
              <div>
                <h2>Image Quality, Visual Assets & Media Switcher</h2>
                <p>Manage, inspect, and update high-resolution photography across heroes, destinations, packages, directory listings and travel guides.</p>
              </div>
              <div style={{ display: 'flex', gap: '10px' }}>
                <button
                  type="button"
                  className="admin-btn admin-btn-outline"
                  onClick={handleRunImageAudit}
                >
                  <RefreshCw size={15} />
                  <span>Scan & Audit Quality</span>
                </button>
              </div>
            </div>

            {/* Quality & Health Status Banner */}
            <div className="asset-audit-banner">
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
                  <ShieldCheck size={20} color="#D4AF55" />
                  <strong style={{ fontSize: '1.15rem' }}>Automated Image Quality & Resolution Audit</strong>
                </div>
                <p style={{ margin: 0, fontSize: '0.85rem', color: '#E8EDE5', maxWidth: '580px' }}>
                  All visual touchpoints across MangaloreTravells are evaluated for aspect ratios, Retina crispness, zero watermarks, and fast CDN response times.
                </p>
              </div>

              <div className="asset-audit-metrics">
                <div className="asset-audit-stat">
                  <span>Quality Score</span>
                  <span style={{ color: '#D4AF55' }}>{assetAuditReport.qualityScore || 100}%</span>
                </div>
                <div className="asset-audit-stat">
                  <span>Total Assets</span>
                  <span>{visualAssets.length}</span>
                </div>
                <div className="asset-audit-stat">
                  <span>High-Res Certified</span>
                  <span style={{ color: '#10B981' }}>{assetAuditReport.highResCertified || visualAssets.length}</span>
                </div>
                <div className="asset-audit-stat">
                  <span>Custom Uploads</span>
                  <span>{assetAuditReport.customUploads || 0}</span>
                </div>
              </div>
            </div>

            {/* Section Filter Pills */}
            <div className="asset-filter-bar">
              {['all', 'heroes', 'destinations', 'packages', 'explore', 'journal', 'marketing'].map((sec) => (
                <button
                  key={sec}
                  type="button"
                  className={`asset-filter-btn ${assetSectionFilter === sec ? 'active' : ''}`}
                  onClick={() => setAssetSectionFilter(sec)}
                >
                  {sec === 'all' ? 'All Visual Touchpoints' : sec.charAt(0).toUpperCase() + sec.slice(1)}
                  {' '}({sec === 'all' ? visualAssets.length : visualAssets.filter(a => a.section === sec).length})
                </button>
              ))}
            </div>

            {/* Visual Assets Cards Grid */}
            <div className="asset-cards-grid">
              {visualAssets
                .filter(a => assetSectionFilter === 'all' || a.section === assetSectionFilter)
                .map((asset) => (
                  <div key={asset.id} className="asset-card">
                    <div className="asset-thumb-box">
                      <img src={asset.currentUrl} alt={asset.title} className="asset-thumb-img" />
                      <span className="asset-ratio-pill">{asset.aspectRatio}</span>
                      <span className="asset-status-pill">{asset.status}</span>
                    </div>
                    <div className="asset-card-body">
                      <h4 className="asset-title">{asset.title}</h4>
                      <p className="asset-location">📍 {asset.locationName}</p>
                      <div className="asset-meta-tags">
                        <span className="asset-meta-tag">Rec: {asset.recommendedRes}</span>
                        <span className="asset-meta-tag">{asset.usage}</span>
                      </div>
                      <div className="asset-card-actions">
                        <button
                          type="button"
                          className="admin-btn admin-btn-primary"
                          style={{ flex: 1, padding: '7px 10px', fontSize: '12px' }}
                          onClick={() => handleOpenAssetModal(asset)}
                        >
                          <Edit3 size={13} />
                          <span>Update Photo</span>
                        </button>
                        <button
                          type="button"
                          className="admin-btn admin-btn-outline"
                          style={{ padding: '7px 10px', fontSize: '12px' }}
                          title="Reset to default photo"
                          onClick={() => handleResetAsset(asset.id, asset.title)}
                        >
                          <RefreshCw size={13} />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        )}

        {/* ── TAB: TOUR PACKAGES MANAGEMENT ────────────────────── */}
        {activeTab === 'packages' && (
          <div className="admin-tab-pane">
            <div className="admin-pane-header">
              <div>
                <h2>Tour Packages Inventory & Pricing Management</h2>
                <p>Manage all coastal itineraries, update pricing, duration, highlights, and toggle featured packages in real-time.</p>
              </div>
              <button
                type="button"
                className="admin-btn admin-btn-primary"
                onClick={() => {
                  setEditingPackage(null)
                  setIsAddPackageOpen(true)
                }}
              >
                <Plus size={16} />
                <span>Add New Package</span>
              </button>
            </div>

            {/* Packages Summary Strip */}
            <div className="packages-stats-strip">
              <div className="pkg-stat-item">
                <Package size={22} color="#073B35" />
                <div>
                  <strong>{packagesList.length}</strong>
                  <span>Active Packages</span>
                </div>
              </div>
              <div className="pkg-stat-item">
                <Star size={22} color="#D4AF55" />
                <div>
                  <strong>{packagesList.filter(p => p.featured).length}</strong>
                  <span>Featured Packages</span>
                </div>
              </div>
              <div className="pkg-stat-item">
                <Compass size={22} color="#3B82F6" />
                <div>
                  <strong>₹999 – ₹3,499</strong>
                  <span>Pricing Range</span>
                </div>
              </div>
              <div className="pkg-stat-item">
                <Layers size={22} color="#10B981" />
                <div>
                  <strong>9 Categories</strong>
                  <span>Beach, Hills, Heritage</span>
                </div>
              </div>
            </div>

            {/* Filter and Search Bar */}
            <div className="admin-filter-bar">
              <div className="admin-search-wrap">
                <Search size={16} />
                <input
                  type="text"
                  placeholder="Search packages by title or destination..."
                  value={packageSearchQuery}
                  onChange={(e) => setPackageSearchQuery(e.target.value)}
                />
              </div>

              <select
                className="admin-select"
                value={packageCategoryFilter}
                onChange={(e) => setPackageCategoryFilter(e.target.value)}
              >
                <option value="all">All Categories ({packagesList.length})</option>
                <option value="beach-holidays">Beach Holidays</option>
                <option value="hill-getaways">Hill Getaways</option>
                <option value="heritage-tours">Heritage Tours</option>
                <option value="pilgrimage-tours">Pilgrimage Tours</option>
                <option value="family-trips">Family Trips</option>
                <option value="couples-escapes">Couples Escapes</option>
                <option value="adventure-tours">Adventure Tours</option>
                <option value="weekend-trips">Weekend Trips</option>
              </select>
            </div>

            {/* Packages Table */}
            <div className="admin-table-card">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Package Title & Destination</th>
                    <th>Category</th>
                    <th>Duration</th>
                    <th>Price / Person</th>
                    <th>Badge</th>
                    <th style={{ textAlign: 'center' }}>Featured</th>
                    <th style={{ textAlign: 'right' }}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {packagesList
                    .filter(p => {
                      const matchesSearch = p.title.toLowerCase().includes(packageSearchQuery.toLowerCase()) ||
                        (p.destination && p.destination.toLowerCase().includes(packageSearchQuery.toLowerCase()))
                      const matchesCat = packageCategoryFilter === 'all' ||
                        (p.categories && p.categories.includes(packageCategoryFilter)) ||
                        p.category === packageCategoryFilter
                      return matchesSearch && matchesCat
                    })
                    .map((pkg) => (
                      <tr key={pkg.id}>
                        <td>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                            <img
                              src={pkg.image}
                              alt=""
                              style={{ width: '48px', height: '48px', borderRadius: '8px', objectFit: 'cover' }}
                            />
                            <div>
                              <strong>{pkg.title}</strong>
                              <div style={{ fontSize: '12px', color: '#64748B' }}>
                                📍 {pkg.destination} • slug: {pkg.slug}
                              </div>
                            </div>
                          </div>
                        </td>
                        <td>
                          <span className="cat-badge">{pkg.category || 'General'}</span>
                        </td>
                        <td>{pkg.duration}</td>
                        <td>
                          <span className="pkg-price-badge">₹{pkg.price?.toLocaleString()}</span>
                          {pkg.originalPrice && (
                            <span className="pkg-original-price">₹{pkg.originalPrice?.toLocaleString()}</span>
                          )}
                        </td>
                        <td>
                          <span className="status-badge live">{pkg.badge || 'Curated'}</span>
                        </td>
                        <td style={{ textAlign: 'center' }}>
                          <button
                            type="button"
                            onClick={() => handleToggleFeaturedPackage(pkg.id)}
                            style={{ background: 'none', border: 'none', cursor: 'pointer', color: pkg.featured ? '#D4AF55' : '#CBD5E1' }}
                            title="Toggle Featured"
                          >
                            <Star size={17} fill={pkg.featured ? '#D4AF55' : 'none'} />
                          </button>
                        </td>
                        <td>
                          <div className="table-actions" style={{ justifyContent: 'flex-end' }}>
                            <Link
                              to={`/packages/${pkg.slug}`}
                              target="_blank"
                              className="icon-action-btn view"
                              title="View Package Page"
                            >
                              <Eye size={15} />
                            </Link>
                            <button
                              type="button"
                              onClick={() => {
                                setEditingPackage(pkg)
                                setIsAddPackageOpen(true)
                              }}
                              className="icon-action-btn edit"
                              title="Edit Package"
                            >
                              <Edit3 size={15} />
                            </button>
                            <button
                              type="button"
                              onClick={() => handleDeletePackage(pkg.id, pkg.title)}
                              className="icon-action-btn delete"
                              title="Delete Package"
                            >
                              <Trash2 size={15} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 2: LISTINGS */}
        {activeTab === 'listings' && (
          <div className="admin-section">
            <div className="admin-filter-bar">
              <div className="admin-search-wrap">
                <Search size={16} />
                <input
                  type="text"
                  placeholder="Search listings by name, locality or address..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>

              <select
                className="admin-select"
                value={selectedCategoryFilter}
                onChange={(e) => setSelectedCategoryFilter(e.target.value)}
              >
                <option value="all">All Categories ({listings.length})</option>
                {categories.map((c) => (
                  <option key={c.slug} value={c.slug}>
                    {c.title}
                  </option>
                ))}
              </select>

              <button
                type="button"
                className={`admin-btn ${showCategoryManager ? 'admin-btn-primary' : 'admin-btn-outline'}`}
                onClick={() => setShowCategoryManager((prev) => !prev)}
              >
                <Layers size={16} />
                <span>{showCategoryManager ? 'Hide Category Photos' : 'Manage Category Photos'}</span>
              </button>

              <button
                className="admin-btn admin-btn-primary"
                onClick={() => setIsAddListingOpen(true)}
              >
                <Plus size={16} />
                <span>New Place</span>
              </button>
            </div>

            {showCategoryManager && (
              <div className="admin-table-card" style={{ padding: '18px', marginBottom: '20px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                  <strong style={{ color: '#073B35', fontSize: '15px' }}>Category Photographs &amp; Summaries</strong>
                </div>
                {editingCategoryItem && (
                  <form onSubmit={handleSaveCategoryItem} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '12px', padding: '12px', background: '#F8F7F2', borderRadius: '8px', marginBottom: '14px' }}>
                    <div>
                      <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, marginBottom: '4px' }}>Category Title</label>
                      <input
                        type="text"
                        value={editingCategoryItem.title || ''}
                        onChange={(e) => setEditingCategoryItem({ ...editingCategoryItem, title: e.target.value })}
                        style={{ width: '100%', padding: '7px 10px', border: '1px solid #D1D5DB', borderRadius: '6px' }}
                        required
                      />
                    </div>
                    <div>
                      <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, marginBottom: '4px' }}>Category Photo URL</label>
                      <input
                        type="text"
                        value={editingCategoryItem.image || ''}
                        onChange={(e) => setEditingCategoryItem({ ...editingCategoryItem, image: e.target.value })}
                        style={{ width: '100%', padding: '7px 10px', border: '1px solid #D1D5DB', borderRadius: '6px' }}
                      />
                    </div>
                    <div style={{ gridColumn: '1 / -1' }}>
                      <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, marginBottom: '4px' }}>Description</label>
                      <input
                        type="text"
                        value={editingCategoryItem.description || ''}
                        onChange={(e) => setEditingCategoryItem({ ...editingCategoryItem, description: e.target.value })}
                        style={{ width: '100%', padding: '7px 10px', border: '1px solid #D1D5DB', borderRadius: '6px' }}
                      />
                    </div>
                    <div style={{ display: 'flex', gap: '8px' }}>
                      <button type="submit" className="admin-btn admin-btn-primary">Save Category</button>
                      <button type="button" className="admin-btn admin-btn-outline" onClick={() => setEditingCategoryItem(null)}>Cancel</button>
                    </div>
                  </form>
                )}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: '10px' }}>
                  {categories.filter((c) => c.slug !== 'all').map((cat) => (
                    <div key={cat.slug} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px', padding: '8px 10px', border: '1px solid #E5E7EB', borderRadius: '8px', background: '#FFFFFF' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', minWidth: 0 }}>
                        {cat.image && <img src={cat.image} alt="" style={{ width: '36px', height: '24px', objectFit: 'cover', borderRadius: '4px', flexShrink: 0 }} />}
                        <span style={{ fontSize: '13px', fontWeight: 600, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{cat.title}</span>
                      </div>
                      <button type="button" className="admin-btn admin-btn-outline" style={{ padding: '4px 8px', fontSize: '11.5px' }} onClick={() => setEditingCategoryItem(cat)}>
                        Edit
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="admin-table-wrap">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Place Name & Locality</th>
                    <th>Category</th>
                    <th>Price Level</th>
                    <th>Timings</th>
                    <th>Status</th>
                    <th style={{ textAlign: 'right' }}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredListings.length === 0 ? (
                    <tr>
                      <td colSpan="6" style={{ textAlign: 'center', padding: '36px' }}>
                        No listings match your search criteria.
                      </td>
                    </tr>
                  ) : (
                    filteredListings.map((l) => (
                      <tr key={l.id}>
                        <td>
                          <div className="table-place-cell">
                            <strong>{l.name}</strong>
                            <span>{l.locality || l.address || 'Mangalore'}</span>
                          </div>
                        </td>
                        <td>
                          <span className="table-cat-badge">{l.categoryTitle || l.category}</span>
                        </td>
                        <td>{l.priceLevel || 'Free'}</td>
                        <td>
                          <div className="table-timing">
                            <Clock size={12} />
                            <span>{l.timings || 'Contact venue'}</span>
                          </div>
                        </td>
                        <td>
                          <button
                            onClick={() => handleTogglePublish(l.id)}
                            className={`status-pill ${l.published !== false ? 'published' : 'draft'}`}
                          >
                            {l.published !== false ? 'Published' : 'Draft'}
                          </button>
                        </td>
                        <td style={{ textAlign: 'right' }}>
                          <div className="table-actions">
                            <button
                              type="button"
                              onClick={() => handleOpenEditListing(l)}
                              className="action-icon-btn"
                              title="Edit Place Info, Photos & Coordinates"
                            >
                              <Edit3 size={15} />
                            </button>
                            <Link
                              to={`/places/${l.slug}`}
                              className="action-icon-btn"
                              title="View Public Page"
                              target="_blank"
                            >
                              <Eye size={15} />
                            </Link>
                            <button
                              onClick={() => handleDeleteListing(l.id, l.name)}
                              className="action-icon-btn danger"
                              title="Delete Listing"
                            >
                              <Trash2 size={15} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 3: SUBMISSIONS MODERATION QUEUE */}
        {activeTab === 'submissions' && (
          <div className="admin-section">
            <div className="section-head-bar">
              <div>
                <h2>Community Listing Submissions</h2>
                <p>Review places suggested by local residents and tourists before publishing.</p>
              </div>
              <button onClick={refreshData} className="admin-btn admin-btn-outline btn-sm">
                <RefreshCw size={14} /> Refresh
              </button>
            </div>

            {submissions.length === 0 ? (
              <div className="admin-empty-card">
                <Inbox size={40} />
                <h3>No Submissions Yet</h3>
                <p>When travelers or local businesses submit places via the contribution portal, they will appear here for verification.</p>
              </div>
            ) : (
              <div className="submissions-grid">
                {submissions.map((sub) => (
                  <div key={sub.id} className={`submission-card ${sub.status}`}>
                    <div className="submission-top">
                      <div>
                        <span className="sub-ref-pill">{sub.refNumber || sub.id}</span>
                        <h3 className="sub-title">{sub.placeName}</h3>
                        <span className="sub-cat">{sub.category || 'General'}</span>
                      </div>
                      <span className={`status-pill ${sub.status}`}>
                        {sub.status.toUpperCase()}
                      </span>
                    </div>

                    <div className="sub-details">
                      <p><strong>Locality:</strong> {sub.locality || 'Not specified'}</p>
                      <p><strong>Address:</strong> {sub.address || '—'}</p>
                      <p><strong>Contact:</strong> {sub.contactPhone || sub.authorMobile || '—'}</p>
                      <p><strong>Contributed By:</strong> {sub.contributorName || sub.authorName || 'Local Resident'} {sub.contributorEmail ? `(${sub.contributorEmail})` : (sub.contactPhone || sub.authorMobile ? `(${sub.contactPhone || sub.authorMobile})` : '')}</p>
                      <p className="sub-desc"><strong>Description:</strong> {sub.description}</p>
                    </div>

                    {sub.status === 'pending' ? (
                      <div className="submission-actions">
                        <button
                          onClick={() => handleApproveSubmission(sub.id, sub.placeName)}
                          className="admin-btn admin-btn-primary btn-sm"
                        >
                          <Check size={14} /> Approve & Publish
                        </button>
                        <button
                          onClick={() => handleRejectSubmission(sub.id, sub.placeName)}
                          className="admin-btn admin-btn-danger btn-sm"
                        >
                          <XCircle size={14} /> Reject
                        </button>
                      </div>
                    ) : (
                      <div className="sub-status-resolved">
                        <CheckCircle size={14} /> Resolved as {sub.status}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* TAB 4: CORRECTIONS */}
        {activeTab === 'corrections' && (
          <div className="admin-section">
            <div className="section-head-bar">
              <div>
                <h2>Suggested Updates & Corrections</h2>
                <p>Travelers reporting updated timings, entry tickets, or changed telephone numbers.</p>
              </div>
              <button onClick={refreshData} className="admin-btn admin-btn-outline btn-sm">
                <RefreshCw size={14} /> Refresh
              </button>
            </div>

            {corrections.length === 0 ? (
              <div className="admin-empty-card">
                <Edit3 size={40} />
                <h3>No Corrections Pending</h3>
                <p>Any updates submitted through "Suggest an Update" buttons will be tracked here with their MT-COR tracking IDs.</p>
              </div>
            ) : (
              <div className="submissions-grid">
                {corrections.map((cor) => (
                  <div key={cor.id} className={`submission-card ${cor.status}`}>
                    <div className="submission-top">
                      <div>
                        <span className="sub-ref-pill">{cor.refNumber || cor.id}</span>
                        <h3 className="sub-title">{cor.listingTitle || 'General Listing'}</h3>
                        <span className="sub-cat">Field: {cor.fieldToUpdate || 'General Correction'}</span>
                      </div>
                      <span className={`status-pill ${cor.status}`}>
                        {cor.status.toUpperCase()}
                      </span>
                    </div>

                    <div className="sub-details">
                      <p><strong>Proposed Correction:</strong> {cor.proposedCorrection}</p>
                      <p><strong>Submitted by:</strong> {cor.contributorName || 'Anonymous Traveler'} ({cor.contributorEmail || '—'})</p>
                      <p><strong>Date:</strong> {new Date(cor.createdAt).toLocaleDateString()}</p>
                    </div>

                    {cor.status === 'pending' ? (
                      <div className="submission-actions">
                        <button
                          onClick={() => handleApproveCorrection(cor.id, cor.refNumber)}
                          className="admin-btn admin-btn-primary btn-sm"
                        >
                          <Check size={14} /> Apply Correction
                        </button>
                        <button
                          onClick={() => handleRejectCorrection(cor.id, cor.refNumber)}
                          className="admin-btn admin-btn-danger btn-sm"
                        >
                          <XCircle size={14} /> Decline
                        </button>
                      </div>
                    ) : (
                      <div className="sub-status-resolved">
                        <CheckCircle size={14} /> Resolved as {cor.status}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* TAB 5: BUS ROUTES */}
        {activeTab === 'busRoutes' && (
          <div className="admin-section">
            <div className="section-head-bar">
              <div>
                <h2>City Bus Routes & Schedules</h2>
                <p>Public transit timetables connecting State Bank terminal, Surathkal, Ullal, and airport corridors.</p>
              </div>
            </div>

            <div className="admin-table-wrap">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Route #</th>
                    <th>Destination Name</th>
                    <th>Major Stops Via</th>
                    <th>First / Last Bus</th>
                    <th>Frequency</th>
                    <th>Fare</th>
                  </tr>
                </thead>
                <tbody>
                  {busRoutes.map((r) => (
                    <tr key={r.id}>
                      <td>
                        <strong className="table-route-num">{r.routeNumber}</strong>
                      </td>
                      <td>
                        <strong>{r.title}</strong>
                      </td>
                      <td>
                        <span className="table-stops-desc">{r.viaStops ? r.viaStops.join(' → ') : r.via}</span>
                      </td>
                      <td>{r.firstBus} – {r.lastBus}</td>
                      <td>{r.frequency}</td>
                      <td><strong>{r.fare}</strong></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 6: EVENTS */}
        {activeTab === 'events' && (
          <div className="admin-section">
            <div className="section-head-bar">
              <div>
                <h2>Mangalore Festivals & Cultural Events</h2>
                <p>Annual community celebrations, Dasara procession, Kambala races, and beach festivals.</p>
              </div>
            </div>

            <div className="submissions-grid">
              {events.map((ev) => (
                <div key={ev.id} className="submission-card approved">
                  <div className="submission-top">
                    <div>
                      <h3 className="sub-title">{ev.title}</h3>
                      <span className="sub-cat">{ev.dates || ev.date}</span>
                    </div>
                    <span className="status-pill published">Active</span>
                  </div>
                  <div className="sub-details">
                    <p><strong>Venue:</strong> {ev.venue || 'Various locations in Mangalore'}</p>
                    <p><strong>Category:</strong> {ev.category}</p>
                    <p className="sub-desc">{ev.description}</p>
                  </div>
                  <div className="sub-status-resolved">
                    <Link to={`/explore-mangalore/events/${ev.slug}`} className="admin-btn admin-btn-outline btn-sm">
                      <ExternalLink size={13} /> View Event Page
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 7: DESTINATIONS DISCOVERY */}
        {activeTab === 'destinations' && (
          <div className="admin-section">
            <div className="section-head-bar">
              <div>
                <h2>Destinations Discovery Management</h2>
                <p>Manage coastal, hill station, spiritual and heritage destinations across Coastal Karnataka & Western Ghats.</p>
              </div>
              <button onClick={() => setIsAddDestOpen(true)} className="admin-btn admin-btn-primary">
                <Plus size={16} /> Add Destination
              </button>
            </div>

            {/* Filter Bar */}
            <div className="admin-filters-bar">
              <div className="search-input-wrap">
                <Search size={16} className="search-icon" />
                <input
                  type="text"
                  placeholder="Search destination name, region, or slug..."
                  value={destSearchQuery}
                  onChange={(e) => setDestSearchQuery(e.target.value)}
                />
              </div>

              <div className="filter-select-wrap">
                <select
                  value={destCategoryFilter}
                  onChange={(e) => setDestCategoryFilter(e.target.value)}
                >
                  <option value="all">All Experiences ({destinationsList.length})</option>
                  <option value="Beaches">Beaches & Coastal</option>
                  <option value="Hill Stations">Hill Stations</option>
                  <option value="Nature">Nature & Wildlife</option>
                  <option value="Pilgrimage">Spiritual & Pilgrimage</option>
                  <option value="Heritage">Heritage & Culture</option>
                  <option value="Adventure">Adventure</option>
                </select>
              </div>
            </div>

            <div className="admin-table-wrap" style={{ marginBottom: '20px' }}>
              <div style={{ padding: '16px 18px', borderBottom: '1px solid #E2E8F0' }}>
                <h3 style={{ margin: 0, color: '#073B35', fontSize: '1rem' }}>Nearby Destinations CMS</h3>
                <p style={{ margin: '4px 0 0', color: '#64748B', fontSize: '12px' }}>
                  Manage destination content, verified travel details, licensed photography, attraction lists, SEO and publication status.
                </p>
              </div>
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Destination</th>
                    <th>Location</th>
                    <th>Distance</th>
                    <th>Photo review</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {nearbyDestinationsList.map((dest) => (
                    <tr key={dest.id}>
                      <td><strong>{dest.name}</strong></td>
                      <td>{dest.location || [dest.district, dest.state].filter(Boolean).join(', ') || 'Not provided'}</td>
                      <td>
                        {(dest.distanceFromMangaluru || dest.distance) && dest.distanceVerified
                          ? dest.distanceFromMangaluru || dest.distance
                          : 'Not verified'}
                      </td>
                      <td>{dest.imageReviewStatus || 'Review required'}</td>
                      <td>
                        <button
                          type="button"
                          className={`toggle-status-btn ${dest.published !== false ? 'active' : ''}`}
                          onClick={() => {
                            const next = dest.published === false
                            nearbyDestinationService.update(dest.slug, { published: next })
                            setNearbyDestinationsList(nearbyDestinationService.getAll())
                            showNotify(`${dest.name} ${next ? 'published' : 'unpublished'}`)
                          }}
                        >
                          {dest.published !== false ? 'Published' : 'Draft'}
                        </button>
                      </td>
                      <td>
                        <div className="nearby-admin-row-actions">
                          <button
                            type="button"
                            className="admin-btn admin-btn-outline"
                            onClick={() => {
                              setEditingNearbyDestination(dest)
                              setIsNearbyEditorOpen(true)
                            }}
                          >
                            <Edit3 size={14} /> Edit
                          </button>
                          <button
                            type="button"
                            className="admin-btn admin-btn-outline"
                            onClick={() => handleDeleteNearbyDestination(dest)}
                          >
                            <Trash2 size={14} /> Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                  {nearbyDestinationsList.length === 0 && (
                    <tr><td colSpan="6" className="table-empty">No nearby destinations yet.</td></tr>
                  )}
                </tbody>
              </table>
              <div className="nearby-admin-add-row">
                <button
                  type="button"
                  className="admin-btn admin-btn-primary"
                  onClick={() => {
                    setEditingNearbyDestination(null)
                    setIsNearbyEditorOpen(true)
                  }}
                >
                  <Plus size={15} /> Add Nearby Destination
                </button>
              </div>
            </div>

            {/* Destinations Table */}
            <div className="admin-table-wrap">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Destination</th>
                    <th>Category</th>
                    <th>Distance & Duration</th>
                    <th>Budget</th>
                    <th>Status</th>
                    <th>Featured</th>
                    <th style={{ textAlign: 'right' }}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredDestinationsList.length === 0 ? (
                    <tr>
                      <td colSpan="7" className="table-empty">
                        No destinations match your criteria.
                      </td>
                    </tr>
                  ) : (
                    filteredDestinationsList.map((dest) => (
                      <tr key={dest.id || dest.slug}>
                        <td>
                          <div className="table-place-cell">
                            <img
                              src={dest.image}
                              alt={dest.name}
                              className="table-thumb"
                            />
                            <div className="table-place-info">
                              <strong>{dest.name}</strong>
                              <span className="table-sub">{dest.subtitle || dest.region}</span>
                            </div>
                          </div>
                        </td>
                        <td>
                          <span className="category-pill">
                            {dest.category || (dest.experiences && dest.experiences[0]) || 'Coastal'}
                          </span>
                        </td>
                        <td>
                          <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
                            <span style={{ fontSize: '13px', fontWeight: 600, color: '#073B35' }}>
                              {dest.distanceFromMangalore}
                            </span>
                            <span style={{ fontSize: '11px', color: '#6B7280' }}>
                              {dest.duration}
                            </span>
                          </div>
                        </td>
                        <td>
                          <span className="price-tag">{dest.budgetTier || 'Mid-range'}</span>
                        </td>
                        <td>
                          <button
                            type="button"
                            onClick={() => handleToggleDestPublish(dest.slug)}
                            className={`toggle-status-btn ${dest.published ? 'active' : ''}`}
                            title={dest.published ? 'Click to unpublish' : 'Click to publish'}
                          >
                            {dest.published ? 'Published' : 'Draft'}
                          </button>
                        </td>
                        <td>
                          <button
                            type="button"
                            onClick={() => handleToggleDestFeatured(dest.slug)}
                            className={`toggle-featured-btn ${dest.featured ? 'is-featured' : ''}`}
                            style={{
                              background: dest.featured ? '#FFF8E6' : 'transparent',
                              border: '1px solid ' + (dest.featured ? '#D4AF55' : '#D1D5DB'),
                              borderRadius: '6px',
                              padding: '4px 8px',
                              cursor: 'pointer',
                              display: 'inline-flex',
                              alignItems: 'center',
                              gap: '4px',
                              fontSize: '12px',
                              color: dest.featured ? '#B8923A' : '#6B7280'
                            }}
                          >
                            <Star size={13} fill={dest.featured ? '#D4AF55' : 'none'} />
                            <span>{dest.featured ? 'Yes' : 'No'}</span>
                          </button>
                        </td>
                        <td>
                          <div className="table-actions" style={{ justifyContent: 'flex-end' }}>
                            <Link
                              to={`/destinations/${dest.slug}`}
                              target="_blank"
                              rel="noreferrer"
                              className="icon-action-btn view"
                              title="Preview Live Destination Page"
                            >
                              <Eye size={15} />
                            </Link>
                            <button
                              type="button"
                              onClick={() => handleDeleteDest(dest.slug, dest.name)}
                              className="icon-action-btn delete"
                              title="Delete destination"
                            >
                              <Trash2 size={15} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}
        {/* ── TAB: Travel Journal & Alerts Management ─────────── */}
        {activeTab === 'journal' && (
          <div className="admin-tab-pane">
            <div className="admin-pane-header">
              <div>
                <h2>Travel Journal & Editorial Moderation</h2>
                <p>Manage travel stories, published destination guides, and broadcast live alerts.</p>
              </div>

              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                <button
                  type="button"
                  className={`admin-btn ${journalSubTab === 'articles' ? 'admin-btn-primary' : 'admin-btn-outline'}`}
                  onClick={() => setJournalSubTab('articles')}
                >
                  <Newspaper size={15} />
                  <span>Stories & Guides ({journalArticles.length})</span>
                </button>
                <button
                  type="button"
                  className={`admin-btn ${journalSubTab === 'alerts' ? 'admin-btn-primary' : 'admin-btn-outline'}`}
                  onClick={() => setJournalSubTab('alerts')}
                >
                  <Radio size={15} />
                  <span>Broadcast Alerts ({journalAlerts.length})</span>
                </button>
                <button
                  type="button"
                  className={`admin-btn ${journalSubTab === 'events' ? 'admin-btn-primary' : 'admin-btn-outline'}`}
                  onClick={() => setJournalSubTab('events')}
                >
                  <Calendar size={15} />
                  <span>Events ({journalEvents.length})</span>
                </button>
                <button
                  type="button"
                  className={`admin-btn ${journalSubTab === 'moderation' ? 'admin-btn-primary' : 'admin-btn-outline'}`}
                  onClick={() => setJournalSubTab('moderation')}
                >
                  <ShieldCheck size={15} />
                  <span>Moderation ({journalReviews.length + journalPosts.length})</span>
                </button>
                <button
                  type="button"
                  className={`admin-btn ${journalSubTab === 'transport' ? 'admin-btn-primary' : 'admin-btn-outline'}`}
                  onClick={() => setJournalSubTab('transport')}
                >
                  <Bus size={15} />
                  <span>Transport CMS</span>
                </button>
                <button
                  type="button"
                  className={`admin-btn ${journalSubTab === 'hero' ? 'admin-btn-primary' : 'admin-btn-outline'}`}
                  onClick={() => setJournalSubTab('hero')}
                >
                  <Sparkles size={15} />
                  <span>Hero Config</span>
                </button>
                <button
                  type="button"
                  className={`admin-btn ${journalSubTab === 'topics' ? 'admin-btn-primary' : 'admin-btn-outline'}`}
                  onClick={() => setJournalSubTab('topics')}
                >
                  <Compass size={15} />
                  <span>Topics ({journalTopics.length})</span>
                </button>
              </div>
            </div>

            {/* Content Integrity & Missing-Image Audit Summary Strip */}
            <div
              className="admin-table-card"
              style={{
                padding: '14px 18px',
                marginBottom: '18px',
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '12px',
                background: '#F8FBF8',
                borderLeft: '4px solid #073B35'
              }}
            >
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '18px', fontSize: '13px', color: '#1F2937' }}>
                <strong style={{ color: '#062C26' }}>Content Integrity Audit:</strong>
                <span>
                  <strong style={{ color: '#073B35' }}>Published:</strong> {journalAuditReport.publishedArticles}/{journalAuditReport.totalArticles}
                </span>
                <span>
                  <strong style={{ color: journalAuditReport.unverifiedOrDraftArticles.length > 0 ? '#92400E' : '#166534' }}>
                    Draft / Unverified Claims:
                  </strong>{' '}
                  {journalAuditReport.unverifiedOrDraftArticles.length}
                </span>
                <span>
                  <strong style={{ color: journalAuditReport.missingImages.length > 0 ? '#B91C1C' : '#166534' }}>
                    Missing Images:
                  </strong>{' '}
                  {journalAuditReport.missingImages.length}
                </span>
                <span>
                  <strong>Expired Alerts Archived:</strong> {journalAuditReport.expiredAlerts.length}
                </span>
                <span>
                  <strong style={{ color: (journalAuditReport.pendingReviews.length + journalAuditReport.pendingPosts.length) > 0 ? '#92400E' : '#166534' }}>
                    Pending Moderation:
                  </strong>{' '}
                  {journalAuditReport.pendingReviews.length} reviews, {journalAuditReport.pendingPosts.length} posts
                </span>
              </div>
              <button
                type="button"
                className="admin-btn admin-btn-outline"
                onClick={() => setJournalAuditReport(travelJournalService.getJournalAuditReport())}
              >
                <RefreshCw size={13} />
                <span>Refresh Audit</span>
              </button>
            </div>

            {journalSubTab === 'articles' && (
              <div className="admin-table-card">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '14px 18px', borderBottom: '1px solid #E5E7EB', gap: '12px', flexWrap: 'wrap' }}>
                  <div>
                    <strong style={{ color: '#073B35', fontSize: '15px' }}>All Travel Guides & Journal Articles</strong>
                    <div style={{ fontSize: '12px', color: '#6B7280' }}>
                      Edit full guide sections, quick info, FAQs, image attribution, SEO metadata & publish status.
                    </div>
                  </div>
                  <button
                    type="button"
                    className="admin-btn admin-btn-primary"
                    onClick={() => {
                      setEditingJournalArticle(null)
                      setIsJournalEditorOpen(true)
                    }}
                  >
                    <Plus size={15} />
                    <span>New Guide / Article</span>
                  </button>
                </div>
                <table className="admin-table">
                  <thead>
                    <tr>
                      <th>Article Title</th>
                      <th>Category</th>
                      <th>Status</th>
                      <th>Author</th>
                      <th>Date</th>
                      <th>Views / Likes</th>
                      <th style={{ textAlign: 'right' }}>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {journalArticles.map((art) => (
                      <tr key={art.id}>
                        <td>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                            <img
                              src={art.image || art.heroImage}
                              alt=""
                              style={{ width: '40px', height: '40px', borderRadius: '6px', objectFit: 'cover' }}
                            />
                            <div>
                              <strong>{art.title || art.name}</strong>
                              <div style={{ fontSize: '12px', color: '#6B7280' }}>slug: {art.slug}</div>
                            </div>
                          </div>
                        </td>
                        <td>
                          <span className="cat-badge">{art.categoryTitle || art.category}</span>
                        </td>
                        <td>
                          <span
                            className="cat-badge"
                            style={{
                              background: (art.status || 'published') === 'draft' ? '#FEF3C7' : '#DCFCE7',
                              color: (art.status || 'published') === 'draft' ? '#92400E' : '#166534'
                            }}
                          >
                            {(art.status || 'published') === 'draft' ? 'Draft' : 'Published'}
                            {art.verified ? ' • Verified' : ''}
                          </span>
                        </td>
                        <td>{typeof art.author === 'object' && art.author !== null ? art.author.name : (art.author || 'Editorial')}</td>
                        <td>{art.updatedDate || art.date || 'Recent'}</td>
                        <td>
                          <span style={{ fontSize: '13px', fontWeight: 600, color: '#073B35' }}>
                            {art.views || '1.2k'} views • {art.likes || 0} likes
                          </span>
                        </td>
                        <td>
                          <div className="table-actions" style={{ justifyContent: 'flex-end' }}>
                            <button
                              type="button"
                              onClick={() => handleToggleArticlePublish(art)}
                              className="admin-btn admin-btn-outline"
                              style={{ padding: '4px 8px', fontSize: '12px' }}
                              title={(art.status || 'published') === 'draft' ? 'Publish Article' : 'Move to Draft'}
                            >
                              {(art.status || 'published') === 'draft' ? 'Publish' : 'Set Draft'}
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                setEditingJournalArticle(art)
                                setIsJournalEditorOpen(true)
                              }}
                              className="icon-action-btn edit"
                              title="Edit Guide Content & SEO"
                            >
                              <Edit3 size={15} />
                            </button>
                            <Link
                              to={`/travel-journal/article/${art.slug}`}
                              target="_blank"
                              rel="noreferrer"
                              className="icon-action-btn view"
                              title="View Article"
                            >
                              <Eye size={15} />
                            </Link>
                            <button
                              type="button"
                              onClick={() => handleDeleteJournalArticle(art.slug, art.title || art.name)}
                              className="icon-action-btn delete"
                              title="Delete article"
                            >
                              <Trash2 size={15} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {journalSubTab === 'alerts' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                {/* Broadcast Form */}
                <div className="admin-table-card" style={{ padding: '24px' }}>
                  <h3 style={{ fontSize: '16px', fontWeight: 700, color: '#052B26', marginBottom: '14px' }}>
                    Broadcast Urgent Travel Advisory or Alert
                  </h3>
                  <form onSubmit={handleCreateAlert} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '12px' }}>
                      <div>
                        <label style={{ fontSize: '12px', fontWeight: 600, color: '#4B5563', display: 'block', marginBottom: '4px' }}>
                          Alert Headline *
                        </label>
                        <input
                          type="text"
                          required
                          placeholder="e.g. Shiradi Ghat Road Work Ongoing"
                          value={newAlertForm.title}
                          onChange={(e) => setNewAlertForm({ ...newAlertForm, title: e.target.value })}
                          style={{ width: '100%', padding: '8px 12px', border: '1px solid #D1D5DB', borderRadius: '6px' }}
                        />
                      </div>
                      <div>
                        <label style={{ fontSize: '12px', fontWeight: 600, color: '#4B5563', display: 'block', marginBottom: '4px' }}>
                          Location / Corridor *
                        </label>
                        <input
                          type="text"
                          required
                          placeholder="e.g. NH 75 Shiradi Ghat"
                          value={newAlertForm.location}
                          onChange={(e) => setNewAlertForm({ ...newAlertForm, location: e.target.value })}
                          style={{ width: '100%', padding: '8px 12px', border: '1px solid #D1D5DB', borderRadius: '6px' }}
                        />
                      </div>
                      <div>
                        <label style={{ fontSize: '12px', fontWeight: 600, color: '#4B5563', display: 'block', marginBottom: '4px' }}>
                          Status Badge
                        </label>
                        <select
                          value={newAlertForm.status}
                          onChange={(e) => setNewAlertForm({ ...newAlertForm, status: e.target.value })}
                          style={{ width: '100%', padding: '8px 12px', border: '1px solid #D1D5DB', borderRadius: '6px' }}
                        >
                          <option value="Update">Update</option>
                          <option value="Advisory">Advisory</option>
                          <option value="Reopened">Reopened</option>
                          <option value="Monsoon">Monsoon Alert</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label style={{ fontSize: '12px', fontWeight: 600, color: '#4B5563', display: 'block', marginBottom: '4px' }}>
                        Advisory Details & Notice *
                      </label>
                      <textarea
                        rows="2"
                        required
                        placeholder="Explain the detour, timings, or safety precautions for tourists..."
                        value={newAlertForm.description}
                        onChange={(e) => setNewAlertForm({ ...newAlertForm, description: e.target.value })}
                        style={{ width: '100%', padding: '8px 12px', border: '1px solid #D1D5DB', borderRadius: '6px' }}
                      />
                    </div>

                    <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                      <button type="submit" className="admin-btn admin-btn-primary">
                        <Radio size={15} />
                        <span>Publish Live Alert</span>
                      </button>
                    </div>
                  </form>
                </div>

                {/* Live Alerts Stream */}
                <div className="admin-table-card">
                  <table className="admin-table">
                    <thead>
                      <tr>
                        <th>Status</th>
                        <th>Alert Headline</th>
                        <th>Location</th>
                        <th>Source Agency</th>
                        <th>Date</th>
                        <th style={{ textAlign: 'right' }}>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {journalAlerts.map((alt) => (
                        <tr key={alt.id}>
                          <td>
                            <span className="status-badge live">{alt.status}</span>
                          </td>
                          <td>
                            <strong>{alt.title}</strong>
                            <div style={{ fontSize: '12px', color: '#6B7280', maxWidth: '380px' }}>
                              {alt.description}
                            </div>
                          </td>
                          <td>{alt.location}</td>
                          <td>{alt.source}</td>
                          <td>{alt.timestamp || alt.effectiveFrom || 'Active'}</td>
                          <td>
                            <div className="table-actions" style={{ justifyContent: 'flex-end' }}>
                              <button
                                type="button"
                                onClick={() => handleDeleteAlert(alt.id)}
                                className="icon-action-btn delete"
                                title="Delete alert"
                              >
                                <Trash2 size={15} />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {journalSubTab === 'events' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                {/* Add Event Form */}
                <div className="admin-table-card" style={{ padding: '24px' }}>
                  <h3 style={{ fontSize: '16px', fontWeight: 700, color: '#052B26', marginBottom: '14px' }}>
                    {editingJournalEventId ? 'Edit Event or Festival' : 'Add Event or Festival'}
                  </h3>
                  <form onSubmit={handleCreateJournalEvent} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '12px' }}>
                      <div>
                        <label style={{ fontSize: '12px', fontWeight: 600, color: '#4B5563', display: 'block', marginBottom: '4px' }}>
                          Event Name *
                        </label>
                        <input
                          type="text"
                          required
                          placeholder="e.g. Mangalore Dasara 2026"
                          value={newEventForm.title}
                          onChange={(e) => setNewEventForm({ ...newEventForm, title: e.target.value })}
                          style={{ width: '100%', padding: '8px 12px', border: '1px solid #D1D5DB', borderRadius: '6px' }}
                        />
                      </div>
                      <div>
                        <label style={{ fontSize: '12px', fontWeight: 600, color: '#4B5563', display: 'block', marginBottom: '4px' }}>
                          Annual / Seasonal Period
                        </label>
                        <input
                          type="text"
                          placeholder="e.g. September – October (annual)"
                          value={newEventForm.season}
                          onChange={(e) => setNewEventForm({ ...newEventForm, season: e.target.value })}
                          style={{ width: '100%', padding: '8px 12px', border: '1px solid #D1D5DB', borderRadius: '6px' }}
                        />
                      </div>
                      <div>
                        <label style={{ fontSize: '12px', fontWeight: 600, color: '#4B5563', display: 'block', marginBottom: '4px' }}>
                          Location / Venue *
                        </label>
                        <input
                          type="text"
                          required
                          placeholder="e.g. Kudroli Gokarnanatheshwara Temple"
                          value={newEventForm.location}
                          onChange={(e) => setNewEventForm({ ...newEventForm, location: e.target.value })}
                          style={{ width: '100%', padding: '8px 12px', border: '1px solid #D1D5DB', borderRadius: '6px' }}
                        />
                      </div>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '12px' }}>
                      <div>
                        <label style={{ fontSize: '12px', fontWeight: 600, color: '#4B5563', display: 'block', marginBottom: '4px' }}>
                          Category
                        </label>
                        <select
                          value={newEventForm.category}
                          onChange={(e) => setNewEventForm({ ...newEventForm, category: e.target.value })}
                          style={{ width: '100%', padding: '8px 12px', border: '1px solid #D1D5DB', borderRadius: '6px' }}
                        >
                          <option value="Cultural Events">Cultural Events</option>
                          <option value="Kambala">Kambala</option>
                          <option value="Temple Festivals">Temple Festivals</option>
                          <option value="Church Festivals">Church Festivals</option>
                          <option value="Traditional Sport">Traditional Sport</option>
                          <option value="Beach Festival">Beach Festival</option>
                          <option value="Religious Festivals">Religious Festivals</option>
                          <option value="Food Festival">Food Festival</option>
                          <option value="Food & Music">Food & Music</option>
                        </select>
                      </div>
                      <div>
                        <label style={{ fontSize: '12px', fontWeight: 600, color: '#4B5563', display: 'block', marginBottom: '4px' }}>
                          Badge Label
                        </label>
                        <input
                          type="text"
                          placeholder="e.g. Confirmed 2026"
                          value={newEventForm.badge}
                          onChange={(e) => setNewEventForm({ ...newEventForm, badge: e.target.value })}
                          style={{ width: '100%', padding: '8px 12px', border: '1px solid #D1D5DB', borderRadius: '6px' }}
                        />
                      </div>
                      <div>
                        <label style={{ fontSize: '12px', fontWeight: 600, color: '#4B5563', display: 'block', marginBottom: '4px' }}>
                          Banner Image URL
                        </label>
                        <input
                          type="text"
                          placeholder="https://... or upload in Media Library"
                          value={newEventForm.image}
                          onChange={(e) => setNewEventForm({ ...newEventForm, image: e.target.value })}
                          style={{ width: '100%', padding: '8px 12px', border: '1px solid #D1D5DB', borderRadius: '6px' }}
                        />
                      </div>
                    </div>

                    <div>
                      <label style={{ fontSize: '12px', fontWeight: 600, color: '#4B5563', display: 'block', marginBottom: '4px' }}>
                        Event Description & Visitor Guidance *
                      </label>
                      <textarea
                        rows="2"
                        required
                        placeholder="Brief overview of the festival, processions, timings, or cultural significance..."
                        value={newEventForm.description}
                        onChange={(e) => setNewEventForm({ ...newEventForm, description: e.target.value })}
                        style={{ width: '100%', padding: '8px 12px', border: '1px solid #D1D5DB', borderRadius: '6px' }}
                      />
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: '12px' }}>
                      {[
                        { key: 'eventStatus', label: 'Schedule type', options: [['annual', 'Annual'], ['seasonal', 'Seasonal'], ['one-time', 'One-time']] },
                        { key: 'dateStatus', label: 'Date confirmation', options: [['confirmed', 'Confirmed'], ['tentative', 'Tentative'], ['seasonal', 'Seasonal only'], ['awaiting', 'Awaiting announcement']] },
                        { key: 'status', label: 'Publication status', options: [['draft', 'Draft'], ['published', 'Published']] },
                      ].map((field) => (
                        <label key={field.key} style={{ fontSize: '12px', fontWeight: 600, color: '#4B5563' }}>
                          <span style={{ display: 'block', marginBottom: '4px' }}>{field.label}</span>
                          <select
                            value={newEventForm[field.key]}
                            onChange={(e) => setNewEventForm((current) => ({ ...current, [field.key]: e.target.value }))}
                            style={{ width: '100%', padding: '8px 12px', border: '1px solid #D1D5DB', borderRadius: '6px' }}
                          >
                            {field.options.map(([value, label]) => <option key={value} value={value}>{label}</option>)}
                          </select>
                        </label>
                      ))}
                      {JOURNAL_EVENT_INPUTS
                        .filter((field) => !['title', 'category', 'badge', 'location', 'season', 'image'].includes(field.key))
                        .map((field) => (
                          <label key={field.key} style={{ fontSize: '12px', fontWeight: 600, color: '#4B5563' }}>
                            <span style={{ display: 'block', marginBottom: '4px' }}>{field.label}</span>
                            <input
                              type={field.type || 'text'}
                              required={field.key === 'startDate' && newEventForm.dateStatus === 'confirmed'}
                              step={field.type === 'number' ? 'any' : undefined}
                              value={newEventForm[field.key] ?? ''}
                              onChange={(e) => setNewEventForm((current) => ({ ...current, [field.key]: e.target.value }))}
                              style={{ width: '100%', padding: '8px 12px', border: '1px solid #D1D5DB', borderRadius: '6px' }}
                            />
                          </label>
                        ))}
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '12px' }}>
                      {JOURNAL_EVENT_TEXTAREAS.filter((field) => field.key !== 'description').map((field) => (
                        <label key={field.key} style={{ fontSize: '12px', fontWeight: 600, color: '#4B5563' }}>
                          <span style={{ display: 'block', marginBottom: '4px' }}>{field.label}</span>
                          <textarea
                            rows={field.key === 'about' ? 4 : 3}
                            value={newEventForm[field.key]}
                            onChange={(e) => setNewEventForm((current) => ({ ...current, [field.key]: e.target.value }))}
                            style={{ width: '100%', padding: '8px 12px', border: '1px solid #D1D5DB', borderRadius: '6px', resize: 'vertical' }}
                          />
                        </label>
                      ))}
                    </div>

                    <p style={{ margin: 0, color: '#6B7280', fontSize: '12px' }}>
                      Exact dates are calendar-eligible only when marked confirmed. Published photographs need alt text, attribution, source, and license details.
                    </p>

                    <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                      {newEventForm.image && (
                        <button
                          type="button"
                          className="admin-btn admin-btn-outline"
                          onClick={() => setNewEventForm((current) => ({
                            ...current,
                            image: '',
                            imageAlt: '',
                            imageSource: '',
                            imageSourceUrl: '',
                            imageLicense: '',
                            imageLicenseUrl: '',
                            imageAttribution: '',
                          }))}
                        >
                          Remove Photograph
                        </button>
                      )}
                      {editingJournalEventId && (
                        <button
                          type="button"
                          className="admin-btn admin-btn-outline"
                          onClick={handleCancelJournalEventEdit}
                          style={{ marginRight: '8px' }}
                        >
                          Cancel
                        </button>
                      )}
                      <button type="submit" className="admin-btn admin-btn-primary">
                        {editingJournalEventId ? <Save size={15} /> : <Plus size={15} />}
                        <span>{editingJournalEventId ? 'Save Event Changes' : 'Save Event'}</span>
                      </button>
                    </div>
                  </form>
                </div>

                {/* Managed Events */}
                <div className="admin-table-card">
                  <table className="admin-table">
                    <thead>
                      <tr>
                        <th>Event</th>
                        <th>Dates / Season</th>
                        <th>Location</th>
                        <th>Category</th>
                        <th>Status</th>
                        <th style={{ textAlign: 'right' }}>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {journalEvents.map((evt) => (
                        <tr key={evt.id}>
                          <td>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                              {evt.image ? (
                                <img
                                  src={evt.image}
                                  alt=""
                                  style={{ width: '44px', height: '44px', borderRadius: '6px', objectFit: 'cover' }}
                                />
                              ) : (
                                <span aria-hidden="true" style={{ width: '44px', height: '44px', borderRadius: '6px', background: '#E8EDE5' }} />
                              )}
                              <div>
                                <strong>{evt.title}</strong>
                                <div style={{ fontSize: '12px', color: '#6B7280' }}>
                                  slug: {evt.slug || evt.id}
                                </div>
                              </div>
                            </div>
                          </td>
                          <td>
                            <span style={{ fontSize: '13px', fontWeight: 600, color: '#073B35' }}>
                              {evt.startDate
                                ? `${evt.startDate}${evt.endDate ? ` – ${evt.endDate}` : ''}`
                                : evt.seasonalPeriod || evt.season || evt.dates || 'Awaiting announcement'}
                            </span>
                            <div style={{ fontSize: '11px', color: '#6B7280' }}>{evt.dateStatus || 'seasonal / unconfirmed'}</div>
                          </td>
                          <td>{evt.location}</td>
                          <td>
                            <span className="cat-badge">{evt.category}</span>
                          </td>
                          <td>
                            <span className={`status-badge ${evt.status === 'draft' ? 'pending' : 'live'}`}>
                              {evt.status || 'published'}
                            </span>
                          </td>
                          <td>
                            <div className="table-actions" style={{ justifyContent: 'flex-end' }}>
                              <Link
                                to={`/travel-journal/events/${evt.slug || evt.id}`}
                                target="_blank"
                                rel="noreferrer"
                                className="icon-action-btn view"
                                title="View Event Page"
                              >
                                <Eye size={15} />
                              </Link>
                              <button
                                type="button"
                                onClick={() => handleEditJournalEvent(evt)}
                                className="icon-action-btn"
                                title="Edit event"
                              >
                                <Edit3 size={15} />
                              </button>
                              <button
                                type="button"
                                onClick={() => handleDeleteJournalEvent(evt.id, evt.title)}
                                className="icon-action-btn delete"
                                title="Delete event"
                              >
                                <Trash2 size={15} />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {journalSubTab === 'hero' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                <div className="admin-table-card" style={{ padding: '24px' }}>
                  <h3 style={{ fontSize: '16px', fontWeight: 700, color: '#052B26', marginBottom: '6px' }}>
                    Travel Journal Hero & Banner Configuration
                  </h3>
                  <p style={{ fontSize: '13px', color: '#6B7280', marginBottom: '20px' }}>
                    Control the public headline, subtitle, search placeholder, and primary hero background photograph for the Travel Journal.
                  </p>

                  <form onSubmit={handleSaveJournalHero} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '14px' }}>
                      <div>
                        <label style={{ fontSize: '12px', fontWeight: 600, color: '#4B5563', display: 'block', marginBottom: '4px' }}>
                          Eyebrow Tagline
                        </label>
                        <input
                          type="text"
                          value={journalHeroForm.eyebrow}
                          onChange={(e) => setJournalHeroForm({ ...journalHeroForm, eyebrow: e.target.value })}
                          style={{ width: '100%', padding: '8px 12px', border: '1px solid #D1D5DB', borderRadius: '6px' }}
                        />
                      </div>
                      <div>
                        <label style={{ fontSize: '12px', fontWeight: 600, color: '#4B5563', display: 'block', marginBottom: '4px' }}>
                          Main Headline *
                        </label>
                        <input
                          type="text"
                          required
                          value={journalHeroForm.title}
                          onChange={(e) => setJournalHeroForm({ ...journalHeroForm, title: e.target.value })}
                          style={{ width: '100%', padding: '8px 12px', border: '1px solid #D1D5DB', borderRadius: '6px' }}
                        />
                      </div>
                    </div>

                    <div>
                      <label style={{ fontSize: '12px', fontWeight: 600, color: '#4B5563', display: 'block', marginBottom: '4px' }}>
                        Subtitle / Editorial Statement *
                      </label>
                      <textarea
                        rows="2"
                        required
                        value={journalHeroForm.subtitle}
                        onChange={(e) => setJournalHeroForm({ ...journalHeroForm, subtitle: e.target.value })}
                        style={{ width: '100%', padding: '8px 12px', border: '1px solid #D1D5DB', borderRadius: '6px' }}
                      />
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px' }}>
                      <div>
                        <label style={{ fontSize: '12px', fontWeight: 600, color: '#4B5563', display: 'block', marginBottom: '4px' }}>
                          Search Bar Placeholder
                        </label>
                        <input
                          type="text"
                          value={journalHeroForm.searchPlaceholder}
                          onChange={(e) => setJournalHeroForm({ ...journalHeroForm, searchPlaceholder: e.target.value })}
                          style={{ width: '100%', padding: '8px 12px', border: '1px solid #D1D5DB', borderRadius: '6px' }}
                        />
                      </div>
                      <div>
                        <label style={{ fontSize: '12px', fontWeight: 600, color: '#4B5563', display: 'block', marginBottom: '4px' }}>
                          Hero Background Image URL (Optional custom override)
                        </label>
                        <input
                          type="text"
                          placeholder="Defaults to clean Coastal Lighthouse photograph if empty"
                          value={journalHeroForm.bgImage || ''}
                          onChange={(e) => setJournalHeroForm({ ...journalHeroForm, bgImage: e.target.value })}
                          style={{ width: '100%', padding: '8px 12px', border: '1px solid #D1D5DB', borderRadius: '6px' }}
                        />
                      </div>
                    </div>

                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '10px' }}>
                      <span style={{ fontSize: '12px', color: '#6B7280' }}>
                        Changes take effect immediately across all client sessions.
                      </span>
                      <button type="submit" className="admin-btn admin-btn-primary">
                        <Check size={16} />
                        <span>Save Hero Configuration</span>
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            )}

            {journalSubTab === 'topics' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                {editingTopic && (
                  <div className="admin-table-card" style={{ padding: '20px' }}>
                    <h3 style={{ fontSize: '15px', fontWeight: 700, color: '#052B26', marginBottom: '12px' }}>
                      Edit Topic: {editingTopic.title}
                    </h3>
                    <form
                      onSubmit={(e) => {
                        e.preventDefault()
                        const updated = travelJournalService.adminSaveTopic(editingTopic)
                        setJournalTopics(updated)
                        setEditingTopic(null)
                        showNotify('Topic updated successfully!')
                      }}
                      style={{ display: 'grid', gridTemplateColumns: '1fr 1.5fr 100px auto', gap: '12px', alignItems: 'end' }}
                    >
                      <div>
                        <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, marginBottom: '4px' }}>Topic Name</label>
                        <input
                          type="text"
                          value={editingTopic.title || ''}
                          onChange={(e) => setEditingTopic({ ...editingTopic, title: e.target.value })}
                          style={{ width: '100%', padding: '8px 10px', border: '1px solid #D1D5DB', borderRadius: '6px' }}
                          required
                        />
                      </div>
                      <div>
                        <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, marginBottom: '4px' }}>Thumbnail Image URL</label>
                        <input
                          type="text"
                          value={editingTopic.image || ''}
                          onChange={(e) => setEditingTopic({ ...editingTopic, image: e.target.value })}
                          style={{ width: '100%', padding: '8px 10px', border: '1px solid #D1D5DB', borderRadius: '6px' }}
                        />
                      </div>
                      <div>
                        <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, marginBottom: '4px' }}>Order</label>
                        <input
                          type="number"
                          value={editingTopic.order ?? 1}
                          onChange={(e) => setEditingTopic({ ...editingTopic, order: Number(e.target.value) })}
                          style={{ width: '100%', padding: '8px 10px', border: '1px solid #D1D5DB', borderRadius: '6px' }}
                        />
                      </div>
                      <div style={{ display: 'flex', gap: '8px' }}>
                        <button type="submit" className="admin-btn admin-btn-primary">Save</button>
                        <button type="button" className="admin-btn admin-btn-outline" onClick={() => setEditingTopic(null)}>Cancel</button>
                      </div>
                    </form>
                  </div>
                )}

                <div className="admin-table-card">
                  <table className="admin-table">
                    <thead>
                      <tr>
                        <th>Thumbnail</th>
                        <th>Topic Title</th>
                        <th>Slug</th>
                        <th>Status</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {journalTopics.map((topic, idx) => (
                        <tr key={topic.id}>
                          <td>
                            <img
                              src={topic.image}
                              alt={topic.title}
                              style={{ width: '40px', height: '40px', borderRadius: '6px', objectFit: 'cover' }}
                            />
                          </td>
                          <td><strong>{topic.title}</strong></td>
                          <td><code>{topic.slug}</code></td>
                          <td>
                            <span className={`status-badge ${topic.visible !== false ? 'status-approved' : 'status-pending'}`}>
                              {topic.visible !== false ? 'Visible' : 'Hidden'}
                            </span>
                          </td>
                          <td style={{ display: 'flex', gap: '8px' }}>
                            <button
                              type="button"
                              className="admin-btn admin-btn-outline"
                              onClick={() => setEditingTopic({ ...topic, order: topic.order ?? idx + 1 })}
                            >
                              Edit
                            </button>
                            <button
                              type="button"
                              className="admin-btn admin-btn-outline"
                              onClick={() => {
                                const updated = travelJournalService.adminToggleTopicVisibility(topic.id)
                                setJournalTopics(updated)
                                showNotify(`Topic "${topic.title}" visibility updated`)
                              }}
                            >
                              {topic.visible !== false ? 'Hide' : 'Show'}
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {journalSubTab === 'moderation' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                <div className="admin-table-card">
                  <div style={{ padding: '14px 18px', borderBottom: '1px solid #E5E7EB' }}>
                    <strong style={{ color: '#073B35', fontSize: '15px' }}>
                      Traveller Reviews Moderation Queue ({journalReviews.length})
                    </strong>
                    <div style={{ fontSize: '12px', color: '#6B7280' }}>
                      Only approved reviews display publicly. Mark &ldquo;Approve &amp; Verify&rdquo; after confirming authenticity.
                    </div>
                  </div>
                  {journalReviews.length > 0 ? (
                    <table className="admin-table">
                      <thead>
                        <tr>
                          <th>Place</th>
                          <th>Reviewer &amp; Excerpt</th>
                          <th>Status</th>
                          <th style={{ textAlign: 'right' }}>Moderation Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {journalReviews.map((rev) => (
                          <tr key={rev.id}>
                            <td>
                              <strong>{rev.placeName}</strong>
                              <div style={{ fontSize: '12px', color: '#6B7280' }}>
                                {rev.rating || 5}/5 • {rev.location}
                              </div>
                            </td>
                            <td style={{ maxWidth: '340px' }}>
                              <div style={{ fontSize: '13px', fontWeight: 600 }}>{rev.author}</div>
                              <div style={{ fontSize: '12px', color: '#4B5563' }}>{rev.comment || rev.quote}</div>
                            </td>
                            <td>
                              <span className={`status-badge ${(rev.status || 'pending') === 'approved' ? 'status-approved' : 'status-pending'}`}>
                                {rev.status || 'pending'}{rev.isVerified ? ' • Verified' : ''}
                              </span>
                            </td>
                            <td>
                              <div className="table-actions" style={{ justifyContent: 'flex-end' }}>
                                <button
                                  type="button"
                                  className="admin-btn admin-btn-primary"
                                  style={{ padding: '5px 10px', fontSize: '12px' }}
                                  onClick={() => handleModerateReview(rev.id, 'approved', true)}
                                >
                                  Approve &amp; Verify
                                </button>
                                <button
                                  type="button"
                                  className="admin-btn admin-btn-outline"
                                  style={{ padding: '5px 10px', fontSize: '12px' }}
                                  onClick={() => handleModerateReview(rev.id, 'pending', false)}
                                >
                                  Unpublish
                                </button>
                                <button
                                  type="button"
                                  className="icon-action-btn delete"
                                  title="Delete review"
                                  onClick={() => handleDeleteJournalReview(rev.id)}
                                >
                                  <Trash2 size={15} />
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  ) : (
                    <div style={{ padding: '24px', textAlign: 'center', color: '#6B7280', fontSize: '14px' }}>
                      No submitted traveller reviews yet. Real guest reviews submitted from Travel Journal appear here for moderation.
                    </div>
                  )}
                </div>

                <div className="admin-table-card">
                  <div style={{ padding: '14px 18px', borderBottom: '1px solid #E5E7EB' }}>
                    <strong style={{ color: '#073B35', fontSize: '15px' }}>
                      Community Posts Moderation Queue ({journalPosts.length})
                    </strong>
                  </div>
                  <table className="admin-table">
                    <thead>
                      <tr>
                        <th>Contributor</th>
                        <th>Caption &amp; Location</th>
                        <th>Status</th>
                        <th style={{ textAlign: 'right' }}>Moderation Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {journalPosts.map((post) => (
                        <tr key={post.id}>
                          <td>
                            <strong>{post.author?.name || 'Contributor'}</strong>
                            <div style={{ fontSize: '12px', color: '#6B7280' }}>{post.postType || 'story'}</div>
                          </td>
                          <td style={{ maxWidth: '340px' }}>
                            <div style={{ fontSize: '13px', color: '#1F2937' }}>{post.caption}</div>
                            <div style={{ fontSize: '12px', color: '#6B7280' }}>{post.location}</div>
                          </td>
                          <td>
                            <span className={`status-badge ${(post.status || 'approved') === 'approved' ? 'status-approved' : 'status-pending'}`}>
                              {post.status || 'approved'}{post.author?.verified ? ' • Verified' : ''}
                            </span>
                          </td>
                          <td>
                            <div className="table-actions" style={{ justifyContent: 'flex-end' }}>
                              <button
                                type="button"
                                className="admin-btn admin-btn-primary"
                                style={{ padding: '5px 10px', fontSize: '12px' }}
                                onClick={() => handleModeratePost(post.id, 'approved', true)}
                              >
                                Approve &amp; Verify
                              </button>
                              <button
                                type="button"
                                className="admin-btn admin-btn-outline"
                                style={{ padding: '5px 10px', fontSize: '12px' }}
                                onClick={() => handleModeratePost(post.id, 'pending', false)}
                              >
                                Hold
                              </button>
                              <button
                                type="button"
                                className="icon-action-btn delete"
                                title="Delete post"
                                onClick={() => handleDeleteJournalPost(post.id)}
                              >
                                <Trash2 size={15} />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {journalSubTab === 'transport' && transportHubForm && (
              <div className="admin-table-card" style={{ padding: '24px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px', marginBottom: '16px' }}>
                  <div>
                    <h3 style={{ margin: 0, fontSize: '16px', color: '#073B35' }}>
                      Mangalore Transport Information Centre CMS
                    </h3>
                    <p style={{ margin: '4px 0 0', fontSize: '13px', color: '#6B7280' }}>
                      Update verification dates and official corridor notes across Roadways, Railways, Airways &amp; Waterways.
                    </p>
                  </div>
                  <Link to="/travel-journal/transport" target="_blank" rel="noreferrer" className="admin-btn admin-btn-outline">
                    <ExternalLink size={14} />
                    <span>Open Public Transport Hub</span>
                  </Link>
                </div>

                <form
                  onSubmit={(e) => {
                    e.preventDefault()
                    const saved = travelJournalService.adminSaveTransportData(transportHubForm)
                    setTransportHubForm(saved)
                    showNotify('Transport Information Centre metadata saved!')
                  }}
                  style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '16px' }}
                >
                  <div>
                    <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, marginBottom: '4px' }}>
                      Roadways Last Verified
                    </label>
                    <input
                      type="text"
                      value={transportHubForm.roadways?.lastVerified || ''}
                      onChange={(e) => setTransportHubForm({
                        ...transportHubForm,
                        roadways: { ...transportHubForm.roadways, lastVerified: e.target.value }
                      })}
                      style={{ width: '100%', padding: '8px 10px', border: '1px solid #D1D5DB', borderRadius: '6px' }}
                    />
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, marginBottom: '4px' }}>
                      Airways (IXE) Last Verified
                    </label>
                    <input
                      type="text"
                      value={transportHubForm.airways?.lastVerified || ''}
                      onChange={(e) => setTransportHubForm({
                        ...transportHubForm,
                        airways: { ...transportHubForm.airways, lastVerified: e.target.value }
                      })}
                      style={{ width: '100%', padding: '8px 10px', border: '1px solid #D1D5DB', borderRadius: '6px' }}
                    />
                  </div>
                  <div style={{ gridColumn: '1 / -1' }}>
                    <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, marginBottom: '4px' }}>
                      Railways Official Schedule Notice
                    </label>
                    <textarea
                      rows={2}
                      value={transportHubForm.railways?.scheduleNotice || ''}
                      onChange={(e) => setTransportHubForm({
                        ...transportHubForm,
                        railways: { ...transportHubForm.railways, scheduleNotice: e.target.value }
                      })}
                      style={{ width: '100%', padding: '8px 10px', border: '1px solid #D1D5DB', borderRadius: '6px' }}
                    />
                  </div>
                  <div style={{ gridColumn: '1 / -1' }}>
                    <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, marginBottom: '4px' }}>
                      Waterways Port &amp; Ferry Clarity Notice
                    </label>
                    <textarea
                      rows={2}
                      value={transportHubForm.waterways?.clarityNotice || ''}
                      onChange={(e) => setTransportHubForm({
                        ...transportHubForm,
                        waterways: { ...transportHubForm.waterways, clarityNotice: e.target.value }
                      })}
                      style={{ width: '100%', padding: '8px 10px', border: '1px solid #D1D5DB', borderRadius: '6px' }}
                    />
                  </div>
                  <div>
                    <button type="submit" className="admin-btn admin-btn-primary">
                      <Save size={15} />
                      <span>Save Transport Info</span>
                    </button>
                  </div>
                </form>
              </div>
            )}
          </div>
        )}
        {/* ── TAB: Enquiries & Customer Leads ──────────────────── */}
        {activeTab === 'enquiries' && (
          <div className="admin-tab-pane">
            <div className="admin-pane-header">
              <div>
                <h2>Customer Enquiries & Booking Leads</h2>
                <p>Track direct booking requests, customized trip enquiries, and contact messages in real-time.</p>
              </div>

              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                <button
                  type="button"
                  className="admin-btn admin-btn-outline"
                  onClick={handleExportLeadsCSV}
                >
                  <Download size={14} />
                  <span>Export Leads CSV</span>
                </button>
                <button
                  type="button"
                  className={`admin-btn ${enquiryFilter === 'all' ? 'admin-btn-primary' : 'admin-btn-outline'}`}
                  onClick={() => setEnquiryFilter('all')}
                >
                  All Leads ({enquiriesList.length})
                </button>
                <button
                  type="button"
                  className={`admin-btn ${enquiryFilter === 'contact' ? 'admin-btn-primary' : 'admin-btn-outline'}`}
                  onClick={() => setEnquiryFilter('contact')}
                >
                  Contact Form ({enquiriesList.filter(e => e.sourceType === 'Contact Form').length})
                </button>
                <button
                  type="button"
                  className={`admin-btn ${enquiryFilter === 'package' ? 'admin-btn-primary' : 'admin-btn-outline'}`}
                  onClick={() => setEnquiryFilter('package')}
                >
                  Package Bookings ({enquiriesList.filter(e => e.sourceType === 'Package Booking').length})
                </button>
                <button
                  type="button"
                  className={`admin-btn ${enquiryFilter === 'custom' ? 'admin-btn-primary' : 'admin-btn-outline'}`}
                  onClick={() => setEnquiryFilter('custom')}
                >
                  Custom Trips ({enquiriesList.filter(e => e.sourceType === 'Custom Itinerary').length})
                </button>
              </div>
            </div>

            <div className="admin-table-card">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Ref ID / Source</th>
                    <th>Customer Details</th>
                    <th>Service / Destination</th>
                    <th>Travel Dates</th>
                    <th>Travellers & Budget</th>
                    <th>Status</th>
                    <th>Notes / Message</th>
                    <th style={{ textAlign: 'right' }}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {enquiriesList
                    .filter(e => {
                      if (enquiryFilter === 'contact') return e.sourceType === 'Contact Form'
                      if (enquiryFilter === 'package') return e.sourceType === 'Package Booking'
                      if (enquiryFilter === 'custom') return e.sourceType === 'Custom Itinerary'
                      return true
                    })
                    .map((enq) => (
                      <tr key={enq.id}>
                        <td>
                          <strong>{enq.id}</strong>
                          <div style={{ fontSize: '11px', color: '#6B7280', textTransform: 'uppercase' }}>
                            {enq.sourceType}
                          </div>
                        </td>
                        <td>
                          <strong>{enq.customerName}</strong>
                          <div style={{ fontSize: '12px', color: '#4B5563' }}>{enq.customerPhone}</div>
                          <div style={{ fontSize: '12px', color: '#6B7280' }}>{enq.customerEmail}</div>
                        </td>
                        <td>
                          <strong>{enq.serviceRequested}</strong>
                          <div style={{ fontSize: '12px', color: '#073B35', fontWeight: 600 }}>
                            {enq.targetDestination}
                          </div>
                        </td>
                        <td>
                          <span style={{ fontSize: '13px' }}>{enq.travelDate}</span>
                        </td>
                        <td>
                          <div style={{ fontSize: '12px' }}>{enq.travellers || '2 Adults'}</div>
                          <div style={{ fontSize: '12px', color: '#B8923A', fontWeight: 600 }}>{enq.budget || 'Flexible'}</div>
                        </td>
                        <td>
                          <select
                            className={`lead-status-dropdown ${(enq.status || 'New').toLowerCase()}`}
                            value={enq.status || 'New'}
                            onChange={(e) => handleUpdateLeadStatus(enq.id, e.target.value)}
                          >
                            <option value="New">New</option>
                            <option value="Contacted">Contacted</option>
                            <option value="Quoted">Quoted</option>
                            <option value="Booked">Booked</option>
                            <option value="Closed">Closed</option>
                          </select>
                        </td>
                        <td>
                          <div style={{ fontSize: '12px', color: '#4B5563', maxWidth: '240px', lineHeight: '1.4' }}>
                            {enq.message || 'Standard travel enquiry.'}
                          </div>
                        </td>
                        <td>
                          <div className="table-actions" style={{ justifyContent: 'flex-end', gap: '6px' }}>
                            <a
                              href={`https://wa.me/${(enq.customerPhone || '').replace(/[^0-9]/g, '')}?text=${encodeURIComponent(`Hello ${enq.customerName}, this is MangaloreTravells following up on your enquiry (${enq.id}) for ${enq.targetDestination}. How can we assist with your travel dates?`)}`}
                              target="_blank"
                              rel="noreferrer"
                              className="lead-whatsapp-btn"
                              title="Chat directly on WhatsApp"
                            >
                              <MessageSquare size={13} />
                              <span>WhatsApp</span>
                            </a>
                            <button
                              type="button"
                              onClick={() => handleDeleteEnquiry(enq.id)}
                              className="icon-action-btn delete"
                              title="Delete record"
                            >
                              <Trash2 size={15} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* ── TAB: Users & Accounts Management ─────────────────── */}
        {activeTab === 'users' && (() => {
          const saveUsers = (next) => {
            setUsersList(next)
            try { localStorage.setItem('mt_admin_users_v1', JSON.stringify(next)) } catch {}
          }
          const filteredUsers = usersList.filter((u) => {
            const matchesRole = userRoleFilter === 'all' || u.role === userRoleFilter
            const q = userSearch.trim().toLowerCase()
            const matchesQuery = !q || u.name.toLowerCase().includes(q) || u.email.toLowerCase().includes(q) || (u.location || '').toLowerCase().includes(q)
            return matchesRole && matchesQuery
          })
          return (
            <div className="admin-tab-pane">
              <div className="admin-pane-header">
                <div>
                  <h2>User &amp; Community Account Management</h2>
                  <p>Manage registered travelers, verified local contributors, and administrator access roles.</p>
                </div>
                <button
                  type="button"
                  className="admin-btn admin-btn-primary"
                  onClick={() => setIsAddUserOpen((prev) => !prev)}
                >
                  <UserPlus size={16} />
                  <span>{isAddUserOpen ? 'Close Form' : 'Add User'}</span>
                </button>
              </div>

              <div className="admin-overview-grid" style={{ marginBottom: '20px', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))' }}>
                <div className="admin-stat-card">
                  <div className="stat-card-icon" style={{ background: '#E8EDE5', color: '#073B35' }}><Users size={22} /></div>
                  <div className="stat-card-info">
                    <span className="stat-label">Total Accounts</span>
                    <span className="stat-value">{usersList.length}</span>
                  </div>
                </div>
                <div className="admin-stat-card">
                  <div className="stat-card-icon" style={{ background: '#FEF3C7', color: '#B45309' }}><ShieldCheck size={22} /></div>
                  <div className="stat-card-info">
                    <span className="stat-label">Verified Members</span>
                    <span className="stat-value">{usersList.filter((u) => u.verified).length}</span>
                  </div>
                </div>
                <div className="admin-stat-card">
                  <div className="stat-card-icon" style={{ background: '#DCFCE7', color: '#15803D' }}><CheckCircle size={22} /></div>
                  <div className="stat-card-info">
                    <span className="stat-label">Active Accounts</span>
                    <span className="stat-value">{usersList.filter((u) => u.status === 'Active').length}</span>
                  </div>
                </div>
              </div>

              {isAddUserOpen && (
                <form
                  className="settings-card"
                  style={{ marginBottom: '20px', padding: '18px' }}
                  onSubmit={(e) => {
                    e.preventDefault()
                    if (!newUserForm.name.trim() || !newUserForm.email.trim()) return
                    const created = {
                      id: `u-${Date.now()}`,
                      name: newUserForm.name.trim(),
                      email: newUserForm.email.trim(),
                      role: newUserForm.role,
                      status: 'Active',
                      verified: newUserForm.role !== 'Traveler',
                      location: newUserForm.location.trim() || 'Mangaluru, DK',
                      joinedAt: new Date().toISOString().slice(0, 10),
                    }
                    saveUsers([created, ...usersList])
                    setNewUserForm({ name: '', email: '', role: 'Traveler', location: 'Mangaluru, DK' })
                    setIsAddUserOpen(false)
                    showNotify(`Added user "${created.name}"`)
                  }}
                >
                  <div className="modal-form-row">
                    <div className="modal-form-group">
                      <label>Full Name *</label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Karthik Bhat"
                        value={newUserForm.name}
                        onChange={(e) => setNewUserForm({ ...newUserForm, name: e.target.value })}
                      />
                    </div>
                    <div className="modal-form-group">
                      <label>Email Address *</label>
                      <input
                        type="email"
                        required
                        placeholder="karthik@example.com"
                        value={newUserForm.email}
                        onChange={(e) => setNewUserForm({ ...newUserForm, email: e.target.value })}
                      />
                    </div>
                  </div>
                  <div className="modal-form-row">
                    <div className="modal-form-group">
                      <label>Role</label>
                      <select
                        value={newUserForm.role}
                        onChange={(e) => setNewUserForm({ ...newUserForm, role: e.target.value })}
                      >
                        <option value="Traveler">Traveler</option>
                        <option value="Contributor">Contributor</option>
                        <option value="Admin">Admin</option>
                      </select>
                    </div>
                    <div className="modal-form-group">
                      <label>Location</label>
                      <input
                        type="text"
                        placeholder="Mangaluru, DK"
                        value={newUserForm.location}
                        onChange={(e) => setNewUserForm({ ...newUserForm, location: e.target.value })}
                      />
                    </div>
                  </div>
                  <div className="modal-actions" style={{ justifyContent: 'flex-end', marginTop: '8px' }}>
                    <button type="submit" className="admin-btn admin-btn-primary">Create User</button>
                  </div>
                </form>
              )}

              <div className="admin-toolbar" style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', marginBottom: '16px' }}>
                <div className="admin-search-box" style={{ flex: '1 1 260px' }}>
                  <Search size={16} />
                  <input
                    type="text"
                    placeholder="Search users by name, email, or location..."
                    value={userSearch}
                    onChange={(e) => setUserSearch(e.target.value)}
                  />
                </div>
                <select
                  className="admin-filter-select"
                  value={userRoleFilter}
                  onChange={(e) => setUserRoleFilter(e.target.value)}
                >
                  <option value="all">All Roles</option>
                  <option value="Admin">Admin</option>
                  <option value="Contributor">Contributor</option>
                  <option value="Traveler">Traveler</option>
                </select>
              </div>

              <div className="admin-table-wrap">
                <table className="admin-table">
                  <thead>
                    <tr>
                      <th>User</th>
                      <th>Role</th>
                      <th>Location</th>
                      <th>Status</th>
                      <th>Verified</th>
                      <th>Joined</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredUsers.map((u) => (
                      <tr key={u.id}>
                        <td>
                          <div style={{ fontWeight: 600, color: '#073B35' }}>{u.name}</div>
                          <div style={{ fontSize: '0.78rem', color: '#64748B' }}>{u.email}</div>
                        </td>
                        <td>
                          <select
                            className="admin-filter-select"
                            value={u.role}
                            onChange={(e) => {
                              const next = usersList.map((item) => item.id === u.id ? { ...item, role: e.target.value } : item)
                              saveUsers(next)
                              showNotify(`Updated ${u.name} role to ${e.target.value}`)
                            }}
                          >
                            <option value="Traveler">Traveler</option>
                            <option value="Contributor">Contributor</option>
                            <option value="Admin">Admin</option>
                          </select>
                        </td>
                        <td>{u.location || 'Mangaluru, DK'}</td>
                        <td>
                          <button
                            type="button"
                            className={`status-pill ${u.status === 'Active' ? 'status-active' : 'status-inactive'}`}
                            onClick={() => {
                              const nextStatus = u.status === 'Active' ? 'Suspended' : 'Active'
                              saveUsers(usersList.map((item) => item.id === u.id ? { ...item, status: nextStatus } : item))
                              showNotify(`${u.name} marked ${nextStatus}`)
                            }}
                          >
                            {u.status}
                          </button>
                        </td>
                        <td>
                          <button
                            type="button"
                            className="admin-btn admin-btn-outline"
                            style={{ padding: '4px 10px', fontSize: '0.78rem' }}
                            onClick={() => {
                              saveUsers(usersList.map((item) => item.id === u.id ? { ...item, verified: !item.verified } : item))
                            }}
                          >
                            {u.verified ? 'Verified' : 'Verify'}
                          </button>
                        </td>
                        <td>{u.joinedAt}</td>
                        <td>
                          <button
                            type="button"
                            className="action-icon-btn danger"
                            title="Delete user"
                            onClick={() => {
                              saveUsers(usersList.filter((item) => item.id !== u.id))
                              showNotify(`Removed user "${u.name}"`)
                            }}
                          >
                            <Trash2 size={15} />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )
        })()}

        {/* ── TAB: Site Settings & Master Backup ─────────────────── */}
        {activeTab === 'settings' && (
          <div className="admin-tab-pane">
            <div className="admin-pane-header">
              <div>
                <h2>Site Branding, Global Contact & System Backup</h2>
                <p>Configure company details, quote hotline numbers, hero titles, and manage full offline database backups.</p>
              </div>
              <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                <button
                  type="button"
                  className="admin-btn admin-btn-outline"
                  onClick={handleExportFullBackup}
                >
                  <Download size={15} />
                  <span>Export Master Backup (JSON)</span>
                </button>
                <label className="admin-btn admin-btn-primary" style={{ cursor: 'pointer', margin: 0 }}>
                  <UploadCloud size={15} />
                  <span>Restore Backup</span>
                  <input
                    type="file"
                    accept=".json"
                    onChange={handleRestoreBackup}
                    style={{ display: 'none' }}
                  />
                </label>
              </div>
            </div>

            <div className="settings-grid-layout">
              {/* Branding & Contact Settings Form */}
              <div className="settings-card">
                <div className="settings-card-header">
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                    <Globe size={18} color="#073B35" />
                    <h3 style={{ margin: 0, fontSize: '1.05rem', color: '#073B35' }}>Company & Contact Details</h3>
                  </div>
                  <p style={{ margin: 0, fontSize: '0.8rem', color: '#64748B' }}>
                    Changes saved here automatically update the header, footer, booking forms, and WhatsApp links.
                  </p>
                </div>

                <form onSubmit={handleSaveSiteSettings} className="admin-modal-form" style={{ padding: 0 }}>
                  <div className="modal-form-row">
                    <div className="modal-form-group">
                      <label>Company Brand Name</label>
                      <input
                        type="text"
                        value={siteSettings.companyName}
                        onChange={(e) => setSiteSettings({ ...siteSettings, companyName: e.target.value })}
                      />
                    </div>
                    <div className="modal-form-group">
                      <label>Primary Phone / Hotline</label>
                      <input
                        type="text"
                        value={siteSettings.phone}
                        onChange={(e) => setSiteSettings({ ...siteSettings, phone: e.target.value })}
                      />
                    </div>
                  </div>

                  <div className="modal-form-row">
                    <div className="modal-form-group">
                      <label>WhatsApp Booking Hotline</label>
                      <input
                        type="text"
                        value={siteSettings.whatsappNumber}
                        onChange={(e) => setSiteSettings({ ...siteSettings, whatsappNumber: e.target.value })}
                      />
                    </div>
                    <div className="modal-form-group">
                      <label>Support Email Address</label>
                      <input
                        type="email"
                        value={siteSettings.email}
                        onChange={(e) => setSiteSettings({ ...siteSettings, email: e.target.value })}
                      />
                    </div>
                  </div>

                  <div className="modal-form-group">
                    <label>Headquarters / Physical Office Address</label>
                    <input
                      type="text"
                      value={siteSettings.address}
                      onChange={(e) => setSiteSettings({ ...siteSettings, address: e.target.value })}
                    />
                  </div>

                  <div className="modal-form-group">
                    <label>Operating Hours & Chauffeur Dispatch Schedule</label>
                    <input
                      type="text"
                      value={siteSettings.operatingHours}
                      onChange={(e) => setSiteSettings({ ...siteSettings, operatingHours: e.target.value })}
                    />
                  </div>

                  <button type="submit" className="admin-btn admin-btn-primary" style={{ marginTop: '12px', width: '100%' }}>
                    <Save size={15} />
                    <span>Save Contact & Branding Settings</span>
                  </button>
                </form>
              </div>

              {/* Hero Headline & Marketing Trust Signals */}
              <div className="settings-card">
                <div className="settings-card-header">
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                    <Sparkles size={18} color="#D4AF55" />
                    <h3 style={{ margin: 0, fontSize: '1.05rem', color: '#073B35' }}>Hero Headlines & Social Proof Counters</h3>
                  </div>
                  <p style={{ margin: 0, fontSize: '0.8rem', color: '#64748B' }}>
                    Customize the prominent promotional copy and traveler trust statistics displayed on homepage and packages.
                  </p>
                </div>

                <form onSubmit={handleSaveSiteSettings} className="admin-modal-form" style={{ padding: 0 }}>
                  <div className="modal-form-group">
                    <label>Hero Primary Headline</label>
                    <input
                      type="text"
                      value={siteSettings.heroHeadline}
                      onChange={(e) => setSiteSettings({ ...siteSettings, heroHeadline: e.target.value })}
                    />
                  </div>

                  <div className="modal-form-group">
                    <label>Hero Subtitle / Value Proposition</label>
                    <textarea
                      rows="3"
                      value={siteSettings.heroSubtitle}
                      onChange={(e) => setSiteSettings({ ...siteSettings, heroSubtitle: e.target.value })}
                    />
                  </div>

                  <div className="modal-form-row">
                    <div className="modal-form-group">
                      <label>Happy Travellers Count</label>
                      <input
                        type="text"
                        value={siteSettings.statHappyTravellers}
                        onChange={(e) => setSiteSettings({ ...siteSettings, statHappyTravellers: e.target.value })}
                      />
                    </div>
                    <div className="modal-form-group">
                      <label>Average Rating</label>
                      <input
                        type="text"
                        value={siteSettings.statAverageRating}
                        onChange={(e) => setSiteSettings({ ...siteSettings, statAverageRating: e.target.value })}
                      />
                    </div>
                  </div>

                  <div className="modal-form-row">
                    <div className="modal-form-group">
                      <label>Verified Reviews</label>
                      <input
                        type="text"
                        value={siteSettings.statVerifiedReviews}
                        onChange={(e) => setSiteSettings({ ...siteSettings, statVerifiedReviews: e.target.value })}
                      />
                    </div>
                    <div className="modal-form-group">
                      <label>Local Chauffeurs / Drivers</label>
                      <input
                        type="text"
                        value={siteSettings.statLocalDrivers}
                        onChange={(e) => setSiteSettings({ ...siteSettings, statLocalDrivers: e.target.value })}
                      />
                    </div>
                  </div>

                  <button type="submit" className="admin-btn admin-btn-primary" style={{ marginTop: '12px', width: '100%' }}>
                    <Save size={15} />
                    <span>Update Hero & Trust Signals</span>
                  </button>
                </form>
              </div>

              {/* Card 3: Explore Mangalore Hero & Popular Search CMS */}
              <div className="settings-card">
                <div className="settings-card-header">
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                    <Compass size={18} color="#073B35" />
                    <h3 style={{ margin: 0, fontSize: '1.05rem', color: '#073B35' }}>Explore Mangalore Hero &amp; Search</h3>
                  </div>
                  <p style={{ margin: 0, fontSize: '0.8rem', color: '#64748B' }}>
                    Edit the Explore Mangalore hero eyebrow, title, headline, description, and popular search chips.
                  </p>
                </div>

                <form
                  onSubmit={(e) => {
                    e.preventDefault()
                    const chips = (exploreCms.popularChipsText || '')
                      .split(',')
                      .map((c) => c.trim())
                      .filter(Boolean)
                    const payload = { ...exploreCms, popularChips: chips }
                    try {
                      localStorage.setItem('mt_explore_cms_v1', JSON.stringify(payload))
                    } catch {}
                    showNotify('Explore Mangalore CMS settings saved!')
                  }}
                  className="admin-modal-form"
                  style={{ padding: 0 }}
                >
                  <div className="modal-form-group">
                    <label>Explore Hero Eyebrow</label>
                    <input
                      type="text"
                      value={exploreCms.heroEyebrow}
                      onChange={(e) => setExploreCms({ ...exploreCms, heroEyebrow: e.target.value })}
                    />
                  </div>
                  <div className="modal-form-group">
                    <label>Explore Hero Title</label>
                    <input
                      type="text"
                      value={exploreCms.heroTitle}
                      onChange={(e) => setExploreCms({ ...exploreCms, heroTitle: e.target.value })}
                    />
                  </div>
                  <div className="modal-form-group">
                    <label>Explore Hero Subtitle</label>
                    <input
                      type="text"
                      value={exploreCms.heroHeadline}
                      onChange={(e) => setExploreCms({ ...exploreCms, heroHeadline: e.target.value })}
                    />
                  </div>
                  <div className="modal-form-group">
                    <label>Custom Hero Description (leave blank for live listing count)</label>
                    <textarea
                      rows="2"
                      value={exploreCms.heroDesc}
                      onChange={(e) => setExploreCms({ ...exploreCms, heroDesc: e.target.value })}
                    />
                  </div>
                  <div className="modal-form-group">
                    <label>Popular Search Chips (comma-separated)</label>
                    <input
                      type="text"
                      value={exploreCms.popularChipsText || (Array.isArray(exploreCms.popularChips) ? exploreCms.popularChips.join(', ') : '')}
                      onChange={(e) => setExploreCms({ ...exploreCms, popularChipsText: e.target.value })}
                    />
                  </div>
                  <button type="submit" className="admin-btn admin-btn-primary" style={{ marginTop: '12px', width: '100%' }}>
                    <Save size={15} />
                    <span>Save Explore Mangalore CMS</span>
                  </button>
                </form>
              </div>
            </div>
          </div>
        )}

        {/* ── TAB: Media Library & Image Manager ─────────────────── */}
        {activeTab === 'media' && (
          <div className="admin-tab-pane">
            <div className="admin-pane-header">
              <div>
                <h2>Media Library & Image Manager</h2>
                <p>Upload high-resolution photography, manage image alt tags, and replace public website visuals without editing code.</p>
              </div>

              <button
                type="button"
                className="admin-btn admin-btn-primary"
                onClick={() => setIsMediaUploadOpen(true)}
              >
                <UploadCloud size={16} />
                <span>Upload New Image</span>
              </button>
            </div>

            {/* Quick In-Place Image Replacer */}
            <div className="admin-table-card" style={{ padding: '20px', marginBottom: '24px' }}>
              <h3 style={{ fontSize: '15px', fontWeight: 700, color: '#052B26', marginBottom: '10px' }}>
                Quick In-Place Image Replacement
              </h3>
              <p style={{ fontSize: '13px', color: '#6B7280', marginBottom: '14px' }}>
                Select any destination, attraction, or article to instantly swap its featured image with a new photo URL or uploaded media.
              </p>
              <div style={{ display: 'grid', gridTemplateColumns: '160px 1fr 1fr auto', gap: '12px', alignItems: 'flex-end' }}>
                <div>
                  <label style={{ fontSize: '12px', fontWeight: 600, color: '#4B5563', display: 'block', marginBottom: '4px' }}>
                    Entity Type
                  </label>
                  <select
                    value={imageReplaceTarget.type}
                    onChange={(e) => setImageReplaceTarget({ ...imageReplaceTarget, type: e.target.value, id: '' })}
                    style={{ width: '100%', padding: '8px 10px', border: '1px solid #D1D5DB', borderRadius: '6px' }}
                  >
                    <option value="destination">Destination</option>
                    <option value="listing">Attraction / Place</option>
                    <option value="journal">Journal Guide</option>
                    <option value="journal-hero">Journal Hero Banner</option>
                    <option value="journal-event">Journal 2026 Event</option>
                  </select>
                </div>

                <div>
                  <label style={{ fontSize: '12px', fontWeight: 600, color: '#4B5563', display: 'block', marginBottom: '4px' }}>
                    Select Target
                  </label>
                  <select
                    value={imageReplaceTarget.id}
                    onChange={(e) => setImageReplaceTarget({ ...imageReplaceTarget, id: e.target.value })}
                    style={{ width: '100%', padding: '8px 10px', border: '1px solid #D1D5DB', borderRadius: '6px' }}
                  >
                    <option value="">-- Choose entity to update --</option>
                    {imageReplaceTarget.type === 'destination' &&
                      destinationsList.map(d => <option key={d.slug} value={d.slug}>{d.name}</option>)
                    }
                    {imageReplaceTarget.type === 'listing' &&
                      listings.map(l => <option key={l.slug} value={l.slug}>{l.name}</option>)
                    }
                    {imageReplaceTarget.type === 'journal' &&
                      journalArticles.map(a => <option key={a.slug} value={a.slug}>{a.title}</option>)
                    }
                    {imageReplaceTarget.type === 'journal-hero' && (
                      <option value="hero">Travel Journal Main Hero Background</option>
                    )}
                    {imageReplaceTarget.type === 'journal-event' &&
                      journalEvents.map(e => <option key={e.id} value={e.id}>{e.title}</option>)
                    }
                  </select>
                </div>

                <div>
                  <label style={{ fontSize: '12px', fontWeight: 600, color: '#4B5563', display: 'block', marginBottom: '4px' }}>
                    New Image URL / Data
                  </label>
                  <input
                    type="text"
                    placeholder="https://... or select from below"
                    value={imageReplaceTarget.newUrl}
                    onChange={(e) => setImageReplaceTarget({ ...imageReplaceTarget, newUrl: e.target.value })}
                    style={{ width: '100%', padding: '8px 10px', border: '1px solid #D1D5DB', borderRadius: '6px' }}
                  />
                </div>

                <button
                  type="button"
                  className="admin-btn admin-btn-primary"
                  onClick={() => {
                    handleApplyImageReplacement(imageReplaceTarget.type, imageReplaceTarget.id, imageReplaceTarget.newUrl)
                    setImageReplaceTarget({ type: 'destination', id: '', newUrl: '' })
                  }}
                  disabled={!imageReplaceTarget.id || !imageReplaceTarget.newUrl}
                >
                  <span>Apply Photo</span>
                </button>
              </div>
            </div>

            {/* Media Gallery Grid */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: '20px' }}>
              {mediaLibrary.map((item) => (
                <div
                  key={item.id}
                  style={{
                    background: '#FFFFFF',
                    border: '1px solid #E8EDE5',
                    borderRadius: '12px',
                    overflow: 'hidden',
                    boxShadow: '0 2px 8px rgba(0,0,0,0.04)',
                    display: 'flex',
                    flexDirection: 'column'
                  }}
                >
                  <div style={{ height: '160px', background: '#E2E8F0', position: 'relative' }}>
                    <img
                      src={item.url}
                      alt={item.altText || item.name}
                      style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                    />
                    <span
                      style={{
                        position: 'absolute',
                        bottom: '8px',
                        left: '8px',
                        background: 'rgba(5, 43, 38, 0.85)',
                        color: '#FFFFFF',
                        fontSize: '11px',
                        fontWeight: 600,
                        padding: '2px 8px',
                        borderRadius: '6px',
                        textTransform: 'uppercase'
                      }}
                    >
                      {item.category}
                    </span>
                  </div>

                  <div style={{ padding: '14px', flex: 1, display: 'flex', flexDirection: 'column' }}>
                    <strong style={{ fontSize: '14px', color: '#052B26', marginBottom: '4px' }}>
                      {item.name}
                    </strong>
                    <p style={{ fontSize: '12px', color: '#6B7280', margin: '0 0 12px 0', lineHeight: '1.4', flex: 1 }}>
                      {item.caption || item.altText}
                    </p>

                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderTop: '1px solid #F1F5F9', paddingTop: '10px' }}>
                      <button
                        type="button"
                        onClick={() => {
                          if (navigator.clipboard) {
                            navigator.clipboard.writeText(item.url)
                            showNotify('Image URL copied to clipboard!')
                          }
                          setImageReplaceTarget(prev => ({ ...prev, newUrl: item.url }))
                        }}
                        style={{
                          background: '#F7F5EF',
                          border: '1px solid #E2E8F0',
                          padding: '4px 10px',
                          borderRadius: '6px',
                          fontSize: '11px',
                          fontWeight: 600,
                          cursor: 'pointer',
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '4px',
                          color: '#073B35'
                        }}
                      >
                        <Copy size={12} />
                        <span>Use / Copy URL</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => handleDeleteMedia(item.id)}
                        className="icon-action-btn delete"
                        title="Delete image"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>

      {/* ── MODAL: Add New Listing ──────────────────────────────── */}
      {isAddListingOpen && (
        <div className="admin-modal-backdrop" onClick={() => setIsAddListingOpen(false)}>
          <div className="admin-modal" onClick={(e) => e.stopPropagation()}>
            <div className="admin-modal-head">
              <h3>Create New Directory Listing</h3>
              <button onClick={() => setIsAddListingOpen(false)} className="modal-close-btn">
                <XCircle size={20} />
              </button>
            </div>

            <form onSubmit={handleCreateListing} className="admin-modal-form">
              <div className="modal-form-group">
                <label>Place Name *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Tannirbhavi Tree Park"
                  value={newListingForm.name}
                  onChange={(e) => setNewListingForm({ ...newListingForm, name: e.target.value })}
                />
              </div>

              <div className="modal-form-row">
                <div className="modal-form-group">
                  <label>Tourism Category *</label>
                  <select
                    value={newListingForm.category}
                    onChange={(e) => setNewListingForm({ ...newListingForm, category: e.target.value })}
                  >
                    {categories.map((c) => (
                      <option key={c.slug} value={c.slug}>{c.title}</option>
                    ))}
                  </select>
                </div>
                <div className="modal-form-group">
                  <label>Locality / Neighborhood *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Panambur / Lalbagh"
                    value={newListingForm.locality}
                    onChange={(e) => setNewListingForm({ ...newListingForm, locality: e.target.value })}
                  />
                </div>
              </div>

              <div className="modal-form-group">
                <label>Full Address</label>
                <input
                  type="text"
                  placeholder="e.g. Kasba Bengre, Mangalore, Karnataka 575010"
                  value={newListingForm.address}
                  onChange={(e) => setNewListingForm({ ...newListingForm, address: e.target.value })}
                />
              </div>

              <div className="modal-form-row">
                <div className="modal-form-group">
                  <label>Price Level / Entry Fee</label>
                  <input
                    type="text"
                    placeholder="e.g. Free or ₹20 per adult"
                    value={newListingForm.priceLevel}
                    onChange={(e) => setNewListingForm({ ...newListingForm, priceLevel: e.target.value })}
                  />
                </div>
                <div className="modal-form-group">
                  <label>Opening Timings</label>
                  <input
                    type="text"
                    placeholder="e.g. 06:00 AM – 07:00 PM"
                    value={newListingForm.timings}
                    onChange={(e) => setNewListingForm({ ...newListingForm, timings: e.target.value })}
                  />
                </div>
              </div>

              <div className="modal-form-group">
                <label>Description & Highlights</label>
                <textarea
                  rows="3"
                  placeholder="Provide an overview of the place, historical significance, or visitor instructions..."
                  value={newListingForm.description}
                  onChange={(e) => setNewListingForm({ ...newListingForm, description: e.target.value })}
                />
              </div>

              <div className="modal-form-group">
                <label>Key Facilities (comma separated)</label>
                <input
                  type="text"
                  placeholder="Parking, Restrooms, Drinking Water, Wheelchair Accessible"
                  value={newListingForm.facilities}
                  onChange={(e) => setNewListingForm({ ...newListingForm, facilities: e.target.value })}
                />
              </div>

              <div className="modal-actions">
                <button
                  type="button"
                  onClick={() => setIsAddListingOpen(false)}
                  className="admin-btn admin-btn-outline"
                >
                  Cancel
                </button>
                <button type="submit" className="admin-btn admin-btn-primary">
                  Publish Place
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ── MODAL: Edit Existing Explore Listing (All Fields) ── */}
      {editingExploreListing && (
        <div className="admin-modal-backdrop" onClick={() => setEditingExploreListing(null)}>
          <div className="admin-modal" style={{ maxWidth: '720px', maxHeight: '90vh', overflowY: 'auto' }} onClick={(e) => e.stopPropagation()}>
            <div className="admin-modal-head">
              <h3>Edit Listing — {editingExploreListing.name}</h3>
              <button onClick={() => setEditingExploreListing(null)} className="modal-close-btn">
                <XCircle size={20} />
              </button>
            </div>

            <form onSubmit={handleSaveEditedListing} className="admin-modal-form">
              <div className="modal-form-row">
                <div className="modal-form-group">
                  <label>Place Name *</label>
                  <input
                    type="text"
                    required
                    value={editingExploreListing.name || ''}
                    onChange={(e) => setEditingExploreListing({ ...editingExploreListing, name: e.target.value })}
                  />
                </div>
                <div className="modal-form-group">
                  <label>Locality</label>
                  <input
                    type="text"
                    value={editingExploreListing.locality || ''}
                    onChange={(e) => setEditingExploreListing({ ...editingExploreListing, locality: e.target.value })}
                  />
                </div>
              </div>

              <div className="modal-form-row">
                <div className="modal-form-group">
                  <label>Street Address</label>
                  <input
                    type="text"
                    value={editingExploreListing.address || ''}
                    onChange={(e) => setEditingExploreListing({ ...editingExploreListing, address: e.target.value })}
                  />
                </div>
                <div className="modal-form-group">
                  <label>Official Contact</label>
                  <input
                    type="text"
                    value={editingExploreListing.phone || ''}
                    onChange={(e) => setEditingExploreListing({ ...editingExploreListing, phone: e.target.value, contact: e.target.value })}
                  />
                </div>
              </div>

              <div className="modal-form-row">
                <div className="modal-form-group">
                  <label>Official Website</label>
                  <input
                    type="url"
                    value={editingExploreListing.website || ''}
                    onChange={(e) => setEditingExploreListing({ ...editingExploreListing, website: e.target.value })}
                  />
                </div>
                <div className="modal-form-group">
                  <label>Last Verified</label>
                  <input
                    type="date"
                    value={editingExploreListing.lastVerified || ''}
                    onChange={(e) => setEditingExploreListing({ ...editingExploreListing, lastVerified: e.target.value })}
                  />
                </div>
              </div>

              <div className="modal-form-row">
                <div className="modal-form-group">
                  <label>Opening Hours</label>
                  <input
                    type="text"
                    placeholder="Verified hours (leave blank if unconfirmed)"
                    value={editingExploreListing.timings || ''}
                    onChange={(e) => setEditingExploreListing({ ...editingExploreListing, timings: e.target.value })}
                  />
                </div>
                <div className="modal-form-group">
                  <label>Entry Fee</label>
                  <input
                    type="text"
                    placeholder="Verified fee (leave blank if unconfirmed)"
                    value={editingExploreListing.entryFee || ''}
                    onChange={(e) => setEditingExploreListing({ ...editingExploreListing, entryFee: e.target.value })}
                  />
                </div>
              </div>

              <div className="modal-form-row">
                <div className="modal-form-group">
                  <label>Latitude</label>
                  <input
                    type="text"
                    placeholder="e.g. 12.9372"
                    value={editingExploreListing.latVal}
                    onChange={(e) => setEditingExploreListing({ ...editingExploreListing, latVal: e.target.value })}
                  />
                </div>
                <div className="modal-form-group">
                  <label>Longitude</label>
                  <input
                    type="text"
                    placeholder="e.g. 74.8016"
                    value={editingExploreListing.lngVal}
                    onChange={(e) => setEditingExploreListing({ ...editingExploreListing, lngVal: e.target.value })}
                  />
                </div>
              </div>

              <div className="modal-form-group">
                <label>Short Description</label>
                <textarea
                  rows="3"
                  value={editingExploreListing.description || ''}
                  onChange={(e) => setEditingExploreListing({ ...editingExploreListing, description: e.target.value, shortDesc: e.target.value })}
                />
              </div>

              <div className="modal-form-group">
                <label>Detailed Description</label>
                <textarea
                  rows="4"
                  value={editingExploreListing.fullDesc || editingExploreListing.about || ''}
                  onChange={(e) => setEditingExploreListing({ ...editingExploreListing, fullDesc: e.target.value })}
                />
              </div>

              <div className="modal-form-group">
                <label>Category-Specific Information (one item per line)</label>
                <textarea
                  rows="4"
                  value={editingExploreListing.highlightsText}
                  onChange={(e) => setEditingExploreListing({ ...editingExploreListing, highlightsText: e.target.value })}
                />
              </div>

              <div className="modal-form-group">
                <label>Facilities (comma separated)</label>
                <input
                  type="text"
                  value={editingExploreListing.facilitiesText}
                  onChange={(e) => setEditingExploreListing({ ...editingExploreListing, facilitiesText: e.target.value })}
                />
              </div>

              <div className="modal-form-group">
                <label>Travel Tips (one tip per line)</label>
                <textarea
                  rows="3"
                  value={editingExploreListing.tipsText}
                  onChange={(e) => setEditingExploreListing({ ...editingExploreListing, tipsText: e.target.value })}
                />
              </div>

              <div className="modal-form-row">
                <div className="modal-form-group">
                  <label>Photograph URL</label>
                  <input
                    type="text"
                    value={editingExploreListing.image || ''}
                    onChange={(e) => setEditingExploreListing({ ...editingExploreListing, image: e.target.value })}
                  />
                </div>
                <div className="modal-form-group">
                  <label>Image Source URL</label>
                  <input
                    type="text"
                    placeholder="e.g. https://commons.wikimedia.org/..."
                    value={editingExploreListing.imageSourceUrl || ''}
                    onChange={(e) => setEditingExploreListing({ ...editingExploreListing, imageSourceUrl: e.target.value })}
                  />
                </div>
              </div>

              <div className="modal-form-row">
                <div className="modal-form-group">
                  <label>Image Attribution / Photographer</label>
                  <input
                    type="text"
                    value={editingExploreListing.imageAttribution || ''}
                    onChange={(e) => setEditingExploreListing({ ...editingExploreListing, imageAttribution: e.target.value })}
                  />
                </div>
                <div className="modal-form-group">
                  <label>Image Licence</label>
                  <input
                    type="text"
                    value={editingExploreListing.imageLicense || ''}
                    onChange={(e) => setEditingExploreListing({ ...editingExploreListing, imageLicense: e.target.value })}
                  />
                </div>
              </div>

              <div className="modal-form-row">
                <div className="modal-form-group">
                  <label>Image Alt Text</label>
                  <input
                    type="text"
                    value={editingExploreListing.imageAlt || ''}
                    onChange={(e) => setEditingExploreListing({ ...editingExploreListing, imageAlt: e.target.value })}
                  />
                </div>
                <div className="modal-form-group" style={{ display: 'flex', alignItems: 'center', gap: '16px', paddingTop: '22px' }}>
                  <label style={{ display: 'flex', alignItems: 'center', gap: '6px', margin: 0 }}>
                    <input
                      type="checkbox"
                      checked={Boolean(editingExploreListing.isVerified)}
                      onChange={(e) => setEditingExploreListing({ ...editingExploreListing, isVerified: e.target.checked })}
                    />
                    Verified Listing
                  </label>
                  <label style={{ display: 'flex', alignItems: 'center', gap: '6px', margin: 0 }}>
                    <input
                      type="checkbox"
                      checked={editingExploreListing.published !== false}
                      onChange={(e) => setEditingExploreListing({ ...editingExploreListing, published: e.target.checked, isPublished: e.target.checked })}
                    />
                    Published
                  </label>
                </div>
              </div>

              <div className="modal-actions">
                <button type="button" onClick={() => setEditingExploreListing(null)} className="admin-btn admin-btn-outline">
                  Cancel
                </button>
                <button type="submit" className="admin-btn admin-btn-primary">
                  Save Listing Changes
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ── MODAL: Add New Destination ────────────────────────── */}
      {isAddDestOpen && (
        <div className="admin-modal-backdrop" onClick={() => setIsAddDestOpen(false)}>
          <div className="admin-modal" onClick={(e) => e.stopPropagation()} style={{ maxWidth: 640 }}>
            <div className="admin-modal-head">
              <h3>Create New Destination</h3>
              <button onClick={() => setIsAddDestOpen(false)} className="modal-close-btn">
                <XCircle size={20} />
              </button>
            </div>

            <form onSubmit={handleCreateDest} className="admin-modal-form">
              <div className="modal-form-row">
                <div className="modal-form-group">
                  <label>Destination Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Maravanthe Beach"
                    value={newDestForm.name}
                    onChange={(e) => setNewDestForm({ ...newDestForm, name: e.target.value })}
                  />
                </div>
                <div className="modal-form-group">
                  <label>Subtitle / Tagline</label>
                  <input
                    type="text"
                    placeholder="e.g. The Highway Between Sea and River"
                    value={newDestForm.subtitle}
                    onChange={(e) => setNewDestForm({ ...newDestForm, subtitle: e.target.value })}
                  />
                </div>
              </div>

              <div className="modal-form-row">
                <div className="modal-form-group">
                  <label>Experience Category *</label>
                  <select
                    value={newDestForm.category}
                    onChange={(e) => setNewDestForm({ ...newDestForm, category: e.target.value })}
                  >
                    <option value="Beaches">Beaches & Coastal</option>
                    <option value="Hill Stations">Hill Stations</option>
                    <option value="Nature">Nature & Wildlife</option>
                    <option value="Pilgrimage">Spiritual & Pilgrimage</option>
                    <option value="Heritage">Heritage & Culture</option>
                    <option value="Adventure">Adventure</option>
                  </select>
                </div>
                <div className="modal-form-group">
                  <label>Region</label>
                  <input
                    type="text"
                    placeholder="e.g. Udupi District"
                    value={newDestForm.region}
                    onChange={(e) => setNewDestForm({ ...newDestForm, region: e.target.value })}
                  />
                </div>
              </div>

              <div className="modal-form-row">
                <div className="modal-form-group">
                  <label>Distance from Mangalore *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. 114 km from Mangalore"
                    value={newDestForm.distanceFromMangalore}
                    onChange={(e) => setNewDestForm({ ...newDestForm, distanceFromMangalore: e.target.value })}
                  />
                </div>
                <div className="modal-form-group">
                  <label>Ideal Duration</label>
                  <input
                    type="text"
                    placeholder="e.g. 2 – 3 Days"
                    value={newDestForm.duration}
                    onChange={(e) => setNewDestForm({ ...newDestForm, duration: e.target.value })}
                  />
                </div>
              </div>

              <div className="modal-form-row">
                <div className="modal-form-group">
                  <label>Budget Tier</label>
                  <select
                    value={newDestForm.budgetTier}
                    onChange={(e) => setNewDestForm({ ...newDestForm, budgetTier: e.target.value })}
                  >
                    <option value="Budget Friendly">Budget Friendly</option>
                    <option value="Mid-range">Mid-range</option>
                    <option value="Premium">Premium</option>
                  </select>
                </div>
                <div className="modal-form-group">
                  <label>Badge Label (Optional)</label>
                  <input
                    type="text"
                    placeholder="e.g. Scenic Drive, Popular, Beach Escape"
                    value={newDestForm.badge}
                    onChange={(e) => setNewDestForm({ ...newDestForm, badge: e.target.value })}
                  />
                </div>
              </div>

              <div className="modal-form-group">
                <label>Photo URL</label>
                <input
                  type="url"
                  placeholder="https://..."
                  value={newDestForm.image}
                  onChange={(e) => setNewDestForm({ ...newDestForm, image: e.target.value })}
                />
              </div>

              <div className="modal-form-group">
                <label>Short Description *</label>
                <textarea
                  rows="2"
                  required
                  placeholder="Brief summary of the destination..."
                  value={newDestForm.shortDesc}
                  onChange={(e) => setNewDestForm({ ...newDestForm, shortDesc: e.target.value, headline: e.target.value })}
                />
              </div>

              <div className="modal-actions">
                <button
                  type="button"
                  onClick={() => setIsAddDestOpen(false)}
                  className="admin-btn admin-btn-outline"
                >
                  Cancel
                </button>
                <button type="submit" className="admin-btn admin-btn-primary">
                  Save Destination
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ── MODAL: Upload New Media ────────────────────────────── */}
      {isMediaUploadOpen && (
        <div className="admin-modal-backdrop" onClick={() => setIsMediaUploadOpen(false)}>
          <div className="admin-modal" onClick={(e) => e.stopPropagation()} style={{ maxWidth: 560 }}>
            <div className="admin-modal-head">
              <h3>Upload Image to Media Library</h3>
              <button onClick={() => setIsMediaUploadOpen(false)} className="modal-close-btn">
                <XCircle size={20} />
              </button>
            </div>

            <form onSubmit={handleSaveMedia} className="admin-modal-form">
              <div className="modal-form-group">
                <label>Select Image File from Computer</label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleMediaFileUpload}
                  style={{ padding: '6px' }}
                />
              </div>

              {uploadMediaForm.dataUrl && (
                <div style={{ height: '140px', borderRadius: '8px', overflow: 'hidden', background: '#F1F5F9', marginBottom: '12px' }}>
                  <img
                    src={uploadMediaForm.dataUrl}
                    alt="Preview"
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                </div>
              )}

              <div className="modal-form-group">
                <label>Or Image Web URL</label>
                <input
                  type="url"
                  placeholder="https://images.unsplash.com/..."
                  value={uploadMediaForm.url || ''}
                  onChange={(e) => setUploadMediaForm({ ...uploadMediaForm, url: e.target.value })}
                />
              </div>

              <div className="modal-form-row">
                <div className="modal-form-group">
                  <label>Image Title / Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Panambur Beach Sunset"
                    value={uploadMediaForm.name}
                    onChange={(e) => setUploadMediaForm({ ...uploadMediaForm, name: e.target.value })}
                  />
                </div>
                <div className="modal-form-group">
                  <label>Category</label>
                  <select
                    value={uploadMediaForm.category}
                    onChange={(e) => setUploadMediaForm({ ...uploadMediaForm, category: e.target.value })}
                  >
                    <option value="destinations">Destinations</option>
                    <option value="packages">Tour Packages</option>
                    <option value="attractions">Attractions & Places</option>
                    <option value="food">Local Food & Cuisine</option>
                    <option value="journal">Travel Journal</option>
                  </select>
                </div>
              </div>

              <div className="modal-form-group">
                <label>Alt Text (for SEO & Accessibility)</label>
                <input
                  type="text"
                  placeholder="e.g. Scenic sunset overlooking coastal rocks at Someshwar Beach"
                  value={uploadMediaForm.altText}
                  onChange={(e) => setUploadMediaForm({ ...uploadMediaForm, altText: e.target.value })}
                />
              </div>

              <div className="modal-form-group">
                <label>Caption / Usage Note</label>
                <input
                  type="text"
                  placeholder="e.g. Primary cover photograph for destination page"
                  value={uploadMediaForm.caption}
                  onChange={(e) => setUploadMediaForm({ ...uploadMediaForm, caption: e.target.value })}
                />
              </div>

              <div className="modal-actions">
                <button
                  type="button"
                  onClick={() => setIsMediaUploadOpen(false)}
                  className="admin-btn admin-btn-outline"
                >
                  Cancel
                </button>
                <button type="submit" className="admin-btn admin-btn-primary">
                  Save Image to Library
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ── MODAL: Live Image Switcher & Quality Replacer ──────────────── */}
      {activeImageModalAsset && (
        <div className="admin-modal-backdrop" onClick={() => setActiveImageModalAsset(null)}>
          <div className="admin-modal" onClick={(e) => e.stopPropagation()} style={{ maxWidth: 760 }}>
            <div className="admin-modal-head">
              <div>
                <h3 style={{ margin: 0, fontSize: '1.2rem', color: '#073B35' }}>
                  Update Visual Asset: {activeImageModalAsset.title}
                </h3>
                <p style={{ margin: '4px 0 0 0', fontSize: '0.8rem', color: '#64748B' }}>
                  {activeImageModalAsset.usage} • Rec: {activeImageModalAsset.recommendedRes} • Ratio: {activeImageModalAsset.aspectRatio}
                </p>
              </div>
              <button onClick={() => setActiveImageModalAsset(null)} className="modal-close-btn">
                <XCircle size={20} />
              </button>
            </div>

            <form onSubmit={handleSaveAssetReplacement} className="admin-modal-form">
              {/* Side-by-Side Comparison */}
              <div className="asset-modal-split">
                <div className="asset-preview-panel">
                  <label>Current Live Image</label>
                  <div className="asset-preview-frame">
                    <img src={activeImageModalAsset.currentUrl} alt={activeImageModalAsset.title} />
                  </div>
                  <span style={{ fontSize: '0.72rem', color: '#64748B' }}>Live on public website</span>
                </div>

                <div className="asset-preview-panel">
                  <label>New Image Preview</label>
                  <div className="asset-preview-frame" style={{ border: '2px dashed #073B35' }}>
                    {imageModalNewSource ? (
                      <img src={imageModalNewSource} alt="Preview replacement" onError={(e) => { e.target.style.display = 'none' }} />
                    ) : (
                      <div style={{ color: '#94A3B8', fontSize: '0.82rem', textAlign: 'center', padding: '10px' }}>
                        Choose a preset below, paste a CDN URL, or upload a high-res image
                      </div>
                    )}
                  </div>
                  <span style={{ fontSize: '0.72rem', color: '#073B35', fontWeight: 600 }}>Ready to deploy</span>
                </div>
              </div>

              {/* Upload or URL Inputs */}
              <div className="modal-form-row">
                <div className="modal-form-group">
                  <label>Upload File from Device</label>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleAssetFileUpload}
                    style={{ padding: '6px' }}
                  />
                </div>
                <div className="modal-form-group">
                  <label>Or Web CDN / Unsplash URL</label>
                  <input
                    type="url"
                    placeholder="https://images.unsplash.com/photo-..."
                    value={imageModalNewSource}
                    onChange={(e) => setImageModalNewSource(e.target.value)}
                  />
                </div>
              </div>

              {/* Curated Royalty-Free Presets */}
              <div className="modal-form-group">
                <label style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span>Curated High-Res Coastal Presets (Royalty-Free)</span>
                  <span style={{ fontSize: '0.75rem', color: '#64748B' }}>Click to select</span>
                </label>
                <div className="asset-presets-list">
                  {(curatedPresets || []).map((preset) => (
                    <div
                      key={preset.id}
                      className="preset-chip"
                      onClick={() => {
                        setImageModalNewSource(preset.url)
                        setImageModalAltText(preset.altText || preset.name)
                      }}
                    >
                      <img src={preset.url} alt={preset.name} className="preset-chip-thumb" />
                      <span className="preset-chip-title">{preset.name}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* SEO & Accessibility Alt Text */}
              <div className="modal-form-group">
                <label>Alt Text (SEO & Screen Readers)</label>
                <input
                  type="text"
                  placeholder="Descriptive alt text for image..."
                  value={imageModalAltText}
                  onChange={(e) => setImageModalAltText(e.target.value)}
                />
              </div>

              <div className="modal-actions" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <button
                  type="button"
                  className="admin-btn admin-btn-outline"
                  onClick={() => handleResetAsset(activeImageModalAsset.id, activeImageModalAsset.title)}
                >
                  Reset to Factory Default
                </button>
                <div style={{ display: 'flex', gap: '8px' }}>
                  <button
                    type="button"
                    onClick={() => setActiveImageModalAsset(null)}
                    className="admin-btn admin-btn-outline"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="admin-btn admin-btn-primary"
                    disabled={!imageModalNewSource}
                  >
                    <CheckCircle size={15} />
                    <span>Apply Image Across Platform</span>
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ── MODAL: Add / Edit Tour Package ────────────────────────────── */}
      {isAddPackageOpen && (
        <div className="admin-modal-backdrop" onClick={() => { setIsAddPackageOpen(false); setEditingPackage(null); }}>
          <div className="admin-modal" onClick={(e) => e.stopPropagation()} style={{ maxWidth: 680 }}>
            <div className="admin-modal-head">
              <div>
                <h3 style={{ margin: 0, fontSize: '1.2rem', color: '#073B35' }}>
                  {editingPackage ? `Edit Package: ${editingPackage.title}` : 'Create New Tour Package'}
                </h3>
                <p style={{ margin: '4px 0 0 0', fontSize: '0.8rem', color: '#64748B' }}>
                  Synchronizes instantly with the Tour Packages catalog, search filters, and booking enquiry engine.
                </p>
              </div>
              <button onClick={() => { setIsAddPackageOpen(false); setEditingPackage(null); }} className="modal-close-btn">
                <XCircle size={20} />
              </button>
            </div>

            <form onSubmit={handleSavePackage} className="admin-modal-form">
              <div className="modal-form-group">
                <label>Package Title *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Udupi & St. Mary's Island Coastal Escape"
                  value={editingPackage ? editingPackage.title : newPackageForm.title}
                  onChange={(e) => {
                    if (editingPackage) setEditingPackage({ ...editingPackage, title: e.target.value })
                    else setNewPackageForm({ ...newPackageForm, title: e.target.value })
                  }}
                />
              </div>

              <div className="modal-form-row">
                <div className="modal-form-group">
                  <label>Primary Destination *</label>
                  <select
                    value={editingPackage ? editingPackage.destination : newPackageForm.destination}
                    onChange={(e) => {
                      if (editingPackage) setEditingPackage({ ...editingPackage, destination: e.target.value })
                      else setNewPackageForm({ ...newPackageForm, destination: e.target.value })
                    }}
                  >
                    <option value="Mangalore">Mangalore</option>
                    <option value="Udupi">Udupi</option>
                    <option value="Gokarna">Gokarna</option>
                    <option value="Coorg">Coorg</option>
                    <option value="Chikmagalur">Chikmagalur</option>
                    <option value="Murudeshwar">Murudeshwar</option>
                    <option value="Bekal">Bekal</option>
                  </select>
                </div>

                <div className="modal-form-group">
                  <label>Theme Category *</label>
                  <select
                    value={editingPackage ? editingPackage.category : newPackageForm.category}
                    onChange={(e) => {
                      if (editingPackage) setEditingPackage({ ...editingPackage, category: e.target.value })
                      else setNewPackageForm({ ...newPackageForm, category: e.target.value })
                    }}
                  >
                    <option value="beach-holidays">Beach Holidays</option>
                    <option value="hill-getaways">Hill Getaways</option>
                    <option value="heritage-tours">Heritage Tours</option>
                    <option value="pilgrimage-tours">Pilgrimage Tours</option>
                    <option value="family-trips">Family Trips</option>
                    <option value="couples-escapes">Couples Escapes</option>
                    <option value="adventure-tours">Adventure Tours</option>
                    <option value="weekend-trips">Weekend Trips</option>
                  </select>
                </div>
              </div>

              <div className="modal-form-row">
                <div className="modal-form-group">
                  <label>Duration Display (e.g. 2 Days / 1 Night) *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. 2 Days / 1 Night"
                    value={editingPackage ? editingPackage.duration : newPackageForm.duration}
                    onChange={(e) => {
                      if (editingPackage) setEditingPackage({ ...editingPackage, duration: e.target.value })
                      else setNewPackageForm({ ...newPackageForm, duration: e.target.value })
                    }}
                  />
                </div>

                <div className="modal-form-group">
                  <label>Duration in Days (Number)</label>
                  <input
                    type="number"
                    min="1"
                    max="14"
                    value={editingPackage ? (editingPackage.durationDays || 2) : newPackageForm.durationDays}
                    onChange={(e) => {
                      const val = parseInt(e.target.value) || 1
                      if (editingPackage) setEditingPackage({ ...editingPackage, durationDays: val })
                      else setNewPackageForm({ ...newPackageForm, durationDays: val })
                    }}
                  />
                </div>
              </div>

              <div className="modal-form-row">
                <div className="modal-form-group">
                  <label>Discounted Price (₹ per person) *</label>
                  <input
                    type="number"
                    required
                    placeholder="1799"
                    value={editingPackage ? editingPackage.price : newPackageForm.price}
                    onChange={(e) => {
                      const val = parseInt(e.target.value) || 0
                      if (editingPackage) setEditingPackage({ ...editingPackage, price: val })
                      else setNewPackageForm({ ...newPackageForm, price: val })
                    }}
                  />
                </div>

                <div className="modal-form-group">
                  <label>Original Price (₹ per person)</label>
                  <input
                    type="number"
                    placeholder="2299"
                    value={editingPackage ? (editingPackage.originalPrice || '') : newPackageForm.originalPrice}
                    onChange={(e) => {
                      const val = parseInt(e.target.value) || 0
                      if (editingPackage) setEditingPackage({ ...editingPackage, originalPrice: val })
                      else setNewPackageForm({ ...newPackageForm, originalPrice: val })
                    }}
                  />
                </div>

                <div className="modal-form-group">
                  <label>Badge Label</label>
                  <input
                    type="text"
                    placeholder="e.g. Best Value, Popular, Bestseller"
                    value={editingPackage ? (editingPackage.badge || '') : newPackageForm.badge}
                    onChange={(e) => {
                      if (editingPackage) setEditingPackage({ ...editingPackage, badge: e.target.value })
                      else setNewPackageForm({ ...newPackageForm, badge: e.target.value })
                    }}
                  />
                </div>
              </div>

              <div className="modal-form-group">
                <label>Cover Photo URL *</label>
                <input
                  type="url"
                  required
                  placeholder="https://images.unsplash.com/..."
                  value={editingPackage ? editingPackage.image : newPackageForm.image}
                  onChange={(e) => {
                    if (editingPackage) setEditingPackage({ ...editingPackage, image: e.target.value })
                    else setNewPackageForm({ ...newPackageForm, image: e.target.value })
                  }}
                />
              </div>

              <div className="modal-form-group">
                <label>Inclusions (comma separated)</label>
                <input
                  type="text"
                  placeholder="AC Cab, Hotel Stay, Breakfast, Sightseeing, Driver Allowance"
                  value={editingPackage ? (Array.isArray(editingPackage.inclusions) ? editingPackage.inclusions.join(', ') : editingPackage.inclusions) : newPackageForm.inclusions}
                  onChange={(e) => {
                    if (editingPackage) setEditingPackage({ ...editingPackage, inclusions: e.target.value })
                    else setNewPackageForm({ ...newPackageForm, inclusions: e.target.value })
                  }}
                />
              </div>

              <div className="modal-form-group">
                <label>Trip Highlights (comma separated)</label>
                <input
                  type="text"
                  placeholder="Malpe Beach, St. Mary's Island, Sri Krishna Matha, Kapu Lighthouse"
                  value={editingPackage ? (Array.isArray(editingPackage.highlights) ? editingPackage.highlights.join(', ') : editingPackage.highlights) : newPackageForm.highlights}
                  onChange={(e) => {
                    if (editingPackage) setEditingPackage({ ...editingPackage, highlights: e.target.value })
                    else setNewPackageForm({ ...newPackageForm, highlights: e.target.value })
                  }}
                />
              </div>

              <div className="modal-form-group">
                <label>Overview & Itinerary Description</label>
                <textarea
                  rows="3"
                  placeholder="Detailed description of the tour package, sightseeing points and traveler experience..."
                  value={editingPackage ? (editingPackage.description || '') : newPackageForm.description}
                  onChange={(e) => {
                    if (editingPackage) setEditingPackage({ ...editingPackage, description: e.target.value })
                    else setNewPackageForm({ ...newPackageForm, description: e.target.value })
                  }}
                />
              </div>

              <div className="modal-actions">
                <button
                  type="button"
                  onClick={() => { setIsAddPackageOpen(false); setEditingPackage(null); }}
                  className="admin-btn admin-btn-outline"
                >
                  Cancel
                </button>
                <button type="submit" className="admin-btn admin-btn-primary">
                  {editingPackage ? 'Save Changes' : 'Publish Package'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {isNearbyEditorOpen && (
        <NearbyDestinationEditorModal
          destination={editingNearbyDestination}
          mediaLibrary={mediaLibrary}
          onClose={() => {
            setIsNearbyEditorOpen(false)
            setEditingNearbyDestination(null)
          }}
          onSave={handleSaveNearbyDestination}
          onUploadMedia={handleNearbyPhotoUpload}
        />
      )}

      <JournalArticleEditorModal
        isOpen={isJournalEditorOpen}
        initialArticle={editingJournalArticle}
        allArticles={journalArticles}
        onClose={() => {
          setIsJournalEditorOpen(false)
          setEditingJournalArticle(null)
        }}
        onSave={handleSaveJournalArticle}
      />

      <SiteFooter />
    </div>
  )
}