import { Link } from "react-router-dom";
import {
  ArrowRight, ArrowUpRight, BookOpen, Braces, CheckCircle2, Code2, GraduationCap,
  Github, Layers3, Linkedin, Mail, ShieldCheck, Users,
} from "lucide-react";
import { Helmet } from "react-helmet-async";
import { useCollection, useSite } from "@/lib/useContent";
import { StructuredData, personSchema } from "@/components/seo/StructuredData";
import { T } from "@/lib/testIds";

const STEPS = [
  { icon: Braces, title: "Error + context", detail: "Start with the evidence." },
  { icon: Layers3, title: "Structured LLM output", detail: "Turn context into a brief." },
  { icon: ShieldCheck, title: "Validation checks", detail: "Check schema and evidence." },
];

const FOCUS = [
  { icon: Code2, index: "01", title: "Software foundations", text: "C++, algorithms and data structures; Git and Python fundamentals.", state: "Practicing", link: "/domains/software-engineering" },
  { icon: BookOpen, index: "02", title: "AI engineering", text: "Python and NumPy now, progressing through machine learning and deep learning.", state: "Learning now", link: "/domains/artificial-intelligence" },
  { icon: Layers3, index: "03", title: "Generative & agentic AI", text: "Next: LLM applications, retrieval, tool use, evaluation and reliable backend systems.", state: "Planned", link: "/domains/artificial-intelligence" },
];

const LEADERSHIP = [
  { title: "Undergraduate Senator", org: "Student Gymkhana, LNMIIT", text: "Elected third-year student representative." },
  { title: "Associate Coordinator", org: "Phoenix Robotics Club", text: "Help organize technical events and student club activities." },
  { title: "Creative Lead", org: "ASME EFx 2026", text: "Designed event branding and promotional materials." },
];

function SectionLabel({ number, children }) {
  return <div className="portfolio-kicker"><span>{number}</span><span className="portfolio-kicker-line" />{children}</div>;
}

