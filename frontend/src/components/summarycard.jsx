import "../styles/summarycard.css"; // import your CSS file

export default function SummaryCard({ label, count, color, icon }) {
  return (
    <div className="summary-card">
      <p className="summary-label">{label}</p>
      <div className="summary-content" style={{ backgroundColor: color }}>
        <span className="summary-icon">{icon}</span>
        <span className="summary-count">{count}</span>
      </div>
    </div>
  );
}