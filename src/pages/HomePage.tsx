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
      <section className="home-routine" aria-labelledby="routine-title">
        <div className="home-routine-heading">
          <p className="eyebrow">A ROUTINE THAT WORKS</p>
          <h2 id="routine-title">Small sessions.<br /><em>Steady progress.</em></h2>
          <p>You do not need hours of practice. Start with a clear goal, work on one skill and use a fresh test to see what is improving.</p>
          <a className="text-link" href="/typing-practice-plan">Explore the 15-minute practice plan <span aria-hidden="true">↗</span></a>
        </div>
        <div className="home-routine-steps">
          <article><span>01</span><h3>Measure your starting point</h3><p>Take a short test in the language and format you use. Note speed and accuracy without judging the score.</p></article>
          <article><span>02</span><h3>Practise one skill</h3><p>Work on common words, punctuation, numbers or your chosen language input method at a comfortable pace.</p></article>
          <article><span>03</span><h3>Review and repeat</h3><p>Try a new passage, compare accuracy as well as speed and choose one focus for your next session.</p></article>
        </div>
      </section>
    </div>
  );
}
