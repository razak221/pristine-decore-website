import { useEffect } from "react";

/**
 * Call at the top of each public page to record a page view in Supabase.
 * Example: useTracker("home")
 */
export function useTracker(page: string) {
  useEffect(() => {
    let isCancelled = false;
    const browserWindow = window as Window & {
      requestIdleCallback?: (callback: () => void, options?: { timeout: number }) => number;
      cancelIdleCallback?: (handle: number) => void;
    };

    const recordPageView = async () => {
      try {
        const { traffic } = await import("../lib/db");
        if (!isCancelled) {
          await traffic.recordView(page);
        }
      } catch {
        // Skip analytics if the network or backend is unavailable.
      }
    };

    if (typeof browserWindow.requestIdleCallback === "function") {
      const idleId = browserWindow.requestIdleCallback(() => {
        void recordPageView();
      }, { timeout: 2500 });

      return () => {
        isCancelled = true;
        browserWindow.cancelIdleCallback?.(idleId);
      };
    }

    const timeoutId = window.setTimeout(() => {
      void recordPageView();
    }, 1200);

    return () => {
      isCancelled = true;
      window.clearTimeout(timeoutId);
    };
  }, [page]);
}
