import { ArrowUpRight, Download, FileText, GraduationCap } from "lucide-react";
import { PageMeta } from "@/components/seo/PageMeta";
import { PageShell, SectionHeader } from "@/components/layout/PageShell";
import { T } from "@/lib/testIds";

const documents = [
  { title: "Public résumé", icon: FileText, filename: "Harshil_Jain_Resume.pdf", description: "A concise, one-page overview for AI and software engineering internships: selected work, coding foundations, education and campus leadership.", downloadLabel: "Download résumé", testId: T.resume.downloadPdf },
  { title: "Research CV", icon: GraduationCap, filename: "Harshil_Jain_Research_CV.pdf", description: "Research-focused profile for academic internships: research interests, relevant coursework, Bug2Brief and technical preparation.", downloadLabel: "Download CV" },
];

export default function Resume() {
  return <>
    <PageMeta title="Résumé & Research CV" description="Public résumé and research CV of Harshil Jain, B.Tech ECE 2028." />
    <PageShell>
      <SectionHeader eyebrow="Documents" title="Harshil Jain" subtitle="AI engineering & software development · B.Tech ECE, Class of 2028" />
      <div className="grid gap-5 lg:grid-cols-2">
        {documents.map(({title,icon:Icon,filename,description,downloadLabel,testId})=>
          <article key={filename} className="flex flex-col rounded-xl border bg-card p-6 md:p-8">
            <div className="flex items-start gap-4">
              <div className="rounded-lg bg-primary/10 p-3 text-primary"><Icon size={28} aria-hidden/></div>
              <div><h2 className="font-semibold text-xl md:text-2xl">{title}</h2><p className="mt-2 text-muted-foreground leading-relaxed">{description}</p><p className="mt-3 text-sm text-muted-foreground">PDF · Updated December 2026</p></div>
            </div>
            <div className="portfolio-actions mt-auto pt-7">
              <a href={`/${filename}`} target="_blank" rel="noreferrer" className="portfolio-button portfolio-button-secondary" aria-label={`Open ${title} PDF`}>Open PDF <ArrowUpRight size={17} aria-hidden/></a>
              <a href={`/${filename}`} download={filename} data-testid={testId} className="portfolio-button portfolio-button-primary"><Download size={18} aria-hidden/> {downloadLabel}</a>
            </div>
          </article>
        )}
      </div>
    </PageShell>
  </>;
}
