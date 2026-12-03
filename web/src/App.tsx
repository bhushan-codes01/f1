import { Navigate, Route, Routes } from "react-router-dom";
import { Shell } from "./components/Shell";
import { DashboardRoute } from "./routes/DashboardRoute";
import { PlaceholderRoute } from "./routes/PlaceholderRoute";

export default function App() {
  return (
    <Routes>
      <Route element={<Shell />}>
        <Route index element={<Navigate to="/dashboard" replace />} />
        <Route path="/dashboard" element={<DashboardRoute />} />
        <Route path="/coach" element={<PlaceholderRoute title="AI Driver Coach" description="Compare historical braking, throttle and approximate racing-line traces for one corner." phase={3} />} />
        <Route path="/report" element={<PlaceholderRoute title="Automated Race Summariser" description="Generate an evidence-linked one-minute historical race report." phase={4} />} />
        <Route path="/predictions" element={<PlaceholderRoute title="Race Outcome Predictor" description="Review chronological held-out evaluation for a pre-race finishing-position model." phase={5} />} />
        <Route path="/ask" element={<PlaceholderRoute title="F1 Knowledge Chatbot" description="Ask approved questions against a verified historical SQLite dataset." phase={6} />} />
        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Route>
    </Routes>
  );
}
