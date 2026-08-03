import { useEffect, useRef, useCallback } from 'react';

/**
 * Triggers callback when sentinel element enters viewport.
 * Used for paginated movie lists.
 */
export function useInfiniteScroll(callback, { enabled = true, rootMargin = '200px' } = {}) {
  const observerRef = useRef(null);
  const sentinelRef = useRef(null);

  const setSentinel = useCallback(
    (node) => {
      if (observerRef.current) {
        observerRef.current.disconnect();
      }

      if (!node || !enabled) {
        sentinelRef.current = node;
        return;
      }

      sentinelRef.current = node;
      observerRef.current = new IntersectionObserver(
        (entries) => {
          if (entries[0]?.isIntersecting) {
            callback();
          }
        },
        { rootMargin },
      );
      observerRef.current.observe(node);
    },
    [callback, enabled, rootMargin],
  );

  useEffect(() => {
    return () => observerRef.current?.disconnect();
  }, []);

  return setSentinel;
}
