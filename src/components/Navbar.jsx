import { useState } from 'react';

function Navbar({ user, onNavigate, onLogout }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = () => {
    onLogout();
    setMenuOpen(false);
  };

  return (
    <nav className="navbar">
      <div className="navbar-brand" onClick={() => onNavigate('home')}>
        MediBook
      </div>
      <ul className="navbar-links">
        <li
          className="nav-item"
          onClick={() => onNavigate('home')}
        >
          Home
        </li>
        <li
          className="nav-item"
          onClick={() => onNavigate('appointments')}
        >
          Appointments
        </li>
        {!user ? (
          <>
            <li
              className="nav-item"
              onClick={() => onNavigate('login')}
            >
              Login
            </li>
            <li
              className="nav-item nav-cta"
              onClick={() => onNavigate('signup')}
            >
              Sign Up
            </li>
          </>
        ) : (
          <>
            <li
              className="nav-item"
              onClick={() => onNavigate('profile')}
            >
              My Profile
            </li>
            <li
              className="nav-item nav-cta"
              onClick={handleLogout}
            >
              Logout
            </li>
          </>
        )}
      </ul>
    </nav>
  );
}

export default Navbar;
