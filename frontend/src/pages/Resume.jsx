import { ArrowUpRight, Download, FileText } from "lucide-react";
import { PageMeta } from "@/components/seo/PageMeta";
import { PageShell, SectionHeader } from "@/components/layout/PageShell";
import { useCollection } from "@/lib/useContent";
import { T } from "@/lib/testIds";

export default function Resume() {
  const { data: entries = [] }=useCollection("resumes");
  const primary=entries.find(r=>r.featured) || entries.find(r=>r.resume_type==="general");
  const file=primary?.pdf_url;
  const url=file && file.endsWith("Harshil_Jain_Resume.pdf") ? "/Harshil_Jain_Resume.pdf" :
    file && file.startsWith("/") ? `https://api.harshiljain.online${file}` : file;
  return <>
    <PageMeta title="Résumé" description="Public résumé of Harshil Jain, B.Tech ECE 2028." />
    <PageShell>
      <SectionHeader eyebrow="Résumé" title="Harshil Jain" subtitle="AI engineering & software development · B.Tech ECE, Class of 2028" />
      <div className="max-w-3xl rounded-xl border bg-card p-6 md:p-9">
        <div className="flex items-start gap-5"><div className="rounded-lg bg-primary/10 p-3 text-primary"><FileText size={30} aria-hidden/></div><div><h2 className="font-semibold text-2xl">Public résumé</h2><p className="mt-2 text-muted-foreground leading-relaxed">Selected project, coding foundations, education and campus leadership. Seeking Summer 2027 internships.</p><p className="mt-3 text-sm text-muted-foreground">Updated December 2026</p></div></div>
        {url ? <div className="portfolio-actions mt-7"><a href={url} target="_blank" rel="noreferrer" className="portfolio-button portfolio-button-secondary">Open PDF <ArrowUpRight size={18} aria-hidden/></a><a href={url} download="Harshil_Jain_Resume.pdf" data-testid={T.resume.downloadPdf} className="portfolio-button portfolio-button-primary"><Download size={18} aria-hidden/> Download résumé</a></div> : <p className="mt-6 text-muted-foreground">A résumé is available on request. <a className="text-primary" href="mailto:kotaharshil2906@gmail.com">Email me</a>.</p>}
      </div>
    </PageShell>
  </>;
}
