/**
 * Layout - Main layout wrapper with navigation and language toggle
 */

import { Outlet } from 'react-router-dom';
import BottomNav from './BottomNav';
import LanguageToggle from './LanguageToggle';
import useDirection from '../../hooks/useDirection';

const Layout = ({ children }) => {
  const { direction } = useDirection();

  return (
    <div className="layout" dir={direction}>
      <header className="layout-header">
        <div className="header-content">
          <div className="header-logo">
            <img src="/najm-logo.svg" alt="Najm" className="logo-img" />
          </div>
          <div className="header-actions">
            <LanguageToggle />
          </div>
        </div>
      </header>

      <main className="layout-main">
        {children || <Outlet />}
      </main>

      <BottomNav />
    </div>
  );
};

export default Layout;
