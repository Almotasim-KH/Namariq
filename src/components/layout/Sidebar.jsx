import { NavLink } from 'react-router-dom';
import { NAV_ITEMS } from '../../routes/AppRoutes.jsx';
import { NAMARIQ_LOGO } from '../../assets/logo.js';

const ICONS = {
  overview: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="3" y="3" width="7" height="7" />
      <rect x="14" y="3" width="7" height="7" />
      <rect x="3" y="14" width="7" height="7" />
      <rect x="14" y="14" width="7" height="7" />
    </svg>
  ),
  occupancy: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M9 11H5a2 2 0 00-2 2v3a2 2 0 002 2h4" />
      <path d="M15 11h4a2 2 0 012 2v3a2 2 0 01-2 2h-4" />
      <path d="M9 7H5a2 2 0 00-2 2v1" />
      <path d="M15 7h4a2 2 0 012 2v1" />
      <rect x="9" y="3" width="6" height="18" rx="1" />
    </svg>
  ),
  building: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="3" y="3" width="18" height="18" rx="2" />
      <path d="M3 9h18M9 21V9" />
    </svg>
  ),
  nightaudit: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M12 2v20M2 12h20" />
      <circle cx="12" cy="12" r="4" />
    </svg>
  ),
};

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <img src={NAMARIQ_LOGO} alt="Namariq" className="logo-image" />
        <div className="logo-text">
          <div className="name">Namariq</div>
          <div className="sub">Management System</div>
        </div>
      </div>
      <nav className="sidebar-nav">
        {NAV_ITEMS.map((item) => (
          <NavLink
            key={item.key}
            to={item.path}
            className={({ isActive }) => 'nav-item' + (isActive ? ' active' : '')}
          >
            {ICONS[item.key]}
            {item.label}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}
