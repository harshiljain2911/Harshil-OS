import { useMemo } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight, CheckCircle2, Search } from "lucide-react";
import { PageMeta } from "@/components/seo/PageMeta";
import { useCollection } from "@/lib/useContent";
import { useFilters } from "@/hooks/useFilters";
import { PageShell, SectionHeader } from "@/components/layout/PageShell";
import { T } from "@/lib/testIds";

export default function Projects() {
  const { data: projects = [] } = useCollection("projects");
  const { get, getAll, set, clear } = useFilters();
  const q = get("q") || "";
  const domains = getAll("domain");
  const status = get("status");
  const filtered = useMemo(() => projects.filter(p =>
    (!q || `${p.title} ${p.subtitle} ${(p.stack||[]).join(" ")}`.toLowerCase().includes(q.toLowerCase()))
    && (!status || p.status === status)
    && (!domains.length || domains.some(d=>(p.domain_slugs||[]).includes(d)))
    && p.status !== "archived"
  ), [projects,q,domains,status]);

  return <>
    <PageMeta title="Work" description="Completed work and transparent prototypes by Harshil Jain." />
    <PageShell>
      <SectionHeader eyebrow="Portfolio / work" title="Selected projects" subtitle="A focused collection of completed work and clearly labelled prototypes. New projects will appear as I build and verify them."/>
      <div className="flex flex-wrap gap-3 items-center mb-8">
        <label className="flex items-center gap-2 border border-border bg-card rounded-lg px-4 py-3 max-w-sm w-full"><Search size={18} className="text-muted-foreground" aria-hidden/><input className="w-full bg-transparent outline-none text-sm" value={q} onChange={e=>set("q",e.target.value)} placeholder="Search projects" aria-label="Search projects"/></label>
        {(q||domains.length>0||status) && <button className="portfolio-button portfolio-button-secondary" type="button" onClick={clear}>Clear filters</button>}
      </div>
      <div data-testid={T.project.grid} className="grid gap-5">
      {filtered.map(p=><article key={p.slug} className="portfolio-feature-card" data-testid={T.project.card(p.slug)}>
        <div className="portfolio-feature-copy">
          <div className="portfolio-feature-badge"><CheckCircle2 size={16} aria-hidden/>{p.status==="prototype"?"Hackathon prototype":p.status==="shipped"?"Completed project": "In development"} · {p.year}</div>
          <h3>{p.title}</h3><p className="portfolio-feature-subtitle">{p.subtitle}</p><p>{p.summary}</p>
          <div className="portfolio-tags">{(p.stack||[]).map(t=><span key={t}>{t}</span>)}</div>
          <div className="portfolio-actions"><Link to={`/projects/${p.slug}`} className="portfolio-button portfolio-button-primary">Case study <ArrowRight size={17} aria-hidden/></Link>{p.live_url&&<a href={p.live_url} target="_blank" rel="noreferrer" className="portfolio-button portfolio-button-secondary">Live demo <ArrowUpRight size={17} aria-hidden/></a>}</div>
        </div>
        <div className="portfolio-feature-visual"><div className="portfolio-diagram-header"><span>PROJECT NOTES</span><span>{p.year}</span></div>
          <h4 className="mt-6 text-xl font-semibold">My contribution</h4><p className="mt-2 leading-relaxed text-muted-foreground text-sm">{p.role}</p>
          <h4 className="mt-6 text-xl font-semibold">Outcome</h4><p className="mt-2 leading-relaxed text-muted-foreground text-sm">{p.outcome}</p>
        </div>
      </article>)}
      {filtered.length===0 && <div className="border rounded-xl bg-card py-12 px-5 text-center text-muted-foreground"><p>No matching projects.</p><button type="button" className="portfolio-inline-link mt-4" onClick={clear}>Show all work</button></div>}
      </div>
    </PageShell>
  </>;
}
