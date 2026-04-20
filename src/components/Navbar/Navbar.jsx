// Navbar.jsx
// Sidebar navigation with links to all pages.

import { NavLink } from 'react-router-dom';
import { MdDashboard, MdListAlt, MdAddCircle, MdAccountBalance, MdBarChart } from 'react-icons/md';
import './Navbar.css';

// Navigation items definition
const NAV_ITEMS = [
  { to: '/dashboard', label: 'Dashboard', icon: <MdDashboard /> },
  { to: '/transactions', label: 'Transactions', icon: <MdListAlt /> },
  { to: '/transactions/new', label: 'Add Transaction', icon: <MdAddCircle /> },
  { to: '/budget', label: 'Budget', icon: <MdAccountBalance /> },
  { to: '/analytics', label: 'Analytics', icon: <MdBarChart /> },
];

function Navbar() {
  const today = new Date().toLocaleDateString('en-IN', {
    weekday: 'long', day: 'numeric', month: 'short'
  });

  return (
    <nav className="navbar">
      {/* Logo */}
      <div className="navbar-logo">
        <div className="navbar-logo-icon">💰</div>
        <div>
          <div className="navbar-logo-text">FinTrack</div>
          <div className="navbar-logo-sub">Personal Finance</div>
        </div>
      </div>

      {/* Nav links */}
      <span className="nav-section-label">Menu</span>
      {NAV_ITEMS.map(item => (
        <NavLink
          key={item.to}
          to={item.to}
          className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
        >
          <span className="nav-link-icon">{item.icon}</span>
          <span>{item.label}</span>
        </NavLink>
      ))}

      {/* Bottom */}
      <div className="navbar-bottom">
        <div className="nav-date">📅 {today}</div>
      </div>
    </nav>
  );
}

export default Navbar;
