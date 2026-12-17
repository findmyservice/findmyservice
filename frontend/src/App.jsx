import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/common/Navbar";
import Footer from "./components/common/Footer";

import SearchPage from "./pages/SearchPage";
import ServiceRequest from "./pages/ServiceRequest.jsx";
import Login from "./pages/Login.jsx";
import Register from "./pages/Register.jsx";
import Services from "./pages/Services.jsx";
import Contact from "./pages/Contact";
import About from "./pages/About";
import HowItWorks from "./pages/HowItWorks";
import BecomeProviderPage from "./pages/BecomeProviderPage";

import ProviderProfile from "./components/providers/ProviderProfile.jsx";
import ProtectedRoute from "./components/common/ProtectedRoute";

import Hero from "./components/home/Hero";
import ServicesSection from "./components/home/ServicesSection";
import WhyChooseUs from "./components/home/WhyChooseUs";
import FeaturedProfessionals from "./components/home/FeaturedProfessionals";
import BecomeProvider from "./components/home/BecomeProvider";
import FAQ from "./components/home/FAQ";

// ================= CUSTOMER DASHBOARD =================

import CustomerLayout from "./dashboards/customer/CustomerLayout.jsx";
import CustomerDashboard from "./dashboards/customer/CustomerDashboard.jsx";
import CustomerRequests from "./dashboards/customer/CustomerRequests.jsx";
import CustomerBookings from "./dashboards/customer/CustomerBookings.jsx";
import CustomerNotifications from "./dashboards/customer/CustomerNotifications.jsx";
import CustomerProfile from "./dashboards/customer/CustomerProfile.jsx";
import CustomerChangePassword from "./dashboards/customer/CustomerChangePassword.jsx";
import CustomerSettings from "./dashboards/customer/CustomerSettings.jsx";

// ================= PROVIDER DASHBOARD =================

import ProviderLayout from "./dashboards/provider/ProviderLayout.jsx";
import ProviderDashboard from "./dashboards/provider/ProviderDashboard.jsx";
import ProviderRequests from "./dashboards/provider/ProviderRequests.jsx";
import ProviderJobs from "./dashboards/provider/ProviderJobs.jsx";
import ProviderSchedule from "./dashboards/provider/ProviderSchedule.jsx";
import ProviderReviews from "./dashboards/provider/ProviderReviews.jsx";
import ProviderNotifications from "./dashboards/provider/ProviderNotifications.jsx";
import ProviderProfileDashboard from "./dashboards/provider/ProviderProfile.jsx";
import ProviderChangePassword from "./dashboards/provider/ProviderChangePassword.jsx";
import ProviderSettings from "./dashboards/provider/ProviderSettings.jsx";
import MyServices from "./dashboards/provider/MyServices.jsx";
import EditProfile from "./dashboards/provider/EditProfile.jsx";

// ================= ADMIN DASHBOARD =================

import AdminLayout from "./dashboards/admin/AdminLayout.jsx";
import AdminDashboard from "./dashboards/admin/AdminDashboard.jsx";
import ManageUsers from "./dashboards/admin/ManageUsers.jsx";
import ManageProviders from "./dashboards/admin/ManageProviders.jsx";
import ManageCategories from "./dashboards/admin/ManageCategories.jsx";
import ManageRequests from "./dashboards/admin/ManageRequests.jsx";
import ManageNotifications from "./dashboards/admin/ManageNotifications.jsx";
import AdminAnalytics from "./dashboards/admin/AdminAnalytics.jsx";
import AdminSettings from "./dashboards/admin/AdminSettings.jsx";

// ================= HOME PAGE =================

function HomePage() {
  return (
    <>
      <Hero />
      <ServicesSection />
      <FeaturedProfessionals />
      <WhyChooseUs />
      <BecomeProvider />
    </>
  );
}

