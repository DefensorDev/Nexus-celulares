
import { Link, NavLink } from "react-router-dom";
import { Smartphone, Menu, X } from "lucide-react";
import { useState } from "react";

export default function Header() {
  const [open, setOpen] = useState(false);

  const links = [
    { to: "/", label: "Início" },
    { to: "/produtos", label: "Produtos" },
    { to: "/assistencia", label: "Assistência" },
    { to: "/sobre", label: "Sobre" },
    { to: "/contato", label: "Contato" }
  ];

  return (
    <header className="header">
      <div className="container nav-container">
        <Link to="/" className="logo" onClick={() => setOpen(false)}>
          <span className="logo-icon">
            <Smartphone size={23} />
          </span>

          <span>
            Nexus<span className="accent">.</span>
            <small>CELULARES</small>
          </span>
        </Link>

        <button
          className="menu-toggle"
          onClick={() => setOpen(!open)}
          aria-label="Abrir menu"
          aria-expanded={open}
        >
          {open ? <X /> : <Menu />}
        </button>

        <nav className={open ? "nav-links active" : "nav-links"}>
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === "/"}
              onClick={() => setOpen(false)}
            >
              {link.label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  );
}
