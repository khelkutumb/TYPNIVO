import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { Link, useLocation } from "react-router-dom";
import { routes } from "../data/siteRoutes";

type PillNavProps = { theme: "light" | "dark"; onThemeToggle: () => void };
const items = [
  { label: "Test", href: "/typing-test" },
  { label: "Practice", href: "/typing-practice" },
  { label: "Lessons", href: "/lessons" },
  { label: "Games", href: "/games" },
  { label: "Mouse", href: "/mouse-practice" },
  { label: "Exam prep", href: "/exam-practice" },
  { label: "Progress", href: "/my-progress" }
];
const languageLinks = routes
  .filter((route) => route.path.startsWith("/typing-test/"))
  .map((route) => ({ label: route.heading.replace(/ typing (test|practice)( online)?$/iu, ""), href: route.path }));
const guideLinks = routes
  .filter((route) => ["/tools/speed-calculator", "/tools/accuracy-test", "/how-it-works", "/keyboard-guide", "/typing-speed-guide", "/typing-practice-plan", "/accessibility", "/about"].includes(route.path))
  .map((route) => ({ label: route.heading, href: route.path }));
const examTrackLinks = routes
  .filter((route) => ["/practice/cpct", "/practice/ssc", "/practice/government-exams"].includes(route.path))
  .map((route) => ({ label: route.heading, href: route.path }));
const supportLinks = routes
  .filter((route) => ["/help", "/contact", "/feedback", "/report-a-problem", "/privacy-policy", "/terms-and-conditions", "/cookie-policy", "/disclaimer"].includes(route.path))
  .map((route) => ({ label: route.heading, href: route.path }));

