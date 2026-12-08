import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';

// Layouts
import PublicLayout from '../components/layout/PublicLayout';
import AdminLayout from '../components/layout/AdminLayout';

// Auth Guard
import ProtectedRoute from '../components/auth/ProtectedRoute';

// Public Pages (7 Main Sections + 404)
import Home from '../pages/Home';
import About from '../pages/About';
import Services from '../pages/Services';
import Results from '../pages/Results';
import Gallery from '../pages/Gallery';
import Testimonials from '../pages/Testimonials';
import Contact from '../pages/Contact';
import NotFound from '../pages/NotFound';

// Admin Pages
import AdminLogin from '../admin/AdminLogin';
import AdminDashboard from '../admin/AdminDashboard';
import ManageEnquiries from '../admin/ManageEnquiries';
import ManageServices from '../admin/ManageServices';
import ManageResults from '../admin/ManageResults';
import ManageGallery from '../admin/ManageGallery';
import ManageTestimonials from '../admin/ManageTestimonials';
import AdminSettings from '../admin/AdminSettings';

const AppRoutes = () => {
  return (
    <Routes>
      {/* Public Website — 7 Main Sections */}
      <Route element={<PublicLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />
        <Route path="/results" element={<Results />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/testimonials" element={<Testimonials />} />
        <Route path="/contact" element={<Contact />} />

        {/* Friendly redirects for legacy paths */}
        <Route path="/programs" element={<Navigate to="/services" replace />} />
        <Route path="/transformations" element={<Navigate to="/results" replace />} />
        <Route path="/trainers" element={<Navigate to="/about" replace />} />

        <Route path="*" element={<NotFound />} />
      </Route>

      {/* Secure Admin Login (No Public Registration) */}
      <Route path="/admin/login" element={<AdminLogin />} />

      {/* Protected Admin Dashboard Routes */}
      <Route
        path="/admin"
        element={
          <ProtectedRoute>
            <AdminLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<Navigate to="/admin/dashboard" replace />} />
        <Route path="dashboard" element={<AdminDashboard />} />
        <Route path="enquiries" element={<ManageEnquiries />} />
        <Route path="services" element={<ManageServices />} />
        <Route path="results" element={<ManageResults />} />
        <Route path="gallery" element={<ManageGallery />} />
        <Route path="testimonials" element={<ManageTestimonials />} />
        <Route path="settings" element={<AdminSettings />} />
      </Route>
    </Routes>
  );
};

export default AppRoutes;
