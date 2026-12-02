import { useLayoutEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import PortalHero from "../components/PortalHero";
import PracticeDeck from "../components/PracticeDeck";

gsap.registerPlugin(ScrollTrigger);

function useHomepageGravity() {
  useLayoutEffect(() => {
    const page = document.querySelector<HTMLElement>(".home-page");
    if (!page || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let context: gsap.Context | undefined;
    let frame = 0;
    const animateText = () => {
      context?.revert();
      context = gsap.context(() => {
        const selector = [
          ".home-page h1", ".home-page h2", ".home-page h3",
          ".home-page h4", ".home-page h5", ".home-page h6",
          ".home-page p", ".home-page li", ".home-page blockquote",
          ".home-page summary", ".home-page td", ".home-page th",
          ".home-page label", ".home-page .eyebrow",
          ".home-page .portal-meta", ".home-page .portal-scroll-cue",
          ".home-page .deck-card-kicker", ".home-page .deck-card-copy",
          ".home-page .deck-card-open"
        ].join(", ");
        const textElements = gsap.utils.toArray<HTMLElement>(selector, page).filter((element) => {
          if (element.closest(".gravity-hero-text")) return false;
          if (element.matches("h1,h2,h3,h4,h5,h6") && element.querySelector(".gravity-letter")) return false;
          if (element.tagName === "A" && element.closest("li,p")) return false;
          return true;
        });

        textElements.forEach((element, index) => {
          gsap.set(element, { transformOrigin: "left bottom", force3D: true });
          gsap.to(element, {
            y: 78 + (index % 3) * 8,
            rotation: index % 2 === 0 ? 3.2 : -2.6,
            rotationX: 20,
            transformPerspective: 900,
            opacity: 0.48,
            ease: "none",
            scrollTrigger: {
              trigger: element,
              start: "top 30%",
              end: "bottom -14%",
              scrub: 0.7,
              invalidateOnRefresh: true
            }
          });
        });
        ScrollTrigger.refresh();
      }, page);
    };
    const schedule = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(animateText);
    };

    schedule();
    const observer = new MutationObserver(schedule);
    observer.observe(page, { childList: true, subtree: true });
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      context?.revert();
    };
  }, []);
}

export default function HomePage() {
  useHomepageGravity();

  return (
    <div className="home-page">
      <PortalHero />
      <section className="home-practice home-practice-compact" id="practice-paths" aria-labelledby="practice-title">
        <div className="home-practice-copy">
          <p className="eyebrow">YOUR TOOLS</p>
          <h2 id="practice-title">Choose what to <em>practise.</em></h2>
          <p>Typing tests, focused practice, lessons, games, mouse training and exam preparation — all in one place.</p>
        </div>
        <PracticeDeck />
      </section>
    </div>
  );
}
