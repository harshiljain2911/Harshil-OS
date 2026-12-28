import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowUpRight, Github } from "lucide-react";
import { useItem, useSite } from "@/lib/useContent";
import { PageMeta } from "@/components/seo/PageMeta";
import { PageShell } from "@/components/layout/PageShell";
import { MediaGallery } from "@/components/media/MediaGallery";
import { StructuredData, projectSchema, breadcrumbSchema } from "@/components/seo/StructuredData";
import { T } from "@/lib/testIds";

const sections = [
  ["problem","The problem"], ["approach","Approach"], ["architecture","System architecture"],
  ["outcome","Outcome"], ["engineering_notes","Reliability considerations"],
  ["learnings","What I learned"], ["next_steps","Next steps"],
];

export default function ProjectDetail() {
  const { slug }=useParams();
  const { data: project, isLoading }=useItem("projects",slug);
  const { data: site }=useSite();
  if (isLoading) return <PageShell><p role="status">Loading project…</p></PageShell>;
  if (!project || project.status==="archived") return <PageShell><PageMeta title="Project not found"/><h1 className="text-3xl font-bold">Project not available</h1><p className="mt-3 text-muted-foreground">Explore the currently published portfolio projects instead.</p><Link to="/projects" className="portfolio-button portfolio-button-primary mt-6">Back to work</Link></PageShell>;
  return <>
    <PageMeta title={project.title} description={project.subtitle} ogType="project" ogSlug={slug}/>
    <StructuredData data={projectSchema(project,site)}/>
    <StructuredData data={breadcrumbSchema([{name:"Home",url:"/"},{name:"Work",url:"/projects"},{name:project.title,url:`/projects/${slug}`}])}/>
    <PageShell>
      <Link to="/projects" className="portfolio-inline-link mb-6"><ArrowLeft size={16} aria-hidden/> Back to work</Link>
      <div className="portfolio-feature-badge">{project.status==="prototype"?"Prototype":project.status} · {project.year}</div>
      <h1 className="font-display text-5xl md:text-7xl font-extrabold tracking-tight mt-3">{project.title}</h1>
      <p className="text-lg md:text-xl text-muted-foreground mt-4 max-w-3xl leading-relaxed">{project.subtitle}</p>
      <div className="portfolio-actions mt-6">
        {project.live_url&&<a href={project.live_url} target="_blank" rel="noreferrer" className="portfolio-button portfolio-button-primary">Live demo <ArrowUpRight size={17} aria-hidden/></a>}
        {project.github_url&&<a href={project.github_url} target="_blank" rel="noreferrer" className="portfolio-button portfolio-button-secondary"><Github size={17} aria-hidden/> Source code</a>}
      </div>
      {((project.media||[]).length>0||project.demo_video_url)&&<div className="mt-8"><MediaGallery media={project.media||[]} demoVideoUrl={project.demo_video_url}/></div>}
      <div data-testid={T.project.detail(slug)} className="grid md:grid-cols-3 gap-6 md:gap-12 mt-10">
        <div className="md:col-span-2 space-y-9">
          <p className="text-lg leading-relaxed text-foreground">{project.summary}</p>
          {sections.filter(([k])=>project[k]).map(([k,label])=><section key={k}><h2 className="text-2xl font-semibold tracking-tight">{label}</h2><p className="leading-relaxed text-muted-foreground mt-3">{project[k]}</p></section>)}
          {(project.metrics||[]).length>0 && <section><h2 className="text-2xl font-semibold">Project evidence</h2><ul className="space-y-2 mt-3 text-muted-foreground">{project.metrics.map(m=><li key={m} className="border-l-2 border-primary pl-3">{m}</li>)}</ul></section>}
        </div>
        <aside className="space-y-4">
          <div className="rounded-xl border bg-card p-6"><h2 className="text-base font-semibold">My role</h2><p className="mt-3 leading-relaxed text-sm text-muted-foreground">{project.role}</p></div>
          <div className="rounded-xl border bg-card p-6"><h2 className="text-base font-semibold">Technology</h2><div className="portfolio-tags">{(project.stack||[]).map(t=><span key={t}>{t}</span>)}</div></div>
          <div className="rounded-xl border bg-card p-6"><h2 className="text-base font-semibold">Status</h2><p className="mt-3 text-sm text-muted-foreground">{project.status==="prototype"?"Completed prototype; not a production service.":project.status}</p><p className="text-xs text-muted-foreground mt-3">Updated {project.updated_at}</p></div>
        </aside>
      </div>
    </PageShell>
  </>;
}
