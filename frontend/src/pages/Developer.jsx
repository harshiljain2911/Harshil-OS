import { Link } from "react-router-dom";
import { ArrowLeft, Github } from "lucide-react";
import { PageMeta } from "@/components/seo/PageMeta";
import { PageShell, SectionHeader } from "@/components/layout/PageShell";

export default function Developer() {
  const github = "https://github.com/harshiljain2911";
  return (
    <>
      <PageMeta title="Technical details" />
      <PageShell>
        <Link to="/" className="inline-flex items-center gap-2 text-sm text-primary"><ArrowLeft size={16} /> Back to portfolio</Link>
        <SectionHeader eyebrow="Behind the site" title="Technical details" subtitle="The architecture of this portfolio and its approach to reliability." />
        <div className="grid gap-4 md:grid-cols-2">
          {[
            ["Frontend", "React, React Router and responsive CSS, with accessible navigation, local search and downloadable résumé."],
            ["Content", "FastAPI and Pydantic validate the JSON content store. A bundled public snapshot keeps key information available when the API is offline."],
            ["Maintainability", "Content, components and styles are separated. The original administration routes are retained for future updates."],
            ["Development", "The original portfolio was created with AI assistance; this redesign was also AI-assisted. The selected work section describes my actual project contributions."],
          ].map(([title, description]) => <article key={title} className="border border-border bg-card p-6 rounded-xl"><h2 className="text-lg font-semibold">{title}</h2><p className="mt-3 leading-relaxed text-muted-foreground">{description}</p></article>)}
        </div>
        <a href={github} target="_blank" rel="noreferrer" className="mt-8 inline-flex gap-2 text-primary items-center"><Github size={18} /> Browse GitHub (includes work in progress)</a>
      </PageShell>
    </>
  );
}
