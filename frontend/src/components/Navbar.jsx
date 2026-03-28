import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useState } from 'react';
import './Navbar.css';

export default function Navbar() {
  const { user, logout } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="header">
      <div className="container nav">
        <Link to="/" className="brand" onClick={closeMenu}>
          ServiceHub MK
        </Link>

        <button
          className={`hamburger ${menuOpen ? 'active' : ''}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Open menu"
          type="button"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        <nav className={`nav-links ${menuOpen ? 'open' : ''}`}>
          <Link to="/services" onClick={closeMenu}>Услуги</Link>

          {user && <Link to="/dashboard" onClick={closeMenu}>Dashboard</Link>}
          {user && <Link to="/bookings" onClick={closeMenu}>Резервации</Link>}
          {user && <Link to="/create-service" onClick={closeMenu}>Додај услуга</Link>}

          {!user ? (
            <>
              <Link to="/login" onClick={closeMenu}>Login</Link>
              <Link to="/register" className="btn small nav-register" onClick={closeMenu}>
                Register
              </Link>
            </>
          ) : (
            <button
              className="btn small nav-logout"
              type="button"
              onClick={() => {
                logout();
                closeMenu();
              }}
            >
              Logout
            </button>
          )}
        </nav>
      </div>
    </header>
  );
}