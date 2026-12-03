import { NavLink, Outlet } from "react-router-dom";
import { RaceProvider } from "../RaceContext";
import { RaceSelector } from "./RaceSelector";

const links = [
  { to: "/dashboard", label: "Dashboard" },
  { to: "/coach", label: "Coach" },
  { to: "/report", label: "Report" },
  { to: "/predictions", label: "Predict" },
  { to: "/ask", label: "Ask" }
];

export function Shell() {
  return (
    <RaceProvider>
      <div className="app-shell">
        <header className="topbar">
          <NavLink className="brand" to="/dashboard" aria-label="Race Weekend Lab dashboard">
            <span className="brand-mark">RWL</span>
            <span>
              <strong>Race Weekend</strong>
              <small>LAB</small>
            </span>
          </NavLink>
          <nav aria-label="Primary navigation">
            {links.map((link) => (
              <NavLink key={link.to} to={link.to}>{link.label}</NavLink>
            ))}
          </nav>
        </header>
        <main>
          <RaceSelector />
          <Outlet />
        </main>
      </div>
    </RaceProvider>
  );
}
