import { lazy, Suspense, useEffect, useState } from "react";
import { Outlet, useLocation } from "react-router";
import { Header } from "./Header";

const ScrollProgress = lazy(() =>
  import("./ScrollProgress").then((module) => ({ default: module.ScrollProgress })),
);
const BackToTop = lazy(() =>
  import("./BackToTop").then((module) => ({ default: module.BackToTop })),
);
const LiveChat = lazy(() =>
  import("./LiveChat").then((module) => ({ default: module.LiveChat })),
);

export function RootLayout() {
  const location = useLocation();
  const [showEnhancements, setShowEnhancements] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  useEffect(() => {
    const browserWindow = window as Window & {
      requestIdleCallback?: (callback: () => void, options?: { timeout: number }) => number;
      cancelIdleCallback?: (handle: number) => void;
    };

    if (typeof browserWindow.requestIdleCallback === "function") {
      const idleId = browserWindow.requestIdleCallback(() => {
        setShowEnhancements(true);
      }, { timeout: 2000 });

      return () => browserWindow.cancelIdleCallback?.(idleId);
    }

    const timeoutId = window.setTimeout(() => {
      setShowEnhancements(true);
    }, 800);

    return () => window.clearTimeout(timeoutId);
  }, []);

  return (
    <>
      <Header />
      <Outlet />
      {showEnhancements && (
        <Suspense fallback={null}>
          <ScrollProgress />
          <BackToTop />
          <LiveChat />
        </Suspense>
      )}
    </>
  );
}
