import { useEffect, useState } from "react";

export function useActiveService(serviceIds: readonly string[]): string {
  const [activeId, setActiveId] = useState<string>(serviceIds[0] ?? "");

  useEffect(() => {
    if (serviceIds.length === 0) {
      return;
    }

    const elements = serviceIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) {
      return;
    }

    let frame = 0;
    const updateActive = () => {
      frame = 0;
      const anchorY = window.innerHeight * 0.34;
      const firstRect = elements[0].getBoundingClientRect();

      if (firstRect.top > anchorY) {
        setActiveId(serviceIds[0]);
        return;
      }

      let current = serviceIds[0];
      for (const el of elements) {
        if (el.getBoundingClientRect().top <= anchorY) {
          current = el.id;
        }
      }
      setActiveId(current);
    };

    const onScroll = () => {
      if (!frame) {
        frame = window.requestAnimationFrame(updateActive);
      }
    };

    updateActive();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [serviceIds]);

  return activeId;
}
