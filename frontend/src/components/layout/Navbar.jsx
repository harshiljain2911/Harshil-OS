import { useEffect, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { ArrowUpRight, Menu, Moon, Search, Sun, X } from "lucide-react";
import { T } from "@/lib/testIds";
import { cn } from "@/lib/utils";

const LINKS = [
  { to: "/projects", label: "Work" },
  { to: "/about", label: "About" },
  { to: "/education", label: "Education" },
  { to: "/experience", label: "Experience" },
  { to: "/contact", label: "Contact" },
];

export const Navbar = ({ onOpenSearch }) => {
  const { pathname } = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const [theme, setTheme] = useState(() => {
    try { return localStorage.getItem("portfolio-theme") === "light" ? "light" : "dark"; }
    catch { return "dark"; }
  });

  useEffect(() => { setMenuOpen(false); }, [pathname]);
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try { localStorage.setItem("portfolio-theme", theme); } catch { /* storage may be unavailable */ }
  }, [theme]);
  useEffect(() => {
    if (!menuOpen) return;
    const close = (event) => { if (event.key === "Escape") setMenuOpen(false); };
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, [menuOpen]);

  const linkStyle = ({ isActive }) => cn("portfolio-nav-link", isActive && "portfolio-nav-active");
  return (
    <header data-testid={T.nav.root} className="portfolio-nav">
      <nav className="portfolio-container portfolio-nav-inner" aria-label="Main navigation">
        <NavLink to="/" data-testid={T.nav.link("home")} className="portfolio-brand" aria-label="Harshil Jain, home">
          <span className="portfolio-brand-mark" aria-hidden>H<span>.</span></span>
          <span>Harshil Jain<small>ENGINEERING STUDENT</small></span>
        </NavLink>
        <div className="portfolio-nav-desktop">
          {LINKS.map(({to,label})=><NavLink key={to} to={to} className={linkStyle} data-testid={T.nav.link(to.slice(1))}>{label}</NavLink>)}
        </div>
        <div className="portfolio-nav-controls">
          <button type="button" className="portfolio-icon-button" data-testid="nav-search-trigger" onClick={onOpenSearch} aria-label="Search portfolio"><Search size={19} aria-hidden /></button>
          <button type="button" className="portfolio-icon-button" aria-label={theme==="dark"?"Switch to light theme":"Switch to dark theme"} onClick={()=>setTheme(t=>t==="dark"?"light":"dark")}>{theme==="dark"?<Sun size={19} aria-hidden />:<Moon size={19} aria-hidden />}</button>
          <NavLink to="/resume" className="portfolio-button portfolio-button-primary portfolio-nav-resume" data-testid={T.nav.link("resume")}>Résumé <ArrowUpRight size={15} aria-hidden /></NavLink>
          <button type="button" aria-label={menuOpen?"Close menu":"Open menu"} aria-expanded={menuOpen} aria-controls="portfolio-mobile-menu" className="portfolio-icon-button portfolio-menu-button" onClick={()=>setMenuOpen(v=>!v)}>{menuOpen?<X size={21} aria-hidden/>:<Menu size={21} aria-hidden/>}</button>
        </div>
      </nav>
      {menuOpen && <div id="portfolio-mobile-menu" className="portfolio-menu-panel"><div className="portfolio-container">
        {LINKS.map(({to,label})=><NavLink to={to} key={to} className={linkStyle}>{label}</NavLink>)}
        <NavLink to="/resume" className="portfolio-button portfolio-button-primary">Résumé <ArrowUpRight size={15} aria-hidden /></NavLink>
      </div></div>}
    </header>
  );
};
