import type { ReactNode } from "react";
import SiteHeader from "../components/SiteHeader";
import SiteFooter from "../components/SiteFooter";
import type { Theme } from "../hooks/useTheme";
export default function SiteLayout({ children, theme, onThemeToggle }: { children: ReactNode; theme: Theme; onThemeToggle: () => void }) {
  return <div className="app-frame"><a className="skip-link" href="#main-content">Skip to content</a><SiteHeader theme={theme} onThemeToggle={onThemeToggle} /><div id="main-content" tabIndex={-1}>{children}</div><SiteFooter /></div>;
}
