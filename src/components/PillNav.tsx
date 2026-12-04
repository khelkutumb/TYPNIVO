import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { Link, useLocation } from "react-router-dom";

type PillNavProps = { theme: "light" | "dark"; onThemeToggle: () => void };
const items = [
  { label: "Home", href: "/" },
  { label: "Test", href: "/typing-test" },
  { label: "Practice", href: "/typing-practice" },
  { label: "Lessons", href: "/lessons" },
  { label: "Games", href: "/games" },
  { label: "Mouse practice", href: "/mouse-practice" },
  { label: "Exam prep", href: "/exam-practice" },
  { label: "Progress", href: "/my-progress" }
];

export default function PillNav({ theme, onThemeToggle }: PillNavProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLElement | null>(null);
  const buttonRef = useRef<HTMLButtonElement | null>(null);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);
  const location = useLocation();
  const isActive = (href: string) => href === "/"
    ? location.pathname === "/"
    : location.pathname === href || location.pathname.startsWith(href + "/");

  useLayoutEffect(() => {
    const menu = menuRef.current;
    if (!menu) return;
    const context = gsap.context(() => {
      const layers = gsap.utils.toArray<HTMLElement>(".pill-menu-layer", menu);
      const intro = menu.querySelector<HTMLElement>(".pill-menu-intro");
      const links = gsap.utils.toArray<HTMLElement>(".pill-menu-link, .pill-menu-help-link", menu);
      const note = menu.querySelector<HTMLElement>(".pill-menu-note");
      const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      gsap.set(menu, { autoAlpha: 0, pointerEvents: "none", clipPath: "inset(0 0 100% 0)" });
      gsap.set(layers, { yPercent: -110 });
      const timeline = gsap.timeline({
        paused: true,
        onComplete: () => menu.querySelector<HTMLElement>('a[href]:not([tabindex="-1"])')?.focus(),
        onReverseComplete: () => gsap.set(menu, { autoAlpha: 0, pointerEvents: "none" })
      });
      timeline
        .set(menu, { autoAlpha: 1, pointerEvents: "auto" }, 0)
        .to(menu, { clipPath: "inset(0 0 0% 0)", duration: reducedMotion ? 0 : 0.34, ease: "power3.inOut" }, 0)
        .to(layers, { yPercent: 0, duration: reducedMotion ? 0 : 0.68, stagger: reducedMotion ? 0 : 0.075, ease: "power4.out" }, 0);
      if (intro) timeline.fromTo(intro, { y: reducedMotion ? 0 : 18, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: reducedMotion ? 0 : 0.42, ease: "power3.out" }, reducedMotion ? 0 : "-=0.24");
      if (links.length) timeline.fromTo(links, { y: reducedMotion ? 0 : 18, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: reducedMotion ? 0 : 0.34, stagger: reducedMotion ? 0 : 0.035, ease: "power3.out" }, reducedMotion ? 0 : "-=0.22");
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
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        timelineRef.current?.reverse();
        buttonRef.current?.focus();
        return;
      }
      if (event.key === "Tab") {
        const focusableLinks = Array.from(menuRef.current?.querySelectorAll<HTMLElement>('a[href], button:not([disabled])') ?? []);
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

  return (
    <header className="site-header pill-site-header">
      <div className="nav-shell pill-nav-shell">
        <Link to="/" className="brand pill-brand" aria-label="Typnivo home" onClick={closeMenu}>
          <img className="brand-mark" src="/typnivo-logo.png" alt="" width="36" height="36" /><span className="brand-wordmark">typnivo<span className="brand-period">.</span></span>
        </Link>
        <nav className="redesign-desktop-nav" aria-label="Main navigation">
          {[{ label: "Home", href: "/" }, { label: "Practice", href: "/typing-practice" }, { label: "Games", href: "/games" }, { label: "Tools", href: "/tools/speed-calculator" }, { label: "About", href: "/about" }, { label: "FAQ", href: "/help" }].map((item) => (
            <Link key={item.href} to={item.href} className={isActive(item.href) ? "is-active" : ""} aria-current={isActive(item.href) ? "page" : undefined}>{item.label}</Link>
          ))}
        </nav>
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
        aria-label="Main navigation" aria-hidden={!menuOpen}>
        <div className="pill-menu-layers" aria-hidden="true">
          <span className="pill-menu-layer pill-menu-layer-one" />
          <span className="pill-menu-layer pill-menu-layer-two" />
          <span className="pill-menu-layer pill-menu-layer-three" />
        </div>
        <div className="pill-menu-content pill-menu-content-compact">
          <div className="pill-menu-intro">
            <p className="pill-menu-eyebrow">TYPE / PRACTISE / IMPROVE</p>
            <h2>Find your next step.</h2>
            <p>Everything essential, in one simple place. Choose a tool and get straight to practising.</p>
          </div>
          <section className="pill-menu-main" aria-label="Main destinations">
            <div className="pill-menu-main-links">
              {items.map((item, index) => (
                <Link key={item.href} to={item.href} tabIndex={menuOpen ? 0 : -1}
                  className={"pill-menu-link" + (isActive(item.href) ? " is-active" : "")} onClick={closeMenu}
                  aria-current={isActive(item.href) ? "page" : undefined}>
                  <span className="pill-menu-index">{String(index + 1).padStart(2, "0")}</span>
                  <span className="pill-menu-label">{item.label}</span>
                  <span className="pill-menu-arrow" aria-hidden="true">↗</span>
                </Link>
              ))}
            </div>
          </section>
          <div className="pill-menu-utility">
            <Link className="pill-menu-help-link" to="/help" tabIndex={menuOpen ? 0 : -1} onClick={closeMenu}
              aria-current={isActive("/help") ? "page" : undefined}>Help centre <span aria-hidden="true">↗</span></Link>
            <p className="pill-menu-note">Free to use · No account needed · Your practice history stays on this device</p>
          </div>
        </div>
      </nav>
    </header>
  );
}
