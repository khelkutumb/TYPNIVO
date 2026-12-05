import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const heroImage = "https://images.unsplash.com/photo-1605360846282-023d330bad8d?auto=format&fit=crop&w=2400&q=85";

export default function PortalHero() {
  const sectionRef = useRef<HTMLElement | null>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    section.classList.add("motion-enabled");
    const context = gsap.context(() => {
      const opening = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.7,
          invalidateOnRefresh: true
        }
      });

      // Each panel travels more than its own width, so the image is fully uncovered.
      opening
        .fromTo(".portal-panel-left", { xPercent: 0 }, { xPercent: -112, ease: "none" }, 0)
        .fromTo(".portal-panel-right", { xPercent: 0 }, { xPercent: 112, ease: "none" }, 0)
        .fromTo(".portal-image", { scale: 1.14 }, { scale: 1, ease: "none" }, 0)
        .fromTo(".portal-wash", { opacity: 0 }, { opacity: 0.2, ease: "none" }, 0)
        .fromTo(".portal-dot-left", { left: "50%", top: "50%" }, { left: "19%", top: "26%", ease: "none" }, 0)
        .fromTo(".portal-dot-right", { left: "50%", top: "50%" }, { left: "81%", top: "74%", ease: "none" }, 0);



    }, section);

    return () => {
      context.revert();
      section.classList.remove("motion-enabled");
    };
  }, []);

  return (
    <section className="home-portal" ref={sectionRef} aria-labelledby="home-title">
      <div className="portal-stage">
        <img className="portal-image" src={heroImage} alt="" aria-hidden="true" fetchPriority="high" />
        <div className="portal-wash" aria-hidden="true" />
        <div className="portal-veil" aria-hidden="true" />
        <div className="portal-panel portal-panel-left" aria-hidden="true" />
        <div className="portal-panel portal-panel-right" aria-hidden="true" />
        <span className="portal-dot portal-dot-left" aria-hidden="true" />
        <span className="portal-dot portal-dot-right" aria-hidden="true" />

        <div className="portal-wordmark" aria-hidden="true">
          <span className="portal-wordmark-first">TYP</span>
          <span className="portal-wordmark-last">NIVO</span>
        </div>

        <div className="portal-meta portal-meta-top">
          <span>FREE TYPING PRACTICE</span>
          <span>NO ACCOUNT REQUIRED</span>
        </div>

        <div className="portal-copy">
          <p className="eyebrow gravity-hero-text">TYPING PRACTICE</p>
          <h1 id="home-title" className="gravity-hero-text">Type with more speed. Make fewer mistakes.</h1>
          <p className="hero-lede gravity-hero-text">Practise in 17 languages with timed tests, lessons and focused exercises. Start with a test or choose a skill to work on.</p>
          <div className="hero-actions gravity-hero-text">
            <a className="button button-primary" href="/typing-test">Take a typing test <span aria-hidden="true">→</span></a>
            <a className="button button-secondary" href="#practice-paths">Browse practice <span aria-hidden="true">↓</span></a>
          </div>
          <div className="hero-proof gravity-hero-text"><span>Free to use</span><span>17 languages</span><span>No account needed</span></div>
        </div>

        <div className="portal-meta portal-meta-bottom">
          <span>English · Hindi · 15 more languages</span>
        </div>
        <a className="portal-scroll-cue" href="#practice-paths" aria-label="Scroll down to explore Typerekha">
          <span className="portal-scroll-cue-line" aria-hidden="true" />
          <span>Explore practice</span>
          <span className="portal-scroll-cue-arrow" aria-hidden="true">↓</span>
        </a>
      </div>
    </section>
  );
}
