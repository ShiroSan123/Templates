import { useState, useEffect } from 'react';

export const useSlidingPanels = () => {
  /* ------------------------------------------------------------------ */
  /* базовое состояние                                                   */
  /* ------------------------------------------------------------------ */
  const [isSidebarOpen,      setSidebarOpen]   = useState(false);
  const [isProfileOpen,      setProfileOpen]   = useState(false);
  const [isSidebarVisible,   setSidebarVis]    = useState(false);
  const [isProfileVisible,   setProfileVis]    = useState(false);

  /* ------------------------------------------------------------------ */
  /* helpers                                                            */
  /* ------------------------------------------------------------------ */
  const openSidebar  = () => {
    if (isProfileOpen || isProfileVisible) return;
    setSidebarVis(true);
    requestAnimationFrame(() => setSidebarOpen(true));
  };
  const closeSidebar = () => {
    setSidebarOpen(false);
    setTimeout(() => setSidebarVis(false), 300);
  };

  const openProfile  = () => {
    if (isSidebarOpen || isSidebarVisible) return;
    setProfileVis(true);
    requestAnimationFrame(() => setProfileOpen(true));
  };
  const closeProfile = () => {
    setProfileOpen(false);
    setTimeout(() => setProfileVis(false), 300);
  };

  const toggleSidebar = () => (isSidebarOpen ? closeSidebar() : openSidebar());
  const toggleProfile = () => (isProfileOpen ? closeProfile() : openProfile());

  /* ------------------------------------------------------------------ */
  /* swipe-логика                                                       */
  /* ------------------------------------------------------------------ */
  useEffect(() => {
    /* настройки чувствительности */
    const SWIPE_MIN_X = 70;   // минимум по горизонтали
    const SWIPE_MAX_Y = 45;   // максимум по вертикали
    const EDGE_ZONE   = 32;   // активируем жест только из этой «прибрежной» зоны

    let startX = 0;
    let startY = 0;
    let swipeStarted = false;

    const onStart = (e: TouchEvent) => {
      const t = e.touches[0];
      if (t.clientX <= EDGE_ZONE) {
        startX = t.clientX;
        startY = t.clientY;
        swipeStarted = true;
      }
    };

    const onEnd = (e: TouchEvent) => {
      if (!swipeStarted) return;
      const t  = e.changedTouches[0];
      const dx = t.clientX - startX;
      const dy = Math.abs(t.clientY - startY);

      // жёсткая проверка: горизонтальное движение достаточное,
      // вертикальный уход в допуске
      if (dx > SWIPE_MIN_X && dy < SWIPE_MAX_Y) {
        /* свайп вправо ─ открываем сайдбар */
        if (isProfileOpen || isProfileVisible) {
          closeProfile();
          setTimeout(openSidebar, 300);
        } else if (!isSidebarOpen && !isSidebarVisible) {
          openSidebar();
        }
      } else if (dx < -SWIPE_MIN_X && dy < SWIPE_MAX_Y) {
        /* свайп влево ─ открываем профиль */
        if (isSidebarOpen || isSidebarVisible) {
          closeSidebar();
          setTimeout(openProfile, 300);
        } else if (!isProfileOpen && !isProfileVisible) {
          openProfile();
        }
      }

      swipeStarted = false;
      startX = startY = 0;
    };

    window.addEventListener('touchstart', onStart, { passive: true });
    window.addEventListener('touchend',   onEnd,   { passive: true });

    return () => {
      window.removeEventListener('touchstart', onStart);
      window.removeEventListener('touchend',   onEnd);
    };
  }, [
    isSidebarOpen,
    isSidebarVisible,
    isProfileOpen,
    isProfileVisible,
  ]);

  /* ------------------------------------------------------------------ */
  return {
    /* состояние */
    isSidebarOpen,
    isSidebarVisible,
    isProfileOpen,
    isProfileVisible,
    /* методы */
    openSidebar,
    closeSidebar,
    toggleSidebar,
    openProfile,
    closeProfile,
    toggleProfile,
  };
};
