export default function KpiGrid({ kpis }) {
  return (
    <div className="kpi-grid">
      <div className="kpi-card dark">
        <div className="kpi-top-row">
          <span className="kpi-badge">TODAY</span>
          <span className="kpi-change red">{kpis.totalRevenueChange}</span>
        </div>
        <div className="kpi-label">Total Revenue</div>
        <div className="kpi-value">{kpis.totalRevenue}</div>
      </div>
      <div className="kpi-card">
        <div className="kpi-sub green">{kpis.totalPaxChange}</div>
        <div className="kpi-label">Total PAX</div>
        <div className="kpi-value">{kpis.totalPax}</div>
      </div>
      <div className="kpi-card">
        <div className="capacity-badge">{kpis.totalRoomsCapacity}</div>
        <div className="kpi-label">Total Rooms</div>
        <div className="kpi-value">{kpis.totalRooms}</div>
      </div>
      <div className="kpi-card">
        <div className="capacity-badge">{kpis.vacantBedsCapacity}</div>
        <div className="kpi-label">Vacant Beds</div>
        <div className="kpi-value">{kpis.vacantBeds}</div>
      </div>
    </div>
  );
}
