import { useEffect, useRef, useState } from 'react';

export default function AuditFilters({ company, setCompany, status, toggleStatus, companies }) {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef(null);

  useEffect(() => {
    const onDocClick = (e) => { if (wrapRef.current && !wrapRef.current.contains(e.target)) setOpen(false); };
    document.addEventListener('click', onDocClick);
    return () => document.removeEventListener('click', onDocClick);
  }, []);

  return (
    <div className="audit-controls">
      <div className="status-toggle">
        <button
          type="button"
          className={'status-toggle-btn' + (status === 'In' ? ' active' : '')}
          data-status="In"
          onClick={() => toggleStatus('In')}
        >In</button>
        <button
          type="button"
          className={'status-toggle-btn' + (status === 'Out' ? ' active' : '')}
          data-status="Out"
          onClick={() => toggleStatus('Out')}
        >Out</button>
      </div>
      <div className="filter-wrap" ref={wrapRef}>
        <button
          type="button"
          className={'filter-btn' + (open ? ' active' : '')}
          aria-haspopup="true"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="4" y1="6" x2="20" y2="6" />
            <line x1="8" y1="12" x2="16" y2="12" />
            <line x1="11" y1="18" x2="13" y2="18" />
          </svg>
          Filter
        </button>
        {open && (
          <div className="filter-menu" role="menu">
            <div className="filter-menu-label">Filter by company</div>
            <button
              type="button"
              className={'filter-menu-item' + (company === '' ? ' active' : '')}
              onClick={() => { setCompany(''); setOpen(false); }}
            >All Companies</button>
            {companies.map((c) => (
              <button
                key={c}
                type="button"
                className={'filter-menu-item' + (company === c ? ' active' : '')}
                onClick={() => { setCompany(c); setOpen(false); }}
              >{c}</button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
