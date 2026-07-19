import { useEffect, useRef } from "react";

/** Animate.css v4 animation names (from @keyframes in animate.css) */
export const ANIMATIONS = [
  "bounce",
  "flash",
  "pulse",
  "rubberBand",
  "shakeX",
  "shakeY",
  "headShake",
  "swing",
  "tada",
  "wobble",
  "jello",
  "heartBeat",
  "backInDown",
  "backInLeft",
  "backInRight",
  "backInUp",
  "backOutDown",
  "backOutLeft",
  "backOutRight",
  "backOutUp",
  "bounceIn",
  "bounceInDown",
  "bounceInLeft",
  "bounceInRight",
  "bounceInUp",
  "bounceOut",
  "bounceOutDown",
  "bounceOutLeft",
  "bounceOutRight",
  "bounceOutUp",
  "fadeIn",
  "fadeInDown",
  "fadeInDownBig",
  "fadeInLeft",
  "fadeInLeftBig",
  "fadeInRight",
  "fadeInRightBig",
  "fadeInUp",
  "fadeInUpBig",
  "fadeInTopLeft",
  "fadeInTopRight",
  "fadeInBottomLeft",
  "fadeInBottomRight",
  "fadeOut",
  "fadeOutDown",
  "fadeOutDownBig",
  "fadeOutLeft",
  "fadeOutLeftBig",
  "fadeOutRight",
  "fadeOutRightBig",
  "fadeOutUp",
  "fadeOutUpBig",
  "fadeOutTopLeft",
  "fadeOutTopRight",
  "fadeOutBottomRight",
  "fadeOutBottomLeft",
  "flip",
  "flipInX",
  "flipInY",
  "flipOutX",
  "flipOutY",
  "lightSpeedInRight",
  "lightSpeedInLeft",
  "lightSpeedOutRight",
  "lightSpeedOutLeft",
  "rotateIn",
  "rotateInDownLeft",
  "rotateInDownRight",
  "rotateInUpLeft",
  "rotateInUpRight",
  "rotateOut",
  "rotateOutDownLeft",
  "rotateOutDownRight",
  "rotateOutUpLeft",
  "rotateOutUpRight",
  "hinge",
  "jackInTheBox",
  "rollIn",
  "rollOut",
  "zoomIn",
  "zoomInDown",
  "zoomInLeft",
  "zoomInRight",
  "zoomInUp",
  "zoomOut",
  "zoomOutDown",
  "zoomOutLeft",
  "zoomOutRight",
  "zoomOutUp",
  "slideInDown",
  "slideInLeft",
  "slideInRight",
  "slideInUp",
  "slideOutDown",
  "slideOutLeft",
  "slideOutRight",
  "slideOutUp",
] as const;

export type AnimationName = (typeof ANIMATIONS)[number];

const ANIMATION_SET = new Set<string>(ANIMATIONS);

function findAnimation(el: HTMLElement): string {
  return (
    Array.from(el.classList)
      .map((c) => c.replace(/^animate__/, ""))
      .find((c) => ANIMATION_SET.has(c)) || ""
  );
}

export interface WowOptions {
  boxClass?: string;
  animateClass?: string;
  offset?: number;
  mobile?: boolean;
  live?: boolean;
  callback?: ((el: HTMLElement) => void) | null;
  scrollContainer?: HTMLElement | null;
  once?: boolean;
  refreshTrigger?: string | number | null;
}

