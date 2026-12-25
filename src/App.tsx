import { useEffect } from 'react';
import { Route, Routes, Navigate, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ServicesPage } from './pages/ServicesPage';
import { WorkPage } from './pages/WorkPage';
import { WorkDetailPage } from './pages/WorkDetailPage';
import { ShopPage } from './pages/ShopPage';
import { ShopDetailPage } from './pages/ShopDetailPage';
import { ContactPage } from './pages/ContactPage';
import { PrivacyPage, TermsPage } from './pages/LegalPages';
import { AdminAuthProvider } from './lib/adminAuth';
import { AdminLoginPage } from './pages/admin/AdminLoginPage';
import { AdminLayout } from './pages/admin/AdminLayout';
import { AdminDashboardPage } from './pages/admin/AdminDashboardPage';
import { AdminLeadDetailPage } from './pages/admin/AdminLeadDetailPage';
import { AdminInboxPage } from './pages/admin/AdminInboxPage';
import { AdminFinderPage } from './pages/admin/AdminFinderPage';
import { AdminSettingsPage } from './pages/admin/AdminSettingsPage';
import { ClientPreviewPage } from './pages/ClientPreviewPage';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export function App() {
  const location = useLocation();
  const isPrivateAdmin = location.pathname.startsWith('/admin');
  const isClientPortal = location.pathname.startsWith('/p/');

  if (isPrivateAdmin) {
    return (
      <AdminAuthProvider>
        <ScrollToTop />
        <Routes>
          <Route path="/admin/login" element={<AdminLoginPage />} />
          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<AdminDashboardPage />} />
            <Route path="leads/:id" element={<AdminLeadDetailPage />} />
            <Route path="inbox" element={<AdminInboxPage />} />
            <Route path="finder" element={<AdminFinderPage />} />
            <Route path="settings" element={<AdminSettingsPage />} />
          </Route>
          <Route path="/admin/*" element={<Navigate to="/admin" replace />} />
        </Routes>
      </AdminAuthProvider>
    );
  }

  if (isClientPortal) {
    return (
      <Routes>
        <Route path="/p/:slug" element={<ClientPreviewPage />} />
      </Routes>
    );
  }

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <ScrollToTop />
      <Navbar />

      <main style={{ flex: 1 }}>
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: 24 }}
            animate={{
              opacity: 1,
              y: 0,
              transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] },
            }}
            exit={{
              opacity: 0,
              transition: { duration: 0.3, ease: [0.4, 0, 0.6, 1] },
            }}
          >
            <Routes location={location}>
              <Route path="/" element={<HomePage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/services" element={<ServicesPage />} />
              <Route path="/work" element={<WorkPage />} />
              <Route path="/work/:slug" element={<WorkDetailPage />} />
              <Route path="/shop" element={<ShopPage />} />
              <Route path="/shop/:slug" element={<ShopDetailPage />} />
              <Route path="/insights" element={<Navigate to="/shop" replace />} />
              <Route path="/insights/:slug" element={<Navigate to="/shop" replace />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/privacy" element={<PrivacyPage />} />
              <Route path="/terms" element={<TermsPage />} />
            </Routes>
          </motion.div>
        </AnimatePresence>
      </main>

      <Footer />
    </div>
  );
}

export default App;
