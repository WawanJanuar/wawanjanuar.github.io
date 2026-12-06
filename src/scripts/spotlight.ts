// Cursor-follow spotlight for any `.spot` element (ported from design-handoff/design/
// Main.dc.html's `spotFn`) — a single document-level delegated mousemove listener
// rather than one bound per element, so it covers every current and future `.spot`
// without re-initializing. `.spot-sm` is a CSS-only size variant, no JS difference.

let initialized = false;

export function initSpotlight() {
  if (initialized) return;
  initialized = true;

  // Cursor-follow spotlight needs a real hovering pointer — skip it on touch
  // devices instead of forcing a fake/stuck effect from tap events.
  const hasFinePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  if (!hasFinePointer) return;

  document.addEventListener("mousemove", (e) => {
    const target = e.target as HTMLElement | null;
    const el = target?.closest<HTMLElement>(".spot");
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    el.style.setProperty("--my", `${e.clientY - rect.top}px`);
  });
}
