import { lazy, Suspense, useEffect } from "react";
import { Link, Route, Routes, useLocation } from "react-router-dom";
import { routes } from "./data/routes";
import { updateSeo } from "./lib/seo";
import type { RouteInfo } from "./types/site";
import SiteLayout from "./layouts/SiteLayout";
import useTheme from "./hooks/useTheme";
import PageIntro from "./components/PageIntro";

const HomePage = lazy(() => import("./pages/HomePage"));
const TypingPage = lazy(() => import("./pages/TypingPage"));
const PracticePage = lazy(() => import("./pages/PracticePage"));
const GamesPage = lazy(() => import("./pages/GamesPage"));
const LessonsPage = lazy(() => import("./pages/LessonsPage"));
const ExamPracticePage = lazy(() => import("./pages/ExamPracticePage"));
const ProgressPage = lazy(() => import("./pages/ProgressPage"));
const SpeedCalculatorPage = lazy(() => import("./pages/SpeedCalculatorPage"));
const InfoPage = lazy(() => import("./pages/InfoPage"));
const HelpPage = lazy(() => import("./pages/HelpPage"));
const FAQPage = lazy(() => import("./pages/FAQPage"));
const ReportProblemPage = lazy(() => import("./pages/ReportProblemPage"));
const FeedbackPage = lazy(() => import("./pages/FeedbackPage"));
const CookiePolicyPage = lazy(() => import("./pages/CookiePolicyPage"));

function RoutePage({ route }: { route: RouteInfo }) {
  const location = useLocation();
  useEffect(() => {
    updateSeo(route, location.pathname.replace(/\\/+$/u, "") || "/");
  }, [route, location.pathname]);

  switch (route.kind) {
    case "home": return <HomePage />;
    case "typing": return <main className="page-shell"><TypingPage route={route} /></main>;
    case "practice": return <PracticePage />;
    case "games": return <GamesPage />;
    case "lessons": return <main className="page-shell"><LessonsPage /></main>;
    case "exam-practice": return <main className="page-shell"><PageIntro eyebrow="School learning" title={route.heading} description={route.subheading} /><ExamPracticePage /></main>;
    case "progress": return <main className="page-shell"><ProgressPage /></main>;
    case "speed": return <main className="page-shell"><PageIntro eyebrow="Free typing tool" title={route.heading} description={route.subheading} /><SpeedCalculatorPage /><section className="content-section"><h2>How WPM is estimated</h2><p>Typnivo uses five correct characters, including spaces, as one standard word. Divide the correct character count by five and then by the number of minutes taken. CPM is correct characters divided by minutes. Accuracy is correct characters divided by all typed characters.</p></section></main>;
    case "help": return <HelpPage />;
    case "faq": return <FAQPage />;
    case "report": return <ReportProblemPage />;
    case "feedback": return <FeedbackPage />;
    case "cookies": return <CookiePolicyPage />;
    default: return <main className="page-shell"><InfoPage route={route} /></main>;
  }
}

function NotFoundPage() {
  return <main className="page-shell"><div className="page-intro"><p className="eyebrow">404</p><h1>This page is not here.</h1><p className="page-lede">The address may have changed, or the page may not exist.</p></div><Link className="button button-primary" to="/">Return home</Link></main>;
}

export default function App() {
  const { theme, toggleTheme } = useTheme();
  return (
    <SiteLayout theme={theme} onThemeToggle={toggleTheme}>
      <Suspense fallback={<main className="page-shell route-loading" role="status">Loading page…</main>}>
        <div className="route-enter">
          <Routes>
            {routes.map((route) => <Route key={route.path} path={route.path} element={<RoutePage route={route} />} />)}
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </div>
      </Suspense>
    </SiteLayout>
  );
}
