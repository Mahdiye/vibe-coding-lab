import { useLayoutEffect, useRef } from "react";

// Keep keyboard users in the prototype when a step replaces the focused button.
export function useStepFocus(step: boolean) {
  const panel = useRef<HTMLDivElement>(null);
  const previous = useRef(step);
  useLayoutEffect(() => {
    if (previous.current !== step) {
      panel.current?.focus({ preventScroll: true });
      panel.current?.scrollIntoView({ block: "nearest" });
      previous.current = step;
    }
  }, [step]);
  return panel;
}
