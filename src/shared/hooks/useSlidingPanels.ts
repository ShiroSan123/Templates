import { useState, useEffect } from 'react';

/* настройте под себя */
const EDGE_ZONE   = 32;
const SWIPE_MIN_X = 70;
const SWIPE_MAX_Y = 45;
const ANIM_MS     = 300;

export const useSlidingPanels = () => {
  /* ----------------- STATE ------------------------------------------ */
  const [isSidebarOpen,    setSidebarOpen]  = useState(false);
  const [isProfileOpen,    setProfileOpen]  = useState(false);
  const [isSidebarVisible, setSidebarVis]   = useState(false);
  const [isProfileVisible, setProfileVis]   = useState(false);

  /* ----------------- HELPERS ---------------------------------------- */
  const openSidebar  = () => {
    if (isProfileOpen || isProfileVisible) return;
    setSidebarVis(true);
    requestAnimationFrame(() => setSidebarOpen(true));
  };
  const closeSidebar = () => {
    setSidebarOpen(false);
    setTimeout(() => setSidebarVis(false), ANIM_MS);
  };

  const openProfile  = () => {
    if (isSidebarOpen || isSidebarVisible) return;
    setProfileVis(true);
    requestAnimationFrame(() => setProfileOpen(true));
  };
  const closeProfile = () => {
    setProfileOpen(false);
    setTimeout(() => setProfileVis(false), ANIM_MS);
  };

  const toggleSidebar = () => (isSidebarOpen ? closeSidebar() : openSidebar());
  const toggleProfile = () => (isProfileOpen ? closeProfile() : openProfile());

  /* ----------------- SWIPE HANDLER ---------------------------------- */
  useEffect(() => {
    const catcher = document.getElementById('edge-swipe-catcher');
    if (!catcher) return;

    let startX = 0;
    let startY = 0;
    let tracking = false;

    /* pointer events лучше поддерживаются во всех браузерах */
    const onPointerDown = (e: PointerEvent) => {
      if (e.pointerType !== 'touch') return;
      startX = e.clientX;
      startY = e.clientY;
      tracking = true;
      /* запретим горизонтальный back-swipe у браузера */
      e.preventDefault();
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!tracking) return;
      const dx = e.clientX - startX;
      const dy = Math.abs(e.clientY - startY);

      /* если пользователь ушёл вертикально – отменяем трек */
      if (dy > SWIPE_MAX_Y) tracking = false;

      /* при желании можно показывать «тянущуюся» панель здесь */
    };

    const onPointerUp = (e: PointerEvent) => {
      if (!tracking) return;
      const dx = e.clientX - startX;
      const dy = Math.abs(e.clientY - startY);

      if (dx > SWIPE_MIN_X && dy < SWIPE_MAX_Y) {
        // свайп вправо – sidebar
        if (isProfileOpen || isProfileVisible) {
          closeProfile();
          setTimeout(openSidebar, ANIM_MS);
        } else {
          openSidebar();
        }
      } else if (dx < -SWIPE_MIN_X && dy < SWIPE_MAX_Y) {
        // свайп влево – profile
        if (isSidebarOpen || isSidebarVisible) {
          closeSidebar();
          setTimeout(openProfile, ANIM_MS);
        } else {
          openProfile();
        }
      }
      tracking = false;
    };

    catcher.addEventListener('pointerdown', onPointerDown, { passive: false });
    catcher.addEventListener('pointermove', onPointerMove, { passive: false });
    catcher.addEventListener('pointerup',   onPointerUp,   { passive: false });
    catcher.addEventListener('pointercancel', () => (tracking = false));

    return () => {
      catcher.removeEventListener('pointerdown', onPointerDown);
      catcher.removeEventListener('pointermove', onPointerMove);
      catcher.removeEventListener('pointerup',   onPointerUp);
      catcher.removeEventListener('pointercancel', () => (tracking = false));
    };
  }, [
    isSidebarOpen,
    isSidebarVisible,
    isProfileOpen,
    isProfileVisible,
  ]);

  /* ----------------- EXPORT ----------------------------------------- */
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
