import { useEffect } from 'react'
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import Hero from './components/Hero'
import HeroDestinationTransition from './components/HeroDestinationTransition'
import DestinationCarousel from './components/DestinationCarousel'
import FeaturedPackagesSection from './components/FeaturedPackagesSection'
import TravelServicesSection from './components/TravelServicesSection'
import DiscoverMangaloreGateway from './components/DiscoverMangaloreGateway'
import TravelGuidesSection from './components/TravelGuidesSection'
import TrustStrip from './components/TrustStrip'
import SiteFooter from './components/SiteFooter'
import ExploreMangalorePage from './pages/ExploreMangalorePage'
import ExploreMangaloreDirectoryPage from './pages/ExploreMangaloreDirectoryPage'
import ExploreCategoryPage from './pages/ExploreCategoryPage'
import ExploreListingDetailPage from './pages/ExploreListingDetailPage'
import ExploreFoodDetailPage from './pages/ExploreFoodDetailPage'
import ExploreCuisinePage from './pages/ExploreCuisinePage'
import ExploreBusRouteDetailPage from './pages/ExploreBusRouteDetailPage'
import ExploreBusRoutesPage from './pages/ExploreBusRoutesPage'
import ExploreInterestPage from './pages/ExploreInterestPage'
import ExploreEventsPage from './pages/ExploreEventsPage'
import ExploreEventDetailPage from './pages/ExploreEventDetailPage'
import ExploreNearbyDestinationsPage from './pages/ExploreNearbyDestinationsPage'
import ExploreNearbyDestinationDetailPage from './pages/ExploreNearbyDestinationDetailPage'
import ExploreItinerariesPage from './pages/ExploreItinerariesPage'
import ExploreItineraryDetailPage from './pages/ExploreItineraryDetailPage'
import ExploreCityMapPage from './pages/ExploreCityMapPage'
import ExploreContributionPage from './pages/ExploreContributionPage'
import ExploreVisitorServicesPage from './pages/ExploreVisitorServicesPage'
import AdminDashboardPage from './pages/AdminDashboardPage'
import TourismCategoryPage from './pages/TourismCategoryPage'
import AttractionDetailPage from './pages/AttractionDetailPage'
import PackagesPage from './pages/PackagesPage'
import PackageDetailPage from './pages/PackageDetailPage'
import WhyUsPage from './pages/WhyUsPage'
import DestinationsPage from './pages/DestinationsPage'
import DestinationDetailPage from './pages/DestinationDetailPage'
import ContactPage from './pages/ContactPage'
import TravelJournalPage from './pages/TravelJournalPage'
import JournalSearchResultsPage from './pages/JournalSearchResultsPage'
import JournalCategoryPage from './pages/JournalCategoryPage'
import JournalArticleDetailPage from './pages/JournalArticleDetailPage'
import JournalCommunityPage from './pages/JournalCommunityPage'
import JournalLiveAlertsPage from './pages/JournalLiveAlertsPage'
import JournalEventDetailPage from './pages/JournalEventDetailPage'
import JournalTopicPage from './pages/JournalTopicPage'
import JournalReviewsPage from './pages/JournalReviewsPage'
import JournalTransportPage from './pages/JournalTransportPage'
import JournalTransportDetailPage from './pages/JournalTransportDetailPage'
import NotFoundPage from './pages/NotFoundPage'
import StickyFloatingActions from './components/StickyFloatingActions'
import PlanTripModal from './components/PlanTripModal'
import './App.css'

// Helper component to smoothly scroll to top on route change
function ScrollToTop() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (hash) {
      const id = hash.replace('#', '')
      const element = document.getElementById(id)
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' })
        return
      }
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
  }, [pathname, hash])

  return null
}

// Lightweight global entrance animation observer across routes
function GlobalMotionEffects() {
  const { pathname } = useLocation()

  useEffect(() => {
    if (typeof window === 'undefined') return undefined
    const prefersReduced =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) return undefined

    const selector = [
      'section:not(.pkg-main-section):not(.cat-controls-section)',
      '.pkg-card',
      '.cat-place-card',
      '.explore-discover-card',
      '.explore-interest-card',
      '.explore-itinerary-card',
      '.community-post-spotlight',
      '.journal-card-box',
      '.dest-card',
      '.footer-col',
    ].join(', ')

    let observer = null
    const rafId = window.requestAnimationFrame(() => {
      const targets = Array.from(document.querySelectorAll(selector))
      const viewportH = window.innerHeight || 900

      targets.forEach((el) => {
        if (el.getAttribute('data-mt-reveal') === 'visible') return
        const rect = el.getBoundingClientRect()
        if (rect.top < viewportH * 0.92) {
          el.setAttribute('data-mt-reveal', 'visible')
        } else {
          el.setAttribute('data-mt-reveal', 'pending')
        }
      })

      if (!('IntersectionObserver' in window)) {
        targets.forEach((el) => el.setAttribute('data-mt-reveal', 'visible'))
        return
      }

      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.setAttribute('data-mt-reveal', 'visible')
              observer.unobserve(entry.target)
            }
          })
        },
        { threshold: 0.06, rootMargin: '0px 0px -24px 0px' }
      )

      targets.forEach((el) => {
        if (el.getAttribute('data-mt-reveal') === 'pending') {
          observer.observe(el)
        }
      })
    })

    return () => {
      window.cancelAnimationFrame(rafId)
      if (observer) observer.disconnect()
    }
  }, [pathname])

  return null
}

