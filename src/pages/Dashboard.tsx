import { useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { supaAuth } from "../utils/auth";
import { supabase } from "../utils/supabaseClient";
import "../styles/dashboard.scss";

interface TicketStats {
  total: number;
  open: number;
  resolved: number;
}

export default function Dashboard() {
  const [userEmail, setUserEmail] = useState<string | null>(null);
  const [stats, setStats] = useState<TicketStats>({
    total: 0,
    open: 0,
    resolved: 0,
  });
  const navigate = useNavigate();
  const location = useLocation();

useEffect(() => {
  (async () => {
    const isAuth = await supaAuth.isAuthenticated();
    if (!isAuth) {
      navigate("/login");
      return;
    }

    const user = await supaAuth.getUser();
    setUserEmail(user?.email ?? "");

    // 🧠 Fetch stats from Supabase
    const { data: tickets, error } = await supabase.from("tickets").select("status");

    if (error) {
      console.error("Error fetching tickets:", error.message);
      return;
    }

    // Calculate stats based on ticket status
    const total = tickets.length;
    const open = tickets.filter((t) => t.status === "open").length;
    const resolved = tickets.filter((t) => t.status === "closed").length;

    setStats({ total, open, resolved });
  })();
}, [navigate]);


  const handleLogout = async () => {
    await supaAuth.logout();
    navigate("/login");
  };

  const goTo = (path: string) => {
    navigate(path);
  };

  const isActive = (path: string) => location.pathname === path;

  return (
    <div className="dashboard-layout">
      {/* Sidebar */}
      <aside className="sidebar">
        <div className="sidebar-header">
          <h2>Ticketa</h2>
        </div>

        <nav className="nav-links">
          <button
            className={isActive("/dashboard") ? "nav-link active" : "nav-link"}
            onClick={() => goTo("/dashboard")}
          >
            🏠 Dashboard
          </button>
          <button
            className={isActive("/tickets") ? "nav-link active" : "nav-link"}
            onClick={() => goTo("/tickets")}
          >
            🎟️ Tickets
          </button>
          <button
            className={isActive("/settings") ? "nav-link active" : "nav-link"}
            onClick={() => goTo("/settings")}
          >
            ⚙️ Settings
          </button>
        </nav>

        <div className="sidebar-footer">
          <p>{userEmail}</p>
          <button className="logout-btn" onClick={handleLogout}>
            Logout
          </button>
        </div>
      </aside>

      {/* Main Dashboard Content */}
      <main className="dashboard-content">
        <header className="dashboard-top">
          <h1>Dashboard Overview</h1>
          <p>Track your ticket statistics in real-time.</p>
        </header>

        <section className="stats-grid">
          <div className="stat-card total">
            <h3>Total Tickets</h3>
            <p>{stats.total}</p>
          </div>
          <div className="stat-card open">
            <h3>Open Tickets</h3>
            <p>{stats.open}</p>
          </div>
          <div className="stat-card resolved">
            <h3>Resolved Tickets</h3>
            <p>{stats.resolved}</p>
          </div>
        </section>

        <section className="manage-section">
          <button className="manage-btn" onClick={() => goTo("/tickets")}>
            Go to Ticket Management
          </button>
        </section>
      </main>
    </div>
  );
}
