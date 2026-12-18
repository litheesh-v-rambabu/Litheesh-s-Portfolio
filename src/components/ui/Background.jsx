import { Suspense, lazy, useEffect, useState } from "react";

const StarsCanvas = lazy(() => import("../canvas/Stars"));

// The original site's backdrop: deep navy with the pink star field across
// every page (the purple wave artwork sits in the home page intro). The star field
// loads after the page is up and is skipped for people who prefer less motion.
const Background = () => {
  const [showStars, setShowStars] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    const start = () => setShowStars(true);
    const id = "requestIdleCallback" in window ? window.requestIdleCallback(start, { timeout: 1500 }) : setTimeout(start, 600);
    return () => ("cancelIdleCallback" in window ? window.cancelIdleCallback(id) : clearTimeout(id));
  }, []);

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-primary">
      {showStars && (
        <div className="absolute inset-0 opacity-90">
          <Suspense fallback={null}>
            <StarsCanvas />
          </Suspense>
        </div>
      )}
    </div>
  );
};

export default Background;
