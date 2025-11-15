/**
 * LanguageToggle - Component for switching between Arabic and English
 */

import { useTranslation } from 'react-i18next';
import { LANGUAGES } from '../../utils/constants';

const LanguageToggle = () => {
  const { i18n } = useTranslation();

  const toggleLanguage = () => {
    const newLang = i18n.language === LANGUAGES.AR ? LANGUAGES.EN : LANGUAGES.AR;
    i18n.changeLanguage(newLang);
    
    // Update document direction
    document.documentElement.dir = newLang === LANGUAGES.AR ? 'rtl' : 'ltr';
    document.documentElement.lang = newLang;
  };

  const currentLang = i18n.language || LANGUAGES.AR;
  const displayText = currentLang === LANGUAGES.AR ? 'English' : 'عربي';

  return (
    <button
      onClick={toggleLanguage}
      className="language-toggle btn-ios-secondary"
      aria-label="Toggle language"
    >
      <span className="language-icon">🌐</span>
      <span className="language-text">{displayText}</span>
    </button>
  );
};

export default LanguageToggle;
