import { ArrowRight, BookOpen, Code2, ExternalLink } from "lucide-react";
import Link from "next/link";
import type { Project } from "@/data/projects";

type ProjectCardProps = {
  project: Project;
};

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className="card flex h-full flex-col overflow-hidden">
      <div className="border-b border-[#ebebeb] bg-[#fafafa] p-4">
        <div className="rounded-md border border-[#ebebeb] bg-white p-3 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.7)]">
          <div className="mb-3 flex gap-1.5">
            <span className="size-2.5 rounded-full bg-[#ff4d4d]" />
            <span className="size-2.5 rounded-full bg-[#f9cb28]" />
            <span className="size-2.5 rounded-full bg-[#50e3c2]" />
          </div>
          <div className="space-y-2">
            {project.previewItems.map((item, index) => (
              <div
                key={item}
                className="flex items-center justify-between rounded bg-[#f5f5f5] px-3 py-2 text-xs text-[#4d4d4d]"
              >
                <span>{item}</span>
                <span className="font-mono text-[10px] text-[#888888]">
                  {(index + 1).toString().padStart(2, "0")}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

        <div className="flex grow flex-col p-6">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="section-label">Project {project.id.toString().padStart(2, "0")}</p>
              <h3 className="mt-3 text-2xl font-semibold tracking-[-0.8px]">{project.name}</h3>
            </div>
            <span className="rounded-full border border-[#ebebeb] px-3 py-1 text-xs text-[#4d4d4d]">
              {project.category}
            </span>
          </div>

          <p className="mt-4 text-sm leading-6 text-[#4d4d4d]">{project.summary}</p>

          <div className="mt-5 flex flex-wrap gap-2">
            {project.technologies.map((technology) => (
              <span
                key={technology}
                className="rounded-full bg-[#f5f5f5] px-3 py-1 text-xs text-[#4d4d4d]"
              >
                {technology}
              </span>
            ))}
          </div>

          <div className="mt-6 border-t border-[#ebebeb] pt-5">
            <p className="text-xs font-medium text-[#888888]">学んだこと</p>
            <p className="mt-2 text-sm leading-6 text-[#4d4d4d]">{project.learned}</p>
          </div>

          <div className="mt-auto flex flex-wrap gap-2 pt-6">
            <Link href={`/projects/${project.slug}`} className="pill-button primary-button min-h-9 px-3 text-sm">
              詳細を見る
              <ArrowRight aria-hidden="true" size={15} />
            </Link>
            <a href={project.githubUrl} className="pill-button secondary-button min-h-9 px-3 text-sm">
              <Code2 aria-hidden="true" size={15} />
              GitHub
            </a>
            <a href={project.demoUrl} className="pill-button secondary-button min-h-9 px-3 text-sm">
              <ExternalLink aria-hidden="true" size={15} />
              Demo
            </a>
            <a href={project.lessonUrl} className="pill-button secondary-button min-h-9 px-3 text-sm">
              <BookOpen aria-hidden="true" size={15} />
              教材
            </a>
          </div>
        </div>
    </article>
  );
}
