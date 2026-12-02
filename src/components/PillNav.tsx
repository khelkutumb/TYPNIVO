import { useLayoutEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { Link, useLocation } from "react-router-dom";

type PillNavProps = { theme: "light" | "dark"; onThemeToggle: () => void };
const items = [
  { label: "Test", href: "/typing-test" },
  { label: "Practice", href: "/practice" },
  { label: "Lessons", href: "/lessons" },
  { label: "Games", href: "/games" },
  { label: "Mouse", href: "/mouse-practice" },
  { label: "Exam prep", href: "/exam-practice" },
  { label: "Progress", href: "/my-progress" }
];

export default function PillNav({ theme, onThemeToggle }: PillNavProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const mobileNavRef = useRef<HTMLElement | null>(null);
  const location = useLocation();
  const closeMenu = () => setMenuOpen(false);
  const isActive = (href: string) =>
    location.pathname === href ||
    (href !== "/" && location.pathname.startsWith(href + "/"));

  useLayoutEffect(() => {
    if (!menuOpen || !mobileNavRef.current) return;
    const nav = mobileNavRef.current;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const context = gsap.context(() => {
      const links = gsap.utils.toArray<HTMLElement>(".pill-nav-mobile-link", nav);
      gsap.fromTo(
        links,
        { y: reduceMotion ? 0 : 18, autoAlpha: reduceMotion ? 1 : 0 },
        {
          y: 0,
          autoAlpha: 1,
          duration: reduceMotion ? 0 : 0.36,
          stagger: reduceMotion ? 0 : 0.045,
          ease: "power3.out",
          clearProps: "transform,opacity,visibility"
        }
      );
    }, nav);
    return () => context.revert();
  }, [menuOpen]);

  return (
    <header className="site-header pill-site-header">
      <div className="nav-shell pill-nav-shell">
        <Link to="/" className="brand pill-brand" aria-label="Typnivo home" onClick={closeMenu}>
          <span className="brand-wordmark">typnivo<span className="brand-period">.</span></span>
        </Link>
        <nav className="pill-nav-desktop" aria-label="Main navigation">
          {items.map((item) => (
            <Link key={item.href} to={item.href}
              className={isActive(item.href) ? "pill-nav-link is-active" : "pill-nav-link"}
              aria-current={isActive(item.href) ? "page" : undefined}>
              <span>{item.label}</span>
            </Link>
          ))}
        </nav>
        <div className="pill-nav-actions">
          <button className="theme-toggle pill-theme-toggle" type="button" onClick={onThemeToggle}
            aria-label={"Switch to " + (theme === "dark" ? "light" : "dark") + " mode"} aria-pressed={theme === "dark"}>
            <span aria-hidden="true">{theme === "dark" ? "☼" : "◐"}</span>
            <span className="theme-label">{theme === "dark" ? "Light" : "Dark"}</span>
          </button>
          <button className="mobile-menu-toggle pill-mobile-toggle" type="button"
            aria-expanded={menuOpen} aria-controls="pill-mobile-navigation"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            onClick={() => setMenuOpen((open) => !open)}>
            <span aria-hidden="true">{menuOpen ? "×" : "☰"}</span><span>{menuOpen ? "Close" : "Menu"}</span>
          </button>
        </div>
      </div>
      <nav ref={mobileNavRef} id="pill-mobile-navigation"
        className={menuOpen ? "pill-nav-mobile is-open" : "pill-nav-mobile"}
        aria-label="Mobile navigation" aria-hidden={!menuOpen}>
        {items.map((item) => (
          <Link key={item.href} to={item.href} tabIndex={menuOpen ? 0 : -1}
            className={isActive(item.href) ? "pill-nav-mobile-link is-active" : "pill-nav-mobile-link"}
            aria-current={isActive(item.href) ? "page" : undefined} onClick={closeMenu}>
            {item.label}<span aria-hidden="true">↗</span>
          </Link>
        ))}
      </nav>
    </header>
  );
}