// ================= APP =================

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* ================= PUBLIC ROUTES ================= */}

        <Route
          path="/"
          element={
            <>
              <Navbar />
              <HomePage />
              <Footer />
            </>
          }
        />

        <Route
          path="/faq"
          element={
            <>
              <Navbar />
              <FAQ />
              <Footer />
            </>
          }
        />

        <Route
          path="/search"
          element={
            <>
              <Navbar />
              <SearchPage />
              <Footer />
            </>
          }
        />

        <Route
          path="/provider/:id"
          element={
            <>
              <Navbar />
              <ProviderProfile />
              <Footer />
            </>
          }
        />

        <Route
          path="/services"
          element={
            <>
              <Navbar />
              <Services />
              <Footer />
            </>
          }
        />

        <Route
          path="/request-service"
          element={
            <>
              <Navbar />
              <ServiceRequest />
              <Footer />
            </>
          }
        />

        <Route
          path="/contact"
          element={
            <>
              <Navbar />
              <Contact />
              <Footer />
            </>
          }
        />

        <Route
          path="/about"
          element={
            <>
              <Navbar />
              <About />
              <Footer />
            </>
          }
        />

        <Route
          path="/how-it-works"
          element={
            <>
              <Navbar />
              <HowItWorks />
              <Footer />
            </>
          }
        />

        <Route
          path="/become-provider"
          element={
            <>
              <Navbar />
              <BecomeProviderPage />
              <Footer />
            </>
          }
        />

        {/* ================= AUTH ROUTES ================= */}

        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* ================= CUSTOMER DASHBOARD ================= */}

        <Route element={<ProtectedRoute allowedRoles={["customer"]} />}>
          <Route
            path="/customer-dashboard"
            element={<CustomerLayout />}
          >
            <Route index element={<CustomerDashboard />} />

            <Route path="requests" element={<CustomerRequests />} />

            <Route path="bookings" element={<CustomerBookings />} />

            <Route
              path="notifications"
              element={<CustomerNotifications />}
            />

            <Route path="profile" element={<CustomerProfile />} />

            <Route
              path="change-password"
              element={<CustomerChangePassword />}
            />

            <Route path="settings" element={<CustomerSettings />} />

          </Route>
        </Route>

        {/* ================= PROVIDER DASHBOARD ================= */}

        <Route element={<ProtectedRoute allowedRoles={["provider"]} />}>
          <Route
            path="/provider-dashboard"
            element={<ProviderLayout />}
          >
            <Route index element={<ProviderDashboard />} />

            <Route path="requests" element={<ProviderRequests />} />

            <Route path="jobs" element={<ProviderJobs />} />

            <Route path="schedule" element={<ProviderSchedule />} />

            <Route path="reviews" element={<ProviderReviews />} />

            <Route
              path="notifications"
              element={<ProviderNotifications />}
            />

            <Route
              path="profile"
              element={<ProviderProfileDashboard />}
            />

            <Route
              path="change-password"
              element={<ProviderChangePassword />}
            />

            <Route path="settings" element={<ProviderSettings />} />

            <Route path="services" element={<MyServices />} />

            <Route path="edit-profile" element={<EditProfile />} />

          </Route>
        </Route>

        {/* ================= ADMIN DASHBOARD ================= */}

        <Route element={<ProtectedRoute allowedRoles={["admin"]} />}>
          <Route
            path="/admin-dashboard"
            element={<AdminLayout />}
          >
            <Route index element={<AdminDashboard />} />

            <Route path="users" element={<ManageUsers />} />

            <Route path="providers" element={<ManageProviders />} />

            <Route path="categories" element={<ManageCategories />} />

            <Route path="requests" element={<ManageRequests />} />

            <Route path="analytics" element={<AdminAnalytics />} />

            <Route path="settings" element={<AdminSettings />} />

            <Route
              path="notifications"
              element={<ManageNotifications />}
            />

          </Route>
        </Route>

      </Routes>
    </BrowserRouter>
  );
}

export default App;