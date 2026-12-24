import { useEffect, useLayoutEffect, useRef, useState, type TransitionEvent } from "react";
import { useLocation, useOutlet } from "react-router-dom";

const LEAVE_MS = 200;

function prefersReducedMotion() {
  return window.matchMedia?.("(prefers-reduced-motion: reduce)").matches === true;
}

function scrollAfterChange(hash: string) {
  if (hash) {
    const target = document.getElementById(decodeURIComponent(hash.slice(1)));
    if (target) {
      target.scrollIntoView();
      return;
    }
  }

  window.scrollTo({ top: 0, left: 0, behavior: "auto" });
}

export function PageTransition() {
  const location = useLocation();
  const outlet = useOutlet();
  const [displayPath, setDisplayPath] = useState(location.pathname);
  const [leaving, setLeaving] = useState(false);
  const heldNode = useRef(outlet);
  const latest = useRef({ path: location.pathname, node: outlet, hash: location.hash });
  const leavingRef = useRef(false);

  latest.current = { path: location.pathname, node: outlet, hash: location.hash };

  const showingPrevious = displayPath !== location.pathname;
  if (!showingPrevious && !leaving) {
    heldNode.current = outlet;
  }

  function finishLeave() {
    if (!leavingRef.current) return;
    leavingRef.current = false;
    heldNode.current = latest.current.node;
    setDisplayPath(latest.current.path);
    setLeaving(false);
    scrollAfterChange(latest.current.hash);
  }

  useLayoutEffect(() => {
    if (location.pathname === displayPath) {
      if (leavingRef.current) {
        leavingRef.current = false;
        setLeaving(false);
      }
      return;
    }

    if (prefersReducedMotion()) {
      heldNode.current = latest.current.node;
      setDisplayPath(location.pathname);
      setLeaving(false);
      scrollAfterChange(location.hash);
      return;
    }

    leavingRef.current = true;
    setLeaving(true);
  }, [displayPath, location.hash, location.pathname]);

  useEffect(() => {
    if (!leaving) return;

    const timer = window.setTimeout(finishLeave, LEAVE_MS + 40);
    return () => window.clearTimeout(timer);
  }, [leaving, displayPath]);

  function onTransitionEnd(event: TransitionEvent<HTMLDivElement>) {
    if (event.target !== event.currentTarget || event.propertyName !== "opacity") return;
    if (leavingRef.current) finishLeave();
  }

  return (
    <div
      className={leaving ? "page-transition is-leaving" : "page-transition"}
      onTransitionEnd={onTransitionEnd}
    >
      {showingPrevious || leaving ? heldNode.current : outlet}
    </div>
  );
}