export function useWOW({
  boxClass = "wow",
  animateClass = "animate__animated",
  offset = 0,
  mobile = true,
  live = true,
  callback = null,
  scrollContainer = null,
  once = true,
  refreshTrigger = null,
}: WowOptions = {}) {
  const callbackRef = useRef(callback);
  useEffect(() => {
    callbackRef.current = callback;
  }, [callback]);

  useEffect(() => {
    if (!mobile && /Mobi/.test(navigator.userAgent)) return;

    const root = scrollContainer || null;

    const getElements = () =>
      Array.from(
        (root || document).getElementsByClassName(boxClass)
      ) as HTMLElement[];

    // Dedup state is kept local to this effect run (NOT on the element's
    // dataset). Dataset flags would leak across effect re-runs (React
    // StrictMode double-mount, HMR, refreshTrigger/pathname changes), which
    // left elements unobserved by the surviving observer and stuck hidden.
    const observed = new WeakSet<HTMLElement>();
    const inView = new WeakSet<HTMLElement>();
    // Elements currently mid entrance-animation. Entrance animations translate
    // the element from far off-screen (e.g. fadeInRightBig starts at
    // translate3d(2000px,0,0)), which drives intersectionRatio to 0 while the
    // animation plays. Without this guard, the ratio===0 reset branch fires
    // during the animation and cancels it, creating an infinite thrash loop
    // that leaves the element hidden.
    const animating = new WeakSet<HTMLElement>();
    const cooldownTimers = new Map<HTMLElement, ReturnType<typeof setTimeout>>();

    // Ratio at which an element is considered "in view" and plays.
    const PLAY_RATIO = 0.1;

    const parseMs = (v?: string) => {
      if (!v) return 0;
      const n = parseFloat(v);
      if (Number.isNaN(n)) return 0;
      return v.trim().endsWith("ms") ? n : n * 1000;
    };

    const animateIn = (el: HTMLElement) => {
      const animName = findAnimation(el);
      const normalized = animName ? `animate__${animName}` : "";

      // Restart the keyframes if replaying (once === false).
      if (normalized) el.classList.remove(normalized);
      void el.offsetWidth; // reflow

      el.classList.add(animateClass);
      if (normalized) {
        el.classList.add(normalized);
        el.dataset._wowAnim = normalized;
      }

      const delay = el.dataset.wowDelay;
      const duration = el.dataset.wowDuration;
      if (delay) el.style.animationDelay = delay;
      if (duration) el.style.animationDuration = duration;

      // Guard against transform-driven intersection changes until the entrance
      // animation has finished. Default animate.css duration is 1s.
      const cooldown = (parseMs(duration) || 1000) + parseMs(delay) + 150;
      animating.add(el);
      const existing = cooldownTimers.get(el);
      if (existing) clearTimeout(existing);
      cooldownTimers.set(
        el,
        setTimeout(() => animating.delete(el), cooldown)
      );

      if (callbackRef.current) {
        requestAnimationFrame(() => callbackRef.current?.(el));
      }
    };

    const animateReset = (el: HTMLElement) => {
      const prev = el.dataset._wowAnim;
      el.classList.remove(animateClass);
      if (prev) el.classList.remove(prev);
      el.style.animationDelay = "";
      el.style.animationDuration = "";
    };

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          const el = entry.target as HTMLElement;

          if (entry.intersectionRatio >= PLAY_RATIO) {
            // Enter: play once per entry (avoid re-triggering on each crossing).
            if (inView.has(el)) return;
            inView.add(el);
            animateIn(el);
            if (once) obs.unobserve(el);
          } else if (entry.intersectionRatio === 0) {
            // Only reset when the element is fully out of view (genuine
            // scroll-away), never while it is still animating in — its own
            // transform can push it off-screen and would otherwise cancel the
            // animation in a loop.
            if (!once && inView.has(el) && !animating.has(el)) {
              inView.delete(el);
              animateReset(el);
            }
          }
          // 0 < ratio < PLAY_RATIO: keep current state (do nothing).
        });
      },
      {
        root,
        threshold: [0, PLAY_RATIO],
        rootMargin: `${offset}px 0px`,
      }
    );

    const observeEl = (el: HTMLElement) => {
      if (observed.has(el)) return;
      observed.add(el);
      observer.observe(el);
    };

    getElements().forEach(observeEl);

    let mutationObs: MutationObserver | null = null;
    if (live) {
      mutationObs = new MutationObserver((mutations) => {
        const hasAddedNodes = mutations.some((m) => m.addedNodes.length > 0);
        if (!hasAddedNodes) return;

        getElements().forEach(observeEl);
      });

      mutationObs.observe(root || document.body, {
        childList: true,
        subtree: true,
      });
    }

    return () => {
      observer.disconnect();
      mutationObs?.disconnect();
      for (const timer of cooldownTimers.values()) {
        clearTimeout(timer);
      }
    };
  }, [
    refreshTrigger,
    boxClass,
    animateClass,
    offset,
    mobile,
    live,
    scrollContainer,
    once,
  ]);
}
