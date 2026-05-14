const ACCENT_CLASS = { orange: '', blue: 'flow-blue', muted: 'flow-muted', red: 'flow-red' };

export default function FlowRow({ items }) {
  return (
    <div className="flow-row">
      {items.map((f) => (
        <div key={f.label} className={`flow-card ${ACCENT_CLASS[f.accent] || ''}`}>
          <div className="flow-label">{f.label}</div>
          <div className="flow-value">
            {f.value} {f.unit && <span className="flow-unit">{f.unit}</span>}
          </div>
          <div className="flow-desc">{f.desc}</div>
        </div>
      ))}
    </div>
  );
}
