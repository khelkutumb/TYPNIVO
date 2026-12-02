import { useLayoutEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import PortalHero from "../components/PortalHero";
import PracticeDeck from "../components/PracticeDeck";

gsap.registerPlugin(ScrollTrigger);

export default function HomePage() {
  useLayoutEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const context = gsap.context(() => {
      gsap.to(".gravity-practice-text", {
        y: 125,
        rotation: 7,
        rotationX: 38,
        transformPerspective: 850,
        opacity: 0,
        stagger: 0.06,
        transformOrigin: "left bottom",
        ease: "none",
        scrollTrigger: {
          trigger: "#practice-paths",
          start: "top 32%",
          end: "bottom 8%",
          scrub: 0.7,
          invalidateOnRefresh: true
        }
      });
    }, document.querySelector(".home-page") ?? undefined);
    return () => context.revert();
  }, []);

  return (
    <div className="home-page">
      <PortalHero />
      <section className="home-practice home-practice-compact" id="practice-paths" aria-labelledby="practice-title">
        <div className="home-practice-copy">
          <p className="eyebrow gravity-practice-text">YOUR TOOLS</p>
          <h2 id="practice-title" className="gravity-practice-text">Choose what to <em>practise.</em></h2>
          <p className="gravity-practice-text">Typing tests, focused practice, lessons, games, mouse training and exam preparation — all in one place.</p>
        </div>
        <PracticeDeck />
      </section>


    </div>
  );
}
