import { useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Activity, Menu, X, ArrowUpRight } from "lucide-react";

const links = [
  { to: "/", label: "Home", end: true },
  { to: "/about", label: "About Us" },
  { to: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  const close = () => setOpen(false);

  return (
    <header className="site-header">
      <div className="container nav-wrap">
        <Link
          to="/"
          className="brand"
          onClick={close}
          aria-label="PhysioCare home"
        >
          <span className="brand-mark">
            <Activity size={23} strokeWidth={2.5} />
          </span>

          <span>
            physio<span>care.</span>
            <small>MOVE WELL. LIVE WELL.</small>
          </span>
        </Link>

        <button
          className="mobile-toggle"
          onClick={() => setOpen(!open)}
          aria-label={open ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={open}
        >
          {open ? <X /> : <Menu />}
        </button>

        <nav
          className={`nav-links ${open ? "nav-open" : ""}`}
          aria-label="Main navigation"
        >
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.end}
              onClick={close}
              className={({ isActive }) =>
                isActive ? "nav-link active" : "nav-link"
              }
            >
              {link.label}
            </NavLink>
          ))}

          <Link
            to="/contact"
            className="btn btn-primary nav-cta"
            onClick={close}
          >
            Book Appointment
            <ArrowUpRight size={16} />
          </Link>
        </nav>
      </div>

      {open && (
        <button className="nav-scrim" aria-label="Close menu" onClick={close} />
      )}

      <span className="sr-only" aria-live="polite">
        {location.pathname === "/"
          ? "Home page"
          : location.pathname === "/about"
            ? "About page"
            : location.pathname === "/contact"
              ? "Contact page"
              : "Page"}
      </span>
    </header>
  );
}
