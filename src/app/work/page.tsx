import type { Metadata } from "next";
import Link from "next/link";
import { projects } from "@/data/projects";
import { ProjectCard } from "@/components/ProjectCard";

export const metadata: Metadata = { title: "Selected work", description: "Five projects by Adetunji Tiamiyu, each with the full story of what the job was and what I did." };

export default function WorkPage() {
  return <main id="main" className="work-page section-shell"><div className="page-intro"><span className="section-kicker">SELECTED WORK / 2024 TO NOW</span><h1>Every project, <em>with the full story.</em></h1><p>Five projects. Each page says what the job was, what I did, and what happened next.</p></div><div className="projects-grid">{projects.map((project, index) => <ProjectCard key={project.slug} project={project} index={index} />)}</div><div className="work-page-end"><span>Have a project that belongs here?</span><Link className="inline-link" href="/#contact">Tell me about it ↗</Link></div></main>;
}
