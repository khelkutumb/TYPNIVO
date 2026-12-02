import { useLayoutEffect, type ReactNode } from "react";
import { useLocation } from "react-router-dom";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Footer, Header } from "../app/shared";

gsap.registerPlugin(ScrollTrigger);

function useSitewideGravity(pathname: string) {
  useLayoutEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const root = document.querySelector(".app-frame");
    const content = root?.querySelector("#main-content");
    if (!root || !content) return;

    let context: gsap.Context | undefined;
    let frame = 0;
    const animatePageText = () => {
      context?.revert();
      context = gsap.context(() => {
        const textElements = gsap.utils.toArray<HTMLElement>(
          "#main-content main h1, #main-content main h2, #main-content main h3, #main-content main h4, #main-content main h5, #main-content main h6, #main-content main p, #main-content main li, #main-content main blockquote, #main-content main summary, #main-content main td, #main-content main th, #main-content main label, #main-content main .eyebrow, #main-content main .small-note, #main-content main a:not(.button), .site-footer h3, .site-footer p, .site-footer a, .deck-card-kicker, .deck-card-copy, .deck-card-open",
          root
        ).filter((element) => !(element.tagName === "A" && element.closest("li, p")));

        textElements.forEach((element, index) => {
          gsap.set(element, { transformOrigin: "left bottom", force3D: true });
          gsap.to(element, {
            y: 76 + (index % 3) * 8,
            rotation: index % 2 === 0 ? 3.2 : -2.6,
            rotationX: 18,
            transformPerspective: 900,
            opacity: 0.5,
            ease: "none",
            scrollTrigger: {
              trigger: element,
              start: "top 62%",
              end: "bottom 16%",
              scrub: 0.65,
              invalidateOnRefresh: true
            }
          });
        });
        ScrollTrigger.refresh();
      }, root);
    };
    const schedule = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(animatePageText);
    };

    schedule();
    const observer = new MutationObserver(schedule);
    observer.observe(content, { childList: true, subtree: true });
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      context?.revert();
    };
  }, [pathname]);
}

export default function AppLayout({theme,onThemeToggle,children}:{theme:"light"|"dark";onThemeToggle:()=>void;children:ReactNode}) {
  const location = useLocation();
  useSitewideGravity(location.pathname);

  return <div className="app-frame">
    <a className="skip-link" href="#main-content">Skip to content</a>
    <Header theme={theme} onThemeToggle={onThemeToggle}/>
    {children}
    <Footer/>
  </div>;
}
