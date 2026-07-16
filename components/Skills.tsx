const skills = [
  "React",
  "TypeScript",
  "Next.js",
  "Tailwind CSS",
  "Git / GitHub",
  "AI活用（ChatGPT / Codex）",
];

export function Skills() {
  return (
    <section id="skills" className="section bg-white">
      <div className="container">
        <p className="section-label">Skills</p>
        <h2 className="section-title">現在の学習スタック。</h2>
        <p className="section-lead">
          フロントエンドの基礎から、型安全な実装、GitHubでの成果物管理までを段階的に学んでいます。
        </p>

        <div className="mt-10 flex flex-wrap gap-3">
          {skills.map((skill) => (
            <span
              key={skill}
              className="rounded-full border border-[#ebebeb] bg-[#fafafa] px-4 py-2 text-sm font-medium text-[#171717]"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
