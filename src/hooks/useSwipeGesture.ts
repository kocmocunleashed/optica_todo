import { useRef } from 'react';

export function useSwipeGesture(onLeft: () => void, onRight: () => void) {
  const startX = useRef(0);
  return {
    onPointerDown: (event: React.PointerEvent) => {
      startX.current = event.clientX;
    },
    onPointerUp: (event: React.PointerEvent) => {
      const delta = event.clientX - startX.current;
      if (delta < -72) onLeft();
      if (delta > 72) onRight();
    }
  };
}
