const COMPANIES = ['All Companies', 'BUJV', 'Aramco', 'Tariq Aljafari', 'Petrojet', 'Alkharafi', 'SSEM'];
const CATEGORIES = ['All Categories', 'WRK', 'SR', 'JR'];

export default function OccupancyFilters({ company, setCompany, category, setCategory }) {
  return (
    <div className="filter-row">
      <div className="filter-group">
        <div className="filter-label">Select Company</div>
        <select className="filter-select" value={company} onChange={(e) => setCompany(e.target.value)}>
          {COMPANIES.map((c) => <option key={c}>{c}</option>)}
        </select>
      </div>
      <div className="filter-group">
        <div className="filter-label">Select Category</div>
        <select className="filter-select" value={category} onChange={(e) => setCategory(e.target.value)}>
          {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
        </select>
      </div>
    </div>
  );
}
