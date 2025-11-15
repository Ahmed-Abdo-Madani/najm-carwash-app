/**
 * Profile - Simplified profile page for MVP
 */

import { useTranslation } from 'react-i18next';
import Card from '../components/common/Card';
import useUserStore from '../store/userStore';
import { LANGUAGES } from '../utils/constants';

const Profile = () => {
  const { t, i18n } = useTranslation();
  const { language } = useUserStore();

  const currentLanguage = i18n.language || language || LANGUAGES.AR;
  const languageDisplay = currentLanguage === LANGUAGES.AR ? 'العربية' : 'English';

  return (
    <div className="profile-page">
      <h1 className="page-title">{t('profile.title')}</h1>

      <Card className="profile-section">
        <h2 className="section-title">{t('profile.personalInfo')}</h2>
        
        <div className="profile-info">
          <div className="info-item">
            <span className="info-label">{t('profile.name')}</span>
            <span className="info-value">{t('common.mockUser', 'مستخدم تجريبي')}</span>
          </div>

          <div className="info-item">
            <span className="info-label">{t('profile.phone')}</span>
            <span className="info-value">+966 50 123 4567</span>
          </div>

          <div className="info-item">
            <span className="info-label">{t('profile.email')}</span>
            <span className="info-value">user@najm.com</span>
          </div>
        </div>
      </Card>

      <Card className="profile-section">
        <h2 className="section-title">{t('profile.preferences')}</h2>
        
        <div className="profile-info">
          <div className="info-item">
            <span className="info-label">{t('profile.language')}</span>
            <span className="info-value">{languageDisplay}</span>
          </div>

          <div className="info-item">
            <span className="info-label">{t('profile.notifications')}</span>
            <span className="info-value">{t('common.enabled', 'مفعل')}</span>
          </div>
        </div>
      </Card>

      <div className="profile-note">
        <p>{t('common.mvpNote', 'ملاحظة: هذه نسخة تجريبية. إدارة الملف الشخصي الكاملة قادمة قريباً.')}</p>
      </div>
    </div>
  );
};

export default Profile;
