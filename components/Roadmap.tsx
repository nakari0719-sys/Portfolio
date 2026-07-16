const roadmapItems = [
  "HTML / CSS / JavaScript",
  "React",
  "TypeScript",
  "Tailwind CSS",
  "Git / GitHub",
  "Next.js",
  "API通信",
  "認証",
  "データベース",
];

export function Roadmap() {
  return (
    <section id="roadmap" className="section bg-white">
      <div className="container">
        <p className="section-label">Learning Roadmap</p>
        <h2 className="section-title">基礎から実務に近い開発へ。</h2>
        <p className="section-lead">
          画面を作る基礎から、データを扱うアプリケーション開発へ進む流れで学習しています。
        </p>

        <ol className="mt-10 grid gap-3">
          {roadmapItems.map((item, index) => (
            <li key={item} className="card flex items-center gap-4 p-4">
              <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-[#171717] text-sm font-medium text-white">
                {index + 1}
              </span>
              <span className="text-base font-medium tracking-[-0.2px]">{item}</span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
