import { useEffect, useState } from 'react';
import { ReactLenis } from 'lenis/react';

const SmoothScroll = ({ children }) => {
  const [shouldSmoothScroll, setShouldSmoothScroll] = useState(true);

  useEffect(() => {
    // Respect user's system preference for reduced motion
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setShouldSmoothScroll(!mediaQuery.matches);

    const handleChange = (e) => {
      setShouldSmoothScroll(!e.matches);
    };

    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  if (!shouldSmoothScroll) {
    return <>{children}</>;
  }

  return (
    <ReactLenis 
      root 
      options={{
        duration: 1.2,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // Custom subtle easing
        smoothWheel: true,
        smoothTouch: false, // Default is usually false for mobile to preserve native feel
        wheelMultiplier: 1,
        touchMultiplier: 2,
      }}
    >
      {children}
    </ReactLenis>
  );
};

export default SmoothScroll;
