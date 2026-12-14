"use client";

import { useEffect, useState, useRef, useCallback } from "react";

export interface ScrollSpyOptions {
  offset?: number;
  threshold?: number | number[];
  rootMargin?: string;
}

const DEFAULT_THRESHOLD = [0, 0.02, 0.05, 0.1, 0.25, 0.5];

export function useScrollSpy(
  sectionIds: string[],
  options: ScrollSpyOptions = {}
) {
  const {
    offset = 112,
    threshold = DEFAULT_THRESHOLD,
    rootMargin = "-112px 0px -55% 0px",
  } = options;

  const [activeSection, setActiveSection] = useState<string>("");
  const isProgrammaticScroll = useRef(false);
  const scrollTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const idsKey = sectionIds.join(",");
  const thresholdKey = Array.isArray(threshold) ? threshold.join(",") : String(threshold);

  // Smooth scroll back to top (Hero) and clear active nav state
  const scrollToTop = useCallback(() => {
    isProgrammaticScroll.current = true;
    setActiveSection("");

    if (scrollTimeoutRef.current) {
      clearTimeout(scrollTimeoutRef.current);
    }

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });

    scrollTimeoutRef.current = setTimeout(() => {
      isProgrammaticScroll.current = false;
    }, 850);
  }, []);

  // Smooth scroll handler that compensates for floating navbar height
  const scrollToSection = useCallback(
    (id: string) => {
      const element = document.getElementById(id);
      if (!element) return;

      isProgrammaticScroll.current = true;
      setActiveSection(id);

      if (scrollTimeoutRef.current) {
        clearTimeout(scrollTimeoutRef.current);
      }

      const navHeight = offset;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - navHeight;

      window.scrollTo({
        top: Math.max(0, offsetPosition),
        behavior: "smooth",
      });

      // Unlock manual scroll spy after scroll animation finishes
      scrollTimeoutRef.current = setTimeout(() => {
        isProgrammaticScroll.current = false;
      }, 850);
    },
    [offset]
  );

  useEffect(() => {
    const ids = idsKey ? idsKey.split(",") : [];
    if (typeof window === "undefined" || ids.length === 0) return;

    const visibleIds = new Set<string>();
    let rafId: number | null = null;

    const resolveActiveSection = () => {
      if (isProgrammaticScroll.current) return;

      const scrollY = window.scrollY;
      const scrollHeight = document.documentElement.scrollHeight;
      const clientHeight = document.documentElement.clientHeight;

      // Clear active pill while at the top (Hero) of the page
      if (scrollY < 200) {
        setActiveSection("");
        return;
      }

      if (scrollY + clientHeight >= scrollHeight - 50) {
        setActiveSection(ids[ids.length - 1]);
        return;
      }

      const activationLine = Math.max(offset + 48, clientHeight * 0.35);

      // Prefer sections currently intersecting the IntersectionObserver focus band
      const intersectingOrdered = ids.filter((id) => visibleIds.has(id));
      const candidates = intersectingOrdered.length > 0 ? intersectingOrdered : ids;

      let matchedId: string | null = null;
      for (const id of candidates) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= activationLine && rect.bottom > offset) {
          matchedId = id;
        }
      }

      if (matchedId) {
        setActiveSection(matchedId);
      } else if (intersectingOrdered.length > 0) {
        setActiveSection(intersectingOrdered[0]);
      } else {
        setActiveSection("");
      }
    };

    const observerCallback: IntersectionObserverCallback = (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          visibleIds.add(entry.target.id);
        } else {
          visibleIds.delete(entry.target.id);
        }
      }
      resolveActiveSection();
    };

    const parsedThreshold = thresholdKey.includes(",")
      ? thresholdKey.split(",").map(Number)
      : Number(thresholdKey);

    const observer = new IntersectionObserver(observerCallback, {
      rootMargin,
      threshold: parsedThreshold,
    });

    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) {
        observer.observe(el);
      }
    });

    const handleScroll = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = null;
        resolveActiveSection();
      });
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    resolveActiveSection();

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", handleScroll);
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
      if (scrollTimeoutRef.current) {
        clearTimeout(scrollTimeoutRef.current);
      }
    };
  }, [idsKey, offset, rootMargin, thresholdKey]);

  return { activeSection, scrollToSection, scrollToTop, setActiveSection };
}
