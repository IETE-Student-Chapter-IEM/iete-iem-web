import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";
import { scrollToElement } from "../../lib/scroll";

/**
 * Handles hash scrolling across route changes (e.g. /join-us -> /#team)
 * and restores the top of the page when navigating to a new path.
 * Retries a few times so the target exists after the page transition mounts.
 */
export default function ScrollManager() {
  const { pathname, hash, key } = useLocation();
  const previousPath = useRef(pathname);

  useEffect(() => {
    const pathChanged = previousPath.current !== pathname;
    previousPath.current = pathname;
    const timers = [];

    if (hash) {
      const id = decodeURIComponent(hash.slice(1));
      const delays = pathChanged ? [280, 420, 600, 820] : [60, 180, 340];

      const attempt = (index) => {
        if (document.getElementById(id)) {
          scrollToElement(id, { behavior: pathChanged ? "auto" : undefined });
          return;
        }
        if (index + 1 < delays.length) {
          timers.push(
            window.setTimeout(() => attempt(index + 1), delays[index + 1] - delays[index]),
          );
        }
      };

      timers.push(window.setTimeout(() => attempt(0), delays[0]));
    } else {
      const timer = window.setTimeout(
        () => window.scrollTo({ top: 0, left: 0, behavior: "auto" }),
        pathChanged ? 260 : 0,
      );
      timers.push(timer);
    }

    return () => timers.forEach((timer) => window.clearTimeout(timer));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);

  return null;
}
