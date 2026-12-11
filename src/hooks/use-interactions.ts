import { useCallback, type PointerEvent as ReactPointerEvent } from "react";

function precisePointer(event: ReactPointerEvent<HTMLElement>) {
  return (
    event.pointerType === "mouse" && !window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

export function useMagneticInteraction() {
  const onPointerMove = useCallback((event: ReactPointerEvent<HTMLElement>) => {
    if (!precisePointer(event)) return;
    const bounds = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - bounds.left - bounds.width / 2) * 0.16;
    const y = (event.clientY - bounds.top - bounds.height / 2) * 0.16;
    event.currentTarget.style.transform = `translate3d(${x}px, ${y}px, 0)`;
  }, []);

  const onPointerLeave = useCallback((event: ReactPointerEvent<HTMLElement>) => {
    event.currentTarget.style.transform = "translate3d(0, 0, 0)";
  }, []);

  return { onPointerMove, onPointerLeave };
}

export function useSpotlightInteraction() {
  return useCallback((event: ReactPointerEvent<HTMLElement>) => {
    if (event.pointerType !== "mouse") return;
    const bounds = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty("--spotlight-x", `${event.clientX - bounds.left}px`);
    event.currentTarget.style.setProperty("--spotlight-y", `${event.clientY - bounds.top}px`);
  }, []);
}

export function useTiltInteraction() {
  const onPointerMove = useCallback((event: ReactPointerEvent<HTMLElement>) => {
    if (!precisePointer(event)) return;
    const bounds = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    event.currentTarget.style.setProperty("--tilt-x", `${y * -5}deg`);
    event.currentTarget.style.setProperty("--tilt-y", `${x * 5}deg`);
  }, []);

  const onPointerLeave = useCallback((event: ReactPointerEvent<HTMLElement>) => {
    event.currentTarget.style.setProperty("--tilt-x", "0deg");
    event.currentTarget.style.setProperty("--tilt-y", "0deg");
  }, []);

  return { onPointerMove, onPointerLeave };
}
