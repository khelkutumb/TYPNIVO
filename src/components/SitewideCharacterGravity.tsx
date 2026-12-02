import { useLayoutEffect } from "react";
import { useLocation } from "react-router-dom";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const EXCLUDED = "script,style,noscript,textarea,input,select,option,svg,canvas,[aria-hidden='true'],[data-no-gravity],.gravity-letter";

function splitIntoGraphemes(value: string): string[] {
  const Segmenter = (Intl as unknown as {
    Segmenter?: new (_locale?: string | string[], options?: { granularity: "grapheme" }) => {
      segment: (input: string) => Iterable<{ segment: string }>;
    };
  }).Segmenter;
  if (Segmenter) {
    return Array.from(new Segmenter(undefined, { granularity: "grapheme" }).segment(value), (part) => part.segment);
  }
  return Array.from(value);
}

function wrapText(root: HTMLElement): HTMLElement[] {
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
    acceptNode(node) {
      const parent = node.parentElement;
      if (!parent || parent.closest(EXCLUDED) || !node.textContent?.trim()) return NodeFilter.FILTER_REJECT;
      return NodeFilter.FILTER_ACCEPT;
    }
  });
  const parents = new Set<HTMLElement>();
  const nodes: Text[] = [];
  while (walker.nextNode()) nodes.push(walker.currentNode as Text);

  nodes.forEach((node) => {
    const parent = node.parentElement;
    if (!parent) return;
    parents.add(parent);
    const fragment = document.createDocumentFragment();
    splitIntoGraphemes(node.textContent ?? "").forEach((grapheme) => {
      const span = document.createElement("span");
      span.className = "gravity-letter";
      span.style.whiteSpace = "pre-wrap";
      span.textContent = grapheme;
      fragment.appendChild(span);
    });
    node.replaceWith(fragment);
  });
  return Array.from(parents);
}

function restoreText(root: HTMLElement) {
  root.querySelectorAll(".gravity-letter").forEach((letter) => {
    const parent = letter.parentNode;
    if (parent) parent.replaceChild(document.createTextNode(letter.textContent ?? ""), letter);
  });
  root.normalize();
}

function seeded(index: number, salt: number) {
  const value = Math.sin((index + 1) * 127.1 + salt * 311.7) * 43758.5453;
  return value - Math.floor(value);
}

export default function SitewideCharacterGravity() {
  const location = useLocation();

  useLayoutEffect(() => {
    // The falling pile is a homepage signature, not a sitewide page transition.
    if (location.pathname !== "/") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const home = document.querySelector<HTMLElement>(".home-page");
    const footer = document.querySelector<HTMLElement>(".site-footer");
    const main = document.querySelector<HTMLElement>("#main-content");
    if (!home || !footer || !main) return;

    let context: gsap.Context | undefined;
    let frame = 0;

    const build = () => {
      restoreText(home);
      const blocks = wrapText(home);
      const letters = blocks.flatMap((block) =>
        Array.from(block.querySelectorAll<HTMLElement>(":scope > .gravity-letter"))
      );
      if (!letters.length) return;

      context = gsap.context(() => {
        gsap.set(letters, {
          display: "inline-block",
          position: "relative",
          transformOrigin: "50% 50%",
          force3D: true,
          willChange: "transform"
        });

        const pile = gsap.timeline({
          scrollTrigger: {
            trigger: document.documentElement,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.7,
            invalidateOnRefresh: true
          }
        });

        pile.to(letters, {
          x: (index, element) => {
            const bounds = element.getBoundingClientRect();
            const area = footer.getBoundingClientRect();
            const width = Math.max(0, area.width - bounds.width);
            const targetLeft = area.left + width * (0.035 + seeded(index, 1) * 0.93);
            return targetLeft - bounds.left;
          },
          y: (index, element) => {
            const bounds = element.getBoundingClientRect();
            const area = footer.getBoundingClientRect();
            const targetTop = area.top + area.height * (0.06 + seeded(index, 2) * 0.68);
            return targetTop - bounds.top;
          },
          rotation: (index) => (seeded(index, 3) - 0.5) * 116,
          rotationX: (index) => (seeded(index, 4) - 0.5) * 28,
          rotationY: (index) => (seeded(index, 5) - 0.5) * 24,
          ease: "none",
          stagger: { each: 0.0008, from: "random" },
          duration: 1
        }, 0);

        ScrollTrigger.refresh();
      }, home);
    };

    frame = requestAnimationFrame(() => {
      frame = requestAnimationFrame(build);
    });

    const onResize = () => ScrollTrigger.refresh();
    window.addEventListener("resize", onResize);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", onResize);
      context?.revert();
      restoreText(home);
    };
  }, [location.pathname]);

  return null;
}
