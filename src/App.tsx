import { lazy, Suspense, useEffect } from "react";
import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import AppLayout from "./layouts/AppLayout";
import RouteLoading from "./components/RouteLoading";
import { routes, type RouteInfo } from "./data/siteRoutes";
import { useTheme } from "./hooks/useTheme";
import { PageIntro, updateSeo } from "./app/shared";

const HomePage = lazy(() => import("./pages/HomePage"));
const TypingPage = lazy(() => import("./pages/TypingPage").then((module) => ({ default: module.TypingPage })));
const PracticePage = lazy(() => import("./pages/PracticePage"));
const ToolsPage = lazy(() => import("./pages/ToolsPage"));

const GamesPage = lazy(() => import("./pages/GamesPage"));
const GameDetailPage = lazy(() => import("./pages/GameDetailPage"));
const MousePracticePage = lazy(() => import("./pages/MousePracticePage"));
const HelpFaqPage = lazy(() => import("./pages/HelpFaqPage"));
const FeedbackPage = lazy(() => import("./pages/FeedbackPage"));
const ExamPracticePage = lazy(() => import("./pages/ExamPracticePage"));
const MyProgressPage = lazy(() => import("./pages/MyProgressPage"));
const SpeedCalculator = lazy(() => import("./pages/SpeedCalculator"));
const LessonsPage = lazy(() => import("./pages/LessonsPage"));
const InfoPage = lazy(() => import("./pages/InfoPage"));

function RoutePage({ route }: { route: RouteInfo }) {
  const location=useLocation();
  useEffect(()=>{updateSeo(route,location.pathname.replace(/\/+$/u,"")||"/");window.scrollTo({top:0,behavior:"instant"});},[route,location.pathname]);
  if(route.kind==="home")return <main><HomePage/></main>;
  if(route.kind==="tools")return <ToolsPage/>;
  if(route.kind==="game-detail")return <GameDetailPage/>;
  if(route.kind==="typing")return <main className="page-shell"><TypingPage route={route}/></main>;
  if(route.kind==="practice")return <main className="page-shell"><PracticePage/></main>;

  if(route.kind==="games")return <main className="page-shell"><GamesPage/></main>;
  if(route.kind==="mouse-practice")return <main className="page-shell"><MousePracticePage/></main>;
  if(route.kind==="help")return <main className="page-shell"><HelpFaqPage mode="help"/></main>;
  if(route.kind==="feedback"||route.kind==="report")return <main className="page-shell"><FeedbackPage route={route}/></main>;
  if(route.kind==="speed")return <main className="page-shell"><PageIntro eyebrow="Free typing tool" title={route.heading} description={route.subheading}/><SpeedCalculator/><section className="content-section"><h2>How WPM is estimated</h2><p>Typerekha uses five correctly typed characters, including spaces, as one standard word. Divide correct characters by five and then by the number of minutes taken. CPM is correct characters divided by minutes. Accuracy is correct characters divided by all typed characters.</p></section></main>;
  if(route.kind==="lessons")return <main className="page-shell"><LessonsPage/></main>;
  if(route.kind==="exam-practice")return <main className="page-shell"><PageIntro eyebrow="School learning" title={route.heading} description={route.subheading}/><ExamPracticePage/></main>;
  if(route.kind==="progress")return <main className="page-shell"><MyProgressPage/></main>;

  return <main className="page-shell"><InfoPage route={route}/></main>;
}
function NotFoundPage(){return <main className="page-shell"><PageIntro eyebrow="404" title="This page is not here." description="The address may have changed, or the page may not exist."/><a className="button button-primary" href="/">Return home</a></main>;}

export default function App(){
  const {theme,toggleTheme}=useTheme();
  return <AppLayout theme={theme} onThemeToggle={toggleTheme}>
    <div id="main-content">
      <Suspense fallback={<RouteLoading/>}>
        <Routes>{routes.map(route=><Route key={route.path} path={route.path} element={<RoutePage route={route}/>}/>)}
          <Route path="/practice" element={<Navigate to="/typing-practice" replace/>}/>
          <Route path="/faq" element={<Navigate to="/help" replace/>}/>
          <Route path="/games/:gameId" element={<main className="page-shell"><GameDetailPage/></main>}/>
          <Route path="*" element={<NotFoundPage/>}/>
        </Routes>
      </Suspense>
    </div>
  </AppLayout>;
}