// Streamlined Homepage in Exact 5-Section Sequence + Footer
function HomePage() {
  useEffect(() => {
    document.title = 'MangaloreTravells | Curated Coastal Tours & City Guide'
  }, [])

  return (
    <div className="app">
      {/* 01. Full-Screen Cinematic Destination Hero */}
      <Hero />

      {/* Hero-to-Destination Travel Highlights Transition Strip */}
      <HeroDestinationTransition />

      {/* 02. Explore Extraordinary Places — 3D Destination Carousel */}
      <DestinationCarousel />

      {/* 03. Popular Tour Packages */}
      <FeaturedPackagesSection />

      {/* 04. Complete Travel Solutions from Mangalore */}
      <TravelServicesSection />

      {/* 05. Discover Mangalore — Compact Visual Gateway */}
      <DiscoverMangaloreGateway />

      {/* 06. The Travel Journal */}
      <TravelGuidesSection />

      {/* 07. Compact Four-Icon Trust Strip */}
      <TrustStrip />

      {/* 08. Premium Footer */}
      <SiteFooter />
    </div>
  )
}

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <GlobalMotionEffects />
      <Routes>
        {/* Homepage */}
        <Route path="/" element={<HomePage />} />

        {/* Dedicated Destinations Portal */}
        <Route path="/destinations" element={<DestinationsPage />} />
        <Route path="/destinations/:slug" element={<DestinationDetailPage />} />

        <Route path="/packages" element={<PackagesPage />} />
        <Route path="/packages/:slug" element={<PackageDetailPage />} />
        <Route path="/customize-package" element={<PackagesPage />} />

        {/* ── Explore Mangalore City Guide & Connected Portal ──── */}
        <Route path="/explore" element={<ExploreMangalorePage />} />
        <Route path="/explore-mangalore" element={<ExploreMangalorePage />} />
        <Route path="/explore/directory" element={<ExploreMangaloreDirectoryPage />} />
        <Route path="/explore-mangalore/categories" element={<ExploreMangaloreDirectoryPage />} />

        {/* Canonical Category Page */}
        <Route path="/explore/category/:categorySlug" element={<ExploreCategoryPage />} />
        <Route path="/explore-mangalore/category/:categorySlug" element={<ExploreCategoryPage />} />

        {/* Canonical Listing Detail Page */}
        <Route path="/places/:slug" element={<ExploreListingDetailPage />} />
        <Route path="/explore/place/:slug" element={<ExploreListingDetailPage />} />
        <Route path="/explore-mangalore/place/:listingSlug" element={<ExploreListingDetailPage />} />

        {/* Dedicated Local Cuisine Directory Page */}
        <Route path="/explore-mangalore/food" element={<ExploreCuisinePage />} />
        <Route path="/explore/cuisine" element={<ExploreCuisinePage />} />

        {/* Local Cuisine & Dish Detail Page */}
        <Route path="/explore-mangalore/food/:dishSlug" element={<ExploreFoodDetailPage />} />

        {/* City Bus Routes Directory Page */}
        <Route path="/explore-mangalore/transport/bus-routes" element={<ExploreBusRoutesPage />} />
        <Route path="/explore/bus-routes" element={<ExploreBusRoutesPage />} />

        {/* City Bus Route Detail Page */}
        <Route path="/explore-mangalore/transport/bus-routes/:routeSlug" element={<ExploreBusRouteDetailPage />} />

        {/* Visitor Assistance Services Category & Directory Pages */}
        <Route path="/explore-mangalore/services" element={<ExploreVisitorServicesPage />} />
        <Route path="/explore-mangalore/services/:serviceId" element={<ExploreVisitorServicesPage />} />
        <Route path="/explore-mangalore/visitor-help" element={<ExploreVisitorServicesPage />} />
        <Route path="/explore-mangalore/visitor-help/:serviceId" element={<ExploreVisitorServicesPage />} />
        <Route path="/explore/services" element={<ExploreVisitorServicesPage />} />
        <Route path="/explore/services/:serviceId" element={<ExploreVisitorServicesPage />} />
        <Route path="/explore/visitor-help" element={<ExploreVisitorServicesPage />} />
        <Route path="/explore/visitor-help/:serviceId" element={<ExploreVisitorServicesPage />} />
        <Route path="/explore/services/:serviceId/:slug" element={<ExploreListingDetailPage />} />
        <Route path="/explore-mangalore/services/:serviceId/:listingSlug" element={<ExploreListingDetailPage />} />

        {/* Explore By Interest Page */}
        <Route path="/explore-mangalore/interest/:interestSlug" element={<ExploreInterestPage />} />

        {/* Events & Festivals Pages */}
        <Route path="/explore-mangalore/events" element={<ExploreEventsPage />} />
        <Route path="/explore-mangalore/events/:eventSlug" element={<ExploreEventDetailPage />} />

        {/* Nearby Destinations Pages */}
        <Route path="/explore-mangalore/nearby-destinations" element={<ExploreNearbyDestinationsPage />} />
        <Route path="/explore-mangalore/nearby-destinations/:destSlug" element={<ExploreNearbyDestinationDetailPage />} />

        {/* Mangalore Itineraries Pages */}
        <Route path="/explore-mangalore/itineraries" element={<ExploreItinerariesPage />} />
        <Route path="/explore-mangalore/itineraries/:itinerarySlug" element={<ExploreItineraryDetailPage />} />

        {/* Interactive Leaflet City Map */}
        <Route path="/explore/map" element={<ExploreCityMapPage />} />
        <Route path="/explore-mangalore/map" element={<ExploreCityMapPage />} />

        {/* Community Contribution Portal */}
        <Route path="/explore/contribute" element={<ExploreContributionPage />} />
        <Route path="/explore-mangalore/contribute" element={<ExploreContributionPage />} />

        {/* Admin & Moderation Center */}
        <Route path="/admin" element={<AdminDashboardPage />} />
        <Route path="/admin/explore" element={<AdminDashboardPage />} />

        {/* Dedicated Travel Journal & Connected Ecosystem */}
        <Route path="/travel-journal" element={<TravelJournalPage />} />
        <Route path="/journal" element={<TravelJournalPage />} />
        <Route path="/travel-guides" element={<TravelJournalPage />} />
        <Route path="/travel-journal/search" element={<JournalSearchResultsPage />} />

        {/* 7 Dedicated Portfolio Category Routes */}
        <Route path="/travel-journal/news" element={<JournalCategoryPage defaultSlug="travel-news" />} />
        <Route path="/travel-journal/guides" element={<JournalCategoryPage defaultSlug="travel-guides" />} />
        <Route path="/travel-journal/alerts" element={<JournalCategoryPage defaultSlug="travel-alerts" />} />
        <Route path="/travel-journal/events" element={<JournalCategoryPage defaultSlug="events-and-festivals" />} />
        <Route path="/travel-journal/food" element={<JournalCategoryPage defaultSlug="food-and-dining" />} />
        <Route path="/travel-journal/transport" element={<JournalTransportPage />} />
        <Route path="/travel-journal/transport/:mode" element={<JournalTransportDetailPage />} />
        <Route path="/travel-journal/category/transport" element={<JournalTransportPage />} />
        <Route path="/travel-journal/reviews" element={<JournalCategoryPage defaultSlug="reviews" />} />

        {/* Dynamic Category Route */}
        <Route path="/travel-journal/category/:categorySlug" element={<JournalCategoryPage />} />

        {/* Detail Pages & Community */}
        <Route path="/travel-journal/article/:articleSlug" element={<JournalArticleDetailPage />} />
        <Route path="/travel-journal/community" element={<JournalCommunityPage />} />
        <Route path="/travel-journal/community/post/:postId" element={<JournalCommunityPage />} />
        <Route path="/travel-journal/live-updates" element={<JournalCategoryPage defaultSlug="travel-alerts" />} />
        <Route path="/travel-journal/events/:eventSlug" element={<JournalEventDetailPage />} />
        <Route path="/travel-journal/topic/:topicSlug" element={<JournalTopicPage />} />
        <Route path="/travel-journal/topics" element={<JournalTopicPage />} />

        {/* Dedicated Why Us Page */}
        <Route path="/why-us" element={<WhyUsPage />} />
        <Route path="/why-choose-us" element={<WhyUsPage />} />

        {/* Dedicated Contact Page */}
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/contact-us" element={<ContactPage />} />

        {/* Backwards-compatible routes */}
        <Route path="/explore/:categorySlug" element={<ExploreCategoryPage />} />
        <Route
          path="/explore/:categorySlug/:attractionSlug"
          element={<ExploreListingDetailPage />}
        />
        <Route path="/explore-mangalore/:categorySlug" element={<ExploreCategoryPage />} />
        <Route
          path="/explore-mangalore/:categorySlug/:attractionSlug"
          element={<ExploreListingDetailPage />}
        />

        {/* 404 Catch-All Route */}
        <Route path="*" element={<NotFoundPage />} />
      </Routes>

      {/* ── Sticky Right-side Back to Top & WhatsApp Support ──── */}
      <StickyFloatingActions />

      {/* ── Global Plan a Trip Popup Modal ────────────────────── */}
      <PlanTripModal />
    </BrowserRouter>
  )
}

export default App