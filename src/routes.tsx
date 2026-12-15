import { Navigate, Routes, Route } from 'react-router-dom';
import { Layout } from './components/Layout';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { VehiclesPage } from './pages/VehiclesPage';
import { DriverServicesPage } from './pages/DriverServicesPage';
import { TourPackagesPage } from './pages/TourPackagesPage';
import { CustomTripPlannerPage } from './pages/CustomTripPlannerPage';
import { ContactPage } from './pages/ContactPage';
import { PrivacyPolicyPage } from './pages/PrivacyPolicyPage';
import { PhotoCreditsPage } from './pages/PhotoCreditsPage';
import { TermsPage } from './pages/TermsPage';
import { ServiceLandingPage } from './pages/ServiceLandingPage';
import { LANDING_PAGES } from './data/landingPages';

export function AppRoutes() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/vehicles" element={<VehiclesPage />} />
        <Route path="/driver-services" element={<DriverServicesPage />} />
        <Route path="/tour-packages" element={<TourPackagesPage />} />
        <Route path="/custom-trip-planner" element={<CustomTripPlannerPage />} />
        {/* The gallery page was removed; old links go to the vehicles page. */}
        <Route path="/gallery" element={<Navigate to="/vehicles" replace />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
        <Route path="/terms-and-conditions" element={<TermsPage />} />
        <Route path="/photo-credits" element={<PhotoCreditsPage />} />

        {LANDING_PAGES.map((lp) => (
          <Route
            key={lp.slug}
            path={lp.path}
            element={<ServiceLandingPage config={lp} />}
          />
        ))}

        <Route path="*" element={<HomePage />} />
      </Routes>
    </Layout>
  );
}
