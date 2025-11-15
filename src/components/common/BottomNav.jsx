/**
 * BottomNav - iOS-style bottom navigation
 */

import { NavLink, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ROUTES } from '../../utils/constants';

const BottomNav = () => {
  const { t } = useTranslation();
  const location = useLocation();

  const navItems = [
    {
      path: ROUTES.HOME,
      labelKey: 'navigation.home',
      icon: '🏠',
      activeIcon: '🏠',
    },
    {
      path: ROUTES.BOOKING,
      labelKey: 'navigation.booking',
      icon: '📅',
      activeIcon: '📅',
    },
    {
      path: ROUTES.PROFILE,
      labelKey: 'navigation.profile',
      icon: '👤',
      activeIcon: '👤',
    },
  ];

  return (
    <nav className="bottom-nav" role="navigation" aria-label="Main navigation">
      <div className="bottom-nav-container">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path || 
                          (item.path === ROUTES.BOOKING && location.pathname.startsWith('/booking'));
          
          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive: active }) => 
                `nav-tab ${active || isActive ? 'active' : ''}`
              }
              aria-current={isActive ? 'page' : undefined}
            >
              <span className="nav-tab-icon" aria-hidden="true">
                {isActive ? item.activeIcon : item.icon}
              </span>
              <span className="nav-tab-label">
                {t(item.labelKey)}
              </span>
            </NavLink>
          );
        })}
      </div>
    </nav>
  );
};

export default BottomNav;