export default function PillNav({ theme, onThemeToggle }: PillNavProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLElement | null>(null);
  const buttonRef = useRef<HTMLButtonElement | null>(null);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);
  const location = useLocation();
  const isActive = (href: string) => location.pathname === href || (href !== "/" && location.pathname.startsWith(href + "/"));

  useLayoutEffect(() => {
    const menu = menuRef.current;
    if (!menu) return;
    const context = gsap.context(() => {
      const layers = gsap.utils.toArray<HTMLElement>(".pill-menu-layer", menu);
      const intro = menu.querySelector<HTMLElement>(".pill-menu-intro");
      const links = gsap.utils.toArray<HTMLElement>(".pill-menu-link, .pill-directory-link", menu);
      const groups = gsap.utils.toArray<HTMLElement>(".pill-menu-directory-group", menu);
      const note = menu.querySelector<HTMLElement>(".pill-menu-note");
      const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      gsap.set(menu, { autoAlpha: 0, pointerEvents: "none", clipPath: "inset(0 0 100% 0)" });
      gsap.set(layers, { yPercent: -110 });
      const timeline = gsap.timeline({
        paused: true,
        onReverseComplete: () => gsap.set(menu, { autoAlpha: 0, pointerEvents: "none" })
      });
      timeline
        .set(menu, { autoAlpha: 1, pointerEvents: "auto" }, 0)
        .to(menu, { clipPath: "inset(0 0 0% 0)", duration: reducedMotion ? 0 : 0.34, ease: "power3.inOut" }, 0)
        .to(layers, { yPercent: 0, duration: reducedMotion ? 0 : 0.68, stagger: reducedMotion ? 0 : 0.075, ease: "power4.out" }, 0);
      if (intro) timeline.fromTo(intro, { y: reducedMotion ? 0 : 18, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: reducedMotion ? 0 : 0.42, ease: "power3.out" }, reducedMotion ? 0 : "-=0.24");
      if (links.length) timeline.fromTo(links, { y: reducedMotion ? 0 : 18, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: reducedMotion ? 0 : 0.34, stagger: reducedMotion ? 0 : 0.025, ease: "power3.out" }, reducedMotion ? 0 : "-=0.22");
      if (groups.length) timeline.fromTo(groups, { y: reducedMotion ? 0 : 12, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: reducedMotion ? 0 : 0.34, stagger: reducedMotion ? 0 : 0.07, ease: "power3.out" }, reducedMotion ? 0 : "-=0.18");
      if (note) timeline.fromTo(note, { y: reducedMotion ? 0 : 10, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: reducedMotion ? 0 : 0.3 }, reducedMotion ? 0 : "-=0.18");
      timelineRef.current = timeline;
    }, menu);
    return () => {
      timelineRef.current?.kill();
      timelineRef.current = null;
      context.revert();
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const focusFrame = window.requestAnimationFrame(() => {
      menuRef.current?.querySelector<HTMLElement>('a[href]:not([tabindex="-1"])')?.focus();
    });
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        timelineRef.current?.reverse();
        buttonRef.current?.focus();
        return;
      }
      if (event.key === "Tab") {
        const focusableLinks = Array.from(
          menuRef.current?.querySelectorAll<HTMLElement>('a[href], button:not([disabled])') ?? []
        );
        const first = focusableLinks[0];
        const last = focusableLinks[focusableLinks.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last?.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first?.focus();
        }
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.cancelAnimationFrame(focusFrame);
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  useEffect(() => {
    setMenuOpen(false);
    timelineRef.current?.reverse();
  }, [location.pathname]);

  const closeMenu = () => {
    setMenuOpen(false);
    timelineRef.current?.reverse();
  };
  const toggleMenu = () => {
    if (menuOpen) closeMenu();
    else {
      setMenuOpen(true);
      timelineRef.current?.play();
    }
  };
  const renderDirectoryLinks = (links: { label: string; href: string }[]) => links.map((item) => (
    <Link key={item.href} to={item.href} tabIndex={menuOpen ? 0 : -1}
      className="pill-directory-link" onClick={closeMenu}
      aria-current={isActive(item.href) ? "page" : undefined}>
      <span>{item.label}</span><span aria-hidden="true">↗</span>
    </Link>
  ));

  return (
    <header className="site-header pill-site-header">
      <div className="nav-shell pill-nav-shell">
        <Link to="/" className="brand pill-brand" aria-label="Typnivo home" onClick={closeMenu}>
          <span className="brand-wordmark">typnivo<span className="brand-period">.</span></span>
        </Link>
        <div className="pill-nav-actions">
          <button className="theme-toggle pill-theme-toggle" type="button" onClick={onThemeToggle}
            aria-label={"Switch to " + (theme === "dark" ? "light" : "dark") + " mode"} aria-pressed={theme === "dark"}>
            <span aria-hidden="true">{theme === "dark" ? "☼" : "◐"}</span>
            <span className="theme-label">{theme === "dark" ? "Light" : "Dark"}</span>
          </button>
          <button ref={buttonRef} className="mobile-menu-toggle pill-mobile-toggle" type="button"
            aria-expanded={menuOpen} aria-controls="pill-mobile-navigation"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            onClick={toggleMenu}>
            <span className="pill-toggle-mark" aria-hidden="true"><i /><i /><i /></span>
            <span>{menuOpen ? "Close" : "Menu"}</span>
          </button>
        </div>
      </div>
      <nav ref={menuRef} id="pill-mobile-navigation" className="pill-nav-mobile"
        aria-label="Full site navigation" aria-hidden={!menuOpen}>
        <div className="pill-menu-layers" aria-hidden="true">
          <span className="pill-menu-layer pill-menu-layer-one" />
          <span className="pill-menu-layer pill-menu-layer-two" />
          <span className="pill-menu-layer pill-menu-layer-three" />
        </div>
        <div className="pill-menu-content">
          <div className="pill-menu-intro">
            <p className="pill-menu-eyebrow">TYPE / PRACTISE / IMPROVE</p>
            <h2>Everything you need to move forward.</h2>
            <p>Choose a focused tool, explore a language, learn a technique or find help. Your core practice tools are free and do not require an account.</p>
          </div>
          <section className="pill-menu-main">
            <p className="pill-menu-eyebrow">START A SESSION</p>
            <div className="pill-menu-main-links">
              {items.map((item,index) => (
                <Link key={item.href} to={item.href} tabIndex={menuOpen ? 0 : -1}
                  className="pill-menu-link" onClick={closeMenu}
                  aria-current={isActive(item.href) ? "page" : undefined}>
                  <span className="pill-menu-index">{String(index + 1).padStart(2,"0")}</span>
                  <span className="pill-menu-label">{item.label}</span>
                  <span className="pill-menu-arrow" aria-hidden="true">↗</span>
                </Link>
              ))}
            </div>
          </section>
          <div className="pill-menu-directory">
            <section className="pill-menu-directory-group pill-language-directory">
              <p className="pill-menu-eyebrow">LANGUAGE TYPING TESTS</p>
              <div className="pill-menu-directory-links">{renderDirectoryLinks(languageLinks)}</div>
            </section>
            <section className="pill-menu-directory-group">
              <p className="pill-menu-eyebrow">GUIDES & TOOLS</p>
              <div className="pill-menu-directory-links">{renderDirectoryLinks(guideLinks)}</div>
            </section>
            <section className="pill-menu-directory-group">
              <p className="pill-menu-eyebrow">EXAM TYPING TRACKS</p>
              <div className="pill-menu-directory-links">{renderDirectoryLinks(examTrackLinks)}</div>
              <p className="pill-menu-eyebrow pill-menu-subheading">ABOUT, SUPPORT & POLICIES</p>
              <div className="pill-menu-directory-links">{renderDirectoryLinks(supportLinks)}</div>
            </section>
          </div>
          <p className="pill-menu-note">Free to use · No account needed · Practice history stays on this device · Explore the menu to find every tool and guide.</p>
        </div>
      </nav>
    </header>
  );
}
