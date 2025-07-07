import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

export const usePageTracking = () => {
  const location = useLocation();

  useEffect(() => {
    if (typeof window.gtag !== 'function') return;
    window.gtag('config', 'G-3DVZ2SCQ6X', {
      page_path: location.pathname + location.search,
    });
  }, [location]);
};