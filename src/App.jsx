import { BrowserRouter as Router, Routes, Route, Outlet, useLocation } from 'react-router-dom';
import { useEffect, useState } from 'react';

import HeaderComponent from './components/header-component/HeaderComponent';
import FooterComponent from './components/footer-component/FooterComponent';
import MobileMenuComponent from './components/mobile-menu-component/MobileMenuComponent';
import ScrollToTop from './components/scroll-component/ScrollToTop';
import ChatWidget from './components/chatbot/chat_widget';
import PrivacyComponent from './components/privacy_component/PrivacyComponent';
import HomePage from './pages/home-page/HomePage';
import OverviewPage from './pages/overview-page/OverviewPage';
import AwardsPage from './pages/awards-page/AwardsPage';
import DoctorPage from './pages/doctor-page/DoctorPage';
import ProfilePage from './pages/profile-page/ProfilePage';
import MediaPage from './pages/media-page/MediaPage';
import ChairmanPage from './pages/management-page/ChairmanPage';
import CeoPage from './pages/management-page/CeoPage';
import MedicalDirectorPage from './pages/management-page/MedicalDirectorPage';
import HumanResourceDirectorPage from './pages/management-page/HumanResourceDirectorPage';
import ExecutiveDirectorPage from './pages/management-page/ExecutiveDirectorPage';
import GeneralManagerPage from './pages/management-page/GeneralManagerPage';
import DiseasesAndConditionsPage from './pages/diseasesandconditions-page/DiseasesAndConditionsPage';
import DiseasesDetailsPage from './pages/diseases-details-page/DiseasesDetailsPage';
import CentresOfExcellencePage from './pages/centresofexcellence-page/CentresOfExcellencePage';
import CentreOfExcellenceDetailsPage from './pages/centresofexcellence-page/CentreOfExcellenceDetailsPage';
import SpecialitiesPage from './pages/specialities-page/SpecialitiesPage';
import DisclaimerPage from './pages/disclaimer-page/DisclaimerPage';
import PrivacyAndPolicyPage from './pages/privacy&policy-page/PrivacyAndPolicyPage';
import RefundAndCancellationPage from './pages/refund&cancellation-page/RefundAndCancellationPage';
import TreatmentPage from './pages/treatment-page/TreatmentPage';
import TechnologyPage from './pages/technology-page/TechnologyPage';
import HealthCheckPage from './pages/health-check-page/HealthCheckPage';
import DownloadsPage from './pages/downloads_page/DownloadsPage';
import CareerPage from './pages/career-page/CareerPage';
import CareerListPage from './pages/career-page/CareerListPage';
import ApplicationPage from './pages/career-page/ApplicationPage';
import UnauthorizedPage from './pages/error-page/UnauthorizedPage';
import ForbiddenPage from './pages/error-page/ForbiddenPage';
import MaintenancePage from './pages/error-page/MaintenancePage';
import InternalServerErrorPage from './pages/error-page/InternalServerErrorPage';
import NotFoundPage from './pages/error-page/NotFoundPage';

import './App.css';

{/* bootstrap */ }
import 'bootstrap/dist/css/bootstrap.min.css';

function SiteLayout() {
  const { pathname } = useLocation();
  const [showPrivacy, setShowPrivacy] = useState(false);

  useEffect(() => {
    setShowPrivacy(false);

    if (pathname !== '/') {
      return undefined;
    }

    const timer = window.setTimeout(() => setShowPrivacy(true), 30_000);
    return () => window.clearTimeout(timer);
  }, [pathname]);

  return (
    <>
      <HeaderComponent />
      <ScrollToTop />
      <ChatWidget />
      <main>
        <Outlet />
      </main>
      <MobileMenuComponent />
      <FooterComponent />
      {pathname === '/' && showPrivacy && (
        <PrivacyComponent onDismiss={() => setShowPrivacy(false)} />
      )}
    </>
  );
}

function ErrorPageLayout({ children }) {
  return <main className="error-page-layout">{children}</main>;
}

function AppRoutes() {
  const location = useLocation();

  return (
    <Routes location={location} key={location.pathname}>
      <Route element={<SiteLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/company-overview" element={<OverviewPage />} />
        <Route path="/awards" element={<AwardsPage />} />
        <Route path="/doctors-page" element={<DoctorPage />} />
        <Route path="/media-page" element={<MediaPage />} />
        <Route path="/profile" element={<ProfilePage />} />
        <Route path="/management/dr-palin-khundongbam-founder-chairman" element={<ChairmanPage />} />
        <Route path="/management/dr-bonney-khundongbam-ceo" element={<CeoPage />} />
        <Route path="/management/dr-jugindra-sorokhaibam-director-medical-services" element={<MedicalDirectorPage />} />
        <Route path="/management/gayatri-maibam-director-human-resources" element={<HumanResourceDirectorPage />} />
        <Route path="/management/suresh-thokchom-director-executive-director" element={<ExecutiveDirectorPage />} />
        <Route path="/management/santosh-shekhar-general-manager" element={<GeneralManagerPage />} />
        <Route path="/diseases-and-conditions" element={<DiseasesAndConditionsPage />} />
        <Route path="/disease-details/:diseaseId" element={<DiseasesDetailsPage />} />
        <Route path="/centres_of_excellence" element={<CentresOfExcellencePage />} />
        <Route path="/centres_of_excellence/:coeId" element={<CentreOfExcellenceDetailsPage />} />
        <Route path="/speciality_details" element={<SpecialitiesPage />} />
        <Route path="/disclaimer" element={<DisclaimerPage />} />
        <Route path="/privacy&policy" element={<PrivacyAndPolicyPage />} />
        <Route path="/refund_and_cancellations" element={<RefundAndCancellationPage />} />
        <Route path="/treatment" element={<TreatmentPage />} />
        <Route path="/technology" element={<TechnologyPage />} />
        <Route path="/health-check" element={<HealthCheckPage />} />
        <Route path="/downloads" element={<DownloadsPage />} />
        <Route path="/careers" element={<CareerPage />} />
        <Route path="/careers/openings" element={<CareerListPage />} />
        <Route path="/careers/openings/application" element={<ApplicationPage />} />
      </Route>
      <Route path="/unauthorized" element={<ErrorPageLayout><UnauthorizedPage /></ErrorPageLayout>} />
      <Route path="/forbidden" element={<ErrorPageLayout><ForbiddenPage /></ErrorPageLayout>} />
      <Route path="/maintenance" element={<ErrorPageLayout><MaintenancePage /></ErrorPageLayout>} />
      <Route path="/internal-server-error" element={<ErrorPageLayout><InternalServerErrorPage /></ErrorPageLayout>} />
      <Route path="*" element={<ErrorPageLayout><NotFoundPage /></ErrorPageLayout>} />
    </Routes>
  );
}

function App() {
  return (
    <Router>
      <AppRoutes />
    </Router>
  );
}

export default App