export default function Home() {
  const { data: site } = useSite();
  const { data: projects = [] } = useCollection("projects");
  const project = projects.find((p) => p.slug === "bug2brief");
  const social = site?.social || {};
  return (
    <main className="portfolio-home">
      <Helmet>
        <title>Harshil Jain | AI Engineering & Software Development</title>
        <meta name="description" content={site?.seo?.default_description || "Harshil Jain, B.Tech ECE student at LNMIIT, pursuing AI engineering and software development."} />
        <meta property="og:title" content="Harshil Jain | AI Engineering & Software Development" />
        <meta property="og:image" content="https://www.harshiljain.online/social-card.png" />
      </Helmet>
      <StructuredData data={personSchema(site)} />

      <section className="portfolio-hero" data-testid={T.home.step(1)}>
        <div className="portfolio-hero-inner portfolio-container">
          <div className="portfolio-hero-copy">
            <div className="portfolio-availability"><span className="portfolio-status-dot" /> Open to Summer 2027 internships</div>
            <p className="portfolio-intro">HI, I’M</p>
            <h1 data-testid={T.home.hero}>Harshil Jain<span>.</span></h1>
            <h2>AI engineering &amp;<br className="portfolio-desktop-break" /> software development</h2>
            <p className="portfolio-hero-description">I'm a third-year Electronics &amp; Communication Engineering student at LNMIIT, Jaipur. I’m developing my AI and software skills through hands-on learning, problem solving and honest project work.</p>
            <div className="portfolio-actions">
              <Link to="/projects" data-testid={T.home.heroCtaProjects} className="portfolio-button portfolio-button-primary">Explore my work <ArrowRight size={18} aria-hidden /></Link>
              <Link to="/resume" data-testid={T.home.heroCta} className="portfolio-button portfolio-button-secondary">View résumé <ArrowUpRight size={17} aria-hidden /></Link>
            </div>
            <div className="portfolio-socials">
              <a href={social.github} target="_blank" rel="noreferrer"><Github size={18} aria-hidden /> GitHub <ArrowUpRight size={13} aria-hidden /></a>
              <a href={social.linkedin} target="_blank" rel="noreferrer"><Linkedin size={18} aria-hidden /> LinkedIn <ArrowUpRight size={13} aria-hidden /></a>
              <a href={social.leetcode} target="_blank" rel="noreferrer"><Code2 size={18} aria-hidden /> LeetCode <ArrowUpRight size={13} aria-hidden /></a>
            </div>
          </div>
          <div className="portfolio-hero-panel">
            <div className="portfolio-panel-top"><span className="portfolio-panel-label"><span className="portfolio-mini-dot" /> CURRENT FOCUS</span><span>DEC 2026</span></div>
            <div className="portfolio-panel-content">
              <div className="portfolio-panel-graphic" aria-hidden>
                <svg viewBox="0 0 380 144" fill="none" focusable="false">
                  <path d="M13 72H73L108 36H171L205 72H267L305 36H368M13 72H73L108 108H171L205 72H267L305 108H368" stroke="currentColor" strokeWidth="1.3" />
                  <path d="M108 36v72M171 36v72M305 36v72" stroke="currentColor" strokeWidth="1" strokeDasharray="3 6" opacity=".65" />
                  {[ [13,72],[73,72],[108,36],[108,108],[171,36],[171,108],[205,72],[267,72],[305,36],[305,108],[368,36],[368,108] ].map(([x,y],i)=><circle key={i} cx={x} cy={y} r={i===6?7:3.2} fill="var(--p-panel)" stroke="currentColor" strokeWidth="1.4"/>)}
                  <circle cx="205" cy="72" r="17" stroke="currentColor" opacity=".26"/>
                </svg>
              </div>
              <h3>From fundamentals to<br />reliable AI systems.</h3>
              <p>Learn the concept. Build it. Test it. Explain it.</p>
              <div className="portfolio-panel-tags"><span>Python</span><span>NumPy</span><span>C++ / DSA</span></div>
            </div>
            <div className="portfolio-panel-bottom"><GraduationCap size={17} aria-hidden /><span>LNMIIT Jaipur</span><span>Class of 2028</span></div>
          </div>
        </div>
      </section>

      <div className="portfolio-container">
        <div className="portfolio-evidence" aria-label="Highlights">
          <div><strong>270+</strong><span>LeetCode problems solved</span></div>
          <div><strong>2028</strong><span>Expected graduation</span></div>
          <div><strong>1</strong><span>Completed hackathon prototype</span></div>
          <div><strong>2</strong><span>Current campus leadership roles</span></div>
        </div>

        <section className="portfolio-section" data-testid={T.home.step(3)}>
          <SectionLabel number="01">SELECTED WORK</SectionLabel>
          <div className="portfolio-section-heading"><div><h2>Work in practice.</h2><p>One project, presented honestly. More as my skills grow.</p></div><Link className="portfolio-inline-link" to="/projects">All projects <ArrowUpRight size={17} aria-hidden /></Link></div>
          {project && <article className="portfolio-feature-card">
            <div className="portfolio-feature-copy">
              <div className="portfolio-feature-badge"><CheckCircle2 size={15} aria-hidden /> Completed hackathon prototype · 2026</div>
              <h3>{project.title}</h3>
              <p className="portfolio-feature-subtitle">{project.subtitle}</p>
              <p>Designed to help developers understand errors with structured debugging briefs. My contribution: directing AI-assisted development, testing and debugging the prototype.</p>
              <div className="portfolio-tags">{project.stack.slice(0,6).map(t=><span key={t}>{t}</span>)}</div>
              <div className="portfolio-actions">
                <Link to={`/projects/${project.slug}`} className="portfolio-button portfolio-button-primary">Read case study <ArrowRight size={17} aria-hidden /></Link>
                {project.live_url && <a href={project.live_url} target="_blank" rel="noreferrer" className="portfolio-button portfolio-button-secondary">Live demo <ArrowUpRight size={17} aria-hidden /></a>}
              </div>
            </div>
            <div className="portfolio-feature-visual">
              <div className="portfolio-diagram-header"><span>BUG2BRIEF</span><span>WORKFLOW</span></div>
              <div className="portfolio-diagram-flow">
                {STEPS.map(({icon: Icon,title,detail},i)=><div key={title} className="portfolio-diagram-row"><span className="portfolio-diagram-number">0{i+1}</span><span className="portfolio-diagram-icon"><Icon size={21} aria-hidden /></span><div><strong>{title}</strong><small>{detail}</small></div>{i<2&&<span className="portfolio-flow-line" aria-hidden/>}</div>)}
              </div>
              <div className="portfolio-diagram-footer"><span className="portfolio-mini-dot" />Illustrated project workflow, not a benchmark</div>
            </div>
          </article>}
        </section>

        <section className="portfolio-section" data-testid={T.home.step(2)}>
          <SectionLabel number="02">ENGINEERING FOCUS</SectionLabel>
          <div className="portfolio-section-heading"><div><h2>What I’m learning.</h2><p>Building real skills. No proficiency claims ahead of evidence.</p></div><Link className="portfolio-inline-link" to="/domains">Learning focus <ArrowUpRight size={17} aria-hidden /></Link></div>
          <div className="portfolio-focus-grid" data-testid={T.home.domainsBlock}>
            {FOCUS.map(({icon: FocusIcon,index,title,text,state,link})=><Link to={link} className="portfolio-focus-card" key={index}><div className="portfolio-focus-top"><span className="portfolio-focus-icon"><FocusIcon size={24} aria-hidden /></span><span>{index} / {state}</span></div><h3>{title}</h3><p>{text}</p><span className="portfolio-inline-link">Explore <ArrowUpRight size={15} aria-hidden /></span></Link>)}
          </div>
        </section>

        <section className="portfolio-section" data-testid={T.home.step(6)}>
          <SectionLabel number="03">BEYOND CODE</SectionLabel>
          <div className="portfolio-section-heading"><div><h2>Leadership &amp; community.</h2><p>Working with people, not just code.</p></div><Link className="portfolio-inline-link" to="/experience">Experience <ArrowUpRight size={17} aria-hidden /></Link></div>
          <div className="portfolio-leadership-grid">
            {LEADERSHIP.map(({title,org,text})=><article key={title} className="portfolio-leadership-card"><Users size={19} aria-hidden/><div><h3>{title}</h3><strong>{org}</strong><p>{text}</p></div></article>)}
          </div>
        </section>

        <section className="portfolio-contact-callout" data-testid={T.home.step(7)}>
          <div><SectionLabel number="04">LET’S CONNECT</SectionLabel><h2>Have an opportunity<br/>to build something useful?</h2><p>Looking for Summer 2027 AI/ML, software engineering and research internships.</p></div>
          <div className="portfolio-actions"><Link to="/contact" className="portfolio-button portfolio-button-primary"><Mail size={18} aria-hidden /> Get in touch <ArrowRight size={17} aria-hidden /></Link><Link to="/resume" className="portfolio-button portfolio-button-secondary">View résumé <ArrowUpRight size={17} aria-hidden /></Link></div>
        </section>
      </div>
    </main>
  );
}
