import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AppDemo } from "@/components/AppDemo";
import { projects } from "@/data/projects";

type AppDemoPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({ params }: AppDemoPageProps) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);

  return {
    title: project ? `${project.name} Demo | Iho Portfolio` : "Demo | Iho Portfolio",
    description: project?.summary,
  };
}

export default async function AppDemoPage({ params }: AppDemoPageProps) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);

  if (!project) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-[#fafafa]">
      <section className="border-b border-[#ebebeb] bg-white px-4 py-8 sm:px-6">
        <div className="container flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <Link
            href={`/projects/${project.slug}`}
            className="pill-button secondary-button min-h-9 w-fit px-3 text-sm"
          >
            <ArrowLeft aria-hidden="true" size={15} />
            詳細へ戻る
          </Link>
          <Link href="/#projects" className="text-sm text-[#4d4d4d] hover:text-[#171717]">
            Projects一覧へ
          </Link>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <p className="section-label">Demo</p>
          <h1 className="mt-4 max-w-4xl text-[clamp(40px,8vw,72px)] font-semibold leading-none tracking-[-2.4px]">
            {project.name}
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-[#4d4d4d]">
            ポートフォリオ内で動作を確認できる、学習用のミニデモです。
          </p>

          <div className="mt-10">
            <AppDemo slug={project.slug} />
          </div>
        </div>
      </section>
    </main>
  );
}
