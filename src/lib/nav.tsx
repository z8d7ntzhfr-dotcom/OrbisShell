import { useEffect } from "react";

export type NavigationAction = "up" | "down" | "left" | "right" | "confirm" | "back" | "quick";

export type ControllerLayout = "dualshock" | "xbox";

interface NavigationOptions {
  onAction: (action: NavigationAction) => void;
}

const keys: Record<string, NavigationAction> = {
  ArrowUp: "up",
  ArrowDown: "down",
  ArrowLeft: "left",
  ArrowRight: "right",
  Escape: "back",
  q: "quick",
  Q: "quick",
};

function moveFocus(action: NavigationAction): void {
  const directions: Partial<Record<NavigationAction, [number, number]>> = {
    up: [0, -1],
    down: [0, 1],
    left: [-1, 0],
    right: [1, 0],
  };
  const direction = directions[action];

  if (!direction) return;

  const items = Array.from(
    document.querySelectorAll<HTMLElement>("[data-nav-item]:not(:disabled)"),
  ).filter((item) => item.offsetParent !== null);
  if (items.length === 0) return;

  const current = document.activeElement as HTMLElement | null;
  const origin = current?.matches("[data-nav-item]")
    ? current.getBoundingClientRect()
    : items[0].getBoundingClientRect();
  const originX = origin.left + origin.width / 2;
  const originY = origin.top + origin.height / 2;

  const next = items
    .filter((item) => item !== current)
    .map((item) => {
      const rect = item.getBoundingClientRect();
      const dx = rect.left + rect.width / 2 - originX;
      const dy = rect.top + rect.height / 2 - originY;
      const forward = dx * direction[0] + dy * direction[1];
      const cross = Math.abs(dx * direction[1] - dy * direction[0]);
      return { item, score: forward > 0 ? forward + cross * 1.5 : Infinity };
    })
    .sort((a, b) => a.score - b.score)[0];

  (next?.score !== undefined && Number.isFinite(next.score) ? next.item : items[0]).focus();
}

export function useDeckNavigation({ onAction }: NavigationOptions): void {
  useEffect(() => {
    let frame = 0;
    let previousButtons = new Set<number>();
    let previousDirection: NavigationAction | null = null;
    let directionAt = 0;

    const handleKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (target?.matches("input, textarea, select, [contenteditable='true']")) return;

      const action = keys[event.code === "KeyQ" ? "Q" : event.key];
      if (action) {
        event.preventDefault();
        if (["up", "down", "left", "right"].includes(action)) moveFocus(action);
        else onAction(action);
      } else if (event.key === "Enter" || event.key === " ") {
        if (target?.matches("[data-nav-item]")) {
          event.preventDefault();
          target.click();
          onAction("confirm");
        }
      }
    };

    const pollGamepads = () => {
      const gamepad = Array.from(navigator.getGamepads?.() ?? []).find(Boolean);
      if (gamepad) {
        const pressed = new Set(
          gamepad.buttons.flatMap((button, index) => (button.pressed ? [index] : [])),
        );
        const confirmButton = 0;
        const backButton = 1;
        const directionalInput =
          gamepad.axes[0] < -0.65
            ? "left"
            : gamepad.axes[0] > 0.65
              ? "right"
              : gamepad.axes[1] < -0.65
                ? "up"
                : gamepad.axes[1] > 0.65
                  ? "down"
                  : gamepad.buttons[12]?.pressed
                    ? "up"
                    : gamepad.buttons[13]?.pressed
                      ? "down"
                      : gamepad.buttons[14]?.pressed
                        ? "left"
                        : gamepad.buttons[15]?.pressed
                          ? "right"
                          : null;

        if (directionalInput) {
          const now = performance.now();
          if (directionalInput !== previousDirection || now - directionAt > 240) {
            moveFocus(directionalInput);
            directionAt = now;
          }
        }

        if (pressed.has(confirmButton) && !previousButtons.has(confirmButton)) {
          const active = document.activeElement as HTMLElement | null;
          active?.matches("[data-nav-item]") && active.click();
          onAction("confirm");
        }
        if (pressed.has(backButton) && !previousButtons.has(backButton)) onAction("back");
        if (pressed.has(9) && !previousButtons.has(9)) onAction("quick");

        previousDirection = directionalInput;
        previousButtons = pressed;
      } else {
        previousDirection = null;
        previousButtons = new Set();
      }
      frame = requestAnimationFrame(pollGamepads);
    };

    window.addEventListener("keydown", handleKeyDown);
    frame = requestAnimationFrame(pollGamepads);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      cancelAnimationFrame(frame);
    };
  }, [onAction]);
}

export function buttonGlyphs(layout: ControllerLayout) {
  return layout === "dualshock"
    ? { confirm: "✕", back: "○", menu: "△", options: "□" }
    : { confirm: "A", back: "B", menu: "Y", options: "X" };
}
