/**
 * App - Main application component with routing
 */

import { HashRouter, Routes, Route } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useEffect } from 'react';

// Import i18n configuration
import './i18n';

// Routes
import { ROUTES } from './utils/constants';

// Pages (will be created in Phase 3 & 4)
// import Home from './pages/Home';
// import Booking from './pages/Booking';
// import MyBookings from './pages/MyBookings';
// import Profile from './pages/Profile';
// import NotFound from './pages/NotFound';

// Layout
import Layout from './components/common/Layout';

// Pages
import Home from './pages/Home';
import Booking from './pages/Booking';
import MyBookings from './pages/MyBookings';
import Profile from './pages/Profile';
import NotFound from './pages/NotFound';

function App() {
  const { i18n } = useTranslation();

  // Set document direction based on language
  useEffect(() => {
    document.documentElement.dir = i18n.language === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = i18n.language;
  }, [i18n.language]);

  return (
    <HashRouter>
      <div className="app">
        <Layout>
          <Routes>
            <Route path={ROUTES.HOME} element={<Home />} />
            <Route path={ROUTES.BOOKING} element={<Booking />} />
            <Route path={ROUTES.MY_BOOKINGS} element={<MyBookings />} />
            <Route path={ROUTES.PROFILE} element={<Profile />} />
            <Route path={ROUTES.NOT_FOUND} element={<NotFound />} />
          </Routes>
        </Layout>
      </div>
    </HashRouter>
  );
}

export default App;
