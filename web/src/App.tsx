import { lazy, Suspense } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import { Shell } from "./components/Shell";

const DashboardRoute = lazy(() => import("./routes/DashboardRoute").then((module) => ({ default: module.DashboardRoute })));
const CoachRoute = lazy(() => import("./routes/CoachRoute").then((module) => ({ default: module.CoachRoute })));
const ReportRoute = lazy(() => import("./routes/ReportRoute").then((module) => ({ default: module.ReportRoute })));
const PredictionsRoute = lazy(() => import("./routes/PredictionsRoute").then((module) => ({ default: module.PredictionsRoute })));
const AskRoute = lazy(() => import("./routes/AskRoute").then((module) => ({ default: module.AskRoute })));

export default function App() {
  return (
    <Routes>
      <Route element={<Shell />}>
        <Route index element={<Navigate to="/dashboard" replace />} />
        <Route path="/dashboard" element={<Suspense fallback={<p role="status">Loading dashboard…</p>}><DashboardRoute /></Suspense>} />
        <Route path="/coach" element={<Suspense fallback={<p role="status">Loading coach…</p>}><CoachRoute /></Suspense>} />
        <Route path="/report" element={<Suspense fallback={<p role="status">Loading report…</p>}><ReportRoute /></Suspense>} />
        <Route path="/predictions" element={<Suspense fallback={<p role="status">Loading predictor…</p>}><PredictionsRoute /></Suspense>} />
        <Route path="/ask" element={<Suspense fallback={<p role="status">Loading chatbot…</p>}><AskRoute /></Suspense>} />
        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Route>
    </Routes>
  );
}
