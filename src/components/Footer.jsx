import { Link } from 'react-router-dom';

export default function Footer({ links }) {
  return (
    <footer>
      <div className="container footer-inner">
        <div className="muted">
          © <span className="mono">2025</span> Acme Corp. All rights reserved.
        </div>
        <div className="footer-links">
          {links.map(({ to, label, current }) => (
            <Link key={to} to={to} aria-current={current ? 'page' : undefined}>
              {label}
            </Link>
          ))}
        </div>
      </div>
    </footer>
  );
}
