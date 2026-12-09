import { useEffect } from "react";
import Lenis from "lenis";

let activeLenis: Lenis | null = null;

export function scrollToSection(targetId: string): void {
  const element = document.getElementById(targetId);
  if (!element) return;

  if (activeLenis) {
    activeLenis.scrollTo(element, { offset: -88 });
    return;
  }

  element.scrollIntoView({ behavior: "smooth", block: "start" });
}

export function useLenisScroll(): void {
  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) return;

    const lenis = new Lenis({
      autoRaf: true,
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      anchors: {
        offset: -88,
      },
    });

    activeLenis = lenis;

    return () => {
      activeLenis = null;
      lenis.destroy();
    };
  }, []);
}
