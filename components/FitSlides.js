
"use client";

import { useEffect } from "react";

const MAX_SCALE = 1.22;
const FILL = 0.94;

export default function FitSlides() {
  useEffect(() => {
    const desktop = window.matchMedia(
      "(min-width: 1024px) and (min-height: 500px)"
    );

    const fit = () => {
      const header = parseFloat(
        getComputedStyle(document.documentElement)
          .getPropertyValue("--header-h")
      );

      document
        .querySelectorAll("[data-slide]:not(#home) > [data-fit]")
        .forEach((el) => {
          const apply = (z) => {
            el.style.zoom = z;
            el.style.setProperty("--fit", z);
          };

          apply(1);
          if (!desktop.matches) return;

          const room = (window.innerHeight - header) * FILL;

          const fits = () =>
            el.getBoundingClientRect().height <= room &&
            el.scrollWidth <= el.clientWidth + 1;

          if (!fits()) return;

          let low = 1;
          let high = MAX_SCALE;

          for (let i = 0; i < 7; i++) {
            const mid = (low + high) / 2;
            apply(mid);

            if (fits()) low = mid;
            else high = mid;
          }

          apply(low);
        });
    };

    fit();
    document.fonts?.ready.then(fit);

    const later = setTimeout(fit, 400);

    window.addEventListener("load", fit);
    window.addEventListener("resize", fit);

    return () => {
      clearTimeout(later);
      window.removeEventListener("load", fit);
      window.removeEventListener("resize", fit);
    };
  }, []);

  return null;
}
