import { useState } from "react";
import { Link } from "react-router-dom";
export default function Header({ theme, onThemeToggle }: { theme: "light" | "dark"; onThemeToggle: () => void }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);
  return (
    <header className="site-header">
      <div className="nav-shell">
        <Link to="/" className="brand" aria-label="Typnivo home" onClick={closeMenu}>
          <span className="brand-mark" aria-hidden="true">t.</span>
          <span>typnivo</span>
        </Link>
        <button className="mobile-menu-toggle" type="button" aria-expanded={menuOpen} aria-controls="primary-navigation" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? "Close" : "Menu"}
        </button>
        <nav id="primary-navigation" className={menuOpen ? "primary-nav is-open" : "primary-nav"} aria-label="Main navigation">
          <Link to="/typing-test" onClick={closeMenu}>Typing test</Link>
          <Link to="/typing-test/hindi" onClick={closeMenu}>Hindi</Link>
          <Link to="/lessons" onClick={closeMenu}>Lessons</Link>
          <Link to="/exam-practice" onClick={closeMenu}>School exam practice</Link><Link to="/my-progress" onClick={closeMenu}>My progress</Link>
          <Link to="/tools/speed-calculator" onClick={closeMenu}>Speed calculator</Link>
        </nav>
        <button className="theme-toggle" type="button" onClick={onThemeToggle} aria-label={"Switch to " + (theme === "dark" ? "light" : "dark") + " mode"} aria-pressed={theme === "dark"}>
          <span aria-hidden="true">{theme === "dark" ? "☼" : "◐"}</span>
          <span className="theme-label">{theme === "dark" ? "Light" : "Dark"}</span>
        </button>
      </div>
    </header>
  );
}
