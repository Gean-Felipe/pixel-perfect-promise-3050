import { useEffect, type RefObject } from "react";

export function useSiteMotion(rootRef: RefObject<HTMLElement | null>) {
  useEffect(() => {
    let cleanup: (() => void) | undefined;
    let cancelled = false;

    async function setupMotion() {
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger"),
      ]);
      if (cancelled || !rootRef.current) return;

      gsap.registerPlugin(ScrollTrigger);
      const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduceMotion) return;

      const context = gsap.context(() => {
        const heroTimeline = gsap.timeline({ defaults: { ease: "power4.out" } });
        heroTimeline
          .fromTo(
            "[data-hero-word]",
            { yPercent: 115 },
            { yPercent: 0, duration: 1.15, stagger: 0.1 },
          )
          .fromTo(
            "[data-hero-fade]",
            { opacity: 0, y: 24 },
            { opacity: 1, y: 0, duration: 0.8, stagger: 0.08 },
            "-=0.65",
          )
          .fromTo(
            "[data-hero-object]",
            { opacity: 0, scale: 0.75, rotate: -8 },
            { opacity: 1, scale: 1, rotate: 0, duration: 1.4 },
            "-=1.1",
          );

        gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((element) => {
          gsap.fromTo(
            element,
            { opacity: 0, y: 48 },
            {
              opacity: 1,
              y: 0,
              duration: 0.9,
              ease: "power3.out",
              scrollTrigger: { trigger: element, start: "top 88%", once: true },
            },
          );
        });

        gsap.utils.toArray<HTMLElement>("[data-mask-reveal]").forEach((element) => {
          gsap.fromTo(
            element,
            { clipPath: "inset(0 0 100% 0)", scale: 1.05 },
            {
              clipPath: "inset(0 0 0% 0)",
              scale: 1,
              duration: 1.1,
              ease: "power3.inOut",
              scrollTrigger: { trigger: element, start: "top 90%", once: true },
            },
          );
        });

        gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((element) => {
          gsap.to(element, {
            yPercent: -10,
            ease: "none",
            scrollTrigger: {
              trigger: element.parentElement,
              start: "top bottom",
              end: "bottom top",
              scrub: 1,
            },
          });
        });
      }, rootRef);

      cleanup = () => context.revert();
    }

    void setupMotion();
    return () => {
      cancelled = true;
      cleanup?.();
    };
  }, [rootRef]);
}
