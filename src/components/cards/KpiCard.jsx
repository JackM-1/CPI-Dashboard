export default function KpiCard({ icon, label, value, note, detail, tone = 'green' }) {
  return (
    <article className={`kpi-card tone-${tone}`}>
      <div className="kpi-icon" aria-hidden="true">{icon}</div>
      <div className="kpi-content">
        <span>{label}</span>
        <small>{note}</small>
        <strong>{value}</strong>
        {detail && <small>{detail}</small>}
      </div>
    </article>
  );
}
