/**
 * Home - Landing page with welcome message and service overview
 */

import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { ROUTES } from '../utils/constants';

const Home = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();

  const handleBookNow = () => {
    navigate(ROUTES.BOOKING);
  };

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">
          <h1 className="hero-title">{t('home.welcome')}</h1>
          <p className="hero-subtitle">{t('home.subtitle')}</p>
          <p className="hero-description">{t('home.description')}</p>
        </div>
      </section>

      {/* Quick Actions */}
      <section className="quick-actions-section">
        <h2 className="section-title">{t('home.quickActions')}</h2>
        
        <div className="services-grid">
          {/* On-Demand Booking Card */}
          <div className="card-ios service-card" onClick={handleBookNow}>
            <div className="service-icon">📅</div>
            <h3 className="service-title">{t('home.onDemand')}</h3>
            <p className="service-description">{t('home.onDemandDesc')}</p>
            <button className="btn-ios-primary" onClick={handleBookNow}>
              {t('buttons.bookNow')}
            </button>
          </div>

          {/* Subscription Card (Coming Soon) */}
          <div className="card-ios service-card disabled">
            <div className="service-icon">📆</div>
            <h3 className="service-title">{t('home.subscription')}</h3>
            <p className="service-description">{t('home.subscriptionDesc')}</p>
            <button className="btn-ios-secondary" disabled>
              {t('common.comingSoon', 'قريباً')}
            </button>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="how-it-works-section">
        <h2 className="section-title">{t('home.howItWorks')}</h2>
        
        <div className="steps-container">
          <div className="step-item">
            <div className="step-number">1</div>
            <p className="step-text">{t('home.step1')}</p>
          </div>
          
          <div className="step-divider">→</div>
          
          <div className="step-item">
            <div className="step-number">2</div>
            <p className="step-text">{t('home.step2')}</p>
          </div>
          
          <div className="step-divider">→</div>
          
          <div className="step-item">
            <div className="step-number">3</div>
            <p className="step-text">{t('home.step3')}</p>
          </div>
          
          <div className="step-divider">→</div>
          
          <div className="step-item">
            <div className="step-number">4</div>
            <p className="step-text">{t('home.step4')}</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
