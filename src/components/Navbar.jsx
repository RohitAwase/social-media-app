import { Link, useLocation } from "react-router-dom";

function Navbar() {
  const location = useLocation();

  const isHome = location.pathname === "/";
  const isDetail = location.pathname.startsWith("/item/");

  return (
    <header className="navbar">
      <Link to="/" className="brand">
        TravelMedia.in
      </Link>

      <nav className="nav-pill">
        <Link
          to="/"
          className={isHome ? "nav-icon active" : "nav-icon"}
          aria-label="Home"
          title="Home"
        >
          <span>⌂</span>
        </Link>

        <Link
          to="/"
          className="nav-icon"
          aria-label="Notifications"
          title="Notifications"
        >
          <span>♟</span>
        </Link>

        <Link
          to="/"
          className={isDetail ? "nav-icon active" : "nav-icon"}
          aria-label="Posts"
          title="Posts"
        >
          <span>▣</span>
        </Link>

        <Link to="/" className="nav-icon" aria-label="Profile" title="Profile">
          <span>♙</span>
        </Link>
      </nav>
    </header>
  );
}

export default Navbar;
