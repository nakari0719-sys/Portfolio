"use client";

import { useMemo, useState } from "react";
import { ProjectCard } from "@/components/ProjectCard";
import { projects, type Project } from "@/data/projects";

const categories = ["すべて", "基礎", "フォーム", "CRUD", "管理"] as const;

type Category = (typeof categories)[number];

export function Projects() {
  const [selectedCategory, setSelectedCategory] = useState<Category>("すべて");

  const filteredProjects = useMemo(() => {
    if (selectedCategory === "すべて") {
      return projects;
    }

    return projects.filter(
      (project: Project) => project.category === selectedCategory,
    );
  }, [selectedCategory]);

  return (
    <section id="projects" className="section">
      <div className="container">
        <p className="section-label">Projects</p>
        <h2 className="section-title">作って、残して、説明できるアプリ。</h2>
        <p className="section-lead">
          小さなアプリでも、使用技術・学んだこと・GitHub・デモ・教材リンクをそろえ、
          就職活動で成長の流れを伝えられる形にしています。
        </p>

        <div className="mt-8 flex gap-2 overflow-x-auto pb-2">
          {categories.map((category) => {
            const isSelected = category === selectedCategory;

            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`shrink-0 rounded-full border px-4 py-2 text-sm font-medium transition ${
                  isSelected
                    ? "border-[#171717] bg-[#171717] text-white"
                    : "border-[#ebebeb] bg-white text-[#4d4d4d] hover:text-[#171717]"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
