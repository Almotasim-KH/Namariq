const ICONS = {
  'Checked In': (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M15 3h4a2 2 0 012 2v14a2 2 0 01-2 2h-4M10 17l5-5-5-5M15 12H3" />
    </svg>
  ),
  'Checked Out': (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4M16 17l5-5-5-5M21 12H9" />
    </svg>
  ),
  'Rooms Open': (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="3" y="4" width="18" height="16" rx="2" /><path d="M8 2v4M16 2v4" />
    </svg>
  ),
  'Rooms Closed': (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <circle cx="12" cy="12" r="10" /><line x1="4.93" y1="4.93" x2="19.07" y2="19.07" />
    </svg>
  ),
};

export default function AuditKpiGrid({ items }) {
  return (
    <div className="audit-kpi-grid">
      {items.map((k) => (
        <div key={k.label} className="audit-kpi">
          <div className="audit-kpi-label">{ICONS[k.label]}{k.label}</div>
          <div className="audit-kpi-value">{k.value}</div>
          <div className="audit-kpi-desc">
            <span className={`dot dot-${k.dot}`} />
            <span style={{ color: 'var(--muted)', fontSize: 11 }}>{k.desc}</span>
          </div>
        </div>
      ))}
    </div>
  );
}
