import { NavLink } from 'react-router-dom';

export default function Navbar() {
  return (
    <header className="site-header">
      <nav className="navbar" aria-label="Main navigation">
        <NavLink to="/" className="brand">
          OA<span>.</span>
        </NavLink>

        <div className="nav-links">
          <NavLink to="/" end>
            Home
          </NavLink>
          <NavLink to="/work">Work</NavLink>
          <NavLink to="/skills">Skills</NavLink>
          <NavLink to="/resources">Resources</NavLink>
          <NavLink to="/setup">Developer Setup</NavLink>
        </div>
      </nav>
    </header>
  );
}
