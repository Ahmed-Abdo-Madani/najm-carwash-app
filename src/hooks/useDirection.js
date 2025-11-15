/**
 * useDirection - Custom hook to manage RTL/LTR direction based on language
 */

import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { LANGUAGES, DIRECTIONS } from '../utils/constants';

const useDirection = () => {
  const { i18n } = useTranslation();

  const direction = i18n.language === LANGUAGES.AR ? DIRECTIONS.RTL : DIRECTIONS.LTR;
  const isRTL = direction === DIRECTIONS.RTL;

  useEffect(() => {
    // Update document direction
    document.documentElement.dir = direction;
    document.documentElement.lang = i18n.language;
    
    // Add direction class to body
    document.body.classList.remove(DIRECTIONS.RTL, DIRECTIONS.LTR);
    document.body.classList.add(direction);
  }, [i18n.language, direction]);

  return {
    direction,
    isRTL,
    language: i18n.language,
  };
};

export default useDirection;
