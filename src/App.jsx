import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";

/* ── Layout + helpers ─────────────────────────── */
import Layout          from "@/components/Layout";
import ScrollToTop     from "@/components/ScrollToTop";
import ProtectedRoute  from "@/components/ProtectedRoute";

/* ── Admin layout & pages ─────────────────────── */
import AdminLoginPage  from "@/pages/AdminLoginPage";
import AdminLayout     from "@/components/admin/AdminLayout";

import Dashboard       from "@/pages/admin/Dashboard";
import Puppies         from "@/pages/admin/Puppies";
import Litters         from "@/pages/admin/Litters";
import OurDogs         from "@/pages/admin/OurDogs";          // ✅ matches default export
import WebsitePages    from "@/pages/admin/WebsitePages";
import Settings        from "@/pages/admin/Settings";
import AdoptionDetailPage from "@/components/adoptions/AdoptionDetailPage";
import DashboardPage from "@/components/dashboard/DashboardPage";

/* ── Public pages ─────────────────────────────── */
import HomePage              from "@/pages/HomePage";
import AboutUsPage           from "@/pages/AboutUsPage";
import AvailablePuppiesPage  from "@/pages/AvailablePuppiesPage";
import OurDogsPage           from "@/pages/OurDogsPage";      // ✅ separate component
import PaymentsPage          from "@/pages/PaymentsPage";
import StudServicesPage      from "@/pages/StudServicesPage";
import ClientPortalPage      from "@/pages/ClientPortalPage";
import FAQPage               from "@/pages/FAQPage";
import DocumentsPage         from "@/pages/DocumentsPage";
import UpcomingLittersPage   from "@/pages/UpcomingLittersPage";
import PrivacyPolicyPage     from "@/pages/PrivacyPolicyPage";
import TermsOfServicePage    from "@/pages/TermsOfServicePage";
import HealthGuaranteePage   from "@/pages/HealthGuaranteePage";
import EthicalBreedingPage   from "@/pages/EthicalBreedingPage";
import TestimonialsPage      from "@/pages/TestimonialsPage";
import DynamicPage           from "@/pages/DynamicPage";
import NotFoundPage          from "@/pages/NotFoundPage";

function App() {
  return (
    <Router>
      <ScrollToTop />

      <Routes>
        {/* ─────────── Admin routes ─────────── */}
        <Route path="/admin-login" element={<AdminLoginPage />} />

        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <DashboardPage />
            </ProtectedRoute>
          }
        />

        <Route
          path="/adoptions/:id"
          element={
            <ProtectedRoute>
              <AdoptionDetailPage />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/*"
          element={
            <ProtectedRoute>
              <AdminLayout />
            </ProtectedRoute>
          }
        >
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="puppies" element={<Puppies />} />
          <Route path="litters" element={<Litters />} />
          <Route path="dogs" element={<OurDogs />} /> {/* admin page */}
          <Route path="pages" element={<WebsitePages />} />
          <Route path="settings" element={<Settings />} />
        </Route>

        {/* ─────────── Public routes ────────── */}
        <Route element={<Layout />}>
          <Route index                        element={<Navigate to="/dashboard" replace />} />
          <Route path="about-us"              element={<AboutUsPage />} />
          <Route path="available-puppies"     element={<AvailablePuppiesPage />} />
          <Route path="our-dogs"              element={<OurDogsPage />} /> {/* public page */}
          <Route path="payments"              element={<PaymentsPage />} />
          <Route path="stud-services"         element={<StudServicesPage />} />
          <Route path="client-portal"         element={<ClientPortalPage />} />
          <Route path="faq"                   element={<FAQPage />} />
          <Route path="documents"             element={<DocumentsPage />} />
          <Route path="upcoming-litters"      element={<UpcomingLittersPage />} />
          <Route path="privacy-policy"        element={<PrivacyPolicyPage />} />
          <Route path="terms-of-service"      element={<TermsOfServicePage />} />
          <Route path="health-guarantee"      element={<HealthGuaranteePage />} />
          <Route path="ethical-breeding"      element={<EthicalBreedingPage />} />
          <Route path="testimonials"          element={<TestimonialsPage />} />
          <Route path="p/:pagePath"           element={<DynamicPage />} />
          <Route path="*"                     element={<NotFoundPage />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
