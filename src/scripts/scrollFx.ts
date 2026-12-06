// Shared scroll-driven effects, ported 1:1 (arithmetic-for-arithmetic) from
// design-handoff/design/Main.dc.html's single `update()` method: word-per-word reveal
// (.sr > .sw), connector-line grow (.glw > .gl + .gl-dot), thesis one-by-one glow
// (.th-grid .tw), timeline lit (.m-tli), AUM bar grow (.chart-bars .bar). Kept as one
// rAF-throttled scroll+resize listener (matching the source) instead of one
// IntersectionObserver per effect — cheaper, and it's what the design itself does.

let initialized = false;

function clamp(v: number, a: number, b: number) {
  return Math.min(b, Math.max(a, v));
}

export function initScrollFx() {
  if (initialized) return;
  initialized = true;

  // Gates the `.tw`/`.m-tli` dim-by-default CSS (see global.css) — without it (no JS)
  // those elements just show their own baked-in "fully revealed" styling.
  document.documentElement.classList.add("cw-js");

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const update = () => {
    const vh = window.innerHeight || 800;
    const mobile = window.matchMedia("(max-width: 640px)").matches;
    const reduce = prefersReducedMotion;

    // word-per-word reveal
    document.querySelectorAll<HTMLElement>(".sr").forEach((b) => {
      const r = b.getBoundingClientRect();
      const p = reduce ? 1 : clamp((vh * 0.88 - r.top) / (vh * 0.5 + r.height * 0.5), 0, 1);
      const ws = b.querySelectorAll<HTMLElement>(".sw");
      const n = ws.length;
      ws.forEach((w, i) => {
        const v = clamp(p * (n + 3) - i, 0, 1);
        const k = Math.round(v * 24);
        if ((w as any)._k === k) return;
        (w as any)._k = k;
        w.style.opacity = (0.1 + 0.9 * v).toFixed(3);
        w.style.filter = mobile || v >= 1 ? "none" : `blur(${((1 - v) * 4).toFixed(2)}px)`;
      });
    });

    // connector line that grows downward
    document.querySelectorAll<HTMLElement>(".glw").forEach((g) => {
      const r = g.getBoundingClientRect();
      const p = reduce ? 1 : clamp((vh * 0.92 - r.top) / (r.height + vh * 0.3), 0, 1);
      const line = g.querySelector<HTMLElement>(".gl");
      const dot = g.querySelector<HTMLElement>(".gl-dot");
      if (line) line.style.transform = `scaleY(${p.toFixed(3)})`;
      if (dot) {
        dot.style.transform = `translateY(${(p * r.height - 3).toFixed(1)}px)`;
        dot.style.opacity = p > 0.02 ? "1" : "0";
      }
    });

    // thesis CYCLE/DATA/VALUE/STREAK — light up one at a time
    const th = document.querySelector(".th-grid");
    if (th) {
      const r = th.getBoundingClientRect();
      const ws = th.querySelectorAll(".tw");
      const p = reduce ? 1 : clamp((vh * 0.8 - r.top) / (r.height * 0.9), 0, 1);
      const a = Math.min(ws.length - 1, Math.floor(p * ws.length));
      ws.forEach((w, i) => {
        w.classList.toggle("done", i < a || p >= 1);
        w.classList.toggle("on", i === a && p > 0);
      });
    }

    // sejarah timeline dots
    document.querySelectorAll<HTMLElement>(".m-tli").forEach((it) => {
      const r = it.getBoundingClientRect();
      it.classList.toggle("lit", reduce || r.top < vh * 0.72);
    });

    // AUM bars growing
    const ch = document.querySelector(".chart-bars");
    if (ch) {
      const r = ch.getBoundingClientRect();
      const p = reduce ? 1 : clamp((vh * 0.95 - r.top) / (r.height + vh * 0.2), 0, 1);
      const cols = ch.querySelectorAll<HTMLElement>(".bar");
      const n = cols.length;
      cols.forEach((b, i) => {
        const v = clamp(p * (n * 0.55 + 1) - i * 0.55, 0, 1);
        b.style.transform = `scaleY(${(0.03 + 0.97 * v).toFixed(3)})`;
        const lbl = b.previousElementSibling as HTMLElement | null;
        if (lbl) lbl.style.opacity = v.toFixed(3);
      });
    }
  };

  if (prefersReducedMotion) {
    update();
    return;
  }

  let raf: number | null = null;
  const onScroll = () => {
    if (raf) return;
    raf = requestAnimationFrame(() => {
      raf = null;
      update();
    });
  };

  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);
  onScroll();
}
