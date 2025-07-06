import { useState, useEffect } from 'react';

export const useSlidingPanels = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isSidebarVisible, setIsSidebarVisible] = useState(false);
  const [isProfileVisible, setIsProfileVisible] = useState(false);

  const openSidebar = () => {
    if (isProfileOpen || isProfileVisible) return;
    setIsSidebarVisible(true);
    setTimeout(() => setIsSidebarOpen(true), 10);
  };

  const closeSidebar = () => {
    setIsSidebarOpen(false);
    setTimeout(() => setIsSidebarVisible(false), 300);
  };

  const toggleSidebar = () => {
    if (isSidebarOpen) {
      closeSidebar();
    } else {
      openSidebar();
    }
  };

  const openProfile = () => {
    if (isSidebarOpen || isSidebarVisible) return;
    setIsProfileVisible(true);
    setTimeout(() => setIsProfileOpen(true), 10);
  };

  const closeProfile = () => {
    setIsProfileOpen(false);
    setTimeout(() => setIsProfileVisible(false), 300);
  };

  const toggleProfile = () => {
    if (isProfileOpen) {
      closeProfile();
    } else {
      openProfile();
    }
  };

  // Swipe logic
  useEffect(() => {
    const threshold = 50;
    let touchStartX = 0;
    let touchEndX = 0;

    const handleTouchStart = (e: TouchEvent) => {
      touchStartX = e.changedTouches[0].screenX;
    };

    const handleTouchEnd = (e: TouchEvent) => {
      touchEndX = e.changedTouches[0].screenX;
      handleGesture();
    };

    const handleGesture = () => {
      const diffX = touchEndX - touchStartX;
      if (Math.abs(diffX) > threshold) {
        if (diffX > 0) {
          // swipe right → open sidebar
          if (isProfileOpen || isProfileVisible) {
            closeProfile();
            setTimeout(() => openSidebar(), 300);
          } else if (!isSidebarOpen && !isSidebarVisible) {
            openSidebar();
          }
        } else {
          // swipe left → open profile
          if (isSidebarOpen || isSidebarVisible) {
            closeSidebar();
            setTimeout(() => openProfile(), 300);
          } else if (!isProfileOpen && !isProfileVisible) {
            openProfile();
          }
        }
      }
    };

    window.addEventListener('touchstart', handleTouchStart);
    window.addEventListener('touchend', handleTouchEnd);

    return () => {
      window.removeEventListener('touchstart', handleTouchStart);
      window.removeEventListener('touchend', handleTouchEnd);
    };
  }, [isSidebarOpen, isSidebarVisible, isProfileOpen, isProfileVisible]);

  return {
    isSidebarOpen,
    isSidebarVisible,
    isProfileOpen,
    isProfileVisible,
    openSidebar,
    closeSidebar,
    toggleSidebar,
    openProfile,
    closeProfile,
    toggleProfile,
  };
};
