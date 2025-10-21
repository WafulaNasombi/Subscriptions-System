import { useEffect, useState } from "react";
import SummaryCard from "./components/SummaryCard";
import SubsTable from "./components/SubsTable";
import CalendarView from "./components/CalendarView";
import "./styles/dashboard.css";

export default function Dashboard() {
  const [subs, setSubs] = useState([]);

  useEffect(() => {
    fetch("http://127.0.0.1:8000/subscriptions/")
      .then((res) => res.json())
      .then((data) => setSubs(data))
      .catch((err) => console.error("Error fetching:", err));
  }, []);

  // Helper counts
  const today = new Date();
  const in7 = new Date(today);
  in7.setDate(today.getDate() + 7);
  const in14 = new Date(today);
  in14.setDate(today.getDate() + 14);

  const dueToday = subs.filter(
    (s) => new Date(s.end_date).toDateString() === today.toDateString()
  ).length;
  const dueIn7 = subs.filter(
    (s) => new Date(s.end_date) <= in7 && new Date(s.end_date) > today
  ).length;
  const dueIn14 = subs.filter(
    (s) => new Date(s.end_date) <= in14 && new Date(s.end_date) > in7
  ).length;

  return (
    <div className="dashboard">
      {/* Left Sidebar */}
      <aside className="sidebar">
        <h2 className="sidebar-title">Subscriptions</h2>
        <SummaryCard label="Due Today" count={dueToday} color="#E53935" icon="🔔" />
        <SummaryCard label="Due in 7 Days" count={dueIn7} color="#FB8C00" icon="🔔" />
        <SummaryCard label="Due in 14 Days" count={dueIn14} color="#1E88E5" icon="🔔" />
      </aside>

      {/* Middle Section */}
      <main className="main-content">
        {/* <h3>Subscriptions Due & Amount</h3> */}
        <SubsTable subs={subs} />
      </main>

      {/* Right Section */}
      <section className="calendar-section">
        {/* <h3>Calendar View</h3> */}
        <CalendarView subs={subs} />
      </section>
    </div>
  );
}
