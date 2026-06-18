import { NavLink } from 'react-router-dom';

export default function Header() {
  return (
    <header>
      <div className="container header-inner">
        <div className="brand">
          <div className="brand-logo" aria-hidden="true"></div>
          <div className="brand-name">Acme Corp</div>
        </div>
        <nav aria-label="Primary">
          <ul>
            <li>
              <NavLink to="/" end>
                Home
              </NavLink>
            </li>
            <li>
              <NavLink to="/about">About</NavLink>
            </li>
            <li>
              <NavLink to="/services">Services</NavLink>
            </li>
            <li>
              <NavLink to="/contact">Contact</NavLink>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
