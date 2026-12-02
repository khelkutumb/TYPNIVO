import { useLayoutEffect } from "react";
import { Link } from "react-router-dom";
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

      <section className="home-close" aria-labelledby="home-close-title">
        <div className="home-close-top">
          <div>
            <p className="eyebrow">YOUR NEXT SESSION</p>
            <h2 id="home-close-title">Make the next keystroke <em>count.</em></h2>
            <p>Start without an account. Your typing results stay on this device.</p>
          </div>
          <div className="home-close-actions">
            <Link className="button button-primary" to="/typing-test">Start a typing test <span aria-hidden="true">→</span></Link>
            <Link className="button button-secondary" to="/help">Visit the help centre</Link>
          </div>
        </div>
        <div className="home-close-fineprint">
          <span>FREE PRACTICE · 17 LANGUAGES · PRIVATE LOCAL PROGRESS</span>
          <span>DESIGNED FOR EVERYDAY LEARNING</span>
        </div>
        <div className="home-close-wordmark" aria-hidden="true">typnivo<span>.</span></div>
      </section>
    </div>
  );
}
