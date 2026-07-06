import { useEffect, useState } from 'react';
import { FaBars, FaTh, FaHome } from 'react-icons/fa';
import { formatDuration } from '../../utils/attendanceUtils';
import './Navbar.css';
// import profileImage from '../../assets/profile.png';

/**
 * Top blue navigation bar.
 * Displays the "Home" shortcut, company name, a live session timer
 * (counts up from page load, mirrors the reference screenshot),
 * an app-launcher icon, and the logged-in user's avatar.
 */
function Navbar({ onToggleSidebar }) {
  const [elapsedSeconds, setElapsedSeconds] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => setElapsedSeconds((prev) => prev + 1), 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <header className="navbar">
      <div className="navbar__left">
        <button
          className="navbar__hamburger"
          onClick={onToggleSidebar}
          aria-label="Toggle sidebar"
        >
          <FaBars />
        </button>
        <a className="navbar__home" href="#home">
          <FaHome className="navbar__home-icon" />
          Home
        </a>
      </div>

      <div className="navbar__center">
        <span className="navbar__company">Demo Company</span>
      </div>

      <div className="navbar__right">
        <span className="navbar__timer" title="Session duration">
          {formatDuration(elapsedSeconds)}
        </span>
        <button className="navbar__icon-btn" aria-label="Apps">
          <FaTh />
        </button>
        <img
          className="navbar__avatar"
          src="https://i.pravatar.cc/64?img=12"
          alt="User avatar"
        />
      </div>
    </header>
  );
}

export default Navbar;
