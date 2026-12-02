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
    const scope = section.closest(".home-page") ?? section;
    const restoreHeadings: Array<() => void> = [];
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
        .fromTo(".portal-wordmark", { scale: 1, letterSpacing: "0.02em" }, { scale: 1.16, letterSpacing: "-0.045em", ease: "none" }, 0)
        .fromTo(".portal-wordmark-first", { xPercent: 0 }, { xPercent: -48, ease: "none" }, 0)
        .fromTo(".portal-wordmark-last", { xPercent: 0 }, { xPercent: 48, ease: "none" }, 0)
        .fromTo(".portal-dot-left", { left: "50%", top: "50%" }, { left: "19%", top: "26%", ease: "none" }, 0)
        .fromTo(".portal-dot-right", { left: "50%", top: "50%" }, { left: "81%", top: "74%", ease: "none" }, 0)
        .fromTo(".portal-copy", { y: 0 }, { y: -28, ease: "none" }, 0);

      // The hero copy appears to fall away onto the next section as the visitor scrolls.
      // Scrubbing makes the motion fully reversible when scrolling upward.
      gsap.to(".gravity-hero-text", {
        y: 145,
        rotation: 8,
        rotationX: 42,
        transformPerspective: 900,
        opacity: 0,
        stagger: 0.045,
        transformOrigin: "left bottom",
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "bottom 38%",
          end: "bottom top",
          scrub: 0.65,
          invalidateOnRefresh: true
        }
      });

      // Split editorial headings into visual glyphs while keeping one accessible label.
      const gravitySelector = [
        ".statement-copy h2",
        ".home-practice-copy h2",
        ".home-section-heading h2",
        ".home-exam-heading h2",
      ].join(", ");
      const gravityHeadings = Array.from(scope.querySelectorAll<HTMLElement>(gravitySelector));

      gravityHeadings.forEach((heading) => {
        const originalMarkup = heading.innerHTML;
        const previousLabel = heading.getAttribute("aria-label");
        const accessibleLabel = (heading.textContent ?? "").replace(/\s+/gu, " ").trim();
        heading.setAttribute("aria-label", accessibleLabel);

        const walker = document.createTreeWalker(heading, NodeFilter.SHOW_TEXT);
        const textNodes: Text[] = [];
        let currentNode = walker.nextNode();
        while (currentNode) {
          if (currentNode.textContent?.trim()) textNodes.push(currentNode as Text);
          currentNode = walker.nextNode();
        }

        textNodes.forEach((textNode) => {
          const fragment = document.createDocumentFragment();
          const pieces = (textNode.textContent ?? "").split(/(\s+)/u);
          pieces.forEach((piece) => {
            if (!piece) return;
            if (/^\s+$/u.test(piece)) {
              fragment.append(document.createTextNode(piece));
              return;
            }
            const word = document.createElement("span");
            word.className = "gravity-word";
            Array.from(piece).forEach((character) => {
              const glyph = document.createElement("span");
              glyph.className = "gravity-letter";
              glyph.textContent = character;
              word.append(glyph);
            });
            fragment.append(word);
          });
          textNode.replaceWith(fragment);
        });

        const glyphs = Array.from(heading.querySelectorAll<HTMLElement>(".gravity-letter"));
        if (glyphs.length) {
          gsap.to(glyphs, {
            y: (index) => 34 + (index % 5) * 8,
            x: (index) => ((index % 7) - 3) * 2.5,
            rotation: (index) => ((index % 5) - 2) * 1.6,
            opacity: 0.28,
            filter: "blur(1px)",
            stagger: { each: 0.006, from: "edges" },
            ease: "none",
            scrollTrigger: {
              trigger: heading,
              start: "top 70%",
              end: "bottom 18%",
              scrub: 0.65,
              invalidateOnRefresh: true
            }
          });
        }

        restoreHeadings.push(() => {
          heading.innerHTML = originalMarkup;
          if (previousLabel === null) heading.removeAttribute("aria-label");
          else heading.setAttribute("aria-label", previousLabel);
        });
      });


    }, scope);

    return () => {
      context.revert();
      restoreHeadings.reverse().forEach((restore) => restore());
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
          <span>OPEN PRACTICE · NO ACCOUNT</span>
        </div>

        <div className="portal-copy">
          <p className="eyebrow gravity-hero-text">TYPE WITH CONFIDENCE</p>
          <h1 id="home-title" className="gravity-hero-text">Every keystroke moves you <span>forward.</span></h1>
          <p className="hero-lede gravity-hero-text">Build speed, accuracy and confidence with free typing practice in 17 languages. Start with a quick test, then choose what to improve.</p>
          <div className="hero-actions gravity-hero-text">
            <a className="button button-primary" href="/typing-test">START A TYPING TEST <span aria-hidden="true">→</span></a>
            <a className="button button-secondary" href="#practice-paths">EXPLORE PRACTICE <span aria-hidden="true">↓</span></a>
          </div>
          <div className="hero-proof gravity-hero-text"><span>FREE</span><span>17 LANGUAGES</span><span>NO ACCOUNT NEEDED</span></div>
        </div>

        <div className="portal-meta portal-meta-bottom">
          <span>ENGLISH · HINDI · 15 MORE</span>
        </div>
        <a className="portal-scroll-cue" href="#practice-paths" aria-label="Scroll down to explore Typnivo">
          <span className="portal-scroll-cue-line" aria-hidden="true" />
          <span>SCROLL TO EXPLORE</span>
          <span className="portal-scroll-cue-arrow" aria-hidden="true">↓</span>
        </a>
      </div>
    </section>
  );
}
