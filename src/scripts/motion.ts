import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const desktopNav = window.matchMedia("(min-width: 1080px)");

const lenis = new Lenis({
  lerp: reduced ? 1 : 0.085,
  smoothWheel: !reduced,
});

lenis.on("scroll", ScrollTrigger.update);

gsap.ticker.add((time) => {
  lenis.raf(time * 1000);
});
gsap.ticker.lagSmoothing(0);

const header = document.querySelector<HTMLElement>("[data-header]");
const progress = document.querySelector<HTMLElement>("[data-progress]");
const toggle = document.querySelector<HTMLButtonElement>("[data-nav-toggle]");
const nav = document.querySelector<HTMLElement>("[data-nav]");

const syncHeader = (y: number, amount: number) => {
  header?.classList.toggle("is-scrolled", y > 8);
  if (progress) progress.style.transform = `scaleX(${amount})`;
};

syncHeader(window.scrollY, 0);

lenis.on("scroll", (instance) => {
  syncHeader(instance.scroll, instance.progress);
});

const syncInert = () => {
  if (!nav) return;
  const open = nav.classList.contains("is-open");
  if (!desktopNav.matches && !open) nav.setAttribute("inert", "");
  else nav.removeAttribute("inert");
};

const setNav = (open: boolean) => {
  nav?.classList.toggle("is-open", open);
  toggle?.setAttribute("aria-expanded", String(open));
  toggle?.setAttribute("aria-label", open ? "メニューを閉じる" : "メニューを開く");
  document.body.classList.toggle("is-locked", open);
  if (open) lenis.stop();
  else lenis.start();
  syncInert();
};

syncInert();

toggle?.addEventListener("click", () => {
  setNav(toggle.getAttribute("aria-expanded") !== "true");
});

document.querySelectorAll<HTMLAnchorElement>('a[href^="#"], a[href^="/#"]').forEach((anchor) => {
  anchor.addEventListener("click", (event) => {
    const href = anchor.getAttribute("href");
    if (!href || href === "#") return;
    const id = href.startsWith("/#") ? href.slice(1) : href;
    if (!id.startsWith("#")) return;
    const target = document.querySelector<HTMLElement>(id);
    if (!target) return;
    event.preventDefault();
    setNav(false);
    history.replaceState(null, "", id);
    lenis.scrollTo(target, { offset: -88 });
  });
});

window.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && nav?.classList.contains("is-open")) {
    setNav(false);
    toggle?.focus();
  }
});

desktopNav.addEventListener("change", (event) => {
  if (event.matches) setNav(false);
  syncInert();
});

const sections = ["concept", "space", "hours", "access"]
  .map((id) => document.getElementById(id))
  .filter((section): section is HTMLElement => section !== null);

sections.forEach((section) => {
  ScrollTrigger.create({
    trigger: section,
    start: "top 42%",
    end: "bottom 42%",
    onToggle: (self) => {
      const link = document.querySelector<HTMLAnchorElement>(
        `[data-nav] > a[href="#${section.id}"], [data-nav] > a[href="/#${section.id}"]`,
      );
      link?.classList.toggle("is-active", self.isActive);
    },
  });
});

if (!reduced) {
  gsap.to("[data-hero-item]", {
    y: 0,
    opacity: 1,
    duration: 1.15,
    stagger: 0.09,
    ease: "power3.out",
    delay: 0.05,
  });

  gsap.to("[data-hero-visual]", {
    clipPath: "inset(0% 0% 0% 0%)",
    duration: 1.45,
    ease: "power3.out",
  });

  gsap.to("[data-hero-visual] img", {
    scale: 1,
    duration: 1.7,
    ease: "power3.out",
  });

  document.querySelectorAll<HTMLElement>("[data-reveal]").forEach((el) => {
    gsap.from(el, {
      y: 32,
      opacity: 0,
      duration: 1,
      ease: "power3.out",
      scrollTrigger: {
        trigger: el,
        start: "top 88%",
      },
    });
  });

}

const refresh = () => ScrollTrigger.refresh();
window.addEventListener("load", refresh);
document.fonts?.ready.then(refresh);

if (location.hash) {
  const target = document.querySelector<HTMLElement>(location.hash);
  if (target) {
    requestAnimationFrame(() => {
      lenis.scrollTo(target, { offset: -88, immediate: true });
    });
  }
}
