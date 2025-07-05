import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from '@/components/Layout.jsx';
import HomePage from '@/pages/HomePage.jsx';
import AboutUsPage from '@/pages/AboutUsPage.jsx';
import AvailablePuppiesPage from '@/pages/AvailablePuppiesPage.jsx';
import PaymentsPage from '@/pages/PaymentsPage.jsx';
import StudServicesPage from '@/pages/StudServicesPage.jsx';
import ClientPortalPage from '@/pages/ClientPortalPage.jsx';
import NotFoundPage from '@/pages/NotFoundPage.jsx';
import FAQPage from '@/pages/FAQPage.jsx';
import DocumentsPage from '@/pages/DocumentsPage.jsx';
import UpcomingLittersPage from '@/pages/UpcomingLittersPage.jsx';
import PrivacyPolicyPage from '@/pages/PrivacyPolicyPage.jsx';
import TermsOfServicePage from '@/pages/TermsOfServicePage.jsx';
import AdminPage from '@/pages/AdminPage.jsx';
import AdminLoginPage from '@/pages/AdminLoginPage.jsx';
import TestimonialsPage from '@/pages/TestimonialsPage.jsx';
import ScrollToTop from '@/components/ScrollToTop.jsx';
import OurDogsPage from '@/pages/OurDogsPage.jsx';
import ProtectedRoute from '@/components/ProtectedRoute.jsx';
import HealthGuaranteePage from '@/pages/HealthGuaranteePage.jsx';
import EthicalBreedingPage from '@/pages/EthicalBreedingPage.jsx';
import DynamicPage from '@/pages/DynamicPage.jsx';

function App() {
  return (
    <Router>
      <ScrollToTop />
      <Routes>
        {/* Standalone routes without the main layout */}
        <Route path="/admin-login" element={<AdminLoginPage />} />
        <Route 
          path="/admin" 
          element={
            <ProtectedRoute>
              <AdminPage />
            </ProtectedRoute>
          } 
        />

        {/* Public-facing routes with the main layout */}
        <Route path="/" element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path="about-us" element={<AboutUsPage />} />
          <Route path="available-puppies" element={<AvailablePuppiesPage />} />
          <Route path="our-dogs" element={<OurDogsPage />} />
          <Route path="payments" element={<PaymentsPage />} />
          <Route path="stud-services" element={<StudServicesPage />} />
          <Route path="client-portal" element={<ClientPortalPage />} />
          <Route path="faq" element={<FAQPage />} />
          <Route path="documents" element={<DocumentsPage />} />
          <Route path="upcoming-litters" element={<UpcomingLittersPage />} />
          <Route path="privacy-policy" element={<PrivacyPolicyPage />} />
          <Route path="terms-of-service" element={<TermsOfServicePage />} />
          <Route path="health-guarantee" element={<HealthGuaranteePage />} />
          <Route path="ethical-breeding" element={<EthicalBreedingPage />} />
          <Route path="testimonials" element={<TestimonialsPage />} />
          <Route path="p/:pagePath" element={<DynamicPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;