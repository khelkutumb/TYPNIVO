import { useLayoutEffect } from "react";
import { useLocation } from "react-router-dom";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const EXCLUDED = "script,style,noscript,textarea,input,select,option,svg,canvas,[aria-hidden='true'],.gravity-hero-text,.gravity-letter";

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
      if (!parent || parent.closest(EXCLUDED)) return NodeFilter.FILTER_REJECT;
      if (!node.textContent?.trim()) return NodeFilter.FILTER_REJECT;
      return NodeFilter.FILTER_ACCEPT;
    }
  });
  const textNodes: Text[] = [];
  while (walker.nextNode()) textNodes.push(walker.currentNode as Text);

  const blocks = new Set<HTMLElement>();
  textNodes.forEach((node) => {
    const parent = node.parentElement;
    if (!parent) return;
    blocks.add(parent);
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
  return Array.from(blocks);
}

export default function SitewideCharacterGravity() {
  const location = useLocation();

  useLayoutEffect(() => {
    const root = document.querySelector<HTMLElement>(".app-frame");
    if (!root || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let context: gsap.Context | undefined;
    let frame = 0;
    const build = () => {
      context?.revert();
      root.querySelectorAll(".gravity-letter").forEach((letter) => {
        const parent = letter.parentNode;
        if (parent) parent.replaceChild(document.createTextNode(letter.textContent ?? ""), letter);
      });
      root.normalize();

      const blocks = wrapText(root);
      context = gsap.context(() => {
        blocks.forEach((block) => {
          const letters = Array.from(block.querySelectorAll<HTMLElement>(":scope > .gravity-letter"));
          if (!letters.length) return;
          gsap.set(letters, { display: "inline-block", transformOrigin: "50% 100%", force3D: true });
          gsap.to(letters, {
            y: () => Math.max(150, window.innerHeight * 0.58),
            rotation: (index) => (index % 2 === 0 ? 1 : -1) * (3 + (index % 4) * 1.2),
            rotationX: 16,
            transformPerspective: 850,
            opacity: 1,
            ease: "none",
            stagger: { each: 0.012, from: "random" },
            scrollTrigger: {
              trigger: block,
              start: "top 24%",
              end: "bottom top",
              scrub: 0.65,
              invalidateOnRefresh: true
            }
          });
        });
        ScrollTrigger.refresh();
      }, root);
    };

    frame = requestAnimationFrame(() => {
      frame = requestAnimationFrame(build);
    });

    return () => {
      cancelAnimationFrame(frame);
      context?.revert();
      root.querySelectorAll(".gravity-letter").forEach((letter) => {
        const parent = letter.parentNode;
        if (parent) parent.replaceChild(document.createTextNode(letter.textContent ?? ""), letter);
      });
      root.normalize();
    };
  }, [location.pathname]);

  return null;
}
