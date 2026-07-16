import { ArrowLeft, BookOpen, Code2, ExternalLink } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { projects, type Project } from "@/data/projects";

type ProjectDetailPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

const detailSections = [
  { key: "features", title: "機能一覧" },
  { key: "ideas", title: "工夫した点" },
  { key: "challenges", title: "つまずいた点" },
  { key: "improvements", title: "改善案" },
] as const;

export function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({ params }: ProjectDetailPageProps) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);

  return {
    title: project ? `${project.name} | Iho Portfolio` : "Project | Iho Portfolio",
    description: project?.summary,
  };
}

export default async function ProjectDetailPage({ params }: ProjectDetailPageProps) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);

  if (!project) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-[#fafafa]">
      <section className="border-b border-[#ebebeb] bg-white px-4 py-8 sm:px-6">
        <div className="container">
          <Link href="/#projects" className="pill-button secondary-button min-h-9 px-3 text-sm">
            <ArrowLeft aria-hidden="true" size={15} />
            Projectsへ戻る
          </Link>
        </div>
      </section>

      <section className="section bg-white">
        <div className="container">
          <p className="section-label">Project {project.id.toString().padStart(2, "0")}</p>
          <div className="mt-4 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <h1 className="max-w-4xl text-[clamp(40px,8vw,72px)] font-semibold leading-none tracking-[-2.4px]">
                {project.name}
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-[#4d4d4d]">
                {project.summary}
              </p>
            </div>
            <span className="w-fit rounded-full border border-[#ebebeb] px-4 py-2 text-sm text-[#4d4d4d]">
              {project.category}
            </span>
          </div>

          <div className="mt-10 grid gap-5 lg:grid-cols-[1fr_360px]">
            <div className="card overflow-hidden">
              <div className="border-b border-[#ebebeb] bg-[#fafafa] p-4">
                <div className="flex gap-1.5">
                  <span className="size-2.5 rounded-full bg-[#ff4d4d]" />
                  <span className="size-2.5 rounded-full bg-[#f9cb28]" />
                  <span className="size-2.5 rounded-full bg-[#50e3c2]" />
                </div>
              </div>
              <div className="grid gap-3 p-5 sm:grid-cols-3">
                {project.previewItems.map((item, index) => (
                  <div key={item} className="rounded-md border border-[#ebebeb] bg-[#fafafa] p-4">
                    <p className="font-mono text-xs text-[#888888]">
                      {(index + 1).toString().padStart(2, "0")}
                    </p>
                    <p className="mt-3 text-base font-medium">{item}</p>
                  </div>
                ))}
              </div>
            </div>

            <aside className="card p-6">
              <p className="section-label">Links</p>
              <div className="mt-5 flex flex-col gap-3">
                <a href={project.githubUrl} className="pill-button secondary-button justify-start">
                  <Code2 aria-hidden="true" size={16} />
                  GitHub
                </a>
                <a href={project.demoUrl} className="pill-button secondary-button justify-start">
                  <ExternalLink aria-hidden="true" size={16} />
                  Demo
                </a>
                <a href={project.lessonUrl} className="pill-button secondary-button justify-start">
                  <BookOpen aria-hidden="true" size={16} />
                  教材
                </a>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container grid gap-5 lg:grid-cols-[360px_1fr]">
          <aside className="card h-fit p-6">
            <p className="section-label">Purpose</p>
            <h2 className="mt-3 text-2xl font-semibold tracking-[-0.8px]">制作目的</h2>
            <p className="mt-4 text-sm leading-7 text-[#4d4d4d]">{project.purpose}</p>

            <div className="mt-6 border-t border-[#ebebeb] pt-5">
              <p className="text-xs font-medium text-[#888888]">使用技術</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {project.technologies.map((technology) => (
                  <span key={technology} className="rounded-full bg-[#f5f5f5] px-3 py-1 text-xs text-[#4d4d4d]">
                    {technology}
                  </span>
                ))}
              </div>
            </div>
          </aside>

          <div className="grid gap-5 md:grid-cols-2">
            {detailSections.map((section) => (
              <DetailList
                key={section.key}
                title={section.title}
                items={project[section.key]}
              />
            ))}
            <article className="card p-6 md:col-span-2">
              <p className="section-label">Learning</p>
              <h2 className="mt-3 text-2xl font-semibold tracking-[-0.8px]">学んだこと</h2>
              <p className="mt-4 text-sm leading-7 text-[#4d4d4d]">{project.learned}</p>
            </article>
          </div>
        </div>
      </section>
    </main>
  );
}

function DetailList({
  title,
  items,
}: {
  title: string;
  items: Project["features"];
}) {
  return (
    <article className="card p-6">
      <h2 className="text-xl font-semibold tracking-[-0.6px]">{title}</h2>
      <ul className="mt-5 space-y-3">
        {items.map((item) => (
          <li key={item} className="flex gap-3 text-sm leading-6 text-[#4d4d4d]">
            <span className="mt-2 size-1.5 shrink-0 rounded-full bg-[#171717]" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </article>
  );
}
