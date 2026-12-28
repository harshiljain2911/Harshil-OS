import { Link } from "react-router-dom";
import { Github, Linkedin, Code2, Mail } from "lucide-react";
import { useSite } from "@/lib/useContent";

export function Footer() {
  const { data: site } = useSite();
  const social = site.social || {};
  return <footer className="portfolio-footer">
    <div className="portfolio-container portfolio-footer-body">
      <div><Link to="/" className="portfolio-footer-name">Harshil Jain<span className="text-primary">.</span></Link><p>Learning deeply. Building deliberately.<br/>LNMIIT Jaipur · Class of 2028</p></div>
      {(site.nav?.footer_columns || []).map(col=><div key={col.title}><h2 className="portfolio-footer-title">{col.title}</h2>{col.links.map(l=><Link key={l.to} to={l.to}>{l.label}</Link>)}</div>)}
    </div>
    <div className="portfolio-container portfolio-footer-bottom">
      <span>© {new Date().getFullYear()} Harshil Jain</span>
      <div className="portfolio-footer-social">{[[Github,"GitHub",social.github],[Linkedin,"LinkedIn",social.linkedin],[Code2,"LeetCode",social.leetcode],[Mail,"Email",social.email]].filter(x=>x[2]).map(([Icon,label,url])=><a key={label} href={url} aria-label={label} target={label==="Email"?undefined:"_blank"} rel="noreferrer"><Icon size={18} aria-hidden/></a>)}</div>
    </div>
  </footer>;
}
