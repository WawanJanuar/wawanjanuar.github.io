// Portfolio-transparan carousel — advances every 4s, pauses on hover/tab-hidden/
// reduced-motion, resets its timer on manual tab click, and auto-scrolls the tab list
// into view on the mobile horizontal-scroll layout. Ported from design-handoff/design/
// Main.dc.html's componentDidMount (pfTimer/pfScroll/pfHover) — DOM-dataset-driven,
// matching this codebase's existing portfolioModal.ts style.

let initialized = false;

export function initPfAutoplay() {
  if (initialized) return;
  initialized = true;

  const grid = document.querySelector<HTMLElement>(".pf-grid");
  const list = document.querySelector<HTMLElement>(".pf-list");
  const tabs = Array.from(document.querySelectorAll<HTMLButtonElement>(".pf-tab"));
  const feat = document.querySelector<HTMLAnchorElement>(".pf-feat");
  if (!grid || !list || !feat || tabs.length === 0) return;

  const featImg = feat.querySelector<HTMLImageElement>(".pf-feat-img");
  const featDate = feat.querySelector<HTMLElement>(".pf-feat-date");
  const featBadge = feat.querySelector<HTMLElement>(".pf-feat-badge");
  const featTitle = feat.querySelector<HTMLElement>(".pf-feat-title");
  const featSummary = feat.querySelector<HTMLElement>(".pf-feat-summary");

  let index = 0;
  let elapsed = 0;
  let prev = Date.now();
  let hover = false;

  function scrollIntoView() {
    const on = list!.querySelector<HTMLElement>(".pf-tab.on");
    if (on && list!.scrollWidth > list!.clientWidth + 4) {
      list!.scrollTo({ left: on.offsetLeft - 20, behavior: "smooth" });
    }
  }

  function render() {
    tabs.forEach((t, i) => {
      t.classList.toggle("on", i === index);
      t.setAttribute("aria-selected", i === index ? "true" : "false");
    });
    const t = tabs[index];
    if (!t) return;
    if (featImg) {
      featImg.src = t.dataset.img ?? "";
      featImg.alt = t.dataset.alt ?? "";
    }
    if (featDate) featDate.textContent = t.dataset.date ?? "";
    if (featBadge) featBadge.textContent = t.dataset.badge ?? "";
    if (featTitle) featTitle.textContent = t.dataset.title ?? "";
    if (featSummary) featSummary.textContent = t.dataset.summary ?? "";
    feat!.href = t.dataset.img ?? "#";
    scrollIntoView();
  }

  function goTo(i: number) {
    elapsed = 0;
    index = i;
    render();
  }

  tabs.forEach((t, i) => {
    t.addEventListener("click", () => goTo(i));
  });

  grid.addEventListener("mouseenter", () => {
    hover = true;
  });
  grid.addEventListener("mouseleave", () => {
    hover = false;
  });

  render();

  window.setInterval(() => {
    const now = Date.now();
    const dt = now - prev;
    prev = now;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (hover || document.hidden || reduce) return;
    elapsed += dt;
    if (elapsed >= 4000) {
      elapsed = 0;
      index = (index + 1) % tabs.length;
      render();
    }
  }, 200);
}
